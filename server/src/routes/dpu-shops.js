const codes = ['AS','PS','BS','LS','UNKNOWN'];
const norm = v => String(v || '').trim().toLowerCase();
const key = (...fields) => JSON.stringify(fields);
const empty = () => ({units:0, defects:0, counts:Object.fromEntries(codes.map(c=>[c,0]))});

// ================= Кэш в памяти процесса =================
const REPORT_TTL_MS = 5 * 60 * 1000;   // итог отчёта по (model, start, end)
const CAR_TTL_MS    = 5 * 60 * 1000;   // список VIN за диапазон (без модели)
const REF_TTL_MS    = 60 * 1000;       // справочники owners/entries
const LIMIT_REPORT  = 200;
const LIMIT_CARS    = 20;              // массивы VIN крупные — лимит меньше
const LIMIT_REF     = 5;

const reportCache = new Map();
const carCache    = new Map();
const refCache    = new Map();

const isFresh = (rec, ttl) => rec && (Date.now() - rec.ts) < ttl;

function put(cache, k, v, limit) {
  cache.set(k, v);
  while (cache.size > limit) {
    cache.delete(cache.keys().next().value);
  }
}

function invalidateDpuCaches() {
  reportCache.clear();
  carCache.clear();
  refCache.clear();
}

const cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [k, v] of reportCache) if (now - v.ts > REPORT_TTL_MS) reportCache.delete(k);
  for (const [k, v] of carCache)    if (now - v.ts > CAR_TTL_MS)    carCache.delete(k);
  for (const [k, v] of refCache)    if (now - v.ts > REF_TTL_MS)    refCache.delete(k);
}, 10 * 60 * 1000);
if (cleanupTimer.unref) cleanupTimer.unref();

async function getRef(name, loader) {
  const hit = refCache.get(name);
  if (isFresh(hit, REF_TTL_MS)) return hit.data;
  const data = await loader();
  put(refCache, name, { ts: Date.now(), data }, LIMIT_REF);
  return data;
}

function classifier(owners,entries,pip) {
  const byDefect = new Map(owners.map(o=>[key(o.model,o.part_name,o.problem_type),o.name]));
  const byBrigade = new Map(entries.map(m=>[norm(m.brigade_name),m.shop]));
  return (model,r) => {
    if(pip.has(r.POST_NAME) && norm(r.PROBLEM_TYPE).includes('отсутствие')) return 'LS';
    const name = byDefect.get(key(model,r.PART_NAME,r.PROBLEM_TYPE))
      ?? byDefect.get(key('__ALL_MODELS__',r.PART_NAME,r.PROBLEM_TYPE));
    const shop = name && byBrigade.get(norm(name));
    return codes.includes(shop) ? shop : 'UNKNOWN';
  };
}

function measure(a) {
  return {...a,dpu:a.units?a.defects/a.units:null,shops:codes.map(code=>({
    code,n:a.counts[code],dpu:a.units?a.counts[code]/a.units:null,
    share:a.defects?a.counts[code]/a.defects:null
  }))};
}

function periods(start,end) {
  function index(value) {
    if(typeof value!=='string'||!/^20\d\d-(0[1-9]|1[0-2])$/.test(value))
      throw Object.assign(Error('Проверьте месяц начала и окончания'),{status:400});
    const [y,m]=value.split('-').map(Number);
    return y*12+m-1;
  }
  const first=index(start), last=end===undefined?first+2:index(end);
  if(last<first||last-first>=36)
    throw Object.assign(Error('Выберите от 1 до 36 месяцев'),{status:400});
  return Array.from({length:last-first+2},(_,i)=>
    new Date(Date.UTC(Math.floor(first/12),first%12+i,1)).toISOString().slice(0,7));
}

async function report({start,end,model},{mesPool,pool,notesPool,pip,tables,cancelled=()=>false}) {
  const months = periods(start, end);
  if(typeof model!=='string'||!model||model.length>100)
    throw Object.assign(Error('Выберите модель'),{status:400});

  const firstMonth = months[0];
  const lastMonth  = months[months.length - 2];
  const reportKey  = `${model}|${firstMonth}|${lastMonth}`;

  // 1) Готовый отчёт из кэша
  const hit = reportCache.get(reportKey);
  if (isFresh(hit, REPORT_TTL_MS)) return hit.data;

  // 2) Машины за диапазон (кэш без учёта модели)
  const carKey = `${firstMonth}|${lastMonth}`;
  let cars;
  const carHit = carCache.get(carKey);
  if (isFresh(carHit, CAR_TTL_MS)) {
    cars = carHit.cars;
  } else {
    const [rows] = await mesPool.query(`
      SELECT DISTINCT UPPER(TRIM(v.VIN)) AS vin, o.product AS model,
        DATE_FORMAT(DATE_SUB(m.scan_time,INTERVAL 470 MINUTE),'%Y-%m') AS period
      FROM tm_vhc_vehicle v JOIN tm_vhc_vehicle_movement m ON v.id=m.tm_vhc_vehicle_id
      JOIN tm_ofm_order o ON o.VIN=v.VIN
      WHERE m.node_nature='Key_Uloc_Type_CPFINAL'
        AND m.scan_time>=? AND m.scan_time<? AND TRIM(v.VIN)<>''
        AND NOT EXISTS (
          SELECT 1 FROM tm_vhc_vehicle earlier
          JOIN tm_vhc_vehicle_movement prev ON prev.tm_vhc_vehicle_id=earlier.id
          WHERE earlier.VIN=v.VIN AND prev.node_nature='Key_Uloc_Type_CPFINAL'
            AND prev.scan_time<m.scan_time
        )`,
      [months[0]+'-01 07:50:00', months[months.length-1]+'-01 07:50:00']);
    if (cancelled()) return null;
    cars = rows;
    put(carCache, carKey, { ts: Date.now(), cars }, LIMIT_CARS);
  }

  const vins = new Map();
  for (const car of cars) {
    const prev = vins.get(car.vin);
    if (prev && prev.model !== car.model)
      throw Object.assign(Error('VIN с разными моделями в MES. Проверьте заказы.'), { status: 409 });
    if (!prev || car.period < prev.period) vins.set(car.vin, car);
  }

  // 3) Справочники из кэша
  const owners = await getRef('owners', async () => {
    const [rows] = await notesPool.query(`SELECT o.model,o.part_name,o.problem_type,b.name
      FROM defect_owners o JOIN brigades b ON b.id=o.brigade_id WHERE b.name <> 'Бригада не найдена'`);
    return rows;
  });
  const entries = await getRef('entries', async () => {
    const [rows] = await notesPool.query('SELECT brigade_name,shop FROM brigade_shop_mapping');
    return rows;
  });
  if (cancelled()) return null;

  const classify = classifier(owners, entries, pip);
  const buckets = Object.fromEntries(months.slice(0,-1).map(m=>[m,empty()]));
  const selected = [];
  for (const car of vins.values()) if (model === 'ALL' || car.model === model) {
    buckets[car.period].units++;
    selected.push(car.vin);
  }

  const sql = tables.map(t=>`SELECT UPPER(TRIM(VIN)) AS vin, PART_NAME, PROBLEM_TYPE, POST_NAME, COUNT(*) AS n
    FROM ${t} WHERE VIN IN (?) AND ((OFFLINE OR OFFLINE1 OR OFFLINE2)=1 OR PROBLEM_TYPE='Отсутствие')
    GROUP BY UPPER(TRIM(VIN)), PART_NAME, PROBLEM_TYPE, POST_NAME`).join(' UNION ALL ');

  for (let i = 0; i < selected.length; i += 750) {
    if (cancelled()) return null;
    const batch = selected.slice(i, i + 750);
    const [rows] = await pool.query(sql, tables.map(() => batch));
    for (const r of rows) {
      const car = vins.get(r.vin);
      const b = buckets[car.period], code = classify(car.model, r), n = Number(r.n);
      b.defects += n;
      b.counts[code] += n;
    }
  }
  if (cancelled()) return null;

  const total = empty();
  const monthly = Object.entries(buckets).map(([period, b]) => {
    total.units += b.units;
    total.defects += b.defects;
    for (const c of codes) total.counts[c] += b.counts[c];
    return { period, ...measure(b) };
  });

  const data = { model, start, end: lastMonth, monthly, total: measure(total) };
  put(reportCache, reportKey, { ts: Date.now(), data }, LIMIT_REPORT);
  return data;
}

module.exports = { report, invalidateDpuCaches };
// Определить NOK дефекта.
// 1. CLOSED                                 → OK
// 2. не CLOSED, есть REPAIR_TIME/REPAIR_TIME1:
//    2a. времени нет                        → NOK
//    2b. самое раннее > CP72 + 17 мин       → NOK
//    2c. <= CP72 + 17 мин:
//        RECHECK_POST_NAME = 'CP7 Gate'      → OK
//        иначе                                → NOK
// Маршруты: DRR CP7 — основные.
// Маршруты: DRR CP7 — основные.

// Маршруты: DRR CP7 — основные.

const { app } = require('../../app');
const { mesPool, pool } = require('../../db');

/* ====================================================================== */
/* ================== DRR CP7 — ОСНОВНЫЕ ЭНДПОИНТЫ ====================== */
/* ====================================================================== */

// Грейс CP72: сколько времени после прохождения CP72 даётся на устранение дефекта.
// Единая константа для всех расчётов (live + history + snapshots). Явно в коде.
const CP7_GRACE_MS = 17 * 60 * 1000;

// Станция подтверждения = "последняя линия обороны".
// CP7 Gate — последний пост перед CP72. Если дефект не закрыт, но отремонтирован
// в пределах грейса (REPAIR_TIME <= CP72 + 17) и подтверждён на CP7 Gate — OK.
// Если подтверждения на CP7 Gate нет — NOK.
const CP7_CONFIRM_POST = 'CP7 Gate';

/* ====================================================================== */
/* CP7: список PART_NAME, которые исключаются из всех расчётов             */
/* (ни DRR %, ни топ дефектов, ни списки VIN, ни снапшоты)                */
/* ====================================================================== */
const CP7_EXCLUDED_PART_PATTERNS = [
  'Штрих-код BZD',
];

function buildCp7ExcludedPartSql(column = 'PART_NAME') {
  if (!CP7_EXCLUDED_PART_PATTERNS.length) return '';
  const conds = CP7_EXCLUDED_PART_PATTERNS
    .map(p => `${column} NOT LIKE '%${p.replace(/'/g, "''")}%'`)
    .join(' AND ');
  return `AND (${column} IS NULL OR (${conds}))`;
}

// Определить NOK дефекта.
// Логика (приоритет сверху вниз):
//   1. STATUS = 'CLOSED'                                → OK
//   2. не CLOSED, смотрим REPAIR_TIME / REPAIR_TIME1:
//        2a. времени ремонта нет                       → NOK
//        2b. самое раннее > CP72 + 17 мин              → NOK
//        2c. самое раннее <= CP72 + 17 мин:
//            RECHECK_POST_NAME = 'CP7 Gate'            → OK
//            иначе (в т.ч. NULL)                       → NOK
function isDefectNokCp7(defectRow, cp72Ms) {
  if ((defectRow.STATUS || '').toUpperCase() === 'CLOSED') return false;

  const repairTimes = [defectRow.REPAIR_TIME, defectRow.REPAIR_TIME1]
    .filter(t => t != null && t !== '')
    .map(t => new Date(t).getTime())
    .filter(t => !Number.isNaN(t));

  if (repairTimes.length === 0) return true;

  const threshold = cp72Ms + CP7_GRACE_MS;
  const earliestRepairMs = Math.min(...repairTimes);
  if (earliestRepairMs > threshold) return true;

  const recheckPost = (defectRow.RECHECK_POST_NAME || '').trim();
  if (recheckPost === CP7_CONFIRM_POST) return false;

  return true;
}

function buildCp7MppString(row) {
  const partName = (row.PART_NAME || '').trim();
  const problemType = (row.PROBLEM_TYPE || '').trim();
  const description = (row.PROBLEM_DESCRIPTION || '').trim();

  if (!partName && !problemType && description) {
    return `${row.MODEL || '-'} ${description}`.trim();
  }
  return `${row.MODEL || '-'} ${partName} ${problemType}`.trim();
}

// Хелпер: получить время CP72 для списка VIN из MES-базы
async function getCp72TimesMap(startTime, endTime) {
  const [rows] = await mesPool.query(`
    SELECT UPPER(vin) AS VIN, MIN(scan_time) AS CP72_TIME
    FROM ti_mes_movement
    WHERE uloc_no = 'CP72'
      AND is_deleted = 0
      AND scan_time >= ? AND scan_time <= ?
    GROUP BY vin
  `, [startTime, endTime]);

  const map = new Map();
  rows.forEach(r => map.set(r.VIN, r.CP72_TIME));
  return { rows, map };
}

// Списки постов — единые для live, history, snapshots.
const CP7_POST_LISTS = {
  all: ['CP7', 'CP7 Audit', 'CP7 Gate', 'CP7-gate', 'EXT1', 'PIP1', 'PIP2', 'PIP4', 'PIP5', 'PIP6', 'PIP8', 'PIP9'],
  cp7: ['CP7', 'CP7 Audit', 'CP7 Gate', 'CP7-gate', 'EXT1', 'PIP9'],
  pip: ['EXT1', 'PIP1', 'PIP2', 'PIP4', 'PIP5', 'PIP6', 'PIP8', 'PIP9'],
};

// =========================================================================
// ОБЩИЙ расчёт DRR за период. Используется в /dashboard, /history, /snapshots.
// Возвращает { totalVins, closedVins, drrPercent, models }.
// =========================================================================
async function computeDrrCp7ForRange({ filter = 'all', startTime, endTime }) {
  const postList = CP7_POST_LISTS[filter] || CP7_POST_LISTS.all;
  const postListStr = postList.map(p => `'${p}'`).join(',');

  const { rows: cp72Rows, map: cp72TimeMap } = await getCp72TimesMap(startTime, endTime);
  const totalVins = cp72Rows.length;
  if (totalVins === 0) {
    return { totalVins: 0, closedVins: 0, drrPercent: 0, models: {} };
  }

  const vins = cp72Rows.map(r => r.VIN);
  const placeholders = vins.map(() => '?').join(',');

  const [defectRows] = await pool.query(`
    SELECT
      d.VIN, d.STATUS, d.CREATION_TIME,
      d.REPAIR_TIME, d.REPAIR_TIME1,
      d.RECHECK_POST_NAME
    FROM at_qm_defect_info d
    WHERE d.VIN IN (${placeholders})
      AND d.POST_NAME IN (${postListStr})
      ${buildCp7ExcludedPartSql('d.PART_NAME')}
  `, vins);

  const vinHasNok = new Map();
  defectRows.forEach(row => {
    const cp72TimeStr = cp72TimeMap.get(row.VIN);
    if (!cp72TimeStr) return;

    const cp72Ms = new Date(cp72TimeStr).getTime();
    const defectTimeMs = new Date(row.CREATION_TIME).getTime();
    if (defectTimeMs > cp72Ms + CP7_GRACE_MS) return;

    if (isDefectNokCp7(row, cp72Ms)) {
      vinHasNok.set(row.VIN, true);
    }
  });

  const [modelRows] = await pool.query(
    `SELECT VIN, MODEL FROM work_order WHERE VIN IN (${placeholders})`,
    vins
  );
  const modelMap = new Map(modelRows.map(r => [r.VIN, r.MODEL]));

  const models = {};
  let closedVins = 0;

  cp72Rows.forEach(row => {
    const hasNok = !!vinHasNok.get(row.VIN);
    if (!hasNok) closedVins += 1;

    const model = modelMap.get(row.VIN) || '-';
    if (!models[model]) models[model] = { totalVins: 0, closedVins: 0 };
    models[model].totalVins += 1;
    if (!hasNok) models[model].closedVins += 1;
  });

  Object.keys(models).forEach(model => {
    const m = models[model];
    m.drr = m.totalVins > 0 ? Math.round((m.closedVins / m.totalVins) * 1000) / 10 : 0;
  });

  const drrPercent = totalVins > 0 ? (closedVins / totalVins) * 100 : 0;

  return {
    totalVins,
    closedVins,
    drrPercent: Math.round(drrPercent * 10) / 10,
    models,
  };
}

app.get('/api/drr-cp7-dashboard', async (req, res) => {
  try {
    const { filter = 'all', startTime, endTime } = req.query;

    let rangeStart, rangeEnd;
    if (startTime && endTime) {
      rangeStart = startTime;
      rangeEnd = endTime;
    } else {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      rangeStart = `${y}-${m}-${d} 00:00:00`;
      rangeEnd = `${y}-${m}-${d} 23:59:59`;
    }

    const result = await computeDrrCp7ForRange({ filter, startTime: rangeStart, endTime: rangeEnd });
    res.json({
      totalVins: result.totalVins,
      closedVins: result.closedVins,
      drrPercent: result.drrPercent,
    });
  } catch (err) {
    console.error('Ошибка DRR CP7 Dashboard:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/drr-cp7-top-defects', async (req, res) => {
  try {
    const { filter = 'all', startTime, endTime } = req.query;

    let rangeStart, rangeEnd;
    if (startTime && endTime) {
      rangeStart = startTime;
      rangeEnd = endTime;
    } else {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      rangeStart = `${y}-${m}-${d} 00:00:00`;
      rangeEnd = `${y}-${m}-${d} 23:59:59`;
    }

    const postList = CP7_POST_LISTS[filter] || CP7_POST_LISTS.all;
    const postListStr = postList.map(p => `'${p}'`).join(',');

    const { rows: cp72Rows, map: cp72TimeMap } = await getCp72TimesMap(rangeStart, rangeEnd);
    if (cp72Rows.length === 0) return res.json([]);

    const vins = cp72Rows.map(r => r.VIN);
    const placeholders = vins.map(() => '?').join(',');

    const [defectRows] = await pool.query(`
      SELECT
        d.VIN,
        wo.MODEL,
        d.PART_NAME,
        d.PROBLEM_TYPE,
        d.PROBLEM_DESCRIPTION,
        d.PROBLEM_GRADE,
        d.STATUS,
        d.CREATION_TIME,
        d.REPAIR_TIME,
        d.REPAIR_TIME1,
        d.RECHECK_POST_NAME
      FROM at_qm_defect_info d
      LEFT JOIN work_order wo ON wo.VIN = d.VIN
      WHERE d.POST_NAME IN (${postListStr})
        AND d.VIN IN (${placeholders})
        ${buildCp7ExcludedPartSql('d.PART_NAME')}
    `, [...vins]);

    const nokDefects = [];
    defectRows.forEach(row => {
      const cp72TimeStr = cp72TimeMap.get(row.VIN);
      if (!cp72TimeStr) return;
      const cp72Ms = new Date(cp72TimeStr).getTime();
      const defectTimeMs = new Date(row.CREATION_TIME).getTime();
      if (defectTimeMs > cp72Ms + CP7_GRACE_MS) return;

      if (isDefectNokCp7(row, cp72Ms)) {
        nokDefects.push(row);
      }
    });

    // Группировка по mpp (3 поля: MODEL + PART_NAME + PROBLEM_TYPE) — БЕЗ изменений,
    // как просил пользователь. Модалка /mpp-vins теперь тоже фильтрует по 3 полям
    // (см. ниже) — числа в таблице и в модалке совпадают.
    const defectGroupMap = new Map();
    nokDefects.forEach(row => {
      const mpp = buildCp7MppString(row);

      if (!defectGroupMap.has(mpp)) {
        defectGroupMap.set(mpp, {
          mpp,
          model: row.MODEL || '',
          part_name: (row.PART_NAME || '').trim(),
          problem_type: (row.PROBLEM_TYPE || '').trim(),
          problem_description: (row.PROBLEM_DESCRIPTION || '').trim(),
          grade: row.PROBLEM_GRADE || '-',
          defectCount: 0,
        });
      }
      defectGroupMap.get(mpp).defectCount += 1;
    });

    const topDefects = Array.from(defectGroupMap.values())
      .sort((a, b) => b.defectCount - a.defectCount);

    res.json(topDefects);
  } catch (err) {
    console.error('Ошибка DRR CP7 Top Defects:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/drr-cp7-vins', async (req, res) => {
  try {
    const { filter = 'all', startTime, endTime, status } = req.query;
    if (!startTime || !endTime || !status) {
      return res.status(400).json({ error: 'startTime, endTime и status обязательны' });
    }

    const postList = CP7_POST_LISTS[filter] || CP7_POST_LISTS.all;
    const postListStr = postList.map(p => `'${p}'`).join(',');

    const { rows: cp72Rows, map: cp72TimeMap } = await getCp72TimesMap(startTime, endTime);
    if (cp72Rows.length === 0) return res.json([]);

    const vins = cp72Rows.map(r => r.VIN);
    const placeholders = vins.map(() => '?').join(',');

    const [defectRows] = await pool.query(`
      SELECT d.VIN, d.STATUS, d.CREATION_TIME,
             d.REPAIR_TIME, d.REPAIR_TIME1,
             d.RECHECK_POST_NAME
      FROM at_qm_defect_info d
      WHERE d.VIN IN (${placeholders})
        AND d.POST_NAME IN (${postListStr})
        ${buildCp7ExcludedPartSql('d.PART_NAME')}
    `, vins);

    const nokSet = new Set();
    defectRows.forEach(row => {
      const cp72TimeStr = cp72TimeMap.get(row.VIN);
      if (!cp72TimeStr) return;
      const cp72Ms = new Date(cp72TimeStr).getTime();
      const defectTimeMs = new Date(row.CREATION_TIME).getTime();
      if (defectTimeMs > cp72Ms + CP7_GRACE_MS) return;

      if (isDefectNokCp7(row, cp72Ms)) nokSet.add(row.VIN);
    });

    const [modelRows] = await pool.query(`
      SELECT VIN, MODEL FROM work_order WHERE VIN IN (${placeholders})
    `, vins);
    const modelMap = new Map(modelRows.map(r => [r.VIN, r.MODEL]));

    const result = cp72Rows
      .filter(row => {
        const isNok = nokSet.has(row.VIN);
        if (status === 'NOK') return isNok;
        if (status === 'OK') return !isNok;
        return false;
      })
      .map(row => ({
        vin: row.VIN,
        model: modelMap.get(row.VIN) || '-',
        cp72_time: row.CP72_TIME,
      }))
      .sort((a, b) => new Date(a.cp72_time) - new Date(b.cp72_time));

    res.json(result);
  } catch (err) {
    console.error('Ошибка drr-cp7-vins:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/drr-cp7-mpp-vins', async (req, res) => {
  try {
    // ИЗМЕНЕНО: problem_description убран из фильтра.
    // Теперь фильтр — 3 поля (model + part_name + problem_type), как ключ
    // группировки в /top-defects. Число строк в модалке = defectCount в таблице.
    const { filter = 'all', startTime, endTime, model, part_name, problem_type } = req.query;

    if (!startTime || !endTime || !model) {
      return res.status(400).json({ error: 'startTime, endTime, model обязательны' });
    }

    const postList = CP7_POST_LISTS[filter] || CP7_POST_LISTS.all;
    const postListStr = postList.map(p => `'${p}'`).join(',');

    const { rows: cp72Rows, map: cp72TimeMap } = await getCp72TimesMap(startTime, endTime);
    if (cp72Rows.length === 0) return res.json([]);

    const vins = cp72Rows.map(r => r.VIN);
    const placeholders = vins.map(() => '?').join(',');

    // ИЗМЕНЕНО: убрано условие по PROBLEM_DESCRIPTION. Description остаётся в SELECT
    // (для отладки / возможного отображения), но не участвует в фильтрации.
    const [defectRows] = await pool.query(`
      SELECT
        d.VIN, wo.MODEL,
        d.PART_NAME, d.PROBLEM_TYPE, d.PROBLEM_DESCRIPTION, d.PROBLEM_GRADE,
        d.STATUS, d.CREATION_TIME,
        d.REPAIR_TIME, d.REPAIR_TIME1,
        d.RECHECK_POST_NAME,
        d.POST_NAME AS post_name,
        d.REPAIR_POST_NAME AS repair_post_name
      FROM at_qm_defect_info d
      LEFT JOIN work_order wo ON wo.VIN = d.VIN
      WHERE d.POST_NAME IN (${postListStr})
        AND d.VIN IN (${placeholders})
        AND wo.MODEL = ?
        AND TRIM(COALESCE(d.PART_NAME, '')) = ?
        AND TRIM(COALESCE(d.PROBLEM_TYPE, '')) = ?
        ${buildCp7ExcludedPartSql('d.PART_NAME')}
    `, [...vins, model, (part_name || '').trim(), (problem_type || '').trim()]);

    const resultList = [];

    defectRows.forEach(row => {
      const cp72TimeStr = cp72TimeMap.get(row.VIN);
      if (!cp72TimeStr) return;
      const cp72Ms = new Date(cp72TimeStr).getTime();
      const defectTimeMs = new Date(row.CREATION_TIME).getTime();
      if (defectTimeMs > cp72Ms + CP7_GRACE_MS) return;

      if (!isDefectNokCp7(row, cp72Ms)) return;

      const repairTimes = [row.REPAIR_TIME, row.REPAIR_TIME1]
        .filter(t => t != null && t !== '')
        .map(t => new Date(t).getTime())
        .filter(t => !Number.isNaN(t));
      const repairMs = repairTimes.length > 0 ? Math.min(...repairTimes) : null;

      resultList.push({
        vin: row.VIN,
        model: row.MODEL || '—',
        grade: row.PROBLEM_GRADE || '—',
        status: row.STATUS || '',
        defect_time: row.CREATION_TIME,
        repair_time: repairMs ? new Date(repairMs).toISOString() : null,
        cp72_time: cp72TimeMap.get(row.VIN),
        post_name: row.post_name || '—',
        repair_post_name: row.repair_post_name || '—',
        recheck_post_name: row.RECHECK_POST_NAME || '—',
        problem_description: row.PROBLEM_DESCRIPTION || '—',  // для отладки / возможного показа
      });
    });

    resultList.sort((a, b) => new Date(a.cp72_time) - new Date(b.cp72_time));

    res.json(resultList);
  } catch (err) {
    console.error('Ошибка /api/drr-cp7-mpp-vins:', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = {
  buildCp7ExcludedPartSql,
  CP7_GRACE_MS,
  CP7_CONFIRM_POST,
  CP7_POST_LISTS,
  getCp72TimesMap,
  isDefectNokCp7,
  buildCp7MppString,
  computeDrrCp7ForRange,
};
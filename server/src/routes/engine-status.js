// Маршруты: Engine Status — проверка установки двигателя на CP71.
// Сборка (факт установки): tr_scan_record, uloc_no = 'AGMAS01002', scan_type = 'Key_Uloc_Function_10'
// Качество (CP71):         ti_mes_movement, uloc_no = 'AGMAS01003' + tm_vhc_vehicle.engine_no

const { app } = require('../app');
const { mesPool } = require('../db');

const ASSEMBLY_ULOC = 'AGMAS01002';              // точка скана двигателя (Сборка)
const CP71_ULOC = 'AGMAS01003';                  // точка CP71 (Качество)
const ENGINE_SCAN_TYPE = 'Key_Uloc_Function_10'; // тип скана двигателя
const MAX_HOURS_BACK = 720;                      // 30 дней максимум
const MAX_LIMIT = 500;

function computeVerdict(quality, assembly) {
  const q = (quality || '').trim().toUpperCase();
  const a = (assembly || '').trim().toUpperCase();
  if (!q || !a) return 'PENDING';
  return q === a ? 'OK' : 'NOK';
}

app.get('/api/engine-status/list', async (req, res) => {
  try {
    const limitNum = Math.min(Math.max(parseInt(req.query.limit, 10) || 100, 1), MAX_LIMIT);
    const hoursNum = Math.min(Math.max(parseInt(req.query.hoursBack, 10) || 24, 1), MAX_HOURS_BACK);

    const query = `
      WITH cp71 AS (
        SELECT vin, MAX(scan_time) AS cp71_time
        FROM ti_mes_movement
        WHERE uloc_no = ?
          AND is_deleted = 0
          AND scan_time >= NOW() - INTERVAL ${hoursNum} HOUR
        GROUP BY vin
      ),
      last_assembly_scan AS (
        SELECT s.vin, s.scan_no, s.scan_time
        FROM tr_scan_record s
        INNER JOIN (
          SELECT MAX(s2.id) AS max_id
          FROM tr_scan_record s2
          INNER JOIN cp71 c2 ON c2.vin = s2.vin
          WHERE s2.scan_type = ?
            AND s2.uloc_no = ?
            AND s2.is_deleted = 0
          GROUP BY s2.vin
        ) m ON m.max_id = s.id
      )
      SELECT
        tvv.vin,
        tvv.engine_no        AS engine_quality,
        ls.scan_no           AS engine_assembly,
        cp.cp71_time         AS cp71_time,
        ls.scan_time         AS assembly_time,
        tvv.vehicle_status   AS vehicle_status,
        tvv.sequence_number  AS sequence_number
      FROM cp71 cp
      INNER JOIN tm_vhc_vehicle tvv
        ON tvv.vin = cp.vin AND tvv.is_deleted = 0
      LEFT JOIN last_assembly_scan ls
        ON ls.vin = tvv.vin
      ORDER BY cp.cp71_time DESC
      LIMIT ?
    `;

    const [rows] = await mesPool.query(query, [
      CP71_ULOC,
      ENGINE_SCAN_TYPE,
      ASSEMBLY_ULOC,
      limitNum,
    ]);

    const result = rows.map((r) => ({
      vin:              r.vin || '',
      engine_quality:   (r.engine_quality || '').trim(),
      engine_assembly:  (r.engine_assembly || '').trim(),
      cp71_time:        r.cp71_time || null,
      engine_scan_time: r.assembly_time || null,
      vehicle_status:   r.vehicle_status || null,
      sequence_number:  r.sequence_number || null,
      uloc_no:          CP71_ULOC,
      verdict:          computeVerdict(r.engine_quality, r.engine_assembly),
    }));

    // Последняя точка для каждого VIN (показать текущее/последнее ULOC)
    if (result.length > 0) {
      const vins = result.map((r) => r.vin);
      const ph = vins.map(() => '?').join(',');

      const [moves] = await mesPool.query(
        `SELECT vin, uloc_no
         FROM (
           SELECT vin, uloc_no,
                  ROW_NUMBER() OVER (PARTITION BY vin ORDER BY scan_time DESC) AS rn
           FROM ti_mes_movement
           WHERE vin IN (${ph}) AND is_deleted = 0
         ) t
         WHERE rn = 1`,
        vins
      );

      const ulocMap = new Map();
      moves.forEach((m) => ulocMap.set(m.vin, m.uloc_no));
      result.forEach((r) => {
        r.uloc_no = ulocMap.get(r.vin) || CP71_ULOC;
      });
    }

    res.json(result);
  } catch (err) {
    console.error('Ошибка engine-status/list:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/engine-status/vin/:vin', async (req, res) => {
  try {
    const vinTrim = (req.params.vin || '').trim();
    if (vinTrim.length < 6) {
      return res.status(400).json({ error: 'Некорректный VIN' });
    }

    const query = `
      SELECT
        tvv.vin,
        tvv.engine_no        AS engine_quality,
        tvv.gearbox_no       AS gearbox_no,
        tvv.vehicle_status   AS vehicle_status,
        tvv.sequence_number  AS sequence_number,
        tvv.material_no      AS material_no,
        cp.cp71_time         AS cp71_time,
        ls.scan_no           AS engine_assembly,
        ls.scan_time         AS assembly_time
      FROM tm_vhc_vehicle tvv
      LEFT JOIN (
        SELECT vin, MAX(scan_time) AS cp71_time
        FROM ti_mes_movement
        WHERE uloc_no = ? AND is_deleted = 0
        GROUP BY vin
      ) cp ON cp.vin = tvv.vin
      LEFT JOIN tr_scan_record ls ON ls.id = (
        SELECT MAX(id) FROM tr_scan_record
        WHERE vin = tvv.vin
          AND scan_type = ?
          AND uloc_no = ?
          AND is_deleted = 0
      )
      WHERE tvv.vin = ?
        AND tvv.is_deleted = 0
      LIMIT 1
    `;

    const [rows] = await mesPool.query(query, [
      CP71_ULOC,
      ENGINE_SCAN_TYPE,
      ASSEMBLY_ULOC,
      vinTrim,
    ]);

    if (rows.length === 0) return res.status(404).json({ error: 'VIN не найден' });

    const r = rows[0];
    res.json({
      vin:              r.vin,
      engine_quality:   (r.engine_quality || '').trim(),
      engine_assembly:  (r.engine_assembly || '').trim(),
      gearbox_no:       r.gearbox_no || null,
      vehicle_status:   r.vehicle_status || null,
      sequence_number:  r.sequence_number || null,
      material_no:      r.material_no || null,
      cp71_time:        r.cp71_time || null,
      engine_scan_time: r.assembly_time || null,
      verdict:          computeVerdict(r.engine_quality, r.engine_assembly),
    });
  } catch (err) {
    console.error('Ошибка engine-status/vin:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// CP71, сканер. Старые GET оставлены для совместимости.
require('../lib/engine-cp71').register(app, require('../db'));

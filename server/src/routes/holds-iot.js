// Маршруты: холды IoT (таблица car_park_zone_occupied_info).
// Активный холд: status = 'MARKED' (и clear_time IS NULL).
// Разблокирован: status = 'CLEARED' (clear_time заполнен).

const { app } = require('../app');
const { pool } = require('../db'); // IoT-таблица в общем pool

// ============================================================================
// ИСКЛЮЧЕНИЯ ПО ПРИЧИНЕ
// Записи, у которых в описании причины встречается любая из подстрок ниже,
// НЕ попадают в отчёт (и в ретроспективу, и в историю, и в модалки).
// Список пополняется — просто добавляйте строки. Регистр не важен.
// ============================================================================
const EXCLUDED_REASON_SUBSTRINGS = [
  'BDM NG (NOT 2026 EPTS)',
  'BDM NG',
];

function excludedReasonFilter() {
  if (!EXCLUDED_REASON_SUBSTRINGS.length) return { clause: '', params: [] };
  const parts = EXCLUDED_REASON_SUBSTRINGS.map(() => 'reason LIKE ?');
  const params = EXCLUDED_REASON_SUBSTRINGS.map(s => `%${s}%`);
  return { clause: ` AND NOT (${parts.join(' OR ')})`, params };
}

// ========== 1. Текущие активные холды (сводка) ==========
app.get('/api/iot-holds', async (req, res) => {
  try {
    const ex = excludedReasonFilter();
    const sql = `
      SELECT
        model                                     AS model,
        reason                                    AS issue_desc,
        COUNT(DISTINCT vin)                       AS quantity,
        MIN(block_time)                           AS hold_date,
        DATEDIFF(CURDATE(), MIN(block_time))      AS days_waiting,
        COALESCE(creation_user, '')               AS responsible,
        ''                                        AS actions,
        DATE_ADD(MIN(block_time), INTERVAL 7 DAY) AS planned_date,
        'В процессе'                              AS status,
        ''                                        AS comment
      FROM car_park_zone_occupied_info
      WHERE block_time IS NOT NULL
        AND status = 'MARKED'
        AND clear_time IS NULL
        ${ex.clause}
      GROUP BY model, reason, COALESCE(creation_user, '')
      ORDER BY model, MIN(block_time) DESC
    `;
    const [rows] = await pool.query(sql, ex.params);
    res.json(rows);
  } catch (err) {
    console.error('Ошибка IoT holds:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========== 2. Все активные VIN ==========
app.get('/api/iot-holds-all-vins', async (req, res) => {
  try {
    const { models } = req.query;
    const ex = excludedReasonFilter();

    let sql = `
      SELECT
        vin                              AS vin,
        model                            AS model,
        reason                           AS issue_desc,
        COALESCE(creation_user, '')      AS responsible,
        block_time                       AS hold_date,
        'В процессе'                     AS status,
        COALESCE(zone_id, '')            AS zone_id,
        COALESCE(row_no, '')             AS row_no,
        COALESCE(row_place_no, '')       AS row_place_no,
        COALESCE(color, '')              AS color,
        COALESCE(material_code, '')      AS material_code
      FROM car_park_zone_occupied_info
      WHERE block_time IS NOT NULL
        AND status = 'MARKED'
        AND clear_time IS NULL
        ${ex.clause}
    `;
    const params = [...ex.params];

    if (models && models !== '') {
      const list = models.split(',').map(m => m.trim()).filter(Boolean);
      if (list.length) {
        sql += ` AND model IN (${list.map(() => '?').join(',')})`;
        params.push(...list);
      }
    }

    sql += ` ORDER BY model, reason, vin, block_time`;

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('Ошибка iot-holds-all-vins:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========== 3. Ретроспектива 14 дней (группировка по model + reason) ==========
app.get('/api/iot-holds-retrospective', async (req, res) => {
  try {
    const { models } = req.query;
    const ex = excludedReasonFilter();

    // 15 дней: первый — «предыдущий» для расчёта дельты
    const dates = [];
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    for (let i = 14; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      d.setHours(23, 59, 59, 999);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      dates.push({
        dateStr: `${year}-${month}-${day}`,
        endOfDay: d,
      });
    }

    const displayDates = dates.slice(1);

    let sql = `
      SELECT
        model       AS model,
        reason      AS issue_desc,
        vin         AS vin,
        block_time  AS block_time,
        clear_time  AS clear_time
      FROM car_park_zone_occupied_info
      WHERE block_time IS NOT NULL
        AND block_time <= ?
        ${ex.clause}
    `;
    const params = [dates[dates.length - 1].endOfDay, ...ex.params];

    if (models && models !== '') {
      const modelList = models.split(',').map(m => m.trim()).filter(Boolean);
      if (modelList.length > 0) {
        sql += ` AND model IN (${modelList.map(() => '?').join(',')})`;
        params.push(...modelList);
      }
    }

    sql += ` ORDER BY model, reason, block_time`;

    const [rows] = await pool.query(sql, params);

    const groupedMap = {};
    rows.forEach(row => {
      const key = `${row.model}_|_${row.issue_desc}`;
      if (!groupedMap[key]) {
        groupedMap[key] = {
          model: row.model,
          issue_desc: row.issue_desc,
          vins: [],
        };
      }
      groupedMap[key].vins.push({
        vin: row.vin,
        block_time: row.block_time ? new Date(row.block_time) : null,
        clear_time: row.clear_time ? new Date(row.clear_time) : null,
      });
    });

    const result = [];
    Object.values(groupedMap).forEach(group => {
      const rowResult = {
        model: group.model,
        issue_desc: group.issue_desc,
      };

      displayDates.forEach(({ dateStr, endOfDay }) => {
        const activeVins = new Set();
        group.vins.forEach(v => {
          if (!v.block_time) return;
          const created = v.block_time <= endOfDay;
          const notCleared = !v.clear_time || v.clear_time > endOfDay;
          if (created && notCleared) {
            activeVins.add(v.vin);
          }
        });
        if (activeVins.size > 0) {
          rowResult[dateStr] = activeVins.size;
        }
      });

      if (displayDates.some(({ dateStr }) => rowResult[dateStr] > 0)) {
        result.push(rowResult);
      }
    });

    // Уникальные VIN на конец дня (по всем записям, без группировки)
    const uniqueVinsByDate = {};
    dates.forEach(({ dateStr, endOfDay }) => {
      const activeVins = new Set();
      rows.forEach(r => {
        const created = r.block_time && new Date(r.block_time) <= endOfDay;
        const notCleared = !r.clear_time || new Date(r.clear_time) > endOfDay;
        if (created && notCleared) activeVins.add(r.vin);
      });
      uniqueVinsByDate[dateStr] = activeVins.size;
    });

    const lastDate = displayDates[displayDates.length - 1].dateStr;
    result.sort((a, b) => {
      const aLast = a[lastDate] || 0;
      const bLast = b[lastDate] || 0;
      if (bLast !== aLast) return bLast - aLast;
      return a.model.localeCompare(b.model);
    });

    res.json({ rows: result, uniqueVinsByDate });
  } catch (err) {
    console.error('Ошибка IoT retrospective:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========== 4. VIN для конкретной ячейки ретроспективы ==========
app.get('/api/iot-holds-retrospective-vins', async (req, res) => {
  try {
    const { model, issue_desc, issue_descs, reason, date } = req.query;
    if (!model || !date) {
      return res.status(400).json({ error: 'model и date обязательны' });
    }

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const ex = excludedReasonFilter();
    let whereIssue = '';
    const params = [model];

    if (issue_desc) {
      whereIssue = ` AND reason = ? `;
      params.push(issue_desc);
    } else if (reason) {
      // Агрегированная причина: поддержка префикса "Batch on hold - " и хвостов "по ..."
      whereIssue = ` AND (
        reason = ?
        OR reason = CONCAT('Batch on hold - ', ?)
        OR reason LIKE CONCAT(?, ' - по%')
        OR reason LIKE CONCAT(?, ' по%')
        OR reason LIKE CONCAT('Batch on hold - ', ?, ' - по%')
        OR reason LIKE CONCAT('Batch on hold - ', ?, ' по%')
      ) `;
      params.push(reason, reason, reason, reason, reason, reason);
    } else if (issue_descs) {
      try {
        const descList = JSON.parse(issue_descs);
        if (Array.isArray(descList) && descList.length > 0) {
          whereIssue = ` AND reason IN (${descList.map(() => '?').join(',')}) `;
          params.push(...descList);
        } else {
          return res.json([]);
        }
      } catch (e) {
        return res.status(400).json({ error: 'Неверный формат issue_descs' });
      }
    } else {
      return res.status(400).json({ error: 'Не передан ни issue_desc, ни issue_descs, ни reason' });
    }

    params.push(endOfDay, endOfDay);
    params.push(...ex.params);

    const sql = `
      SELECT DISTINCT vin
      FROM car_park_zone_occupied_info
      WHERE model = ?
        ${whereIssue}
        AND block_time IS NOT NULL
        AND block_time <= ?
        AND (clear_time > ? OR clear_time IS NULL)
        ${ex.clause}
      ORDER BY vin
    `;

    const [rows] = await pool.query(sql, params);
    res.json(rows.map(r => r.vin));
  } catch (err) {
    console.error('Ошибка iot-holds-retrospective-vins:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========== 5. Все VIN на дату (для сводки и экспорта) ==========
app.get('/api/iot-holds-retrospective-all-vins', async (req, res) => {
  try {
    const { date, models } = req.query;
    if (!date) return res.status(400).json({ error: 'date обязателен' });

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const ex = excludedReasonFilter();
    let sql = `
      SELECT DISTINCT
        model                       AS model,
        reason                      AS issue_desc,
        vin                         AS vin,
        COALESCE(zone_id, '')       AS zone_id,
        COALESCE(row_no, '')        AS row_no,
        COALESCE(row_place_no, '')  AS row_place_no
      FROM car_park_zone_occupied_info
      WHERE block_time IS NOT NULL
        AND block_time <= ?
        AND (clear_time > ? OR clear_time IS NULL)
        ${ex.clause}
    `;
    const params = [endOfDay, endOfDay, ...ex.params];

    if (models && models !== '') {
      const list = models.split(',').map(m => m.trim()).filter(Boolean);
      if (list.length) {
        sql += ` AND model IN (${list.map(() => '?').join(',')})`;
        params.push(...list);
      }
    }

    sql += ` ORDER BY model, reason, vin`;

    const [rows] = await pool.query(sql, params);

    const result = rows.map(r => {
      const parts = [r.zone_id, r.row_no, r.row_place_no]
        .map(x => (x === null || x === undefined ? '' : String(x).trim()))
        .filter(x => x !== '' && x !== 'N/A');
      return {
        model: r.model,
        issue_desc: r.issue_desc,
        vin: r.vin,
        location: parts.length ? parts.join('-') : '',
      };
    });

    res.json(result);
  } catch (err) {
    console.error('Ошибка iot-holds-retrospective-all-vins:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========== 6. История (для графиков трендов) ==========
app.get('/api/iot-holds-history', async (req, res) => {
  try {
    const { period = 'all', count, fromDate, toDate, model } = req.query;

    const periods = [];
    const now = new Date();
    const pad = (num) => String(num).padStart(2, '0');
    const formatDateStr = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
    const getISOWeek = (date) => {
      const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
      const dayNum = d.getUTCDay() || 7;
      d.setUTCDate(d.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    };

    if (period === 'all') {
      // 3 месяца
      for (let i = 2; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const lastDay = new Date(y, d.getMonth() + 1, 0).getDate();
        const monthName = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
        periods.push({ label: `${monthName} ${y}`, startDate: `${y}-${m}-01`, endDate: `${y}-${m}-${pad(lastDay)}`, type: 'month' });
      }
      // 4 недели
      const dayOfWeek = now.getDay();
      const monday = new Date(now);
      monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
      for (let i = 3; i >= 0; i--) {
        const start = new Date(monday);
        start.setDate(monday.getDate() - i * 7);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        periods.push({ label: `W${getISOWeek(start)}`, startDate: formatDateStr(start), endDate: formatDateStr(end), type: 'week' });
      }
      // 14 дней
      for (let i = 13; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        periods.push({ label: `${pad(d.getDate())}.${pad(d.getMonth()+1)}`, startDate: formatDateStr(d), endDate: formatDateStr(d), type: 'day' });
      }
    } else {
      const limit = parseInt(count, 10) || { month: 3, week: 4, day: 14, year: 2 }[period];
      if (period === 'year') {
        for (let i = limit - 1; i >= 0; i--) {
          const y = now.getFullYear() - i;
          periods.push({ label: String(y), startDate: `${y}-01-01`, endDate: `${y}-12-31`, type: 'year' });
        }
      } else if (period === 'month') {
        for (let i = limit - 1; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
          const y = d.getFullYear();
          const m = String(d.getMonth() + 1).padStart(2, '0');
          const lastDay = new Date(y, d.getMonth() + 1, 0).getDate();
          const monthName = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
          periods.push({ label: `${monthName} ${y}`, startDate: `${y}-${m}-01`, endDate: `${y}-${m}-${pad(lastDay)}`, type: 'month' });
        }
      } else if (period === 'week') {
        const dayOfWeek = now.getDay();
        const monday = new Date(now);
        monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
        for (let i = limit - 1; i >= 0; i--) {
          const start = new Date(monday);
          start.setDate(monday.getDate() - i * 7);
          const end = new Date(start);
          end.setDate(start.getDate() + 6);
          periods.push({ label: `W${getISOWeek(start)}`, startDate: formatDateStr(start), endDate: formatDateStr(end), type: 'week' });
        }
      } else if (period === 'day') {
        for (let i = limit - 1; i >= 0; i--) {
          const d = new Date(now);
          d.setDate(now.getDate() - i);
          periods.push({ label: `${pad(d.getDate())}.${pad(d.getMonth()+1)}`, startDate: formatDateStr(d), endDate: formatDateStr(d), type: 'day' });
        }
      }
    }

    const fetchCount = async (endDate) => {
      const ex = excludedReasonFilter();
      let sql = `
        SELECT COUNT(DISTINCT vin) AS count
        FROM car_park_zone_occupied_info
        WHERE block_time IS NOT NULL
          AND block_time <= ?
          AND (clear_time > ? OR clear_time IS NULL)
          ${ex.clause}
      `;
      const params = [`${endDate} 23:59:59`, `${endDate} 23:59:59`, ...ex.params];

      if (model && model !== 'ALL') {
        sql += ` AND model = ?`;
        params.push(model);
      }
      const [rows] = await pool.query(sql, params);
      return rows[0]?.count || 0;
    };

    const results = [];
    for (const p of periods) {
      const c = await fetchCount(p.endDate);
      results.push({ ...p, count: c });
    }

    if (period === 'all') {
      res.json({
        months: results.filter(r => r.type === 'month'),
        weeks: results.filter(r => r.type === 'week'),
        days: results.filter(r => r.type === 'day'),
      });
    } else {
      res.json({ data: results });
    }
  } catch (err) {
    console.error('Ошибка iot-holds-history:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========== 7. VIN по модели / причине (модалка «Холды по моделям») ==========
app.get('/api/iot-holds-current-vins', async (req, res) => {
  try {
    const { model, reason, isAggregated } = req.query;
    if (!model) return res.status(400).json({ error: 'model обязателен' });

    const ex = excludedReasonFilter();
    let sql = `
      SELECT
        vin                           AS vin,
        model                         AS model,
        reason                        AS issue_desc,
        block_time                    AS hold_date,
        COALESCE(creation_user, '')   AS responsible,
        COALESCE(zone_id, '')         AS zone_id,
        COALESCE(row_no, '')          AS row_no,
        COALESCE(row_place_no, '')    AS row_place_no,
        COALESCE(color, '')           AS color,
        COALESCE(material_code, '')   AS material_code
      FROM car_park_zone_occupied_info
      WHERE block_time IS NOT NULL
        AND status = 'MARKED'
        AND clear_time IS NULL
        AND model = ?
        ${ex.clause}
    `;
    const params = [model, ...ex.params];

    if (reason) {
      if (isAggregated === 'true') {
        sql += ` AND (
          reason = ?
          OR reason = CONCAT('Batch on hold - ', ?)
          OR reason LIKE CONCAT(?, ' - по%')
          OR reason LIKE CONCAT(?, ' по%')
          OR reason LIKE CONCAT('Batch on hold - ', ?, ' - по%')
          OR reason LIKE CONCAT('Batch on hold - ', ?, ' по%')
        )`;
        params.push(reason, reason, reason, reason, reason, reason);
      } else {
        sql += ` AND reason = ?`;
        params.push(reason);
      }
    }

    const [rows] = await pool.query(sql, params);
    if (!rows.length) return res.json([]);

    const vinsMap = new Map();
    rows.forEach(r => {
      if (!vinsMap.has(r.vin)) {
        vinsMap.set(r.vin, {
          vin: r.vin,
          model: r.model,
          hold_date: r.hold_date,
          color: r.color,
          material_code: r.material_code,
          reasons: new Set(),
          location: '',
        });
      }
      const e = vinsMap.get(r.vin);
      e.reasons.add(r.issue_desc);
      const parts = [r.zone_id, r.row_no, r.row_place_no]
        .map(x => (x === null || x === undefined ? '' : String(x).trim()))
        .filter(x => x !== '' && x !== 'N/A');
      if (parts.length) e.location = parts.join('-');
    });

    const result = [...vinsMap.values()].map(e => {
      const holdDate = e.hold_date ? new Date(e.hold_date) : null;
      const daysToHold = holdDate
        ? Math.max(0, Math.floor((Date.now() - holdDate.getTime()) / (1000 * 60 * 60 * 24)))
        : null;
      return {
        vin: e.vin,
        model: e.model,
        reasons: [...e.reasons].join(', '),
        hold_date: e.hold_date,
        location: e.location,
        days_to_hold: daysToHold,
        color: e.color,
        material_code: e.material_code,
      };
    });

    result.sort((a, b) => (b.days_to_hold || 0) - (a.days_to_hold || 0));
    res.json(result);
  } catch (err) {
    console.error('Ошибка iot-holds-current-vins:', err.message);
    res.status(500).json({ error: err.message });
  }
});
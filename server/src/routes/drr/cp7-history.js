// Маршруты: история DRR CP7.
//
// Расчёт DRR синхронизирован с live — используется общий хелпер computeDrrCp7ForRange
// из файла cp7.js. Логика NOK полностью совпадает с /api/drr-cp7-dashboard:
//   1. STATUS = 'CLOSED'                         → OK
//   2. не CLOSED:
//        REPAIR_TIME / REPAIR_TIME1 нет          → NOK
//        самое раннее > CP72 + 17 мин            → NOK
//        самое раннее <= CP72 + 17 мин:
//            RECHECK_POST_NAME = 'CP7 Gate'      → OK
//            иначе                                → NOK
//
// CP72 берётся из MES (ti_mes_movement, uloc_no='CP72') — как в live.
// Список постов — как в live (CP7_POST_LISTS из cp7.js, без REPAIR).
// Исключение PART_NAME = 'Штрих-код BZD' — как в live.
//
// Отдельный отчёт /api/drr-cp7-history-top-mpp не тронут (своя выборка,
// UNION BIW/Paint/Assembly + OFFLINE=1).

const { app } = require('../../app');
const { pool } = require('../../db');
const { computeDrrCp7ForRange } = require('./cp7');

app.get('/api/drr-cp7-history', async (req, res) => {
  try {
    const { filter = 'all', period = 'all', count, fromDate, toDate } = req.query;

    const getISOWeek = (date) => {
      const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
      const dayNum = d.getUTCDay() || 7;
      d.setUTCDate(d.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    };

    const formatDate = (date) => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };

    const pad = (num) => String(num).padStart(2, '0');

    const now = new Date();
    let periods = [];

    const typeOrder = { year: 0, month: 1, week: 2, day: 3 };

    if (period === 'all') {
      for (let i = 1; i >= 0; i--) {
        const y = now.getFullYear() - i;
        periods.push({ label: String(y), startDate: `${y}-01-01`, endDate: `${y}-12-31`, type: 'year' });
      }
      for (let i = 2; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const lastDay = new Date(y, d.getMonth() + 1, 0).getDate();
        const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
        periods.push({ label: `${monthName} ${y}`, startDate: `${y}-${m}-01`, endDate: `${y}-${m}-${lastDay}`, type: 'month' });
      }
      const dayOfWeek = now.getDay();
      const monday = new Date(now);
      monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
      for (let i = 3; i >= 0; i--) {
        const start = new Date(monday);
        start.setDate(monday.getDate() - i * 7);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        periods.push({ label: `W${getISOWeek(start)}`, startDate: formatDate(start), endDate: formatDate(end), type: 'week' });
      }
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        periods.push({ label: `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`, startDate: formatDate(d), endDate: formatDate(d), type: 'day' });
      }
    } else {
      if (fromDate && toDate && period !== 'all') {
        let from = new Date(fromDate + 'T00:00:00');
        let to = new Date(toDate + 'T00:00:00');
        if (from > to) [from, to] = [to, from];

        if (period === 'day') {
          for (let d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) {
            const dateStr = formatDate(d);
            periods.push({
              label: `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`,
              startDate: dateStr,
              endDate: dateStr,
              type: 'day',
            });
          }
        } else if (period === 'month') {
          let d = new Date(from.getFullYear(), from.getMonth(), 1);
          while (d <= to) {
            const y = d.getFullYear();
            const m = d.getMonth() + 1;
            const lastDay = new Date(y, m, 0).getDate();
            const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
            periods.push({
              label: `${monthName} ${y}`,
              startDate: `${y}-${pad(m)}-01`,
              endDate: `${y}-${pad(m)}-${lastDay}`,
              type: 'month',
            });
            d.setMonth(d.getMonth() + 1);
          }
        } else if (period === 'week') {
          const day = from.getDay();
          const monday = new Date(from);
          monday.setDate(from.getDate() - (day === 0 ? 6 : day - 1));
          for (let start = new Date(monday); start <= to; start.setDate(start.getDate() + 7)) {
            const end = new Date(start);
            end.setDate(start.getDate() + 6);
            periods.push({
              label: `W${getISOWeek(start)}`,
              startDate: formatDate(start),
              endDate: formatDate(end),
              type: 'week',
            });
          }
        } else if (period === 'year') {
          for (let y = from.getFullYear(); y <= to.getFullYear(); y++) {
            periods.push({
              label: String(y),
              startDate: `${y}-01-01`,
              endDate: `${y}-12-31`,
              type: 'year',
            });
          }
        }
      } else {
        const defaultCount = { year: 2, month: 3, week: 4, day: 14 }[period] || 7;
        const limit = parseInt(count, 10) || defaultCount;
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
            const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
            periods.push({ label: `${monthName} ${y}`, startDate: `${y}-${m}-01`, endDate: `${y}-${m}-${lastDay}`, type: 'month' });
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
            periods.push({ label: `W${getISOWeek(start)}`, startDate: formatDate(start), endDate: formatDate(end), type: 'week' });
          }
        } else if (period === 'day') {
          for (let i = limit - 1; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(now.getDate() - i);
            periods.push({ label: `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`, startDate: formatDate(d), endDate: formatDate(d), type: 'day' });
          }
        }
      }
    }

    periods.sort((a, b) => typeOrder[a.type] - typeOrder[b.type] || a.startDate.localeCompare(b.startDate));

    // ЕДИНАЯ логика для всех периодов — тот же расчёт, что в live /api/drr-cp7-dashboard.
    const results = [];
    for (const p of periods) {
      const calcResult = await computeDrrCp7ForRange({
        filter,
        startTime: `${p.startDate} 00:00:00`,
        endTime: `${p.endDate} 23:59:59`,
      });
      results.push({
        label: p.label,
        type: p.type,
        drr: calcResult.drrPercent,
        totalVins: calcResult.totalVins,
        closedVins: calcResult.closedVins,
        models: calcResult.models,
      });
    }

    res.json({ periods: results });
  } catch (err) {
    console.error('Ошибка DRR CP7 History:', err.message);
    res.status(500).json({ error: err.message });
  }
});


// /api/drr-cp7-history-top-mpp — отдельный отчёт про OFFLINE-дефекты.
// НЕ трогаем: своя выборка (UNION BIW/Paint/Assembly + OFFLINE=1).
app.get('/api/drr-cp7-history-top-mpp', async (req, res) => {
  try {
    const { dateFrom, dateTo, grades } = req.query;

    let startDate, endDate;
    if (dateFrom && dateTo) {
      startDate = dateFrom;
      endDate = dateTo;
    } else {
      const today = new Date();
      const start = new Date();
      start.setDate(today.getDate() - 13);
      startDate = start.toISOString().split('T')[0];
      endDate = today.toISOString().split('T')[0];
    }

    const cp7Posts = [
      'CP7', 'CP7 Audit', 'CP7 Gate', 'CP7-gate',
      'REPAIR', 'REPAIR_Final',
      'EXT1', 'PIP2', 'PIP4', 'PIP9',
      'REPAIR VERIFICATION', 'Topcoat preparation',
    ];
    const postListStr = cp7Posts.map(p => `'${p}'`).join(',');

    let where = `WHERE d.POST_NAME IN (${postListStr}) AND d.OFFLINE = 1 AND DATE(d.CREATION_TIME) BETWEEN ? AND ?`;
    const params = [startDate, endDate];

    if (grades) {
      const gradesList = grades.split(',').map(g => g.trim()).filter(Boolean);
      if (gradesList.length > 0) {
        where += ` AND d.PROBLEM_GRADE IN (${gradesList.map(() => '?').join(',')})`;
        params.push(...gradesList);
      }
    }

    const [rows] = await pool.query(`
      SELECT CONCAT(wo.MODEL, ' - ', d.PART_NAME, ' - ', d.PROBLEM_TYPE) AS DEFECT, COUNT(*) AS CNT
      FROM (
        SELECT VIN, PART_NAME, PROBLEM_TYPE, CREATION_TIME, POST_NAME, PROBLEM_GRADE,
               (OFFLINE OR OFFLINE1 OR OFFLINE2) AS OFFLINE
        FROM at_biw_qm_defect_info
        UNION ALL
        SELECT VIN, PART_NAME, PROBLEM_TYPE, CREATION_TIME, POST_NAME, PROBLEM_GRADE,
               (OFFLINE OR OFFLINE1 OR OFFLINE2) AS OFFLINE
        FROM at_paint_qm_defect_info
        UNION ALL
        SELECT VIN, PART_NAME, PROBLEM_TYPE, CREATION_TIME, POST_NAME, PROBLEM_GRADE,
               (OFFLINE OR OFFLINE1 OR OFFLINE2) AS OFFLINE
        FROM at_qm_defect_info
      ) d
      JOIN work_order wo ON wo.VIN = d.VIN
      ${where}
      GROUP BY DEFECT
      ORDER BY CNT DESC
      LIMIT 5
    `, params);

    res.json(rows.map(r => ({ defect: r.DEFECT, count: r.CNT })));
  } catch (err) {
    console.error('Ошибка drr-cp7-history-top-mpp:', err.message);
    res.status(500).json({ error: err.message });
  }
});
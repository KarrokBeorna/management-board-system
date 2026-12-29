// Маршруты: соответствие деталь/дефект → цех.
const { app } = require('../app');
const { notesPool } = require('../db');

// Безопасная инвалидация кэша dpu-shops.
// Если модуль dpu-shops.js экспортирует invalidateDpuCaches() — вызываем.
// Если экспорта ещё нет (старая версия) — молча пропускаем, справочник всё равно обновится.
function invalidateDpuCache() {
  try {
    const dpu = require('./dpu-shops');
    if (dpu && typeof dpu.invalidateDpuCaches === 'function') {
      dpu.invalidateDpuCaches();
    }
  } catch (err) {
    // dpu-shops ещё не загружен — не блокируем обновление справочника
  }
}

// Справочник дефектов по цехам
app.get('/api/part-defect-shop-mapping', async (req, res) => {
  try {
    const [rows] = await notesPool.query(
      'SELECT * FROM part_defect_shop_mapping ORDER BY part_name, defect_type'
    );
    res.json(rows);
  } catch (err) {
    console.error('Ошибка получения справочника:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Обновление справочника
app.post('/api/part-defect-shop-mapping', async (req, res) => {
  try {
    const { mappings } = req.body;
    if (!mappings || !mappings.length) {
      return res.status(400).json({ error: 'Нет данных' });
    }

    const sql = 'INSERT INTO part_defect_shop_mapping (part_name, defect_type, shop) VALUES ? ON DUPLICATE KEY UPDATE shop = VALUES(shop)';
    const values = mappings.map(m => [m.part_name, m.defect_type, m.shop]);

    await notesPool.query(sql, [values]);
    invalidateDpuCache();
    res.json({ success: true });
  } catch (err) {
    console.error('Ошибка обновления справочника:', err.message);
    res.status(500).json({ error: err.message });
  }
});

require('./shop-brigades');
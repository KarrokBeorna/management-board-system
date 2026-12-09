import { MODELS, modelParts } from './parts';

const normalize = value => String(value ?? '').toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
const byCount = (a, b) => b.count - a.count;
const normalizeZone = value => String(value ?? '').trim().toUpperCase();
export const mppKey = row => JSON.stringify([row.MODEL, row.PART_NAME, row.PROBLEM_TYPE]);
export const number = value => value.toLocaleString('ru-RU');

export function summarize(rows, configs, model = 'JELAND J6') {
  // Формируем список деталей с учетом кастомных настроек сетки (configs)
  const parts = (model ? MODELS.filter(m => normalize(m) === normalize(model)) : MODELS)
    .flatMap(modelParts)
    .map(part => ({ 
      ...part, 
      ...configs[part.model]?.[part.baseId], 
      count: 0, 
      zones: new Map() 
    }));

  // Словарь для быстрого поиска детали по её названию (включая алиасы)
  const byName = new Map(parts.flatMap(part => 
    [part.name, ...part.aliases].map(name => [normalize(part.model) + '/' + normalize(name), part])
  ));

  const groups = new Map();
  const days = new Map();
  const unmapped = [];
  const relevantRows = []; // Массив для строк, которые относятся к деталям на фото
  let mapped = 0;
  
  for (const row of rows) {
    // 1. Собираем данные для графика MPP (оставили, так как функция mppKey экспортируется, но сам блок в UI убран)
    const key = mppKey(row);
    if (!groups.has(key)) groups.set(key, { key, row, count: 0, descriptions: new Set() });
    const group = groups.get(key);
    group.count++;
    if (row.PROBLEM_DESCRIPTION) group.descriptions.add(row.PROBLEM_DESCRIPTION);

    // 2. Собираем данные для трендов по дням
    const day = String(row.CREATION_TIME || '').slice(0, 10);
    if (day && ['A', 'B', 'C'].includes(row.SHIFT)) {
      if (!days.has(day)) days.set(day, { day, A: 0, B: 0, C: 0, count: 0 });
      days.get(day)[row.SHIFT]++;
      days.get(day).count++;
    }

    // 3. Ищем деталь на карте
    const part = byName.get(normalize(row.MODEL) + '/' + normalize(row.PART_NAME));
    
    // Если детали нет на схеме (например, "Антиблокировочная система"), полностью игнорируем её для бабочки
    if (!part) {
      continue; 
    }
    
    part.count++;
    relevantRows.push(row); // Сохраняем строку, так как деталь есть на схеме

    // 4. Проверяем координату
    const coord = normalizeZone(row.PROBLEM_COORDINATE);
    const match = /^([A-Z])([1-9]\d?)$/.exec(coord);
    
    // Если деталь есть, но нет координаты или она вне сетки — это "Дефекты вне бабочки"
    if (!match || match[1].charCodeAt(0) - 64 > part.columns || Number(match[2]) > part.rows) {
      unmapped.push(row);
      continue;
    }
    
    // 5. Валидная координата — записываем в зону ("Дефекты на бабочке")
    if (!part.zones.has(coord)) {
      part.zones.set(coord, { part, coord, count: 0, rows: [], types: new Map(), topType: null });
    }
    
    const zone = part.zones.get(coord);
    zone.count++;
    zone.rows.push(row);
    
    const type = row.PROBLEM_TYPE || 'Тип не указан';
    zone.types.set(type, (zone.types.get(type) || 0) + 1);
    if (zone.types.get(type) > (zone.types.get(zone.topType) || 0)) {
      zone.topType = type;
    }
    mapped++;
  }
  
  return {
    parts: parts.sort(byCount),
    zones: parts.flatMap(part => [...part.zones.values()]).sort(byCount),
    top: [...groups.values()].sort(byCount).slice(0, 10),
    days: [...days.values()].sort((a, b) => a.day.localeCompare(b.day)).slice(-14),
    mapped, 
    unmapped, 
    relevantRows, // Возвращаем строки, привязанные к карте
    vins: new Set(rows.map(r => r.VIN).filter(Boolean)).size, 
  };
}
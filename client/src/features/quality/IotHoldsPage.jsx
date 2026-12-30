import React, { useState, useEffect, useMemo } from 'react';
import * as XLSX from 'xlsx';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList
} from 'recharts';

const API_BASE = '';

// ====== ИСКЛЮЧЕНИЯ ПО ПРИЧИНЕ (тот же список, что на бэке) ======
const EXCLUDED_REASON_SUBSTRINGS = [
  'BDM NG (NOT 2026 EPTS)',
  'BDM NG (NOT 2027 EPTS)',
  'BDM NG (NOT 2028 EPTS)',
  'Перепроверка GETAC CODECHECK OBD CP8',
  'Code check timeout',
  'Блокировка для парковки',
  
];

const isExcludedReason = (desc) => {
  if (!desc) return false;
  const s = String(desc).toLowerCase();
  return EXCLUDED_REASON_SUBSTRINGS.some(x => s.includes(x.toLowerCase()));
};

// ====== СТИЛИ ======
const containerStyle = { padding: 30, fontFamily: 'Inter, Segoe UI, Arial, sans-serif', maxWidth: 1400, margin: '0 auto', background: '#FFFFFF', minHeight: 'calc(100vh - 60px)', boxSizing: 'border-box' };
const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 };
const titleStyle = { fontSize: 26, fontWeight: 800, color: '#111827', margin: 0 };
const headerButtonsStyle = { display: 'flex', gap: 12, alignItems: 'center' };
const buttonStyle = { padding: '8px 20px', borderRadius: 8, border: 'none', background: '#2563EB', color: 'white', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 2px 6px rgba(37,99,235,0.3)', transition: 'background 0.2s, transform 0.1s' };
const refreshButtonStyle = { ...buttonStyle, background: '#10B981', boxShadow: '0 2px 6px rgba(16,185,129,0.3)' };
const exportButtonStyle = { ...buttonStyle, background: '#8B5CF6', boxShadow: '0 2px 6px rgba(139,92,246,0.3)' };
const tabStyle = (active) => ({ padding: '10px 28px', borderRadius: 10, border: 'none', fontWeight: 600, fontSize: 15, background: active ? '#2563EB' : '#F3F4F6', color: active ? '#FFFFFF' : '#6B7280', cursor: 'pointer', boxShadow: active ? '0 4px 12px rgba(37,99,235,0.25)' : 'none', transition: 'all 0.2s' });
const cardStyle = { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, boxShadow: '0 4px 12px rgba(0,0,0,0.04)', border: '1px solid #F0F0F5', marginBottom: 20, overflow: 'hidden' };
const filterContainerStyle = { display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20, padding: 16, backgroundColor: '#F9FAFB', borderRadius: 12, border: '1px solid #E5E7EB' };
const filterCheckboxStyle = { display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, cursor: 'pointer', padding: '4px 12px', borderRadius: 6, backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', transition: 'all 0.2s' };
const thStyle = { padding: '10px 10px', textAlign: 'left', fontWeight: 700, color: '#374151', borderBottom: '2px solid #E5E7EB', background: '#F9FAFB', whiteSpace: 'nowrap', position: 'sticky', top: 0, zIndex: 10, fontSize: 12 };
const tdStyle = { padding: '8px 10px', textAlign: 'left', borderBottom: '1px solid #F3F4F6', color: '#1F2937', fontSize: 13 };
const loadingStyle = { textAlign: 'center', color: '#6B7280', fontSize: 16, padding: 40 };
const lastUpdateStyle = { fontSize: 12, color: '#6B7280', fontWeight: 500 };

// ====== УТИЛИТЫ ======
const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};
const formatShortDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
};
const getPlannedDate = () => {
  const now = new Date();
  now.setDate(now.getDate() + 3);
  return now;
};

const aggregateReasonIoT = (desc) => {
  if (!desc) return '';
  let text = desc.trim();
  text = text.replace(/^Batch on hold\s*[-:–—]\s*/i, '');
  const suffixMatch = text.match(/\s*-?\s*(по\s+(?:запросу|письму|обращению|звонку|указанию|просьбе)).*$/i);
  if (suffixMatch && suffixMatch.index > 0) text = text.substring(0, suffixMatch.index).trim();
  return text.replace(/[-\s]+$/, '').trim().replace(/\s+/g, ' ') || desc.trim();
};

const pluralize = (n, one, few, many) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
};

const formatVinsGroup = (vins) => {
  if (!vins || !vins.length) return 'нет';
  const groups = {};
  vins.forEach(v => {
    const reason = aggregateReasonIoT(v.issue_desc);
    const key = `${v.model}_|_${reason}`;
    if (!groups[key]) groups[key] = { model: v.model, reason, vins: new Set() };
    groups[key].vins.add(v.vin);
  });
  return Object.values(groups).map(g => `${g.vins.size} ${g.model} (${g.reason})`).join(', ');
};

// ====== КАСКАДНАЯ ДИАГРАММА (БЕЗ ЛИНИИ 60) ======
const DailyChangeChart = ({ dates, values, baseline }) => {
  const width = 1000;
  const height = 380;
  const padding = { top: 40, right: 30, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const points = [];
  let acc = baseline;
  values.forEach((v) => { points.push({ start: acc, end: acc + v, delta: v }); acc += v; });

  // 60 убрано из расчёта оси
  const allValues = [baseline];
  points.forEach((p) => allValues.push(p.start, p.end));
  const maxVal = Math.max(...allValues, 1);
  const minVal = Math.min(...allValues, 0);
  const range = Math.max(maxVal - minVal, 1);

  const yScale = (v) => padding.top + chartHeight - ((v - minVal) / range) * chartHeight;
  const slotWidth = chartWidth / Math.max(points.length + 1, 1);
  const barWidth = slotWidth * 0.55;
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  const startX = padding.left + (slotWidth - barWidth) / 2 + barWidth / 2;
  const startY = yScale(baseline);
  const lastPoint = points[points.length - 1];
  const endX = padding.left + points.length * slotWidth + (slotWidth - barWidth) / 2 + barWidth / 2;
  const endY = lastPoint ? yScale(lastPoint.end) : startY;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {gridLines.map((r, i) => {
        const y = padding.top + chartHeight * r;
        const val = Math.round(maxVal - (maxVal - minVal) * r);
        return (
          <g key={i}>
            <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="#F3F4F6" strokeWidth="1" />
            <text x={padding.left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#9CA3AF">{val}</text>
          </g>
        );
      })}

      {/* Линия 60 и подпись удалены */}

      <line x1={startX - barWidth / 2} y1={startY} x2={startX + barWidth / 2} y2={startY} stroke="#111827" strokeWidth="4" strokeLinecap="round" />
      <text x={startX} y={startY - 8} textAnchor="middle" fontSize="11" fontWeight="800" fill="#111827">{baseline}</text>

      {points.length > 0 && <line x1={startX} y1={startY} x2={endX} y2={endY} stroke="#60A5FA" strokeWidth="2" opacity={0.6} />}

      {points.slice(0, -1).map((p, i) => {
        const x1 = padding.left + (i + 1) * slotWidth + (slotWidth + barWidth) / 2;
        const x2 = padding.left + (i + 2) * slotWidth + (slotWidth - barWidth) / 2;
        return <line key={`c-${i}`} x1={x1} y1={yScale(p.end)} x2={x2} y2={yScale(p.end)} stroke="#D1D5DB" strokeDasharray="3,3" strokeWidth="1" />;
      })}

      {points.map((p, i) => {
        const x = padding.left + (i + 1) * slotWidth + (slotWidth - barWidth) / 2;
        const y1 = yScale(p.start);
        const y2 = yScale(p.end);
        const top = Math.min(y1, y2);
        const barH = Math.max(Math.abs(y2 - y1), 2);
        const isLast = i === points.length - 1;
        const isZero = p.delta === 0;
        const color = p.delta > 0 ? '#F87171' : p.delta < 0 ? '#34D399' : '#E5E7EB';

        if (isLast && isZero) {
          return (
            <g key={i}>
              <line x1={x} y1={y2} x2={x + barWidth} y2={y2} stroke="#111827" strokeWidth="4" strokeLinecap="round" />
              <text x={x + barWidth / 2} y={y2 - 8} textAnchor="middle" fontSize="11" fontWeight="800" fill="#111827">{p.end}</text>
              <text x={x + barWidth / 2} y={height - padding.bottom + 16} textAnchor="middle" fontSize="10" fill="#9CA3AF">{formatShortDate(dates[i])}</text>
            </g>
          );
        }

        return (
          <g key={i}>
            <rect x={x} y={top} width={barWidth} height={barH} fill={color} rx={3} />
            <text x={x + barWidth / 2} y={top - 16} textAnchor="middle" fontSize="11" fontWeight="500" fill="#6B7280">{p.end}</text>
            {p.delta !== 0 && (
              <text x={x + barWidth / 2} y={p.delta > 0 ? top + barH + 14 : top - 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={p.delta > 0 ? '#DC2626' : '#059669'}>
                {p.delta > 0 ? `+${p.delta}` : p.delta}
              </text>
            )}
            <text x={x + barWidth / 2} y={height - padding.bottom + 16} textAnchor="middle" fontSize="10" fill="#9CA3AF">{formatShortDate(dates[i])}</text>
          </g>
        );
      })}
    </svg>
  );
};

// ====== ОСНОВНОЙ КОМПОНЕНТ ======
export default function IotHoldsPage() {
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const [allHoldVins, setAllHoldVins] = useState([]);
  const [allHoldVinsLoading, setAllHoldVinsLoading] = useState(false);
  const [allHoldVinsError, setAllHoldVinsError] = useState(null);
  const [holdsCountMode, setHoldsCountMode] = useState('vins');

  const [retroData, setRetroData] = useState([]);
  const [uniqueVinsByDate, setUniqueVinsByDate] = useState({});
  const [retroLoading, setRetroLoading] = useState(false);
  const [showRetroModelFilter, setShowRetroModelFilter] = useState(false);
  const [selectedRetroModels, setSelectedRetroModels] = useState([]);
  const [retroDates, setRetroDates] = useState([]);

  const [chartPeriod, setChartPeriod] = useState('all');
  const [chartCount, setChartCount] = useState(3);
  const [chartFromDate, setChartFromDate] = useState('');
  const [chartToDate, setChartToDate] = useState('');
  const [chartModel, setChartModel] = useState('ALL');
  const [trendsData, setTrendsData] = useState({ months: [], weeks: [], days: [], data: [] });

  const [showChart, setShowChart] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryData, setSummaryData] = useState(null);
  const [summaryError, setSummaryError] = useState(null);

  const [showVinModal, setShowVinModal] = useState(false);
  const [vinModalTitle, setVinModalTitle] = useState('');
  const [vinList, setVinList] = useState([]);
  const [vinLoading, setVinLoading] = useState(false);

  const [showModelVinsModal, setShowModelVinsModal] = useState(false);
  const [modelVinsTitle, setModelVinsTitle] = useState('');
  const [modelVinsList, setModelVinsList] = useState([]);
  const [modelVinsLoading, setModelVinsLoading] = useState(false);
  const [modelVinsSort, setModelVinsSort] = useState({ field: null, direction: 'desc' });

  useEffect(() => {
    if (showVinModal || showModelVinsModal) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [showVinModal, showModelVinsModal]);

  const allModels = useMemo(() => {
    const models = [...new Set(rawData.map(d => d.model))].filter(Boolean);
    return models.sort();
  }, [rawData]);

  const holdsVinsByModel = useMemo(() => {
    const map = new Map();
    if (!Array.isArray(allHoldVins)) return map;
    allHoldVins.forEach(item => {
      if (!item.model || !item.vin) return;
      if (isExcludedReason(item.issue_desc)) return;
      if (!map.has(item.model)) map.set(item.model, { allVins: new Set(), aggregated: new Map() });
      const e = map.get(item.model);
      e.allVins.add(item.vin);
      const aggDesc = aggregateReasonIoT(item.issue_desc || 'Без описания') || 'Без описания';
      if (!e.aggregated.has(aggDesc)) e.aggregated.set(aggDesc, new Set());
      e.aggregated.get(aggDesc).add(item.vin);
    });
    return map;
  }, [allHoldVins]);

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      dates.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    }
    return dates;
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setAllHoldVinsLoading(true);
      setAllHoldVinsError(null);
      const [res, vinsRes] = await Promise.all([
        fetch(`${API_BASE}/api/iot-holds`),
        fetch(`${API_BASE}/api/iot-holds-all-vins`)
      ]);
      if (!res.ok) throw new Error('Ошибка загрузки данных');
      setRawData(await res.json());
      if (vinsRes.ok) {
        const vinsJson = await vinsRes.json();
        setAllHoldVins(Array.isArray(vinsJson) ? vinsJson : []);
      } else {
        setAllHoldVins([]);
        setAllHoldVinsError('Не удалось загрузить список VIN для подсчёта уникальных машин');
      }
      setError(null);
      setLastUpdate(new Date());
    } catch (err) {
      setError('Нет данных');
    } finally {
      setLoading(false);
      setAllHoldVinsLoading(false);
    }
  };

  const loadTrends = async () => {
    try {
      const params = new URLSearchParams({ period: chartPeriod });
      if (chartPeriod !== 'all') {
        if (chartCount) params.append('count', chartCount);
        if (chartFromDate && chartToDate) {
          params.append('fromDate', chartFromDate);
          params.append('toDate', chartToDate);
        }
      }
      if (chartModel !== 'ALL') params.append('model', chartModel);
      const res = await fetch(`${API_BASE}/api/iot-holds-history?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setTrendsData(prev => ({ ...prev, ...json }));
      }
    } catch (err) {
      console.warn('Ошибка загрузки графиков истории:', err);
    }
  };

  const loadRetrospective = async () => {
    setRetroLoading(true);
    setSummaryLoading(true);
    setSummaryData(null);
    setSummaryError(null);
    try {
      const dates = generateDates();
      setRetroDates(dates);
      const params = new URLSearchParams();
      if (selectedRetroModels.length > 0 && selectedRetroModels.length < allModels.length) {
        params.append('models', selectedRetroModels.join(','));
      }
      const res = await fetch(`${API_BASE}/api/iot-holds-retrospective?${params.toString()}`);
      if (!res.ok) throw new Error('Ошибка загрузки');
      const json = await res.json();
      if (Array.isArray(json)) {
        setRetroData(json.filter(r => !isExcludedReason(r.issue_desc)));
        setUniqueVinsByDate({});
      } else {
        setRetroData((json.rows || []).filter(r => !isExcludedReason(r.issue_desc)));
        setUniqueVinsByDate(json.uniqueVinsByDate || {});
      }

      const lastDate = dates[dates.length - 1];
      const prevDate = dates[dates.length - 2];
      const todayParams = new URLSearchParams(params.toString()); todayParams.set('date', lastDate);
      const yesterdayParams = new URLSearchParams(params.toString()); yesterdayParams.set('date', prevDate);

      const [todayRes, yesterdayRes] = await Promise.all([
        fetch(`${API_BASE}/api/iot-holds-retrospective-all-vins?${todayParams.toString()}`),
        fetch(`${API_BASE}/api/iot-holds-retrospective-all-vins?${yesterdayParams.toString()}`)
      ]);
      if (!todayRes.ok || !yesterdayRes.ok) {
        throw new Error(`Ошибка API (сегодня: ${todayRes.status}, вчера: ${yesterdayRes.status}). Проверьте сервер.`);
      }
      const todayVins = await todayRes.json();
      const yesterdayVins = await yesterdayRes.json();
      if (!Array.isArray(todayVins) || !Array.isArray(yesterdayVins)) {
        throw new Error('Неверный формат данных от эндпоинта all-vins');
      }

      const todayMap = new Map(todayVins.map(v => [v.vin, v]));
      const yesterdayMap = new Map(yesterdayVins.map(v => [v.vin, v]));
      const addedVins = [];
      const removedVins = [];
      todayMap.forEach((v, vin) => { if (!yesterdayMap.has(vin)) addedVins.push(v); });
      yesterdayMap.forEach((v, vin) => { if (!todayMap.has(vin)) removedVins.push(v); });

      setSummaryData({
        addedVins,
        removedVins,
        currentCount: todayMap.size,
        change: todayMap.size - yesterdayMap.size,
        prevDate,
      });
    } catch (err) {
      setSummaryError(err.message);
      if (err.message.includes('ретроспективы')) {
        setRetroData([]);
        setUniqueVinsByDate({});
      }
    } finally {
      setRetroLoading(false);
      setSummaryLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);
  useEffect(() => { loadRetrospective(); }, [selectedRetroModels]);
  useEffect(() => { loadTrends(); }, [chartPeriod, chartCount, chartFromDate, chartToDate, chartModel]);

  const handleVinClick = async (model, label, date, opts = {}) => {
    const { reason } = opts;
    setVinLoading(true);
    setShowVinModal(true);
    setVinModalTitle(`${model} - ${label} (${formatShortDate(date)})`);
    try {
      const params = new URLSearchParams({ model: String(model).trim(), date });
      if (reason) {
        const rReason = reason.trim();
        const matchingDescs = [...new Set(
          retroData
            .filter(r => String(r.model).trim() === String(model).trim() && aggregateReasonIoT(r.issue_desc).trim() === rReason)
            .map(r => r.issue_desc)
        )];
        if (matchingDescs.length > 0) params.set('issue_descs', JSON.stringify(matchingDescs));
        else params.set('reason', rReason);
      } else {
        params.set('issue_desc', label);
      }
      const res = await fetch(`${API_BASE}/api/iot-holds-retrospective-vins?${params.toString()}`);
      if (!res.ok) throw new Error('Ошибка загрузки VIN');
      setVinList(await res.json());
    } catch (err) {
      setVinList([]);
    } finally {
      setVinLoading(false);
    }
  };

  const fetchModelVins = async (model, reason = null) => {
    setModelVinsTitle(reason ? `${model} — ${reason}` : `Все VIN для модели ${model}`);
    setShowModelVinsModal(true);
    setModelVinsLoading(true);
    setModelVinsList([]);
    setModelVinsSort({ field: null, direction: 'desc' });
    try {
      const params = new URLSearchParams({ model, isAggregated: 'true' });
      if (reason) params.append('reason', reason);
      const res = await fetch(`${API_BASE}/api/iot-holds-current-vins?${params.toString()}`);
      if (!res.ok) throw new Error('Ошибка загрузки VIN');
      setModelVinsList(await res.json());
    } catch (err) {
      console.error(err);
    } finally {
      setModelVinsLoading(false);
    }
  };

  const handleSortModelVins = (field) => {
    setModelVinsSort(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const sortedModelVins = useMemo(() => {
    const base = modelVinsList.filter(item => !isExcludedReason(item.reasons));
    if (!modelVinsSort.field) return base;
    return [...base].sort((a, b) => {
      const valA = a[modelVinsSort.field] ?? -1;
      const valB = b[modelVinsSort.field] ?? -1;
      if (valA < valB) return modelVinsSort.direction === 'asc' ? -1 : 1;
      if (valA > valB) return modelVinsSort.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [modelVinsList, modelVinsSort]);

  const exportModelVinsToExcel = () => {
    if (!sortedModelVins.length) return;
    const exportData = sortedModelVins.map((item, idx) => ({
      '№': idx + 1,
      'VIN': item.vin,
      'Модель': item.model,
      'Причина холда': item.reasons,
      'Цвет': item.color,
      'Материал-код': item.material_code,
      'Дата Холда': formatDate(item.hold_date),
      'Адрес на СГП': item.location,
      'Дней в холде': item.days_to_hold
    }));
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'VIN по модели');
    ws['!cols'] = [{ wch: 6 }, { wch: 22 }, { wch: 14 }, { wch: 40 }, { wch: 10 }, { wch: 16 }, { wch: 18 }, { wch: 20 }, { wch: 12 }];
    const safeTitle = modelVinsTitle.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_');
    XLSX.writeFile(wb, `IoT_VIN_${safeTitle}.xlsx`);
  };

  const filteredData = useMemo(() => {
    const plannedDate = getPlannedDate();
    return rawData
      .filter(d => !isExcludedReason(d.issue_desc))
      .map(d => ({ ...d, planned_date: plannedDate }))
      .sort((a, b) => b.quantity - a.quantity);
  }, [rawData]);

  const filteredDataAggregated = useMemo(() => {
    const map = new Map();
    filteredData.forEach((row) => {
      const reason = aggregateReasonIoT(row.issue_desc);
      const key = `${row.model}_|_${reason}`;
      if (!map.has(key)) map.set(key, {
        model: row.model,
        issue_desc: reason,
        quantity: 0,
        hold_date: row.hold_date,
        days_waiting: row.days_waiting,
        responsible: '',
        planned_date: row.planned_date,
        status: row.status || 'В процессе'
      });
      const item = map.get(key);
      item.quantity += row.quantity || 0;
      if (row.hold_date) {
        const cur = item.hold_date ? new Date(item.hold_date) : null;
        if (!cur || new Date(row.hold_date) < cur) item.hold_date = row.hold_date;
      }
    });
    const arr = Array.from(map.values());
    arr.forEach(item => {
      if (item.hold_date) {
        item.days_waiting = Math.max(0, Math.floor((Date.now() - new Date(item.hold_date).getTime()) / (1000 * 60 * 60 * 24)));
      }
    });
    return arr.sort((a, b) => b.quantity - a.quantity);
  }, [filteredData]);

  const retroDataAggregated = useMemo(() => {
    if (!retroData.length || !retroDates.length) return [];
    const map = new Map();
    retroData.forEach((row) => {
      const reason = aggregateReasonIoT(row.issue_desc);
      const key = `${row.model}_|_${reason}`;
      if (!map.has(key)) map.set(key, { model: row.model, issue_desc: reason });
      const item = map.get(key);
      retroDates.forEach(date => {
        if (row[date]) item[date] = (item[date] || 0) + row[date];
      });
    });
    const arr = Array.from(map.values());
    const lastDate = retroDates[retroDates.length - 1];
    return arr.sort((a, b) => (b[lastDate] || 0) - (a[lastDate] || 0));
  }, [retroData, retroDates]);

  const dailyChange = useMemo(() => {
    if (!retroDates.length || !Object.keys(uniqueVinsByDate).length) return {};
    const first = new Date(retroDates[0]);
    first.setDate(first.getDate() - 1);
    const beforeKey = `${first.getFullYear()}-${String(first.getMonth() + 1).padStart(2, '0')}-${String(first.getDate()).padStart(2, '0')}`;
    const result = {};
    let prev = uniqueVinsByDate[beforeKey] || 0;
    retroDates.forEach(date => {
      const cur = uniqueVinsByDate[date] || 0;
      result[date] = cur - prev;
      prev = cur;
    });
    return result;
  }, [retroDates, uniqueVinsByDate]);

  const baselineUniqueVins = useMemo(() => {
    if (!retroDates.length || !Object.keys(uniqueVinsByDate).length) return 0;
    const first = new Date(retroDates[0]);
    first.setDate(first.getDate() - 1);
    return uniqueVinsByDate[`${first.getFullYear()}-${String(first.getMonth() + 1).padStart(2, '0')}-${String(first.getDate()).padStart(2, '0')}`] || 0;
  }, [retroDates, uniqueVinsByDate]);

  const daysDataToRender = (trendsData.days && trendsData.days.length > 0)
    ? trendsData.days
    : retroDates.map(date => ({ label: formatShortDate(date), count: uniqueVinsByDate[date] || 0 }));

  const handleRetroModelToggle = (model) => {
    setSelectedRetroModels(prev => prev.includes(model) ? prev.filter(m => m !== model) : [...prev, model]);
  };

  const handlePeriodChange = (newPeriod) => {
    setChartPeriod(newPeriod);
    if (newPeriod === 'all') {
      setChartFromDate('');
      setChartToDate('');
      setChartCount(3);
    } else {
      const defaults = { year: 2, month: 3, week: 4, day: 14 };
      setChartCount(defaults[newPeriod] || 3);
    }
  };

  const handleExportRetrospective = async () => {
    const data = retroDataAggregated;
    if (!data.length || !retroDates.length) return;
    const exportData = [];
    const reasonsRow = { 'Модель': 'К-во причин холдов', 'Описание': '' };
    retroDates.forEach(date => {
      reasonsRow[formatShortDate(date)] = data.reduce((sum, row) => sum + (row[date] || 0), 0) || '';
    });
    exportData.push(reasonsRow);
    const carsRow = { 'Модель': 'К-во захолдированных машин', 'Описание': '' };
    retroDates.forEach(date => {
      carsRow[formatShortDate(date)] = uniqueVinsByDate[date] || '';
    });
    exportData.push(carsRow);
    const deltaRow = { 'Модель': 'Изменение к прошлому дню, шт.', 'Описание': '' };
    retroDates.forEach(date => {
      deltaRow[formatShortDate(date)] = dailyChange[date] || 0;
    });
    exportData.push(deltaRow);
    data.forEach(row => {
      const dataRow = { 'Модель': row.model, 'Описание': row.issue_desc };
      retroDates.forEach(date => {
        dataRow[formatShortDate(date)] = row[date] || '';
      });
      exportData.push(dataRow);
    });
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Агрегированная ретроспектива');
    ws['!cols'] = [{ wch: 28 }, { wch: 60 }, ...retroDates.map(() => ({ wch: 8 }))];
    try {
      const lastDate = retroDates[retroDates.length - 1];
      const params = new URLSearchParams({ date: lastDate });
      if (selectedRetroModels.length > 0 && selectedRetroModels.length < allModels.length) {
        params.set('models', selectedRetroModels.join(','));
      }
      const res = await fetch(`${API_BASE}/api/iot-holds-retrospective-all-vins?${params.toString()}`);
      if (res.ok) {
        const vins = await res.json();
        const vinsSheetData = vins.map((r, i) => ({
          '№': i + 1,
          'VIN': r.vin,
          'Модель': r.model,
          'Причина холда': aggregateReasonIoT(r.issue_desc),
          'Текущее расположение': r.location || '',
        }));
        const ws2 = XLSX.utils.json_to_sheet(vinsSheetData);
        ws2['!cols'] = [{ wch: 6 }, { wch: 22 }, { wch: 14 }, { wch: 60 }, { wch: 24 }];
        XLSX.utils.book_append_sheet(wb, ws2, 'VIN и причины холдов');
      }
    } catch (err) {
      console.error('Ошибка выгрузки VIN во второй лист:', err);
    }
    const now = new Date();
    XLSX.writeFile(
      wb,
      `IoT_Ретроспектива_холдов_${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}.xlsx`
    );
  };

  const currentRetroData = retroDataAggregated;
  const footerCellStyle = { ...tdStyle, fontWeight: 800, fontSize: 10, whiteSpace: 'nowrap' };

  const renderTrendChart = (title, data, color) => (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      padding: 16,
      border: '1px solid #E5E7EB',
      boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0,
      height: 290,
      overflow: 'hidden',
    }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', margin: '0 0 12px 0', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {title}
      </h3>
      <div style={{ height: 220, minHeight: 220 }}>
        {data && data.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="label" tick={{ fontSize: 10 }} interval={0} height={28} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: '#F9FAFB' }} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="count" fill={color} radius={[4, 4, 0, 0]} barSize={20}>
                <LabelList dataKey="count" position="top" style={{ fontSize: 10, fontWeight: 700, fill: '#374151' }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', fontSize: 13 }}>Нет данных</div>
        )}
      </div>
    </div>
  );

  if (loading && rawData.length === 0) {
    return <div style={containerStyle}><div style={loadingStyle}>Загрузка данных...</div></div>;
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>🚗 Holds IoT</h1>
        <div style={headerButtonsStyle}>
          {lastUpdate && <span style={lastUpdateStyle}>Обновлено: {lastUpdate.toLocaleTimeString('ru-RU')}</span>}
          <button style={refreshButtonStyle} onClick={() => { fetchData(); loadRetrospective(); loadTrends(); }} disabled={loading}>
            {loading ? '⏳ Загрузка...' : '🔄 Обновить'}
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 20, boxShadow: '0 4px 12px rgba(0,0,0,0.04)', border: '1px solid #F0F0F5' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#4B5563' }}>Период:</span>
            <button onClick={() => handlePeriodChange('all')} style={tabStyle(chartPeriod === 'all')}>Все</button>
            <button onClick={() => handlePeriodChange('year')} style={tabStyle(chartPeriod === 'year')}>Год</button>
            <button onClick={() => handlePeriodChange('month')} style={tabStyle(chartPeriod === 'month')}>Месяц</button>
            <button onClick={() => handlePeriodChange('week')} style={tabStyle(chartPeriod === 'week')}>Неделя</button>
            <button onClick={() => handlePeriodChange('day')} style={tabStyle(chartPeriod === 'day')}>День</button>
          </div>

          {chartPeriod !== 'all' && (
            <>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#4B5563' }}>
                Кол-во: <input type="number" min="1" max="50" value={chartCount} onChange={(e) => setChartCount(parseInt(e.target.value, 10) || 1)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #D1D5DB', width: 80 }} />
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#4B5563' }}>От:</span>
                <input type="date" value={chartFromDate} onChange={(e) => setChartFromDate(e.target.value)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #D1D5DB' }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: '#4B5563' }}>По:</span>
                <input type="date" value={chartToDate} onChange={(e) => setChartToDate(e.target.value)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #D1D5DB' }} />
              </div>
            </>
          )}

          <label style={{ fontSize: 14, color: '#4B5563', display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>
            Модель:
            <select value={chartModel} onChange={e => setChartModel(e.target.value)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #D1D5DB' }}>
              <option value="ALL">Все</option>
              {allModels.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </label>
        </div>
      </div>

      {chartPeriod === 'all' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 0.9fr) minmax(0, 2.3fr)', gap: 16, marginBottom: 20, alignItems: 'start' }}>
          {renderTrendChart('📅 3 месяца', trendsData.months, '#60A5FA')}
          {renderTrendChart('📆 4 недели', trendsData.weeks, '#34D399')}
          {renderTrendChart('📊 14 дней', daysDataToRender, '#FBBF24')}
        </div>
      ) : (
        <div style={{ marginBottom: 20 }}>
          {renderTrendChart(`📊 Выбранный период (${chartPeriod === 'year' ? 'Год' : chartPeriod === 'month' ? 'Месяц' : chartPeriod === 'week' ? 'Неделя' : 'День'})`, trendsData.data, '#FBBF24')}
        </div>
      )}

      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1F2937', margin: 0 }}>📈 Ретроспектива причин холдов (14 дней)</h2>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <button style={exportButtonStyle} onClick={handleExportRetrospective}>📥 Экспорт таблицы</button>
            <button style={{ ...buttonStyle, background: showRetroModelFilter ? '#1E40AF' : '#2563EB' }} onClick={() => setShowRetroModelFilter(!showRetroModelFilter)}>
              {showRetroModelFilter ? 'Скрыть фильтр' : '🔍 Модели'}
            </button>
            <button style={refreshButtonStyle} onClick={loadRetrospective} disabled={retroLoading}>
              {retroLoading ? '⏳ Загрузка...' : '🔄 Обновить'}
            </button>
          </div>
        </div>

        {showRetroModelFilter && (
          <div style={filterContainerStyle}>
            {allModels.map(model => (
              <label key={model} style={{
                ...filterCheckboxStyle,
                backgroundColor: selectedRetroModels.includes(model) ? '#EEF2FF' : '#FFFFFF',
                border: selectedRetroModels.includes(model) ? '1px solid #2563EB' : '1px solid #E5E7EB'
              }}>
                <input type="checkbox" checked={selectedRetroModels.includes(model)} onChange={() => handleRetroModelToggle(model)} /> {model}
              </label>
            ))}
          </div>
        )}

        {!retroLoading && currentRetroData.length > 0 && retroDates.length > 0 ? (
          <>
            <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 400px)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, tableLayout: 'fixed' }}>
                <thead>
                  <tr>
                    <th style={{ ...thStyle, width: '12%', fontSize: 10, position: 'sticky', top: 0, zIndex: 30 }}>Модель</th>
                    <th style={{ ...thStyle, width: '25%', fontSize: 10, position: 'sticky', top: 0, zIndex: 30 }}>Описание</th>
                    {retroDates.map(date => (
                      <th key={date} style={{ ...thStyle, textAlign: 'center', width: '4.5%', fontSize: 9, padding: '6px 2px', position: 'sticky', top: 0, zIndex: 30 }}>
                        {formatShortDate(date)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentRetroData.map((row, idx) => (
                    <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#F9FAFB' }}>
                      <td style={{ ...tdStyle, fontWeight: 700, fontSize: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.model}</td>
                      <td style={{ ...tdStyle, fontSize: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={row.issue_desc}>{row.issue_desc}</td>
                      {retroDates.map(date => {
                        const val = row[date];
                        return (
                          <td
                            key={date}
                            style={{
                              ...tdStyle,
                              textAlign: 'center',
                              fontWeight: 700,
                              fontSize: 10,
                              padding: '6px 2px',
                              backgroundColor: val > 0 ? '#FEF3C7' : idx % 2 === 0 ? '#FFFFFF' : '#F9FAFB',
                              color: val > 0 ? '#92400E' : '#D1D5DB',
                              cursor: val > 0 ? 'pointer' : 'default',
                            }}
                            onClick={() => { if (val > 0) handleVinClick(row.model, row.issue_desc, date, { reason: row.issue_desc }); }}
                            title={val > 0 ? 'Нажмите для просмотра VIN' : ''}
                          >
                            {val || ''}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot style={{ position: 'sticky', bottom: 0, zIndex: 10, boxShadow: '0 -4px 6px -2px rgba(0,0,0,0.05)' }}>
                  <tr>
                    <td style={{ ...footerCellStyle, backgroundColor: '#F9FAFB', borderTop: '2px solid #E5E7EB', borderBottom: 'none' }}>К-во причин холдов</td>
                    <td style={{ ...tdStyle, backgroundColor: '#F9FAFB', borderTop: '2px solid #E5E7EB', borderBottom: 'none' }} />
                    {retroDates.map(date => {
                      const daySum = currentRetroData.reduce((sum, row) => sum + (row[date] || 0), 0);
                      return <td key={date} style={{ ...footerCellStyle, backgroundColor: '#F9FAFB', borderTop: '2px solid #E5E7EB', borderBottom: 'none', textAlign: 'center' }}>{daySum > 0 ? daySum : ''}</td>;
                    })}
                  </tr>
                  <tr>
                    <td style={{ ...footerCellStyle, backgroundColor: '#EFF6FF', borderBottom: 'none' }}>К-во захолдированных машин</td>
                    <td style={{ ...tdStyle, backgroundColor: '#EFF6FF', borderBottom: 'none' }} />
                    {retroDates.map(date => <td key={date} style={{ ...footerCellStyle, backgroundColor: '#EFF6FF', borderBottom: 'none', textAlign: 'center', color: '#1D4ED8' }}>{uniqueVinsByDate[date] || ''}</td>)}
                  </tr>
                  <tr>
                    <td style={{ ...footerCellStyle, backgroundColor: '#FFFFFF', borderBottom: 'none' }}>Изменение к прошлому дню, шт.</td>
                    <td style={{ ...tdStyle, backgroundColor: '#FFFFFF', borderBottom: 'none' }} />
                    {retroDates.map(date => {
                      const v = dailyChange[date] || 0;
                      return <td key={date} style={{ ...footerCellStyle, backgroundColor: '#FFFFFF', borderBottom: 'none', textAlign: 'center', color: v > 0 ? '#EF4444' : v < 0 ? '#10B981' : '#6B7280' }}>{v > 0 ? `+${v}` : v}</td>;
                    })}
                  </tr>
                </tfoot>
              </table>
            </div>

            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid #E5E7EB' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: '#1F2937', margin: 0 }}>
                  📊 Изменение количества захолдированных машин по дням <span style={{ fontSize: 12, fontWeight: 500, color: '#6B7280', marginLeft: 12 }}>(красный — рост, зелёный — снижение)</span>
                </h3>
                <button onClick={() => setShowChart(!showChart)} style={{ ...buttonStyle, background: '#9CA3AF', padding: '6px 12px', fontSize: 12 }}>
                  {showChart ? 'Скрыть график' : 'Показать график'}
                </button>
              </div>
              {showChart && <DailyChangeChart dates={retroDates} values={retroDates.map(d => dailyChange[d] || 0)} baseline={baselineUniqueVins} />}
            </div>

            <div style={{ marginTop: 24, padding: 20, backgroundColor: '#F9FAFB', borderRadius: 12, border: '1px solid #E5E7EB', fontSize: 14, lineHeight: 1.6, color: '#1F2937' }}>
              {summaryLoading ? (
                <div style={{ color: '#6B7280', fontStyle: 'italic' }}>Формирование отчета...</div>
              ) : summaryError ? (
                <div style={{ color: '#DC2626', fontSize: 13, fontWeight: 500 }}>⚠️ {summaryError}</div>
              ) : summaryData ? (
                <>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Отчет по заблокированным автомобилям IoT, состояние на {new Date().toLocaleTimeString('ru-RU')}.</div>
                  <ul style={{ paddingLeft: 20, margin: 0 }}>
                    <li>Количество авто на hold – <span style={{ fontWeight: 700 }}>{summaryData.currentCount}</span> {pluralize(summaryData.currentCount, 'шт', 'шт', 'шт')}.</li>
                    <li>
                      Изменения по сравнению с <span style={{ fontWeight: 600 }}>{formatDate(summaryData.prevDate)}</span>:
                      <ul style={{ paddingLeft: 20, marginTop: 6, marginBottom: 6 }}>
                        <li>
                          Количество заблокированных автомобилей {summaryData.change > 0 ? <span style={{ color: '#EF4444', fontWeight: 700 }}>увеличилось</span> : summaryData.change < 0 ? <span style={{ color: '#10B981', fontWeight: 700 }}>уменьшилось</span> : 'не изменилось'}{' '}
                          {summaryData.change !== 0 && <>на <span style={{ fontWeight: 700 }}>{Math.abs(summaryData.change)}</span> {pluralize(Math.abs(summaryData.change), 'шт', 'шт', 'шт')}</>}
                        </li>
                        <li>Добавлено на холд <span style={{ fontWeight: 700 }}>{summaryData.addedVins.length}</span> авто: {formatVinsGroup(summaryData.addedVins)}</li>
                        <li>Снято с холда <span style={{ fontWeight: 700 }}>{summaryData.removedVins.length}</span> авто: {formatVinsGroup(summaryData.removedVins)}</li>
                      </ul>
                    </li>
                  </ul>
                </>
              ) : (
                <div style={{ color: '#6B7280', fontStyle: 'italic' }}>Нет данных для формирования отчета.</div>
              )}
            </div>
          </>
        ) : (
          !retroLoading && <p style={{ color: '#6B7280', textAlign: 'center', padding: 40 }}>Нажмите «Обновить» для загрузки данных</p>
        )}
      </div>

      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 8 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1F2937', margin: 0 }}>📊 Холды по моделям</h2>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>
              {holdsCountMode === 'vins'
                ? 'Уникальные заблокированные машины (активные холды по всему заводу, не только In stock)'
                : 'Сумма по причинам/ответственным (один VIN с несколькими причинами учитывается несколько раз)'}
            </div>
          </div>
          <div style={{ display: 'inline-flex', background: '#F3F4F6', borderRadius: 10, padding: 3, border: '1px solid #E5E7EB' }}>
            <button
              onClick={() => setHoldsCountMode('vins')}
              style={{
                padding: '6px 14px', borderRadius: 8, border: 'none', fontWeight: 700, fontSize: 12, cursor: 'pointer',
                background: holdsCountMode === 'vins' ? '#2563EB' : 'transparent',
                color: holdsCountMode === 'vins' ? '#FFFFFF' : '#4B5563',
                boxShadow: holdsCountMode === 'vins' ? '0 2px 6px rgba(37,99,235,0.25)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              🚗 шт. VIN
            </button>
            <button
              onClick={() => setHoldsCountMode('reasons')}
              style={{
                padding: '6px 14px', borderRadius: 8, border: 'none', fontWeight: 700, fontSize: 12, cursor: 'pointer',
                background: holdsCountMode === 'reasons' ? '#2563EB' : 'transparent',
                color: holdsCountMode === 'reasons' ? '#FFFFFF' : '#4B5563',
                boxShadow: holdsCountMode === 'reasons' ? '0 2px 6px rgba(37,99,235,0.25)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              📋 шт. Причин блокировок
            </button>
          </div>
        </div>

        {allHoldVinsError && (
          <div style={{ padding: '8px 12px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, color: '#991B1B', fontSize: 12, marginBottom: 12 }}>
            ⚠️ {allHoldVinsError}. Показаны данные по причинам.
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20, marginTop: 12 }}>
          {allModels.map(modelFilter => {
            const filtered = filteredDataAggregated.filter(d => d.model === modelFilter).sort((a, b) => b.quantity - a.quantity);
            const vinsStats = holdsVinsByModel.get(modelFilter);
            const uniqueVinsCount = vinsStats?.allVins.size || 0;
            const reasonsTotalCount = filtered.reduce((sum, d) => sum + (d.quantity || 0), 0);
            if (filtered.length === 0 && uniqueVinsCount === 0) return null;

            let rowsToRender = [];
            if (holdsCountMode === 'vins') {
              const reasonMap = vinsStats?.aggregated;
              if (reasonMap && reasonMap.size > 0) {
                rowsToRender = Array.from(reasonMap.entries()).map(([issue_desc, vinSet]) => {
                  const reasonsQty = filtered
                    .filter(d => aggregateReasonIoT(d.issue_desc) === issue_desc)
                    .reduce((sum, d) => sum + (d.quantity || 0), 0);
                  return { issue_desc, unique_vins: vinSet.size, reasons_qty: reasonsQty };
                }).sort((a, b) => b.unique_vins - a.unique_vins);
              } else {
                rowsToRender = filtered.map(row => ({ ...row, unique_vins: 0, reasons_qty: row.quantity }));
              }
            } else {
              rowsToRender = filtered.map(row => {
                const uv = vinsStats ? (vinsStats.aggregated.get(aggregateReasonIoT(row.issue_desc))?.size || 0) : 0;
                return { ...row, unique_vins: uv, reasons_qty: row.quantity };
              });
            }

            return (
              <div key={modelFilter} style={{ backgroundColor: '#FAFBFC', borderRadius: 12, padding: 16, border: '1px solid #E5E7EB', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>
                <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700, color: '#1F2937', borderBottom: '2px solid #2563EB', paddingBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ background: '#2563EB', color: 'white', borderRadius: 8, padding: '2px 12px', fontSize: 14 }}>{modelFilter}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    {holdsCountMode === 'vins' ? (
                      <>
                        <span style={{ fontSize: 11, fontWeight: 600, color: '#6B7280', background: '#EEF2FF', padding: '2px 8px', borderRadius: 6 }} title="Сумма по причинам/ответственным">Σ причин: {reasonsTotalCount}</span>
                        <span style={{ fontSize: 15, fontWeight: 800, color: '#2563EB', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => fetchModelVins(modelFilter, null)} title="Уникальные VIN в активных холдах">VIN: {allHoldVinsLoading ? '…' : uniqueVinsCount}</span>
                      </>
                    ) : (
                      <>
                        <span style={{ fontSize: 11, fontWeight: 600, color: '#065F46', background: '#ECFDF5', padding: '2px 8px', borderRadius: 6 }} title="Уникальные VIN в активных холдах">Уник. VIN: {allHoldVinsLoading ? '…' : uniqueVinsCount}</span>
                        <span style={{ fontSize: 15, fontWeight: 800, color: '#2563EB', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => fetchModelVins(modelFilter, null)} title="Нажмите, чтобы посмотреть все VIN по модели">{reasonsTotalCount}</span>
                      </>
                    )}
                  </span>
                </h3>

                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ backgroundColor: '#F3F4F6' }}>
                      <th style={{ padding: '6px', textAlign: 'left', borderBottom: '2px solid #D1D5DB', fontWeight: 600 }}>Описание</th>
                      <th style={{ padding: '6px', textAlign: 'center', borderBottom: '2px solid #D1D5DB', fontWeight: 600 }}>
                        {holdsCountMode === 'vins' ? 'Уник. VIN' : 'Кол-во причин'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rowsToRender.map((row, idx) => {
                      const mainVal = holdsCountMode === 'vins' ? row.unique_vins : row.reasons_qty;
                      const secondaryVal = holdsCountMode === 'vins' ? row.reasons_qty : row.unique_vins;
                      const showSecondary = secondaryVal > 0 && secondaryVal !== mainVal;
                      return (
                        <tr
                          key={idx}
                          style={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#F9FAFB', cursor: 'pointer', transition: 'background-color 0.2s' }}
                          onClick={() => fetchModelVins(modelFilter, row.issue_desc)}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? '#FFFFFF' : '#F9FAFB'}
                          title="Нажмите, чтобы посмотреть VIN"
                        >
                          <td style={{ padding: '6px', borderBottom: '1px solid #E5E7EB' }}>{row.issue_desc}</td>
                          <td style={{ padding: '6px', textAlign: 'center', borderBottom: '1px solid #E5E7EB', fontWeight: 700 }}>
                            {allHoldVinsLoading && holdsCountMode === 'vins' ? '…' : mainVal}
                            {showSecondary && (
                              <span style={{ marginLeft: 6, fontSize: 10, fontWeight: 500, color: '#6B7280' }}>
                                ({holdsCountMode === 'vins' ? `Σ: ${secondaryVal}` : `VIN: ${secondaryVal}`})
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      </div>

      {showVinModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, maxWidth: 600, width: '90%', maxHeight: '80vh', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1F2937' }}>VIN номера</h3>
              <button onClick={() => setShowVinModal(false)} style={{ border: 'none', background: 'none', fontSize: 24, cursor: 'pointer', color: '#6B7280', padding: '0 4px' }}>×</button>
            </div>
            <div style={{ fontSize: 14, color: '#4B5563', marginBottom: 16, wordBreak: 'break-word' }}>{vinModalTitle}</div>
            {vinLoading ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#6B7280' }}>Загрузка VIN...</div>
            ) : vinList.length > 0 ? (
              <div style={{ overflowY: 'auto', flex: 1 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr>
                      <th style={{ ...thStyle, textAlign: 'center' }}>№</th>
                      <th style={{ ...thStyle, textAlign: 'center' }}>VIN</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vinList.map((vin, idx) => (
                      <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#F9FAFB' }}>
                        <td style={{ ...tdStyle, textAlign: 'center', width: 50 }}>{idx + 1}</td>
                        <td style={{ ...tdStyle, textAlign: 'center', fontWeight: 600, letterSpacing: '0.5px' }}>{vin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: 40, color: '#6B7280' }}>Нет данных</div>
            )}
          </div>
        </div>
      )}

      {showModelVinsModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, maxWidth: 1000, width: '95%', maxHeight: '85vh', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1F2937' }}>VIN номера</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button onClick={exportModelVinsToExcel} style={{ ...buttonStyle, background: '#10B981', padding: '6px 16px', fontSize: 13 }}>📥 Экспорт в Excel</button>
                <button onClick={() => setShowModelVinsModal(false)} style={{ border: 'none', background: 'none', fontSize: 24, cursor: 'pointer', color: '#6B7280', padding: '0 4px' }}>×</button>
              </div>
            </div>
            <div style={{ fontSize: 14, color: '#4B5563', marginBottom: 16, wordBreak: 'break-word' }}>{modelVinsTitle}</div>

            {modelVinsLoading ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#6B7280' }}>Загрузка VIN...</div>
            ) : sortedModelVins.length > 0 ? (
              <div style={{ overflowY: 'auto', flex: 1 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr>
                      <th style={{ ...thStyle, textAlign: 'left' }}>VIN</th>
                      <th style={{ ...thStyle, textAlign: 'left' }}>Модель</th>
                      <th style={{ ...thStyle, textAlign: 'left' }}>Причина холда</th>
                      <th style={{ ...thStyle, textAlign: 'left' }}>Цвет</th>
                      <th style={{ ...thStyle, textAlign: 'left' }}>Материал-код</th>
                      <th style={{ ...thStyle, textAlign: 'left' }}>Дата Холда</th>
                      <th style={{ ...thStyle, textAlign: 'left' }}>Адрес на СГП</th>
                      <th style={{ ...thStyle, textAlign: 'center', cursor: 'pointer', userSelect: 'none' }} onClick={() => handleSortModelVins('days_to_hold')}>
                        Дней в холде {modelVinsSort.field === 'days_to_hold' ? (modelVinsSort.direction === 'asc' ? '⬆️' : '⬇️') : '↕️'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedModelVins.map((item, idx) => (
                      <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#F9FAFB' }}>
                        <td style={{ ...tdStyle, fontWeight: 600, letterSpacing: '0.5px' }}>{item.vin}</td>
                        <td style={tdStyle}>{item.model}</td>
                        <td style={{ ...tdStyle, maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.reasons}>{item.reasons}</td>
                        <td style={tdStyle}>{item.color}</td>
                        <td style={tdStyle}>{item.material_code}</td>
                        <td style={tdStyle}>{formatDate(item.hold_date)}</td>
                        <td style={tdStyle}>{item.location}</td>
                        <td style={{ ...tdStyle, textAlign: 'center', fontWeight: 600, color: item.days_to_hold > 30 ? '#DC2626' : '#374151' }}>{item.days_to_hold ?? '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: 40, color: '#6B7280' }}>Нет данных</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
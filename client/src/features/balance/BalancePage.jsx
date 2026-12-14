import React, { useEffect, useMemo, useRef, useState } from 'react';
import './BalancePage.css';

const names = ['Полезная работа', 'Распаковка', 'Перемещения', 'Ожидания'];
const fills = ['#00b050', '#4472c4', '#ffff00', '#ff0000'];
const models = ['J6', 'J7', 'J8', 'A8', 'MX'];
const colors = ['#7030a0', '#009cb5', '#ed7d31', '#202020', '#b60099'];
const shapes = ['●', '▲', '■', '◆', '★'];
const fmt = x => (x == null ? '—' : x.toLocaleString('ru-RU', { maximumFractionDigits: 1 }));

function SampleInput({ value, onChange, label }) {
  const [text, setText] = useState(String(value ?? ''));
  useEffect(() => setText(String(value ?? '')), [value]);
  const allow = t => /^\d*(?:[.,]\d*)?$/.test(t);
  return (
    <input
      aria-label={label}
      inputMode="decimal"
      title="Только число, разделитель — точка или запятая"
      value={text}
      onChange={e => {
        const t = e.target.value
          .replace(/[^\d.,]/g, '')
          .replace(/(.)[.,]/g, '$1.')
          .replace(/^,/, '.');
        if (!allow(t)) return;
        setText(t);
        const n = t.trim() === '' ? null : +t.replace(',', '.');
        onChange(Number.isFinite(n) ? n : null);
      }}
      onBlur={() => {
        const t = text.trim().replace(',', '.');
        onChange(t === '' ? null : Number.isFinite(+t) ? +t : t);
      }}
    />
  );
}

function measure(row) {
  const values = row.v.filter(Number.isFinite);
  const sum = values.reduce((a, b) => a + b, 0);
  return { sum, count: values.length, avg: sum / (row.div || values.length || 1) };
}

const cardLabel = x =>
  (x.title ? x.title + ' · ' : '') +
  x.station +
  ' / ' +
  (x.model || 'Не указана') +
  (x.enabled ? '' : ' (исключена)');

function CardPicker({ cards, value, onSelect }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const box = React.useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = e => {
      if (!box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  const norm = s => s.toLowerCase().replace(/ё/g, 'е');
  const tokens = norm(q.trim()).split(/\s+/).filter(Boolean);
  const list = cards.filter(x => tokens.every(t => norm(cardLabel(x)).includes(t)));
  const current = cards.find(x => x.id === value);
  return (
    <div ref={box} className="bal-combo">
      <input
        role="combobox"
        aria-expanded={open}
        aria-label="Поиск карты по рабочему месту или модели"
        placeholder={current ? cardLabel(current) : 'Найти карту…'}
        value={q}
        onFocus={() => setOpen(true)}
        onChange={e => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onKeyDown={e => {
          if (e.key === 'Escape') {
            setQ('');
            setOpen(false);
          }
        }}
      />
      {open && (
        <ul role="listbox">
          {list.map(x => (
            <li
              key={x.id}
              role="option"
              aria-selected={x.id === value}
              className={x.id === value ? 'bal-active' : ''}
              onMouseDown={e => {
                e.preventDefault();
                onSelect(x.id);
                setQ('');
                setOpen(false);
              }}
            >
              {cardLabel(x)}
            </li>
          ))}
          {!list.length && <li className="bal-empty">Ничего не найдено</li>}
        </ul>
      )}
    </div>
  );
}

function PromptModal({
  title,
  description,
  label,
  initialValue = '',
  confirmText = 'Сохранить',
  cancelText = 'Отмена',
  danger = false,
  required = true,
  maxLength = 80,
  placeholder = '',
  validate,
  onConfirm,
  onCancel,
}) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onCancel]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (required && !trimmed) {
      setError('Заполните поле');
      return;
    }
    if (validate) {
      const msg = validate(trimmed);
      if (msg) {
        setError(msg);
        return;
      }
    }
    onConfirm(trimmed);
  }

  return (
    <div
      className="bal-modal-backdrop"
      role="presentation"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="bal-modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="bal-modal-head">
          <h3>{title}</h3>
          <button type="button" className="bal-modal-close" aria-label="Закрыть" onClick={onCancel}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {description && <p className="bal-modal-desc">{description}</p>}
          {label && (
            <label className="bal-field bal-modal-field">
              <span>{label}</span>
              <input
                ref={inputRef}
                maxLength={maxLength}
                placeholder={placeholder}
                value={value}
                onChange={e => {
                  setValue(e.target.value);
                  if (error) setError('');
                }}
              />
            </label>
          )}
          {error && <div className="bal-modal-error" role="alert">{error}</div>}
          <div className="bal-modal-actions">
            <button type="button" onClick={onCancel}>
              {cancelText}
            </button>
            <button type="submit" className={danger ? 'bal-danger-btn' : 'bal-primary'} disabled={required && !value.trim()}>
              {confirmText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CardResults({ rows }) {
  const values = [0, 0, 0, 0];
  for (const row of rows) values[row.cat] += measure(row).avg;
  return (
    <section className="bal-results">
      <h2>Итоги карты</h2>
      <dl>
        {[1, 2, 3, 0].map(i => (
          <div key={i} style={{ borderTopColor: fills[i] }}>
            <dt>{names[i]}</dt>
            <dd>{fmt(values[i])} с</dd>
          </div>
        ))}
        <div>
          <dt>Общее время цикла</dt>
          <dd>{fmt(values.reduce((a, b) => a + b, 0))} с</dd>
        </div>
      </dl>
    </section>
  );
}

function Summary({ cards }) {
  const [filter, setFilter] = useState('*');
  const groups = new Map();
  const totals = new Map();
  for (const card of cards) {
    if (!card.enabled) continue;
    const values = [0, 0, 0, 0];
    let count = 0;
    for (const row of card.rows) {
      const m = measure(row);
      count += m.count;
      values[row.cat] += m.avg;
    }
    if (!count && !card.configured) continue;
    const sum = values.reduce((a, b) => a + b, 0);
    const model = card.model || 'Не указана';
    if (count) {
      const t = totals.get(model) || [0, 0, 0];
      t[0] += values[0];
      t[1] += sum - values[0];
      t[2]++;
      totals.set(model, t);
    }
    if (filter !== '*' && model !== filter) continue;
    if (!groups.has(card.station)) groups.set(card.station, []);
    groups.get(card.station).push({ card, values, count, sum, model });
  }
  const slots = [];
  for (const [station, items] of groups) {
    if (slots.length) slots.push(null);
    items.sort((a, b) => models.indexOf(a.model) - models.indexOf(b.model));
    slots.push(...items.map(x => ({ ...x, station })));
  }
  const max = Math.max(1, ...slots.filter(Boolean).flatMap(x => [x.sum, x.card.takt])) * 1.12;
  const [scale, setScale] = useState(1);
  const [fit, setFit] = useState(false);
  const viewport = React.useRef(null);
  const [width, setWidth] = useState(900);
  useEffect(() => {
    const el = viewport.current;
    const update = () => setWidth(el.clientWidth);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    update();
    return () => observer.disconnect();
  }, []);
  const H = 220;
  const label = fit ? 58 : 175;
  const cw = fit ? Math.min(88, Math.max(1, width - label - 1) / Math.max(1, slots.length)) : 88 * scale;
  const bar = cw * 0.55;

  const metrics = ['Цель (такт-тайм), с', ...names, 'Итого, с', 'Доля VA, %', 'Доля NVA, %', 'Загрузка, %'];
  function metric(x, i) {
    if (i === 0) return x.card.takt;
    if (!x.count) return null;
    if (i < 5) return x.values[i - 1];
    if (i === 5) return x.sum;
    if (i === 8) return (100 * x.sum) / x.card.takt;
    return x.sum ? (100 * (i === 6 ? x.values[0] : x.sum - x.values[0])) / x.sum : null;
  }

  return (
    <>
      <section className="bal-report">
        <div className="bal-filters" role="group" aria-label="Фильтры отчёта">
          <span className="bal-filters-icon" aria-hidden="true">⚙</span>
          <label className="bal-field">
            <span>Модель</span>
            <select value={filter} onChange={e => setFilter(e.target.value)}>
              {['*', ...models, 'Не указана'].map(m => (
                <option key={m} value={m}>
                  {m === '*' ? 'Все' : m}
                </option>
              ))}
            </select>
          </label>
          <div className="bal-scale">
            <label className="bal-field">
              <span>Масштаб графика</span>
              <select
                value={fit ? 'fit' : scale}
                onChange={e => {
                  const value = e.target.value;
                  setFit(value === 'fit');
                  if (value !== 'fit') setScale(Number(value));
                }}
              >
                {[1, 0.75, 0.5, 0.25].map(n => (
                  <option key={n} value={n}>
                    {100 * n}%
                  </option>
                ))}
                <option value="fit">Вся линия</option>
              </select>
            </label>
          </div>
          <div className="bal-key">
            {names.map((name, i) => (
              <span key={name}>
                <i style={{ background: fills[i] }} />
                {name}
              </span>
            ))}
            <span>
              <b>━</b> Целевой такт
            </span>
          </div>
        </div>
        <div ref={viewport} className={'bal-scroll bal-plot' + (fit ? ' bal-fit' : '')}>
          <svg width={label + cw * slots.length} height={H + 50} role="img" aria-label="Время цикла по рабочим местам и моделям">
            {[0, 1, 2, 3, 4].map(i => (
              <g key={i}>
                <line x1={label} x2="100%" y1={H - (H * i) / 4 + 10} y2={H - (H * i) / 4 + 10} stroke="#e1e6eb" />
                <text x={label - 12} y={H - (H * i) / 4 + 14} textAnchor="end">
                  {fmt((max * i) / 4)} с
                </text>
              </g>
            ))}
            {slots.map((x, i) => {
              if (!x) return null;
              const cx = label + cw * (i + 0.5);
              let y = H + 10;
              return (
                <g key={x.card.id}>
                  {[0, 2, 3, 1].map(j => {
                    const h = (H * x.values[j]) / max;
                    y -= h;
                    return (
                      <g key={j}>
                        <rect x={cx - bar / 2} y={y} width={bar} height={h} fill={fills[j]}>
                          <title>
                            {x.station} / {x.model} · {names[j]} {fmt(x.values[j])} с
                          </title>
                        </rect>
                        {h > 14 && cw >= 40 && (
                          <text x={cx} y={y + h / 2 + 4} textAnchor="middle">
                            {fmt(x.values[j])}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  {x.count > 0 && cw >= 15 && (
                    <text x={cx} y={y + 3} textAnchor="middle" fill={colors[models.indexOf(x.model)] || '#777'}>
                      {shapes[models.indexOf(x.model)] || '×'}
                    </text>
                  )}
                  {cw >= 40 && (
                    <text x={cx} y={H + 30} textAnchor="middle">
                      {x.model}
                    </text>
                  )}
                </g>
              );
            })}
            <polyline
              fill="none"
              stroke="#a00000"
              strokeWidth="2"
              points={slots
                .flatMap((x, i) =>
                  x
                    ? [
                        label + cw * i + ',' + (H + 10 - (H * x.card.takt) / max),
                        label + cw * (i + 1) + ',' + (H + 10 - (H * x.card.takt) / max),
                      ]
                    : []
                )
                .join(' ')}
            />
          </svg>
          <div className="bal-data">
            <table style={{ width: fit ? 175 + 88 * slots.length : label + cw * slots.length, tableLayout: 'fixed' }}>
              <colgroup>
                <col style={{ width: fit ? 175 : label }} />
                {slots.map((_, i) => (
                  <col key={i} style={{ width: fit ? 88 : cw }} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  <th>Рабочее место</th>
                  {Array.from(groups).map(([station, g], i) => (
                    <React.Fragment key={station}>
                      {i > 0 && <td />}
                      <th colSpan={g.length}>{station}</th>
                    </React.Fragment>
                  ))}
                </tr>
                <tr>
                  <th>Модель</th>
                  {slots.map((x, i) => (
                    <td key={i}>{x?.model}</td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {metrics.map((m, i) => (
                  <tr key={m}>
                    <th>{m}</th>
                    {slots.map((x, j) => (
                      <td key={j}>{x ? fmt(metric(x, i)) : ''}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <details className="bal-top">
          <summary>Наиболее загруженные рабочие места</summary>
          <ol>
            {slots
              .filter(x => x?.count)
              .sort((a, b) => b.sum / b.card.takt - a.sum / a.card.takt)
              .slice(0, 10)
              .map(x => (
                <li key={x.card.id}>
                  {x.station} / {x.model} — {fmt((100 * x.sum) / x.card.takt)} %
                </li>
              ))}
          </ol>
        </details>
        <h3>Сравнение моделей</h3>
        <div className="bal-table-wrap">
          <table>
            <thead>
              <tr>
                {['Модель', 'Карт с замерами', 'VA, с', 'NVA, с', 'Общее время, с'].map(x => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from(totals, ([m, [va, nva, n]]) => (
                <tr key={m}>
                  <td>{m}</td>
                  <td>{n}</td>
                  <td>{fmt(va)}</td>
                  <td>{fmt(nva)}</td>
                  <td>{fmt(va + nva)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

const shops = { paint: 'Окраска', assembly: 'Сборка', p100: 'P100', p30: 'P30' };

export default function BalancePage() {
  const [shop, setShop] = useState('assembly');
  return <Workshop key={shop} shop={shop} setShop={setShop} />;
}

function Workshop({ shop, setShop }) {
  const api = '/api/balance';
  const scope = '?workshop=' + shop;
  const [state, S] = useState(null);
  const [tab, T] = useState('VA-NVA');
  const [id, I] = useState('');
  const [card, C] = useState(null);
  const [template, P] = useState(null);
  const [station, N] = useState('');
  const [model, M] = useState('J6');
  const [error, E] = useState('');
  const [busy, B] = useState(false);
  const [dirty, D] = useState(false);
  const [query, setQuery] = useState('');
  const [copy, setCopy] = useState(null);
  const [dialog, setDialog] = useState(null);

  function accept(data, next) {
    S(data);
    const c = data.cards.find(x => x.id === next) || data.cards[0];
    I(c?.id || '');
    C(c);
    P(data.template);
    D(false);
  }

  useEffect(() => {
    fetch(api + scope)
      .then(async r => {
        const data = await r.json();
        if (!r.ok) throw Error(data.error);
        accept(data);
      })
      .catch(e => E(e.message));
  }, []);

  const safe = () => !dirty || window.confirm('Отменить несохранённые изменения?');

  function shopButton(key) {
    return (
      <button
        key={key}
        disabled={busy}
        aria-pressed={shop === key}
        onClick={() => {
          if (key !== shop && safe()) setShop(key);
        }}
      >
        {shops[key]}
      </button>
    );
  }

  function duplicate(item, type) {
    if (type === 'copyStation') {
      setCopy({ id: item.id, station: item.station, destination: shop });
      return;
    }
    setDialog({
      title: 'Копировать карту',
      description: `Карта «${item.title || cardLabel(item)}» будет скопирована на выбранное рабочее место.`,
      label: 'Рабочее место для копии карты',
      initialValue: item.station,
      confirmText: 'Создать копию',
      maxLength: 80,
      onConfirm: value => {
        setDialog(null);
        send({ type, id: item.id, station: value });
      },
    });
  }

  function edit(changes) {
    C({ ...card, ...changes });
    D(true);
  }
  function rowEdit(i, changes) {
    edit({ rows: card.rows.map((r, j) => (i === j ? { ...r, ...changes } : r)) });
  }

  async function send(action) {
    B(true);
    E('');
    try {
      const r = await fetch(api + scope, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...action, revision: state.revision }),
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.error);
      setCopy(null);
      if (data.destination) {
        setShop(data.destination);
        return;
      }
      accept(data, data.id || id);
      if (['create', 'copyCard', 'copyStation'].includes(action.type)) T('Карта');
    } catch (e) {
      E(e.message);
    } finally {
      B(false);
    }
  }

  const report = useMemo(() => state && <Summary cards={state.cards} />, [state]);
  const dateValue = v => {
    const s = String(v || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const d = new Date(s);
    return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
  };

  const input = (key, label, type = 'text') => (
    <label>
      {label}{' '}
      {type === 'date' ? (
        <>
          <input type="date" value={dateValue(card[key])} onChange={e => edit({ [key]: e.target.value })} />
          <button type="button" className="bal-clear" aria-label={'Очистить: ' + label} onClick={() => edit({ [key]: '' })}>
            ×
          </button>
        </>
      ) : (
        <input
          type={type}
          value={card[key]}
          onChange={e => edit({ [key]: type === 'number' ? Number(e.target.value) : e.target.value })}
        />
      )}
    </label>
  );

  const rows = card?.rows || [];
  const samples = Math.max(1, ...rows.map(row => row.v.length));
  const reserve = Array.from({ length: Math.max(0, 8 - samples) }, (_, i) => i);
  const spans = new Map();
  let start = 0;
  rows.forEach((row, i) => {
    if (i === 0 || row.no != null || row.name) start = i;
    spans.set(start, i - start + 1);
  });

  function resizeSamples(size) {
    if (rows.some(row => row.v.slice(size).some(value => value !== null))) {
      E('В выбранных для удаления столбцах есть замеры. Очистите их перед уменьшением.');
      return;
    }
    E('');
    edit({
      rows: rows.map(row => ({
        ...row,
        div: row.div === samples ? size : row.div,
        v: Array.from({ length: size }, (_, i) => row.v[i] ?? null),
      })),
    });
  }

  return (
    <main className="bal">
      <header>
        <div>
          <h1>Балансировка рабочих мест</h1>
        </div>
        {state && !dirty && (
          <a className="bal-excel" href={api + '/export' + scope}>
            ⬇ Выгрузить Excel
          </a>
        )}
      </header>

      <nav className="bal-shops" aria-label="Цех балансировки">
        {['paint', 'assembly'].map(shopButton)}
        <div className="bal-weld">
          <strong>Сварка</strong>
          <div>{['p100', 'p30'].map(shopButton)}</div>
        </div>
      </nav>

      {error && <p role="alert">{error}</p>}

      {!state ? (
        <p>{error ? 'Не удалось открыть отчёт' : 'Загрузка карт…'}</p>
      ) : (
        <fieldset disabled={busy}>
          <nav aria-label="Разделы отчёта">
            {['VA-NVA', 'Карта', 'Список карт', 'Добавить', 'Шаблон', 'Инструкция'].map(x => (
              <button
                key={x}
                aria-pressed={tab === x}
                onClick={() => {
                  if (x !== tab && safe()) {
                    accept(state, id);
                    T(x);
                  }
                }}
              >
                {x}
              </button>
            ))}
          </nav>

          {tab === 'Список карт' ? (
            <section>
              <h2>Список карт</h2>

              {copy && (
                <form
                  className="bal-copy-panel"
                  onSubmit={event => {
                    event.preventDefault();
                    send({ type: 'copyStation', ...copy });
                  }}
                >
                  <div className="bal-fields">
                    <label className="bal-field">
                      <span>Цех назначения</span>
                      <select
                        value={copy.destination}
                        onChange={e => setCopy({ ...copy, destination: e.target.value })}
                      >
                        {Object.entries(shops).map(([key, label]) => (
                          <option key={key} value={key}>
                            {key.startsWith('p') && key !== 'paint' ? 'Сварка · ' : ''}
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="bal-field">
                      <span>Название копии рабочего места</span>
                      <input
                        autoFocus
                        required
                        maxLength={80}
                        value={copy.station}
                        onChange={e => setCopy({ ...copy, station: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="bal-actions">
                    <button type="submit" className="bal-primary">
                      Создать копию
                    </button>
                    <button type="button" onClick={() => setCopy(null)}>
                      Отмена
                    </button>
                  </div>
                </form>
              )}

              <div className="bal-filters bal-search">
                <span className="bal-filters-icon" aria-hidden="true">
                  🔍
                </span>
                <label className="bal-field">
                  <span>Поиск по месту или модели</span>
                  <input value={query} onChange={event => setQuery(event.target.value)} />
                </label>
              </div>

              <div className="bal-scroll bal-list-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Название карты</th>
                      <th>Рабочее место</th>
                      <th>Модель</th>
                      <th>В отчёте</th>
                      <th>Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.cards
                      .filter(item => cardLabel(item).toLowerCase().includes(query.trim().toLowerCase()))
                      .map(item => (
                        <tr key={item.id}>
                          <td>{item.title || cardLabel(item)}</td>
                          <td>{item.station}</td>
                          <td>{item.model || 'Не указана'}</td>
                          <td>{item.enabled ? 'Да' : 'Нет'}</td>
                          <td>
                            <div className="bal-list-actions">
                              <button
                                onClick={() => {
                                  accept(state, item.id);
                                  T('Карта');
                                }}
                              >
                                Открыть
                              </button>
                              <button
                                onClick={() =>
                                  setDialog({
                                    title: 'Переименовать карту',
                                    label: 'Название карты',
                                    initialValue: item.title || cardLabel(item),
                                    confirmText: 'Сохранить',
                                    maxLength: 120,
                                    onConfirm: title => {
                                      setDialog(null);
                                      send({ type: 'rename', id: item.id, title });
                                    },
                                  })
                                }
                              >
                                Переименовать
                              </button>
                              <button onClick={() => duplicate(item, 'copyCard')}>Копировать карту</button>
                              <button onClick={() => duplicate(item, 'copyStation')}>Копировать рабочее место</button>
                              <button
                                onClick={() =>
                                  setDialog({
                                    title: 'Переименовать рабочее место',
                                    description: 'Новое название будет применено ко всем картам этого рабочего места.',
                                    label: 'Новое название рабочего места',
                                    initialValue: item.station,
                                    confirmText: 'Переименовать',
                                    maxLength: 80,
                                    onConfirm: nextStation => {
                                      setDialog(null);
                                      send({ type: 'renameStation', id: item.id, station: nextStation });
                                    },
                                  })
                                }
                              >
                                Переименовать рабочее место
                              </button>
                              <button
                                className="bal-delete"
                                onClick={() =>
                                  setDialog({
                                    title: 'Удалить карту?',
                                    description: `Будут удалены карта «${item.title || cardLabel(item)}» (${item.station} / ${item.model || 'Не указана'}) и все её замеры. Для подтверждения введите номер рабочего места: ${item.station}.`,
                                    label: 'Номер рабочего места',
                                    initialValue: '',
                                    confirmText: 'Удалить',
                                    cancelText: 'Отмена',
                                    danger: true,
                                    maxLength: 80,
                                    placeholder: item.station,
                                    validate: value =>
                                      value === item.station ? '' : 'Номер рабочего места не совпал',
                                    onConfirm: answer => {
                                      setDialog(null);
                                      send({ type: 'delete', id: item.id, confirmation: answer });
                                    },
                                  })
                                }
                              >
                                Удалить
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : tab === 'Инструкция' ? (
            <section>
              <h2>Как заполнить отчёт</h2>
              <ol>
                <li>Во вкладке «Добавить» укажите рабочее место и модель. Для другой модели выберите то же рабочее место.</li>
                <li>Откройте карту, заполните операции и замеры в секундах. Сверьте итоги под таблицей и сохраните карту.</li>
                <li>На вкладке VA-NVA выберите модель или оставьте «Все». Кнопка «Выгрузить Excel» скачивает полную книгу.</li>
                <li>Параметры на вкладке «Шаблон» применяются при создании следующих карт.</li>
              </ol>
            </section>
          ) : tab === 'VA-NVA' ? (
            report
          ) : tab === 'Добавить' ? (
            <form
              onSubmit={e => {
                e.preventDefault();
                send({ type: 'create', station, model });
              }}
            >
              <h2>Рабочее место и модель</h2>
              <label>
                Номер рабочего места{' '}
                <input required list="bal-stations" value={station} onChange={e => N(e.target.value)} />
              </label>
              <datalist id="bal-stations">
                {[...new Set(state.cards.map(c => c.station))].map(x => (
                  <option key={x}>{x}</option>
                ))}
              </datalist>
              <label>
                Модель{' '}
                <select value={model} onChange={e => M(e.target.value)}>
                  {models.map(x => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <button>Добавить карту</button>
            </form>
          ) : tab === 'Шаблон' ? (
            <section className="bal-template">
              <h2>Шаблон новых карт</h2>
              <div className="bal-fields">
                {[
                  ['samples', 'Замеров в строке'],
                  ['operations', 'Операций'],
                  ['takt', 'Целевой такт, с'],
                ].map(([k, label]) => (
                  <label key={k}>
                    {label}{' '}
                    <input
                      type="number"
                      value={template[k]}
                      onChange={e => {
                        P({ ...template, [k]: +e.target.value });
                        D(true);
                      }}
                    />
                  </label>
                ))}
              </div>
              <fieldset>
                <legend>Категории времени</legend>
                {names.map((n, i) => (
                  <label key={n}>
                    <input
                      type="checkbox"
                      checked={template.categories.includes(i)}
                      onChange={e => {
                        P({
                          ...template,
                          categories: e.target.checked
                            ? [...template.categories, i]
                            : template.categories.filter(x => x !== i),
                        });
                        D(true);
                      }}
                    />
                    {n}
                  </label>
                ))}
              </fieldset>
              <label>
                Названия операций по порядку (одно на строку)
                <textarea
                  rows={5}
                  value={(template.titles || []).join('\n')}
                  onChange={e => {
                    P({ ...template, titles: e.target.value.split('\n') });
                    D(true);
                  }}
                />
              </label>
              <button onClick={() => send({ type: 'template', template })}>Сохранить шаблон</button>
            </section>
          ) : !card ? (
            <p>
              Список пуст.{' '}
              <button onClick={() => T('Добавить')}>Создать карту</button>
            </p>
          ) : (
            <>
              <div className="bal-tools">
                <div className="bal-fields">
                  <label className="bal-field">
                    <span>Карта — поиск по месту или модели</span>{' '}
                    <CardPicker
                      cards={state.cards}
                      value={id}
                      onSelect={x => {
                        if (safe()) accept(state, x);
                      }}
                    />
                  </label>
                  <label className="bal-field">
                    <span>Столбцы замеров</span>
                    <select value={samples} onChange={e => resizeSamples(Number(e.target.value))}>
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="bal-actions">
                  {dirty && <small>● Есть несохранённые изменения</small>}
                  <button className="bal-primary" onClick={() => send({ type: 'save', id, card })}>
                    Сохранить карту
                  </button>
                </div>
              </div>

              <section className="bal-sheet">
                <h2>{card.title || 'Карта анализа элементов рабочей операции'}</h2>
                <div className="bal-meta">
                  <b>Рабочее место · {card.station}</b> {input('date', 'Дата')} {input('author', 'Заполнил')}{' '}
                  {input('takt', 'Такт, с', 'number')}{' '}
                  <label>
                    Модель{' '}
                    <select value={card.model} onChange={e => edit({ model: e.target.value })}>
                      {['', ...models].map(x => (
                        <option value={x} key={x}>
                          {x || 'Не указана'}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={card.enabled}
                      onChange={e => edit({ enabled: e.target.checked })}
                    />{' '}
                    Включена в отчёт
                  </label>
                </div>
                <div className="bal-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>№</th>
                        <th>Элемент операции</th>
                        <th>Разбивка (в секундах)</th>
                        {Array.from({ length: samples }, (_, i) => (
                          <th key={i}>{i + 1}</th>
                        ))}
                        {reserve.map(i => (
                          <th className="bal-reserve" key={i} />
                        ))}
                        <th>Сумм</th>
                        <th>Сред</th>
                      </tr>
                    </thead>
                    <tbody>
                      {card.rows.map((r, i) => (
                        <tr key={i} className={r.no != null ? 'bal-op-start' : undefined}>
                          <>
                            {spans.has(i) && (
                              <>
                                <td rowSpan={spans.get(i)}>{r.no}</td>
                                <td rowSpan={spans.get(i)} className="bal-el">
                                  <textarea
                                    rows={Math.max(1, Math.ceil(r.name.length / 24))}
                                    aria-label="Элемент операции"
                                    value={r.name}
                                    onChange={e => rowEdit(i, { name: e.target.value })}
                                  />
                                </td>
                              </>
                            )}
                          </>
                          <td>
                            <select value={r.cat} onChange={e => rowEdit(i, { cat: +e.target.value })}>
                              {names.map((n, k) => (
                                <option key={n} value={k}>
                                  {n}
                                </option>
                              ))}
                            </select>
                          </td>
                          {r.v.map((v, k) => (
                            <td key={k}>
                              <SampleInput
                                label={'Замер ' + (k + 1)}
                                value={v}
                                onChange={next => {
                                  if (next !== v)
                                    rowEdit(i, { v: r.v.map((old, j) => (j === k ? next : old)) });
                                }}
                              />
                            </td>
                          ))}
                          {Array.from({ length: samples - r.v.length }, (_, j) => (
                            <td key={j} />
                          ))}
                          {reserve.map(j => (
                            <td className="bal-reserve" key={j} />
                          ))}
                          <td>{fmt(measure(r).sum)}</td>
                          <td title={r.div ? 'Делитель ' + r.div : 'По заполненным замерам'}>
                            {fmt(measure(r).avg)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  onClick={() => {
                    const no = 1 + Math.max(0, ...card.rows.map(r => Number(r.no) || 0));
                    edit({
                      rows: [
                        ...card.rows,
                        ...state.template.categories.map((cat, i) => ({
                          no: i ? null : no,
                          name: '',
                          cat,
                          div: 0,
                          v: Array(card.rows[0].v.length).fill(null),
                        })),
                      ],
                    });
                  }}
                >
                  Добавить операцию
                </button>
                <CardResults rows={card.rows} />
              </section>
            </>
          )}
        </fieldset>
      )}

      {dialog && (
        <PromptModal
          {...dialog}
          onCancel={() => setDialog(null)}
        />
      )}
    </main>
  );
}
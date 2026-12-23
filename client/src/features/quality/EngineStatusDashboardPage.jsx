// EngineStatusDashboardPage.jsx
import React, { useState, useEffect, useMemo, useRef } from 'react';

const API_BASE = '';
const REFRESH_MS = 5000;
const NEW_VIN_HIGHLIGHT_MS = 8000;

/* ─── Шрифт и темы по статусу ───────────────────────────────────────────── */
const monoFont = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';

const getTheme = (status) => {
  if (status === 'OK') {
    return {
      bg: 'radial-gradient(circle at 50% 35%, #F7FEF9 0%, #DCFCE7 55%, #BBF7D0 100%)',
      ink: '#064E3B',
      muted: '#047857',
      labelColor: '#047857',
      accent: '#059669',
      accentDark: '#065F46',
      accentSoft: '#F0FDF4',
      accentBorder: '#86EFAC',
      accentGlow: 'rgba(16,185,129,0.34)',
      heroBorder: '#10B981',
      btnBg: '#059669',
      clockBg: '#ECFDF5',
      clockBorder: '#10B981',
      clockColor: '#065F46',
      heroBg: 'linear-gradient(180deg, #FFFFFF 0%, #F0FDF4 100%)',
      summaryBg: 'linear-gradient(180deg, #FFFFFF 0%, #ECFDF5 100%)',
      summaryBorder: '#86EFAC',
    };
  }

  if (status === 'NOK') {
    return {
      bg: 'radial-gradient(circle at 50% 35%, #FFF7F7 0%, #FEE2E2 55%, #FECACA 100%)',
      ink: '#7F1D1D',
      muted: '#B91C1C',
      labelColor: '#991B1B',
      accent: '#DC2626',
      accentDark: '#991B1B',
      accentSoft: '#FEF2F2',
      accentBorder: '#FCA5A5',
      accentGlow: 'rgba(220,38,38,0.38)',
      heroBorder: '#DC2626',
      btnBg: '#DC2626',
      clockBg: '#FEE2E2',
      clockBorder: '#DC2626',
      clockColor: '#991B1B',
      heroBg: 'linear-gradient(180deg, #FFFFFF 0%, #FEF2F2 100%)',
      summaryBg: 'linear-gradient(180deg, #FFFFFF 0%, #FEF2F2 100%)',
      summaryBorder: '#FCA5A5',
    };
  }

  return {
    bg: '#F1F5F9',
    ink: '#0F172A',
    muted: '#64748B',
    labelColor: '#64748B',
    accent: '#2563EB',
    accentDark: '#1D4ED8',
    accentSoft: '#F8FAFC',
    accentBorder: '#E2E8F0',
    accentGlow: 'rgba(37,99,235,0.22)',
    heroBorder: '#94A3B8',
    btnBg: '#0F172A',
    clockBg: '#FFFFFF',
    clockBorder: '#E2E8F0',
    clockColor: '#0F172A',
    heroBg: '#FFFFFF',
    summaryBg: '#FFFFFF',
    summaryBorder: '#E2E8F0',
  };
};

/* ─── Утилиты ───────────────────────────────────────────────────────────── */
const formatDate = (str) => {
  if (!str) return '—';
  const d = new Date(String(str).replace(' ', 'T'));
  if (isNaN(d.getTime())) return String(str);
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const computeStatus = (quality, assembly) => {
  const q = String(quality || '').trim().toUpperCase();
  const a = String(assembly || '').trim().toUpperCase();
  if (!q || !a) return 'UNKNOWN';
  return q === a ? 'OK' : 'NOK';
};

const isToday = (str) => {
  if (!str) return false;
  const d = new Date(String(str).replace(' ', 'T'));
  if (isNaN(d.getTime())) return false;
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
};

/* ─── Главный компонент ─────────────────────────────────────────────────── */
export default function EngineStatusDashboardPage() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVin, setSelectedVin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [now, setNow] = useState(new Date());
  const [showDetails, setShowDetails] = useState(false);
  const [newVins, setNewVins] = useState(() => new Set());
  const [heroKey, setHeroKey] = useState(0);

  const prevVinsRef = useRef(new Set());
  const highlightTimersRef = useRef(new Map());

  const loadData = async () => {
    try {
      const res = await fetch(
        `${API_BASE}/api/engine-status/list?limit=500&hoursBack=24`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const list = Array.isArray(json) ? json : [];

      const normalized = list.map((v) => ({
        vin:             v.vin || '',
        engine_quality:  String(v.engine_quality || v.engine_plan || v.engine_no || '').trim(),
        engine_assembly: String(v.engine_assembly || v.engine_scan || v.scan_no || '').trim(),
        cp71_time:       v.cp71_time || '',
        engine_scan_time: v.engine_scan_time || '',
        uloc_no:         v.uloc_no || '',
        vehicle_status:  v.vehicle_status || '',
      }));

      const currentVinSet = new Set(normalized.map((v) => v.vin));
      const prevVinSet = prevVinsRef.current;
      const freshVins = [];

      if (prevVinSet.size > 0) {
        currentVinSet.forEach((vin) => {
          if (!prevVinSet.has(vin)) freshVins.push(vin);
        });
      }

      prevVinsRef.current = currentVinSet;

      setVehicles(normalized);
      setError(null);

      if (freshVins.length > 0) {
        setNewVins((prev) => {
          const next = new Set(prev);
          freshVins.forEach((vin) => next.add(vin));
          return next;
        });

        freshVins.forEach((vin) => {
          const existing = highlightTimersRef.current.get(vin);
          if (existing) clearTimeout(existing);

          const t = setTimeout(() => {
            setNewVins((prev) => {
              if (!prev.has(vin)) return prev;
              const next = new Set(prev);
              next.delete(vin);
              return next;
            });
            highlightTimersRef.current.delete(vin);
          }, NEW_VIN_HIGHLIGHT_MS);

          highlightTimersRef.current.set(vin, t);
        });
      }

      setSelectedVin((prev) => {
        if (prev && currentVinSet.has(prev)) {
          if (freshVins.length > 0 && normalized[0]) {
            const topVin = normalized[0].vin;
            if (freshVins.includes(topVin)) return topVin;
          }
          return prev;
        }
        return normalized[0]?.vin || null;
      });
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const id = setInterval(loadData, REFRESH_MS);
    return () => {
      clearInterval(id);
      highlightTimersRef.current.forEach((t) => clearTimeout(t));
      highlightTimersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowDetails(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setHeroKey((k) => k + 1);
  }, [selectedVin]);

  const todayVehicles = useMemo(
    () => vehicles.filter((v) => isToday(v.cp71_time)),
    [vehicles]
  );

  const kpi = useMemo(() => {
    let ok = 0;
    let nok = 0;
    let unk = 0;
    todayVehicles.forEach((v) => {
      const s = computeStatus(v.engine_quality, v.engine_assembly);
      if (s === 'OK') ok++;
      else if (s === 'NOK') nok++;
      else unk++;
    });
    return { total: todayVehicles.length, ok, nok, unk };
  }, [todayVehicles]);

  const selected = useMemo(
    () => vehicles.find((v) => v.vin === selectedVin) || vehicles[0] || null,
    [vehicles, selectedVin]
  );

  const status = selected
    ? computeStatus(selected.engine_quality, selected.engine_assembly)
    : 'UNKNOWN';
  const theme = getTheme(status);

  const last6 = selected ? (selected.vin || '').slice(-6) || '—' : '—';
  const prefix = selected ? (selected.vin || '').slice(0, -6) : '';
  const mismatch = Boolean(
    selected &&
      selected.engine_quality &&
      selected.engine_assembly &&
      selected.engine_quality.trim().toUpperCase() !==
        selected.engine_assembly.trim().toUpperCase()
  );

  const clockText = now.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  /* ── Стили ── */
  const containerStyle = {
    width: '100%',
    height: '100%',
    padding: '2vh 1.8vw',
    boxSizing: 'border-box',
    background: theme.bg,
    display: 'flex',
    flexDirection: 'column',
    gap: '2vh',
    fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
    color: theme.ink,
    overflow: 'hidden',
    transition: 'background 0.3s',
  };

  const headerStyle = {
    height: '8vh',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const titleStyle = {
    fontSize: '4.8vh',
    fontWeight: 900,
    color: theme.ink,
    textShadow: `0 0.6vh 1.6vh ${theme.accentGlow}`,
    margin: 0,
    lineHeight: 1,
    letterSpacing: '-0.02em',
  };

  const liveBoxStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8vw',
    fontSize: '2.2vh',
    fontWeight: 800,
    color: theme.accentDark,
  };

  const dotStyle = {
    width: '1.6vh',
    height: '1.6vh',
    borderRadius: '50%',
    background: '#10B981',
    boxShadow: '0 0 1.4vh #10B981',
    animation: 'es-pulse 1.8s ease-in-out infinite',
  };

  const clockStyle = {
    fontFamily: monoFont,
    fontSize: '3.2vh',
    fontWeight: 800,
    color: theme.clockColor,
    background: theme.clockBg,
    padding: '0.8vh 1.2vw',
    borderRadius: '1.2vh',
    border: `1px solid ${theme.clockBorder}`,
    boxShadow: `0 0.4vh 1.6vh ${theme.accentGlow}`,
  };

  const detailsBtnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.7vw',
    background: theme.btnBg,
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '1.2vh',
    padding: '1.2vh 1.8vw',
    fontSize: '2.2vh',
    fontWeight: 800,
    cursor: 'pointer',
    boxShadow: `0 0.6vh 1.8vh ${theme.accentGlow}`,
    transition: 'transform 0.12s, filter 0.12s',
  };

  const heroStyle = {
    flex: 1,
    minHeight: 0,
    background: theme.heroBg,
    borderRadius: '2.8vh',
    padding: '2.8vh 2.6vw',
    boxShadow: `inset 0 0 0 0.45vh ${theme.heroBorder}, 0 1.2vh 4.5vh ${theme.accentGlow}`,
    display: 'grid',
    gridTemplateColumns: '1.05fr 1.2fr',
    gap: '2.2vw',
    position: 'relative',
    overflow: 'hidden',
    borderTop: `1.1vh solid ${theme.heroBorder}`,
    transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s',
  };

  const heroLeftStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minWidth: 0,
    overflow: 'hidden',
  };

  const centerStackStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1.4vh',
    margin: '0.6vh 0',
  };

  const labelStyle = {
    fontSize: '1.8vh',
    fontWeight: 800,
    color: theme.labelColor,
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    marginBottom: '0.6vh',
  };

  const vinFullStyle = {
    fontFamily: monoFont,
    fontSize: '3.6vh',
    fontWeight: 800,
    color: theme.ink,
    wordBreak: 'break-all',
    lineHeight: 1.15,
  };

  const sixStyle = {
    fontFamily: monoFont,
    fontSize: '15.5vh',
    fontWeight: 900,
    lineHeight: 0.95,
    letterSpacing: '0.03em',
    color: theme.accent,
    textShadow: `0 0.8vh 2.4vh ${theme.accentGlow}`,
    whiteSpace: 'nowrap',
    maxWidth: '100%',
  };

  const statusBadgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.4vh 2.6vw',
    borderRadius: '1.8vh',
    fontSize: '6.8vh',
    fontWeight: 900,
    letterSpacing: '0.12em',
    color: '#FFFFFF',
    lineHeight: 1,
    minWidth: '17vh',
    background:
      status === 'OK'   ? '#10B981' :
      status === 'NOK'  ? '#DC2626' :
                          '#94A3B8',
    boxShadow:
      status === 'OK'   ? '0 1.2vh 4vh rgba(16,185,129,0.6)' :
      status === 'NOK'  ? '0 1.2vh 4vh rgba(220,38,38,0.65)' :
                          '0 1.2vh 3.4vh rgba(148,163,184,0.4)',
  };

  const heroRightStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '1.4vh',
    borderLeft: `2px solid ${theme.accentBorder}`,
    paddingLeft: '2.4vw',
    minWidth: 0,
  };

  const compareTitleStyle = {
    fontSize: '2.1vh',
    fontWeight: 800,
    color: theme.accentDark,
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    marginBottom: '0.8vh',
  };

  const engineCompareStyle = {
    flex: 1,
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    gap: '1.2vw',
    alignItems: 'stretch',
    minHeight: 0,
  };

  const engBoxBaseStyle = {
    borderRadius: '2vh',
    padding: '1.6vh 1.4vw',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    minWidth: 0,
  };

  const engQualityBoxStyle = {
    ...engBoxBaseStyle,
    background: theme.accentSoft,
    border: `2px solid ${theme.accentBorder}`,
  };

  const engAssemblyBoxStyle = {
    ...engBoxBaseStyle,
    background: mismatch ? '#FEE2E2' : theme.accentSoft,
    border: mismatch ? '2px solid #DC2626' : `2px solid ${theme.accent}`,
  };

  const engValStyle = (isMismatch) => ({
    fontFamily: monoFont,
    fontSize: '4.2vh',
    fontWeight: 900,
    color: isMismatch ? '#DC2626' : theme.accentDark,
    wordBreak: 'break-all',
    lineHeight: 1.15,
    marginTop: '0.6vh',
  });

  const compareSignStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '8.5vh',
    fontWeight: 900,
    color: mismatch ? '#DC2626' : theme.accent,
    textShadow: `0 0 2.4vh ${theme.accentGlow}`,
    minWidth: '4.5vh',
  };

  const datesGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.4vw',
  };

  const dateCardStyle = {
    background: theme.accentSoft,
    border: `1px solid ${theme.accentBorder}`,
    borderRadius: '1.8vh',
    padding: '1.4vh 1.4vw',
  };

  const dateValStyle = {
    fontSize: '2.8vh',
    fontWeight: 800,
    color: theme.ink,
    fontFamily: monoFont,
    marginTop: '0.4vh',
    whiteSpace: 'nowrap',
  };

  const mismatchAlertStyle = {
    background: '#DC2626',
    border: '2px solid #B91C1C',
    color: '#FFFFFF',
    borderRadius: '1.4vh',
    padding: '1vh 1.4vw',
    fontSize: '2.1vh',
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    boxShadow: '0 0.8vh 2.4vh rgba(220,38,38,0.4)',
  };

  const summaryCardStyle = {
    height: '24vh',
    flexShrink: 0,
    background: theme.summaryBg,
    borderRadius: '2.4vh',
    padding: '1.8vh 2.2vw',
    boxShadow: `inset 0 0 0 0.35vh ${theme.summaryBorder}, 0 0.8vh 2.4vh ${theme.accentGlow}`,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    transition: 'background 0.3s, box-shadow 0.3s',
  };

  const summaryTitleStyle = {
    fontSize: '2vh',
    fontWeight: 800,
    color: theme.accentDark,
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
  };

  const kpiRowStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1.6vw',
    flex: 1,
    marginTop: '1vh',
  };

  const kpiItemBase = {
    borderRadius: '1.8vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#FFFFFF',
    padding: '1vh 1vw',
    boxShadow: 'none',
  };

  const kpiNumStyle = {
    fontFamily: monoFont,
    fontSize: '9vh',
    fontWeight: 900,
    lineHeight: 1,
  };

  const kpiCapStyle = {
    marginTop: '0.7vh',
    fontSize: '2vh',
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    opacity: 0.92,
  };

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes es-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.35; transform: scale(0.85); }
        }
        @keyframes es-hero-in {
          0%   { opacity: 0; transform: translateY(1.6vh) scale(0.985); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes es-row-in {
          0%   { opacity: 0; transform: translateX(-1.4vw); background: #FDE68A; }
          100% { opacity: 1; transform: translateX(0); background: #FEF9C3; }
        }
        @keyframes es-new-badge {
          0%   { opacity: 0; transform: scale(0.6); }
          30%  { opacity: 1; transform: scale(1.05); }
          60%  { transform: scale(0.98); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes es-new-row-glow {
          0%, 100% { box-shadow: inset 0 0 0 0 rgba(250, 204, 21, 0); }
          50%      { box-shadow: inset 0 0 0 0.4vh rgba(250, 204, 21, 0.8); }
        }
      `}</style>

      <header style={headerStyle}>
        <h1 style={titleStyle}>Engine Status</h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.8vw' }}>
          <div style={liveBoxStyle}>
            <span style={dotStyle} />
            <span>LIVE</span>
            <span style={clockStyle}>{clockText}</span>
          </div>

          <button
            style={detailsBtnStyle}
            onClick={() => setShowDetails(true)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.filter = 'brightness(0.92)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.filter = 'none';
            }}
          >
            Детали
            <span
              style={{
                background: 'rgba(255,255,255,0.22)',
                padding: '0.2vh 0.7vw',
                borderRadius: '0.8vh',
                fontFamily: monoFont,
                fontSize: '2vh',
              }}
            >
              {kpi.total}
            </span>
          </button>
        </div>
      </header>

      {loading && vehicles.length === 0 ? (
        <div style={{ fontSize: '2.5rem', textAlign: 'center', padding: '80px', color: theme.muted, flex: 1 }}>
          Загрузка...
        </div>
      ) : error && vehicles.length === 0 ? (
        <div style={{ fontSize: '2.5rem', textAlign: 'center', padding: '80px', color: '#DC2626', flex: 1 }}>
          ❌ {error}
        </div>
      ) : !selected ? (
        <div style={{ fontSize: '2.5rem', textAlign: 'center', padding: '80px', color: theme.muted, flex: 1 }}>
          Нет данных для отображения
        </div>
      ) : (
        <>
          <section
            key={heroKey}
            style={{
              ...heroStyle,
              animation: 'es-hero-in 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div style={heroLeftStyle}>
              <div>
                <div style={labelStyle}>VIN</div>
                <div style={vinFullStyle}>
                  {prefix}
                  <span style={{ color: theme.accent }}>{last6}</span>
                </div>
              </div>

              <div style={centerStackStyle}>
                <div style={sixStyle}>{last6}</div>
                <div style={statusBadgeStyle}>
                  {status === 'UNKNOWN' ? '?' : status}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '2vh',
                  color: theme.accentDark,
                  fontWeight: 700,
                }}
              >
                <span>
                  ULOC:&nbsp;
                  <strong style={{ color: theme.ink, fontFamily: monoFont, fontSize: '2.2vh' }}>
                    {selected.uloc_no || '—'}
                  </strong>
                </span>
              </div>
            </div>

            <div style={heroRightStyle}>
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                <div style={compareTitleStyle}>Сравнение двигателя</div>
                <div style={engineCompareStyle}>
                  <div style={engQualityBoxStyle}>
                    <div style={labelStyle}>Качество</div>
                    <div style={engValStyle(false)}>
                      {selected.engine_quality || '—'}
                    </div>
                  </div>

                  <div style={compareSignStyle}>{mismatch ? '≠' : '='}</div>

                  <div style={engAssemblyBoxStyle}>
                    <div style={labelStyle}>Сборка</div>
                    <div style={engValStyle(mismatch)}>
                      {selected.engine_assembly || '—'}
                    </div>
                  </div>
                </div>
              </div>

              {mismatch && (
                <div style={mismatchAlertStyle}>
                  ⚠ ВНИМАНИЕ: Номер двигателя при сборке не совпадает с качеством (CP71)!
                </div>
              )}

              <div style={datesGridStyle}>
                <div style={dateCardStyle}>
                  <div style={labelStyle}>CP71 (Качество)</div>
                  <div style={dateValStyle}>
                    {formatDate(selected.cp71_time)}
                  </div>
                </div>
                <div style={dateCardStyle}>
                  <div style={labelStyle}>Сборка (скан)</div>
                  <div style={dateValStyle}>
                    {formatDate(selected.engine_scan_time)}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section style={summaryCardStyle}>
            <div style={summaryTitleStyle}>Сводка за сегодня (по CP71)</div>
            <div style={kpiRowStyle}>
              <div style={{ ...kpiItemBase, background: '#1E293B' }}>
                <div style={kpiNumStyle}>{kpi.total}</div>
                <div style={kpiCapStyle}>Всего</div>
              </div>
              <div style={{ ...kpiItemBase, background: '#10B981' }}>
                <div style={kpiNumStyle}>{kpi.ok}</div>
                <div style={kpiCapStyle}>OK</div>
              </div>
              <div style={{ ...kpiItemBase, background: '#DC2626' }}>
                <div style={kpiNumStyle}>{kpi.nok}</div>
                <div style={kpiCapStyle}>NOK</div>
              </div>
              <div style={{ ...kpiItemBase, background: '#64748B' }}>
                <div style={kpiNumStyle}>{kpi.unk}</div>
                <div style={kpiCapStyle}>Ожидают</div>
              </div>
            </div>
          </section>
        </>
      )}

      {showDetails && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.72)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: '3vh 3vw',
          }}
          onClick={() => setShowDetails(false)}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#FFFFFF',
              borderRadius: '2.6vh',
              padding: '2.6vh 2.4vw',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 2vh 8vh rgba(0,0,0,0.35)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.8vh',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <h2 style={{ fontSize: '3.6vh', fontWeight: 900, margin: 0, color: '#0F172A' }}>
                  Все прошедшие CP71 за сегодня
                </h2>
                <span style={{ fontSize: '1.9vh', color: '#64748B', fontWeight: 700, marginLeft: '1vw' }}>
                  ({todayVehicles.length})
                </span>
              </div>

              <button
                onClick={() => setShowDetails(false)}
                style={{
                  background: '#F1F5F9',
                  border: '1px solid #E2E8F0',
                  color: '#0F172A',
                  fontSize: '2.2vh',
                  fontWeight: 800,
                  padding: '1vh 1.6vw',
                  borderRadius: '1.2vh',
                  cursor: 'pointer',
                }}
              >
                ✕ Закрыть
              </button>
            </div>

            <div style={{ flex: 1, overflow: 'auto', border: '1px solid #E2E8F0', borderRadius: '1.6vh' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {[
                      'VIN',
                      'Качество (CP71)',
                      'Сборка (AGMAS01002)',
                      'Время CP71',
                      'Время сборки',
                      'Статус',
                    ].map((h) => (
                      <th
                        key={h}
                        style={{
                          position: 'sticky',
                          top: 0,
                          zIndex: 5,
                          background: '#F8FAFC',
                          color: '#475569',
                          fontSize: '1.8vh',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          textAlign: 'left',
                          padding: '1.4vh 1.2vw',
                          borderBottom: '3px solid #E2E8F0',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {todayVehicles.map((v, idx) => {
                    const st = computeStatus(v.engine_quality, v.engine_assembly);
                    const isNew = newVins.has(v.vin);
                    return (
                      <tr
                        key={`${v.vin}-${idx}`}
                        onClick={() => {
                          setSelectedVin(v.vin);
                          setShowDetails(false);
                        }}
                        style={{
                          cursor: 'pointer',
                          background: isNew ? '#FEF9C3' : idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC',
                          animation: isNew
                            ? 'es-row-in 0.6s cubic-bezier(0.22, 1, 0.36, 1), es-new-row-glow 2s ease-in-out infinite'
                            : 'none',
                          transition: 'background 0.3s',
                        }}
                      >
                        <td style={{ padding: '1.2vh 1.2vw', fontSize: '2.1vh', color: '#0F172A', fontFamily: monoFont, fontWeight: 700, borderBottom: '1px solid #F1F5F9', whiteSpace: 'nowrap' }}>
                          {v.vin}
                          {isNew && (
                            <span
                              style={{
                                display: 'inline-block',
                                marginLeft: '0.8vw',
                                padding: '0.25vh 0.7vw',
                                borderRadius: '0.7vh',
                                background: '#FACC15',
                                color: '#713F12',
                                fontSize: '1.4vh',
                                fontWeight: 900,
                                letterSpacing: '0.06em',
                                animation: 'es-new-badge 0.5s ease-out',
                                verticalAlign: 'middle',
                              }}
                            >
                              NEW
                            </span>
                          )}
                        </td>
                        <td style={{ padding: '1.2vh 1.2vw', fontSize: '2.1vh', color: '#0F172A', fontFamily: monoFont, fontWeight: 700, borderBottom: '1px solid #F1F5F9', whiteSpace: 'nowrap' }}>
                          {v.engine_quality || '—'}
                        </td>
                        <td style={{ padding: '1.2vh 1.2vw', fontSize: '2.1vh', color: st === 'NOK' ? '#DC2626' : '#0F172A', fontFamily: monoFont, fontWeight: 800, borderBottom: '1px solid #F1F5F9', whiteSpace: 'nowrap' }}>
                          {v.engine_assembly || '—'}
                        </td>
                        <td style={{ padding: '1.2vh 1.2vw', fontSize: '2.1vh', color: '#0F172A', borderBottom: '1px solid #F1F5F9', whiteSpace: 'nowrap' }}>
                          {formatDate(v.cp71_time)}
                        </td>
                        <td style={{ padding: '1.2vh 1.2vw', fontSize: '2.1vh', color: '#0F172A', borderBottom: '1px solid #F1F5F9', whiteSpace: 'nowrap' }}>
                          {formatDate(v.engine_scan_time)}
                        </td>
                        <td style={{ padding: '1.2vh 1.2vw', borderBottom: '1px solid #F1F5F9', whiteSpace: 'nowrap' }}>
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '0.5vh 1vw',
                              borderRadius: '0.9vh',
                              fontSize: '1.8vh',
                              fontWeight: 900,
                              color: '#FFFFFF',
                              background:
                                st === 'OK'   ? '#10B981' :
                                st === 'NOK'  ? '#DC2626' :
                                                '#94A3B8',
                            }}
                          >
                            {st === 'UNKNOWN' ? '?' : st}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
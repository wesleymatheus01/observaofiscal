import { Helmet } from '@dr.pogodin/react-helmet';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, TrendingDown, Minus, ArrowRight, AlertTriangle, CheckCircle2, Info, ChevronDown, ChevronUp, BookOpen, Search } from 'lucide-react';
import { painel, ranking } from 'virtual:content';

// ── Helpers ───────────────────────────────────────────────────────────────────
function barColorClass(color: string) {
  if (color === 'emerald') return 'bg-emerald-500';
  if (color === 'teal')    return 'bg-teal-500';
  if (color === 'amber')   return 'bg-amber-400';
  return 'bg-red-500';
}
function barTextClass(color: string) {
  if (color === 'emerald') return 'text-emerald-700';
  if (color === 'teal')    return 'text-teal-700';
  if (color === 'amber')   return 'text-amber-700';
  return 'text-red-700';
}

function statusBadge(status: string) {
  if (status === 'conforme') return { label: 'Conforme', cls: 'bg-emerald-100 text-emerald-700 border-emerald-200' };
  if (status === 'critico')  return { label: 'Crítico',  cls: 'bg-red-100 text-red-700 border-red-200' };
  return { label: 'Alerta', cls: 'bg-amber-100 text-amber-700 border-amber-200' };
}

function scoreColor(score: number) {
  if (score >= 80) return 'text-emerald-600';
  if (score >= 50) return 'text-amber-600';
  return 'text-red-600';
}

function scoreBarColor(score: number) {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-400';
  return 'bg-red-500';
}

// ── Mini sparkline (SVG path from values array) ───────────────────────────────
function Sparkline({ values, color, height = 40 }: { values: number[]; color: string; height?: number }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const w = 120;
  const h = height;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  });
  const d = `M ${pts.join(' L ')}`;
  const fill = `M ${pts[0]} L ${pts.join(' L ')} L ${w},${h} L 0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }}>
      <path d={fill} fill={color} fillOpacity={0.08} />
      <path d={d} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {/* last point dot */}
      <circle
        cx={(values.length - 1) / (values.length - 1) * w}
        cy={h - ((values[values.length - 1] - min) / range) * h}
        r={3}
        fill={color}
      />
    </svg>
  );
}

// ── Multi-line chart ──────────────────────────────────────────────────────────
interface LineSeries { id: string; name: string; color: string; values: number[] }
interface LimitLine  { id: string; name: string; value: number; color: string }

function LineChart({
  years,
  series,
  limits = [],
  height = 220,
}: {
  years: string[];
  series: LineSeries[];
  limits?: LimitLine[];
  height?: number;
}) {
  const allVals = [...series.flatMap(s => s.values), ...(limits?.map(l => l.value) ?? [])];
  const min = Math.floor(Math.min(...allVals) * 0.9);
  const max = Math.ceil(Math.max(...allVals) * 1.05);
  const range = max - min || 1;
  const W = 600;
  const H = height;
  const PAD = { top: 12, right: 16, bottom: 32, left: 36 };
  const cw = W - PAD.left - PAD.right;
  const ch = H - PAD.top - PAD.bottom;

  function px(i: number) { return PAD.left + (i / (years.length - 1)) * cw; }
  function py(v: number) { return PAD.top + ch - ((v - min) / range) * ch; }

  const ticks = 5;
  const tickVals = Array.from({ length: ticks }, (_, i) => min + (range / (ticks - 1)) * i);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }}>
      {/* Grid lines */}
      {tickVals.map((v, i) => (
        <g key={i}>
          <line x1={PAD.left} x2={W - PAD.right} y1={py(v)} y2={py(v)} stroke="currentColor" strokeOpacity={0.08} strokeWidth={1} />
          <text x={PAD.left - 4} y={py(v) + 4} textAnchor="end" fontSize={9} fill="currentColor" fillOpacity={0.45}>{v.toFixed(0)}%</text>
        </g>
      ))}

      {/* Limit lines */}
      {limits?.map(l => (
        <g key={l.id}>
          <line x1={PAD.left} x2={W - PAD.right} y1={py(l.value)} y2={py(l.value)} stroke={l.color} strokeWidth={1.5} strokeDasharray="5 3" strokeOpacity={0.6} />
          <text x={W - PAD.right + 2} y={py(l.value) + 4} fontSize={8} fill={l.color} fillOpacity={0.8}>{l.value}%</text>
        </g>
      ))}

      {/* X axis labels */}
      {years.map((y, i) => (
        i % 2 === 0 && (
          <text key={i} x={px(i)} y={H - 6} textAnchor="middle" fontSize={9} fill="currentColor" fillOpacity={0.45}>{y}</text>
        )
      ))}

      {/* Series */}
      {series.map(s => {
        const pts = s.values.map((v, i) => `${px(i)},${py(v)}`);
        const d = `M ${pts.join(' L ')}`;
        const fillPts = [...pts, `${px(s.values.length - 1)},${PAD.top + ch}`, `${px(0)},${PAD.top + ch}`];
        const fillD = `M ${fillPts.join(' L ')} Z`;
        return (
          <g key={s.id}>
            <path d={fillD} fill={s.color} fillOpacity={0.06} />
            <path d={d} fill="none" stroke={s.color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            {s.values.map((v, i) => (
              <circle key={i} cx={px(i)} cy={py(v)} r={2.5} fill={s.color} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

// ── Distribution bar ──────────────────────────────────────────────────────────
function DistBar({ pct, color, label }: { pct: number; color: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-28 text-xs text-muted-foreground shrink-0 text-right">{label}</div>
      <div className="flex-1 bg-muted rounded-full h-4 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColorClass(color)}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }}
        />
      </div>
      <span className={`text-sm font-bold tabular-nums w-10 ${barTextClass(color)}`}>{pct}%</span>
    </div>
  );
}

// ── SEO ───────────────────────────────────────────────────────────────────────
const site = 'https://observaofiscal.org';
const pageUrl = `${site}/painel`;
const title = 'Painel de Indicadores — Observa o Fiscal';
const description = 'Painel interativo com séries históricas e indicadores fiscais de União, Estados e Municípios. Acompanhe o cumprimento da Lei de Responsabilidade Fiscal.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${pageUrl}#webpage`,
  name: title,
  url: pageUrl,
  description,
  isPartOf: { '@id': `${site}/#website` },
  about: { '@id': `${site}/#organization` },
};

// ── Data per entity filter ────────────────────────────────────────────────────
const pessoalByEntity: Record<string, typeof painel.pessoalSeries.series> = {
  todos:      painel.pessoalSeries.series,
  uniao:      [painel.pessoalSeries.series[0]],
  estados:    [painel.pessoalSeries.series[1]],
  municipios: [painel.pessoalSeries.series[2]],
};

const dividaByEntity: Record<string, typeof painel.dividaSeries.series> = {
  todos:      painel.dividaSeries.series,
  uniao:      [painel.dividaSeries.series[0]],
  estados:    [painel.dividaSeries.series[1]],
  municipios: [painel.dividaSeries.series[2]],
};

// KPIs por entidade — vem de painel.kpisByEntity (dados reais, ver exportar_painel.py)
function kpisPara(entity: string) {
  return painel.kpisByEntity.find(k => k.value === entity) ?? painel.kpisByEntity[0];
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function PainelPage() {
  const periodValues = painel.pessoalSeries.periodValues;
  const [activeEntity,    setActiveEntity]    = useState('todos');
  const [activeIndicator, setActiveIndicator] = useState('pessoal');
  const [activePeriod,    setActivePeriod]    = useState(periodValues[periodValues.length - 1]);
  const [showMetodo,      setShowMetodo]      = useState(false);
  const [enteSearch,      setEnteSearch]      = useState('');
  const [enteCategory,    setEnteCategory]    = useState('todos');
  const [enteRegion,      setEnteRegion]      = useState('todas');

  // Derived filtered data
  const periodIdx   = periodValues.indexOf(activePeriod);
  const sliceEnd    = (periodIdx === -1 ? periodValues.length - 1 : periodIdx) + 1;
  const sliceStart  = Math.max(0, sliceEnd - 6); // show até 6 periodos no grafico
  const years       = painel.pessoalSeries.years.slice(sliceStart, sliceEnd);
  const dividaYears = painel.dividaSeries.years.slice(sliceStart, sliceEnd);

  const pessoalSeries = pessoalByEntity[activeEntity].map(s => ({
    ...s, values: s.values.slice(sliceStart, sliceEnd),
  }));
  const dividaSeries = dividaByEntity[activeEntity].map(s => ({
    ...s, values: s.values.slice(sliceStart, sliceEnd),
  }));

  const kpis = kpisPara(activeEntity);

  // Which chart to show based on indicator filter — used inline in JSX conditionals

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${site}/og-image.svg`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-primary">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(hsl(var(--primary-foreground) / 0.03) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground) / 0.03) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />
          <div className="container mx-auto px-4 py-16 md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="max-w-2xl"
            >
              <span className="inline-block text-xs font-semibold text-primary-foreground/60 uppercase tracking-widest mb-4 border border-primary-foreground/20 rounded-full px-3 py-1">
                {painel.hero.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight font-heading mb-4">
                {painel.hero.title}
              </h1>
              <p className="text-primary-foreground/70 leading-relaxed">
                {painel.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── KPI CARDS ────────────────────────────────────────────────────── */}
        <section className="bg-background border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' as const }}
                className="bg-card border border-border rounded-xl px-5 py-4"
              >
                <div className="flex items-start justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{painel.kpis[0].label}</span>
                  <Minus size={13} className="text-muted-foreground/50 mt-0.5" />
                </div>
                <div className="text-2xl font-bold text-foreground font-heading tabular-nums">{kpis.entes}</div>
                <div className="text-xs text-muted-foreground mt-1">{painel.kpis[0].sub}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
                className="bg-card border border-emerald-200 rounded-xl px-5 py-4"
              >
                <div className="flex items-start justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{painel.kpis[1].label}</span>
                  <TrendingUp size={13} className="text-emerald-500 mt-0.5" />
                </div>
                <div className="text-2xl font-bold text-emerald-600 font-heading tabular-nums">{kpis.conformidade}</div>
                <div className="text-xs text-muted-foreground mt-1">{painel.kpis[1].sub}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' as const }}
                className="bg-card border border-border rounded-xl px-5 py-4"
              >
                <div className="flex items-start justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{painel.kpis[2].label}</span>
                  <TrendingUp size={13} className="text-primary mt-0.5" />
                </div>
                <div className="text-2xl font-bold text-primary font-heading tabular-nums">{kpis.icf}</div>
                <div className="text-xs text-muted-foreground mt-1">{painel.kpis[2].sub}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' as const }}
                className="bg-card border border-red-200 rounded-xl px-5 py-4"
              >
                <div className="flex items-start justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{painel.kpis[3].label}</span>
                  <TrendingDown size={13} className="text-emerald-500 mt-0.5" />
                </div>
                <div className="text-2xl font-bold text-red-600 font-heading tabular-nums">{kpis.alertas}</div>
                <div className="text-xs text-muted-foreground mt-1">{painel.kpis[3].sub}</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FILTERS BAR ──────────────────────────────────────────────────── */}
        <section className="bg-muted/30 border-b border-border sticky top-16 z-30 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-wrap gap-3 items-center">
              {/* Entity */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground font-medium shrink-0">{painel.filters.entityLabel}:</span>
                <div className="flex gap-1">
                  {painel.filters.entities.map(e => (
                    <button
                      key={e.id}
                      onClick={() => setActiveEntity(e.value)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                        activeEntity === e.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      {e.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-px h-5 bg-border hidden md:block" />

              {/* Indicator */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground font-medium shrink-0">{painel.filters.indicatorLabel}:</span>
                <div className="flex gap-1 flex-wrap">
                  {painel.filters.indicators.map(ind => (
                    <button
                      key={ind.id}
                      onClick={() => setActiveIndicator(ind.value)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                        activeIndicator === ind.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      {ind.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-px h-5 bg-border hidden md:block" />

              {/* Period */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground font-medium shrink-0">{painel.filters.periodLabel}:</span>
                <select
                  value={activePeriod}
                  onChange={e => setActivePeriod(e.target.value)}
                  className="text-xs border border-border rounded-md px-2 py-1 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground"
                >
                  {painel.filters.periods.map(p => (
                    <option key={p.id} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* ── CHARTS GRID ──────────────────────────────────────────────────── */}
        <section className="py-10 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Main chart — Pessoal (spans 2 cols) */}
              {(activeIndicator === 'pessoal' || activeIndicator === 'credito' || activeIndicator === 'transparencia') && (
                <motion.div
                  key={`pessoal-${activeEntity}-${activePeriod}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' as const }}
                  className="lg:col-span-2 bg-card border border-border rounded-xl p-6"
                >
                  <h2 className="font-semibold text-foreground font-heading mb-1">{painel.pessoalSeries.title}</h2>
                  <p className="text-xs text-muted-foreground mb-5">{painel.pessoalSeries.subtitle}</p>

                  {/* Legend */}
                  <div className="flex flex-wrap gap-4 mb-4">
                    {pessoalSeries.map(s => (
                      <span key={s.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="w-3 h-0.5 inline-block rounded" style={{ backgroundColor: s.color }} />
                        <span>{s.name}</span>
                      </span>
                    ))}
                    {painel.pessoalSeries.limits.map(l => (
                      <span key={l.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="w-3 h-0.5 inline-block rounded border-t border-dashed" style={{ borderColor: l.color }} />
                        <span>{l.name}</span>
                      </span>
                    ))}
                  </div>

                  <LineChart
                    years={years}
                    series={pessoalSeries}
                    limits={painel.pessoalSeries.limits}
                    height={220}
                  />
                </motion.div>
              )}

              {/* Distribution bar chart — always visible */}
              {true && (
                <motion.div
                  key={`dist-${activeEntity}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <h2 className="font-semibold text-foreground font-heading mb-1">{painel.conformidadeDistribuicao.title}</h2>
                  <p className="text-xs text-muted-foreground mb-6">{painel.conformidadeDistribuicao.subtitle}</p>
                  <div className="flex flex-col gap-4">
                    {painel.conformidadeDistribuicao.bars.map(b => (
                      <DistBar key={b.id} pct={b.pct} color={b.color} label={b.label} />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Dívida chart (spans 2 cols) */}
              {(activeIndicator === 'divida' || activeIndicator === 'credito' || activeIndicator === 'transparencia') && (
                <motion.div
                  key={`divida-${activeEntity}-${activePeriod}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' as const }}
                  className="lg:col-span-2 bg-card border border-border rounded-xl p-6"
                >
                  <h2 className="font-semibold text-foreground font-heading mb-1">{painel.dividaSeries.title}</h2>
                  <p className="text-xs text-muted-foreground mb-5">{painel.dividaSeries.subtitle}</p>

                  <div className="flex flex-wrap gap-4 mb-4">
                    {dividaSeries.map(s => (
                      <span key={s.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="w-3 h-0.5 inline-block rounded" style={{ backgroundColor: s.color }} />
                        <span>{s.name}</span>
                      </span>
                    ))}
                  </div>

                  <LineChart
                    years={dividaYears}
                    series={dividaSeries}
                    height={220}
                  />
                </motion.div>
              )}

              {/* Sparkline mini cards */}
              {(activeIndicator === 'pessoal' || activeIndicator === 'credito' || activeIndicator === 'transparencia') && (
                <motion.div
                  key={`spark-${activeEntity}-${activePeriod}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' as const }}
                  className="flex flex-col gap-4"
                >
                  {pessoalSeries.map(s => {
                    const last  = s.values[s.values.length - 1];
                    const prev  = s.values[s.values.length - 2] ?? last;
                    const delta = last - prev;
                    return (
                      <div key={s.id} className="bg-card border border-border rounded-xl p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-xs text-muted-foreground">{s.name}</div>
                            <div className="text-xl font-bold font-heading tabular-nums" style={{ color: s.color }}>
                              {last.toFixed(1)}%
                            </div>
                          </div>
                          <span className={`text-xs font-semibold flex items-center gap-0.5 ${delta > 0 ? 'text-red-500' : 'text-emerald-600'}`}>
                            {delta > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            {Math.abs(delta).toFixed(1)}pp
                          </span>
                        </div>
                        <Sparkline values={s.values} color={s.color} height={36} />
                      </div>
                    );
                  })}
                </motion.div>
              )}

            </div>
          </div>
        </section>

        {/* ── DESTAQUES ────────────────────────────────────────────────────── */}
        <section className="py-10 bg-muted/20 border-t border-border">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="text-2xl font-bold text-foreground font-heading mb-6"
            >
              {painel.destaques.title}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {painel.destaques.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07, ease: 'easeOut' as const }}
                  className={`bg-card border rounded-xl p-5 flex gap-4 ${item.type === 'positivo' ? 'border-emerald-200' : 'border-amber-200'}`}
                >
                  <div className={`shrink-0 mt-0.5 ${item.type === 'positivo' ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {item.type === 'positivo' ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm font-heading mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TABELA DE ENTES ──────────────────────────────────────────────── */}
        <section className="py-10 bg-muted/10 border-t border-border">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="mb-6"
            >
              <h2 className="text-2xl font-bold text-foreground font-heading mb-1">Todos os entes monitorados</h2>
              <p className="text-sm text-muted-foreground">União Federal, 27 estados (incluindo o DF) e as 27 capitais — {ranking.summary.totalEntes} entes no total</p>
            </motion.div>

            {/* Filtros da tabela */}
            <div className="flex flex-wrap gap-3 mb-5 items-center">
              {/* Busca */}
              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  placeholder="Buscar ente ou UF…"
                  value={enteSearch}
                  onChange={e => setEnteSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>

              {/* Categoria */}
              <div className="flex gap-1">
                {(['todos','uniao','estados','municipios'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setEnteCategory(cat)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                      enteCategory === cat
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-muted-foreground border-border hover:border-primary/40'
                    }`}
                  >
                    {cat === 'todos' ? 'Todos' : cat === 'uniao' ? 'União' : cat === 'estados' ? 'Estados' : 'Municípios'}
                  </button>
                ))}
              </div>

              {/* Região */}
              <select
                value={enteRegion}
                onChange={e => setEnteRegion(e.target.value)}
                className="text-xs border border-border rounded-md px-2 py-1.5 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground"
              >
                <option value="todas">Todas as regiões</option>
                <option value="norte">Norte</option>
                <option value="nordeste">Nordeste</option>
                <option value="centro-oeste">Centro-Oeste</option>
                <option value="sudeste">Sudeste</option>
                <option value="sul">Sul</option>
              </select>
            </div>

            {/* Tabela */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-[2rem_1fr_3rem_5rem_4rem_4rem_4rem_5rem] gap-2 px-4 py-2.5 bg-muted/40 border-b border-border text-xs font-semibold text-muted-foreground">
                <span>#</span>
                <span>Ente</span>
                <span className="text-center">UF</span>
                <span className="text-center">ICF</span>
                <span className="text-right">Pessoal</span>
                <span className="text-right">Dívida</span>
                <span className="text-right">Crédito</span>
                <span className="text-center">Status</span>
              </div>

              {/* Rows — filtered inline, no local variable */}
              <div className="divide-y divide-border">
                {ranking.entities
                  .filter(e =>
                    (enteCategory === 'todos' || e.category === enteCategory) &&
                    (enteRegion === 'todas' || e.region === enteRegion) &&
                    (enteSearch === '' || e.name.toLowerCase().includes(enteSearch.toLowerCase()) || e.uf.toLowerCase().includes(enteSearch.toLowerCase()))
                  )
                  .map((ente, idx) => {
                    const badge = statusBadge(ente.status);
                    return (
                      <motion.div
                        key={ente.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: Math.min(idx * 0.015, 0.3) }}
                        className="grid grid-cols-[2rem_1fr_3rem_5rem_4rem_4rem_4rem_5rem] gap-2 px-4 py-2.5 items-center hover:bg-muted/20 transition-colors"
                      >
                        <span className="text-xs text-muted-foreground tabular-nums">{ente.rank}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-foreground truncate">{ente.name}</div>
                          <div className="text-xs text-muted-foreground capitalize">{ente.category === 'uniao' ? 'União' : ente.category === 'estados' ? 'Estado' : 'Município'}</div>
                        </div>
                        <span className="text-xs font-bold text-center text-muted-foreground">{ente.uf}</span>
                        <div className="flex flex-col items-center gap-0.5">
                          <span className={`text-sm font-bold tabular-nums font-heading ${scoreColor(ente.score)}`}>{ente.score}</span>
                          <div className="w-full bg-muted rounded-full h-1 overflow-hidden">
                            <div className={`h-full rounded-full ${scoreBarColor(ente.score)}`} style={{ width: `${ente.score}%` }} />
                          </div>
                        </div>
                        <span className="text-xs tabular-nums text-right text-foreground">{ente.pessoal.toFixed(1)}%</span>
                        <span className="text-xs tabular-nums text-right text-foreground">{ente.divida.toFixed(1)}%</span>
                        <span className="text-xs tabular-nums text-right text-foreground">{ente.credito.toFixed(1)}%</span>
                        <div className="flex justify-center">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${badge.cls}`}>{badge.label}</span>
                        </div>
                      </motion.div>
                    );
                  })
                }
              </div>

              {/* Empty state */}
              {ranking.entities.filter(e =>
                (enteCategory === 'todos' || e.category === enteCategory) &&
                (enteRegion === 'todas' || e.region === enteRegion) &&
                (enteSearch === '' || e.name.toLowerCase().includes(enteSearch.toLowerCase()) || e.uf.toLowerCase().includes(enteSearch.toLowerCase()))
              ).length === 0 && (
                <div className="py-12 text-center text-sm text-muted-foreground">
                  Nenhum ente encontrado para os filtros selecionados.
                </div>
              )}
            </div>

            <p className="text-xs text-muted-foreground mt-3">{ranking.summary.referencia}</p>
          </div>
        </section>

        {/* ── NOTA METODOLÓGICA ────────────────────────────────────────────── */}
        <section className="py-10 bg-background border-t border-border">
          <div className="container mx-auto px-4">
            <button
              onClick={() => setShowMetodo(v => !v)}
              className="w-full flex items-center justify-between gap-3 text-left group"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} className="text-primary shrink-0" />
                <span className="font-semibold text-foreground font-heading">{painel.metodologia.title}</span>
              </div>
              <span className="text-muted-foreground group-hover:text-primary transition-colors">
                {showMetodo ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>

            <AnimatePresence>
              {showMetodo && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' as const }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 space-y-8">

                    {/* Intro */}
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
                      {painel.metodologia.intro}
                    </p>

                    {/* Gráficos */}
                    <div>
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">O que cada gráfico mostra</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {painel.metodologia.graficos.map((g, i) => (
                          <div key={g.id} className="bg-muted/30 border border-border rounded-xl p-4">
                            <div className="flex items-start gap-2 mb-2">
                              <span className="shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                              <span className="text-sm font-semibold text-foreground">{g.titulo}</span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">{g.descricao}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Indicadores */}
                    <div>
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Glossário de indicadores</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {painel.metodologia.indicadores.map(ind => (
                          <div key={ind.id} className="flex gap-3 items-start">
                            <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 inline-block" />
                            <div>
                              <span className="text-sm font-semibold text-foreground">{ind.nome}</span>
                              <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{ind.def}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Aviso */}
                    <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex gap-2 items-start">
                      <Info size={14} className="text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-800 leading-relaxed">{painel.metodologia.aviso}</p>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ── FONTE + CTA ──────────────────────────────────────────────────── */}
        <section className="py-10 bg-background border-t border-border">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground max-w-lg leading-relaxed">{painel.fonte}</p>
            <Link
              to="/ranking"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors shrink-0"
            >
              Ver Ranking completo
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

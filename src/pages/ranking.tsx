import { Helmet } from '@dr.pogodin/react-helmet';
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, Info, BarChart2 } from 'lucide-react';
import { ranking } from 'virtual:content';

// ── Types ─────────────────────────────────────────────────────────────────────
type SortKey = 'rank' | 'name' | 'score' | 'pessoal' | 'divida';
type SortDir = 'asc' | 'desc';

// ── Helpers ───────────────────────────────────────────────────────────────────
function statusColor(status: string) {
  if (status === 'conforme') return 'text-emerald-600 bg-emerald-50 border-emerald-200';
  if (status === 'alerta')   return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-red-600 bg-red-50 border-red-200';
}
function statusLabel(status: string) {
  if (status === 'conforme') return 'Conforme';
  if (status === 'alerta')   return 'Em alerta';
  return 'Crítico';
}
function barColor(status: string) {
  if (status === 'conforme') return 'bg-emerald-500';
  if (status === 'alerta')   return 'bg-amber-400';
  return 'bg-red-500';
}
function limitColor(value: number, limit: number) {
  const pct = value / limit;
  if (pct <= 0.85) return 'text-emerald-600';
  if (pct <= 0.95) return 'text-amber-600';
  return 'text-red-600';
}

// ── Sort icon ─────────────────────────────────────────────────────────────────
function SortIcon({ col, active, dir }: { col: string; active: string; dir: SortDir }) {
  if (active !== col) return <ChevronsUpDown size={13} className="text-muted-foreground/50" />;
  return dir === 'asc'
    ? <ChevronUp size={13} className="text-primary" />
    : <ChevronDown size={13} className="text-primary" />;
}

// ── Score bar ─────────────────────────────────────────────────────────────────
function ScoreBar({ score, status }: { score: number; status: string }) {
  return (
    <div className="flex items-center gap-2 min-w-[100px]">
      <div className="flex-1 bg-muted rounded-full h-1.5 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColor(status)}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${score}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
        />
      </div>
      <span className="text-sm font-bold tabular-nums w-6 text-right">{score}</span>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
const site = 'https://observaofiscal.org';
const pageUrl = `${site}/ranking`;
const title = 'Ranking de Conformidade Fiscal — Observa o Fiscal';
const description = 'Classificação dos entes federativos brasileiros pelo cumprimento da Lei de Responsabilidade Fiscal. Filtre por categoria, região e compare indicadores.';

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

export default function RankingPage() {
  const [search, setSearch]         = useState('');
  const [category, setCategory]     = useState('todos');
  const [region, setRegion]         = useState('todas');
  const [sortKey, setSortKey]       = useState<SortKey>('rank');
  const [sortDir, setSortDir]       = useState<SortDir>('asc');
  const [expanded, setExpanded]     = useState<string | null>(null);
  const [showMethod, setShowMethod] = useState(false);

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir(key === 'rank' ? 'asc' : 'desc'); }
  }

  const filtered = useMemo(() => {
    let list = [...ranking.entities];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(e => e.name.toLowerCase().includes(q) || e.uf.toLowerCase().includes(q));
    }
    if (category !== 'todos') list = list.filter(e => e.category === category);
    if (region !== 'todas')   list = list.filter(e => e.region === region || e.region === 'todas');

    list.sort((a, b) => {
      let va: string | number = a[sortKey];
      let vb: string | number = b[sortKey];
      if (typeof va === 'string') va = va.toLowerCase();
      if (typeof vb === 'string') vb = vb.toLowerCase();
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [search, category, region, sortKey, sortDir]);

  const conformes = filtered.filter(e => e.status === 'conforme').length;
  const alerta    = filtered.filter(e => e.status === 'alerta').length;
  const criticos  = filtered.filter(e => e.status === 'critico').length;

  const thClass = "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide cursor-pointer select-none hover:text-foreground transition-colors whitespace-nowrap";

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
                {ranking.hero.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight font-heading mb-4">
                {ranking.hero.title}
              </h1>
              <p className="text-primary-foreground/70 leading-relaxed">
                {ranking.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── SUMMARY CARDS ────────────────────────────────────────────────── */}
        <section className="bg-background border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' as const }}
                className="bg-card border border-border rounded-xl px-5 py-4 text-center"
              >
                <div className="text-2xl font-bold text-foreground font-heading tabular-nums">{ranking.summary.mediaGeral}</div>
                <div className="text-xs text-muted-foreground mt-1">Média geral (ICF)</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
                className="bg-card border border-emerald-200 rounded-xl px-5 py-4 text-center"
              >
                <div className="text-2xl font-bold text-emerald-600 font-heading tabular-nums">{ranking.summary.conformes}</div>
                <div className="text-xs text-muted-foreground mt-1">Conformes</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' as const }}
                className="bg-card border border-amber-200 rounded-xl px-5 py-4 text-center"
              >
                <div className="text-2xl font-bold text-amber-600 font-heading tabular-nums">{ranking.summary.alerta}</div>
                <div className="text-xs text-muted-foreground mt-1">Em alerta</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' as const }}
                className="bg-card border border-red-200 rounded-xl px-5 py-4 text-center"
              >
                <div className="text-2xl font-bold text-red-600 font-heading tabular-nums">{ranking.summary.criticos}</div>
                <div className="text-xs text-muted-foreground mt-1">Críticos</div>
              </motion.div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 text-right">{ranking.summary.referencia}</p>
          </div>
        </section>

        {/* ── FILTERS + TABLE ──────────────────────────────────────────────── */}
        <section className="py-10 bg-background">
          <div className="container mx-auto px-4">

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-3 mb-6">
              {/* Search */}
              <div className="relative flex-1 max-w-sm">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={ranking.filters.searchPlaceholder}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>

              {/* Category */}
              <div className="flex gap-1 flex-wrap">
                {ranking.filters.categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      category === cat.value
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Region */}
              <select
                value={region}
                onChange={e => setRegion(e.target.value)}
                className="text-sm border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground"
              >
                {ranking.filters.regions.map(r => (
                  <option key={r.id} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            {/* Result count + methodology toggle */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground tabular-nums">{filtered.length}</span> ente{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
                {' · '}
                <span className="text-emerald-600 font-semibold">{conformes} conforme{conformes !== 1 ? 's' : ''}</span>
                {' · '}
                <span className="text-amber-600 font-semibold">{alerta} em alerta</span>
                {' · '}
                <span className="text-red-600 font-semibold">{criticos} crítico{criticos !== 1 ? 's' : ''}</span>
              </p>
              <button
                onClick={() => setShowMethod(v => !v)}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                <Info size={13} />
                <span>Como o índice é calculado?</span>
              </button>
            </div>

            {/* Methodology panel */}
            <AnimatePresence>
              {showMethod && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' as const }}
                  className="overflow-hidden mb-6"
                >
                  <div className="bg-muted/40 border border-border rounded-xl p-6 space-y-6">

                    {/* Título + intro */}
                    <div>
                      <h3 className="font-bold text-foreground font-heading text-lg mb-2">{ranking.methodology.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{ranking.methodology.intro}</p>
                    </div>

                    {/* Dimensões com pesos e descrições */}
                    <div>
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Dimensões e pesos</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {ranking.methodology.dimensions.map(d => (
                          <div key={d.id} className="bg-background border border-border rounded-lg p-4 flex gap-4">
                            <div className="shrink-0 text-center w-14">
                              <div className="text-2xl font-bold text-primary font-heading leading-none">{d.weight}%</div>
                              <div className="text-xs text-muted-foreground mt-0.5">peso</div>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-foreground mb-1">{d.label}</div>
                              <div className="text-xs text-muted-foreground leading-relaxed">{d.desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Fontes */}
                    <div>
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Fontes de dados</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ranking.methodology.sources.map(s => (
                          <div key={s.id} className="flex gap-2 items-start">
                            <span className="shrink-0 mt-0.5 w-1.5 h-1.5 rounded-full bg-primary/60 inline-block" />
                            <div>
                              <span className="text-xs font-semibold text-foreground">{s.label}</span>
                              <span className="text-xs text-muted-foreground"> — {s.desc}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Limitações */}
                    <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                      <div className="flex gap-2 items-start">
                        <Info size={14} className="text-amber-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-800 leading-relaxed">{ranking.methodology.limitations}</p>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-5 text-xs text-muted-foreground">
              {ranking.legend.items.map(l => (
                <span key={l.id} className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full inline-block ${
                    l.color === 'emerald' ? 'bg-emerald-500' : l.color === 'amber' ? 'bg-amber-400' : 'bg-red-500'
                  }`} />
                  <span className="font-medium">{l.label}</span>
                  <span className="text-muted-foreground/60">{l.range}</span>
                </span>
              ))}
            </div>

            {/* Table */}
            <div className="border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/40 border-b border-border">
                    <tr>
                      <th className={thClass} onClick={() => handleSort('rank')}>
                        <span className="inline-flex items-center gap-1"># <SortIcon col="rank" active={sortKey} dir={sortDir} /></span>
                      </th>
                      <th className={thClass} onClick={() => handleSort('name')}>
                        <span className="inline-flex items-center gap-1">Ente <SortIcon col="name" active={sortKey} dir={sortDir} /></span>
                      </th>
                      <th className={`${thClass} hidden md:table-cell`}>Categoria</th>
                      <th className={`${thClass} hidden lg:table-cell`}>Região</th>
                      <th className={thClass} onClick={() => handleSort('score')}>
                        <span className="inline-flex items-center gap-1">ICF <SortIcon col="score" active={sortKey} dir={sortDir} /></span>
                      </th>
                      <th className={`${thClass} hidden md:table-cell`}>Status</th>
                      <th className={`${thClass} hidden lg:table-cell`} onClick={() => handleSort('pessoal')}>
                        <span className="inline-flex items-center gap-1">Pessoal % <SortIcon col="pessoal" active={sortKey} dir={sortDir} /></span>
                      </th>
                      <th className={`${thClass} hidden lg:table-cell`} onClick={() => handleSort('divida')}>
                        <span className="inline-flex items-center gap-1">Dívida % <SortIcon col="divida" active={sortKey} dir={sortDir} /></span>
                      </th>
                      <th className={thClass}></th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence mode="popLayout">
                      {filtered.length === 0 && (
                        <tr>
                          <td colSpan={9} className="px-4 py-12 text-center text-muted-foreground text-sm">
                            Nenhum ente encontrado com os filtros selecionados.
                          </td>
                        </tr>
                      )}
                      {filtered.map((entity, i) => (
                        <>
                          <motion.tr
                            key={entity.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className={`border-b border-border last:border-0 hover:bg-muted/30 transition-colors cursor-pointer ${expanded === entity.id ? 'bg-muted/20' : ''}`}
                            onClick={() => setExpanded(expanded === entity.id ? null : entity.id)}
                          >
                            {/* Rank */}
                            <td className="px-4 py-3 tabular-nums text-muted-foreground font-mono text-xs w-10">
                              {i + 1}
                            </td>
                            {/* Name */}
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">{entity.name}</span>
                                <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono hidden sm:inline">{entity.uf}</span>
                              </div>
                            </td>
                            {/* Category */}
                            <td className="px-4 py-3 hidden md:table-cell">
                              <span className="text-xs text-muted-foreground capitalize">{entity.category === 'uniao' ? 'União' : entity.category === 'estados' ? 'Estado' : 'Município'}</span>
                            </td>
                            {/* Region */}
                            <td className="px-4 py-3 hidden lg:table-cell">
                              <span className="text-xs text-muted-foreground capitalize">{entity.region === 'todas' ? '—' : entity.region.replace('-', ' ')}</span>
                            </td>
                            {/* Score */}
                            <td className="px-4 py-3">
                              <ScoreBar score={entity.score} status={entity.status} />
                            </td>
                            {/* Status badge */}
                            <td className="px-4 py-3 hidden md:table-cell">
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${statusColor(entity.status)}`}>
                                {statusLabel(entity.status)}
                              </span>
                            </td>
                            {/* Pessoal */}
                            <td className="px-4 py-3 hidden lg:table-cell">
                              <span className={`text-xs font-mono font-semibold tabular-nums ${limitColor(entity.pessoal, entity.category === 'uniao' ? 50 : 60)}`}>
                                {entity.pessoal.toFixed(1)}%
                              </span>
                            </td>
                            {/* Dívida */}
                            <td className="px-4 py-3 hidden lg:table-cell">
                              <span className={`text-xs font-mono font-semibold tabular-nums ${entity.category === 'uniao' ? 'text-muted-foreground' : limitColor(entity.divida, entity.category === 'estados' ? 200 : 120)}`}>
                                {entity.divida.toFixed(1)}%
                              </span>
                            </td>
                            {/* Expand */}
                            <td className="px-4 py-3 text-right">
                              {expanded === entity.id
                                ? <ChevronUp size={15} className="text-muted-foreground inline" />
                                : <ChevronDown size={15} className="text-muted-foreground inline" />
                              }
                            </td>
                          </motion.tr>

                          {/* Expanded detail row */}
                          {expanded === entity.id && (
                            <motion.tr
                              key={`${entity.id}-detail`}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="bg-muted/10 border-b border-border"
                            >
                              <td colSpan={9} className="px-6 py-5">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                  <div>
                                    <div className="text-xs text-muted-foreground mb-1">Gastos com pessoal</div>
                                    <div className={`text-lg font-bold font-heading tabular-nums ${limitColor(entity.pessoal, entity.category === 'uniao' ? 50 : 60)}`}>
                                      {entity.pessoal.toFixed(1)}%
                                    </div>
                                    <div className="text-xs text-muted-foreground">Limite: {entity.category === 'uniao' ? '50%' : '60%'} RCL</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-muted-foreground mb-1">Dívida consolidada</div>
                                    <div className={`text-lg font-bold font-heading tabular-nums ${entity.category === 'uniao' ? 'text-muted-foreground' : limitColor(entity.divida, entity.category === 'estados' ? 200 : 120)}`}>
                                      {entity.divida.toFixed(1)}%
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                      {entity.category === 'uniao' ? 'Sem teto fixo (lei orçamentária própria)' : `Limite: ${entity.category === 'estados' ? 200 : 120}% RCL`}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-muted-foreground mb-1">Operações de crédito</div>
                                    <div className={`text-lg font-bold font-heading tabular-nums ${limitColor(entity.credito, 16)}`}>
                                      {entity.credito.toFixed(1)}%
                                    </div>
                                    <div className="text-xs text-muted-foreground">Limite: 16% RCL</div>
                                  </div>
                                  <div>
                                    <div className="text-xs text-muted-foreground mb-1">Transparência ativa</div>
                                    <div className={`text-lg font-bold font-heading tabular-nums ${entity.transparencia >= 80 ? 'text-emerald-600' : entity.transparencia >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                                      {entity.transparencia}/100
                                    </div>
                                    <div className="text-xs text-muted-foreground">Índice de transparência</div>
                                  </div>
                                </div>
                                <div className="mt-4 flex items-center gap-2">
                                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusColor(entity.status)}`}>
                                    {statusLabel(entity.status)}
                                  </span>
                                  <span className="text-xs text-muted-foreground">
                                    ICF: <span className="font-bold text-foreground">{entity.score}</span>/100
                                  </span>
                                </div>
                              </td>
                            </motion.tr>
                          )}
                        </>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-4">
              * Dados reais extraídos do Siconfi/STN (RREO e RGF), com Índice de Aderência à LRF calculado por metodologia própria do Observa o Fiscal — ver "{ranking.summary.referencia}".
              Clique em qualquer linha para ver o detalhamento por indicador.
            </p>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="py-16 bg-muted/20 border-t border-border">
          <div className="container mx-auto px-4 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-3"
            >
              Quer explorar os dados em profundidade?
            </motion.h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Acesse o Painel de Indicadores para séries históricas, gráficos interativos e comparações entre entes.
            </p>
            <Link
              to="/painel"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <BarChart2 size={16} />
              <span>Acessar o Painel</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

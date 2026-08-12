import { Helmet } from '@dr.pogodin/react-helmet';
import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Download, FileText, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { relatorios } from 'virtual:content';

// ── Helpers ───────────────────────────────────────────────────────────────────
function categoryColor(cat: string) {
  if (cat === 'relatorio') return 'bg-primary/10 text-primary border-primary/20';
  if (cat === 'nota')      return 'bg-secondary/10 text-secondary border-secondary/20';
  if (cat === 'analise')   return 'bg-accent/10 text-accent border-accent/20';
  return 'bg-muted text-muted-foreground border-border';
}
function categoryLabel(cat: string) {
  if (cat === 'relatorio') return 'Relatório';
  if (cat === 'nota')      return 'Nota Técnica';
  if (cat === 'analise')   return 'Análise';
  return 'Boletim';
}

// ── SEO ───────────────────────────────────────────────────────────────────────
const site    = 'https://observaofiscal.org';
const pageUrl = `${site}/relatorios`;
const title   = 'Relatórios e Publicações — Observa o Fiscal';
const desc    = 'Biblioteca de relatórios, notas técnicas, análises e boletins sobre o cumprimento da Lei de Responsabilidade Fiscal no Brasil. Acesso gratuito.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${pageUrl}#webpage`,
  name: title,
  url: pageUrl,
  description: desc,
  isPartOf: { '@id': `${site}/#website` },
  about: { '@id': `${site}/#organization` },
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function RelatoriosPage() {
  const [search,   setSearch]   = useState('');
  const [category, setCategory] = useState('todos');
  const [year,     setYear]     = useState('todos');

  const filtered = useMemo(() => {
    let list = [...relatorios.publications];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (category !== 'todos') list = list.filter(p => p.category === category);
    if (year !== 'todos')     list = list.filter(p => p.year === year);
    return list;
  }, [search, category, year]);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={desc} />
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
                {relatorios.hero.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight font-heading mb-4">
                {relatorios.hero.title}
              </h1>
              <p className="text-primary-foreground/70 leading-relaxed">
                {relatorios.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── STATS ────────────────────────────────────────────────────────── */}
        <section className="bg-background border-b border-border">
          <div className="container mx-auto px-4 py-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatorios.stats.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: 'easeOut' as const }}
                  className="text-center py-3"
                >
                  <div className="text-2xl font-bold text-primary font-heading tabular-nums">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURED ─────────────────────────────────────────────────────── */}
        <section className="py-10 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="relative overflow-hidden bg-primary rounded-2xl p-8 md:p-10"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(hsl(var(--primary-foreground) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground) / 0.04) 1px, transparent 1px)`,
                  backgroundSize: '32px 32px',
                }}
              />
              {/* Decorative icon */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
                <BookOpen size={120} className="text-primary-foreground" />
              </div>

              <div className="relative max-w-xl">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-semibold text-primary-foreground/60 uppercase tracking-widest">
                    {relatorios.featured.eyebrow}
                  </span>
                  {relatorios.featured.badge && (
                    <span className="text-xs font-bold bg-primary-foreground text-primary px-2 py-0.5 rounded-full">
                      {relatorios.featured.badge}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground font-heading mb-3 leading-snug">
                  {relatorios.featured.title}
                </h2>
                <p className="text-primary-foreground/75 text-sm leading-relaxed mb-2">
                  {relatorios.featured.description}
                </p>
                <p className="text-primary-foreground/50 text-xs mb-6">
                  {relatorios.featured.meta}
                </p>
                <a
                  href={relatorios.featured.downloadUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-foreground text-primary font-semibold text-sm hover:bg-primary-foreground/90 transition-colors"
                >
                  <Download size={15} />
                  <span>{relatorios.featured.downloadLabel}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── FILTERS + GRID ───────────────────────────────────────────────── */}
        <section className="pb-16 bg-background">
          <div className="container mx-auto px-4">

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-3 mb-8">
              <div className="relative flex-1 max-w-sm">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={relatorios.filters.searchPlaceholder}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>

              <div className="flex gap-1 flex-wrap">
                {relatorios.filters.categories.map(cat => (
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

              <select
                value={year}
                onChange={e => setYear(e.target.value)}
                className="text-sm border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground"
              >
                {relatorios.filters.years.map(y => (
                  <option key={y.id} value={y.value}>{y.label}</option>
                ))}
              </select>
            </div>

            {/* Count */}
            <p className="text-sm text-muted-foreground mb-6">
              <span className="font-semibold text-foreground tabular-nums">{filtered.length}</span>{' '}
              publicaç{filtered.length === 1 ? 'ão' : 'ões'} encontrada{filtered.length !== 1 ? 's' : ''}
            </p>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <FileText size={40} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">Nenhuma publicação encontrada com os filtros selecionados.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((pub, i) => (
                  <motion.div
                    key={pub.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (i % 3) * 0.07, ease: 'easeOut' as const }}
                    className="bg-card border border-border rounded-xl p-5 flex flex-col hover:border-primary/30 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${categoryColor(pub.category)}`}>
                        {categoryLabel(pub.category)}
                      </span>
                      {pub.badge && (
                        <span className="text-xs font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-full shrink-0">
                          {pub.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-semibold text-foreground font-heading text-sm leading-snug mb-2 flex-1">
                      {pub.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      {pub.description}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
                      <div className="text-xs text-muted-foreground">
                        <span>{pub.date}</span>
                        <span className="mx-1.5">·</span>
                        <span>{pub.pages} pág.</span>
                      </div>
                      <a
                        href={pub.downloadUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                        aria-label={`Baixar ${pub.title}`}
                      >
                        <Download size={13} />
                        <span>Baixar</span>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── CTA NEWSLETTER ───────────────────────────────────────────────── */}
        <section className="py-16 bg-foreground relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-1 bg-primary pointer-events-none" />
          <div className="container mx-auto px-4">
            <div className="max-w-xl">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="text-2xl md:text-3xl font-bold text-background font-heading mb-3"
              >
                {relatorios.cta.title}
              </motion.h2>
              <p className="text-background/70 mb-6 leading-relaxed">
                {relatorios.cta.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-2 max-w-md">
                <input
                  type="email"
                  placeholder={relatorios.cta.placeholder}
                  className="flex-1 px-4 py-2.5 rounded-lg text-sm bg-background/10 border border-background/20 text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                />
                <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors shrink-0">
                  {relatorios.cta.button}
                  <ArrowRight size={14} />
                </button>
              </div>
              <p className="text-xs text-background/40 mt-3">{relatorios.cta.disclaimer}</p>
            </div>
          </div>
        </section>

        {/* ── LINK PAINEL ──────────────────────────────────────────────────── */}
        <section className="py-10 bg-background border-t border-border">
          <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Quer explorar os dados por trás dos relatórios?
            </p>
            <Link
              to="/painel"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Acessar o Painel de Indicadores
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

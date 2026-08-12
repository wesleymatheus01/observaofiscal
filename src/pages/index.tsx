import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, TrendingUp, TrendingDown, ChevronRight, FileText, BarChart2, Award } from 'lucide-react';
import { home } from 'virtual:content';
import DoacaoPix from '@/components/DoacaoPix';

// ── Count-up hook ──────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ── Per-stat count-up components (one per stat slot, no content props passed) ──
function Stat0({ started }: { started: boolean }) {
  const c = useCountUp(home.hero.stats[0].value, 1500, started);
  return <span className="tabular-nums">{c.toLocaleString('pt-BR')}</span>;
}
function Stat1({ started }: { started: boolean }) {
  const c = useCountUp(home.hero.stats[1].value, 1500, started);
  return <span className="tabular-nums">{c.toLocaleString('pt-BR')}</span>;
}
function Stat2({ started }: { started: boolean }) {
  const c = useCountUp(home.hero.stats[2].value, 1500, started);
  return <span className="tabular-nums">{c.toLocaleString('pt-BR')}</span>;
}

// ── Brazil Map SVG (decorative) ────────────────────────────────────────────────
function BrazilMapDecor() {
  return (
    <svg viewBox="0 0 400 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-10" aria-hidden="true">
      <path d="M200 20 C160 30 120 50 100 80 C80 110 70 140 60 170 C50 200 40 230 50 260 C60 290 80 310 100 330 C120 350 150 365 180 375 C210 385 240 385 265 375 C290 365 310 345 325 320 C340 295 345 265 340 235 C335 205 320 180 310 155 C300 130 295 105 285 82 C275 59 260 38 240 25 C225 15 215 18 200 20Z" fill="white"/>
      <path d="M200 20 L220 15 L240 25 L260 40 L275 60 L285 82 L295 105 L305 130 L315 155 L325 180 L335 205 L340 235 L338 265 L328 290 L312 315 L292 338 L268 352 L242 362 L215 368 L188 365 L162 355 L138 340 L118 320 L102 298 L90 272 L82 245 L80 218 L84 192 L92 168 L104 146 L118 126 L134 108 L152 92 L170 78 L186 64 L196 48 Z" stroke="white" strokeWidth="1.5" fill="none"/>
      <line x1="150" y1="150" x2="250" y2="150" stroke="white" strokeWidth="0.5" opacity="0.5"/>
      <line x1="130" y1="200" x2="270" y2="200" stroke="white" strokeWidth="0.5" opacity="0.5"/>
      <line x1="120" y1="250" x2="280" y2="250" stroke="white" strokeWidth="0.5" opacity="0.5"/>
      <line x1="140" y1="300" x2="260" y2="300" stroke="white" strokeWidth="0.5" opacity="0.5"/>
      <line x1="200" y1="50" x2="200" y2="370" stroke="white" strokeWidth="0.5" opacity="0.5"/>
      <line x1="160" y1="60" x2="160" y2="360" stroke="white" strokeWidth="0.5" opacity="0.3"/>
      <line x1="240" y1="60" x2="240" y2="360" stroke="white" strokeWidth="0.5" opacity="0.3"/>
    </svg>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeroVisible(true); },
      { threshold: 0.2 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const site = 'https://observaofiscal.org';
  const title = 'Observa o Fiscal — Observatório da Lei de Responsabilidade Fiscal no Brasil';
  const description = 'Acompanhe como União, Estados e Municípios cumprem a Lei de Responsabilidade Fiscal. Dados públicos, análise independente e linguagem acessível para todos os cidadãos.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${site}/#website`, name: 'Observa o Fiscal', url: `${site}/` },
      { '@type': 'Organization', '@id': `${site}/#organization`, name: 'Observa o Fiscal', url: `${site}/`, description, logo: `${site}/og-image.svg` },
      {
        '@type': 'WebPage',
        '@id': `${site}/#webpage`,
        url: `${site}/`,
        name: title,
        isPartOf: { '@id': `${site}/#website` },
        about: { '@id': `${site}/#organization` },
        datePublished: '2025-01-01',
        dateModified: '2026-08-12',
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={site} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={site} />
        <meta property="og:image" content={`${site}/og-image.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${site}/og-image.svg`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section ref={heroRef} className="relative overflow-hidden bg-primary">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(hsl(var(--primary-foreground) / 0.03) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground) / 0.03) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />
          <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none select-none">
            <BrazilMapDecor />
          </div>

          <div className="relative container mx-auto px-4 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={heroVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: 'easeOut' as const }}
              className="max-w-2xl"
            >
              <span className="inline-block text-xs font-semibold text-primary-foreground/60 uppercase tracking-widest mb-4 border border-primary-foreground/20 rounded-full px-3 py-1">
                Lei de Responsabilidade Fiscal · LC 101/2000
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight font-heading mb-6">
                {home.hero.title}
              </h1>
              <p className="text-lg text-primary-foreground/75 leading-relaxed mb-8 max-w-xl">
                {home.hero.subtitle}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/painel"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-background text-primary font-semibold text-sm hover:bg-background/90 transition-colors"
                >
                  <BarChart2 size={16} />
                  <span>{home.hero.ctaPrimary}</span>
                </Link>
                <Link
                  to="/ranking"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-colors"
                >
                  <Award size={16} />
                  <span>{home.hero.ctaSecondary}</span>
                </Link>
              </div>
            </motion.div>

            {/* Stats — each card inlined, count-up via slot-specific components */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' as const }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-5 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground font-heading">
                  <span>{home.hero.stats[0].prefix}</span><Stat0 started={heroVisible} /><span>{home.hero.stats[0].suffix}</span>
                </div>
                <div className="text-sm text-primary-foreground/70 mt-1 leading-snug">{home.hero.stats[0].label}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' as const }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-5 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground font-heading">
                  <span>{home.hero.stats[1].prefix}</span><Stat1 started={heroVisible} /><span>{home.hero.stats[1].suffix}</span>
                </div>
                <div className="text-sm text-primary-foreground/70 mt-1 leading-snug">{home.hero.stats[1].label}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' as const }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-5 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground font-heading">
                  <span>{home.hero.stats[2].prefix}</span><Stat2 started={heroVisible} /><span>{home.hero.stats[2].suffix}</span>
                </div>
                <div className="text-sm text-primary-foreground/70 mt-1 leading-snug">{home.hero.stats[2].label}</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── COMO FUNCIONA ─────────────────────────────────────────────────── */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="text-3xl md:text-4xl font-bold text-foreground font-heading mb-3"
              >
                {home.howItWorks.title}
              </motion.h2>
              <p className="text-muted-foreground max-w-xl mx-auto">{home.howItWorks.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {home.howItWorks.steps.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
                  className="relative"
                >
                  {i < home.howItWorks.steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-px bg-border -translate-x-4 z-0" />
                  )}
                  <div className="relative z-10 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="text-5xl font-bold text-primary/15 font-heading leading-none mb-4 select-none">
                      {step.number}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground font-heading mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── RANKING ───────────────────────────────────────────────────────── */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: 'easeOut' as const }}
                  className="text-3xl md:text-4xl font-bold text-foreground font-heading mb-2"
                >
                  {home.ranking.title}
                </motion.h2>
                <p className="text-muted-foreground max-w-lg">{home.ranking.subtitle}</p>
              </div>
              <Link
                to="/ranking"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                {home.ranking.cta} <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {/* Top 5 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp size={18} className="text-emerald-500" />
                  <h3 className="font-semibold text-foreground font-heading">Maior conformidade</h3>
                </div>
                <div className="flex flex-col gap-4">
                  {home.ranking.topStates.map((state, i) => (
                    <div key={state.id}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground w-4 tabular-nums">{i + 1}.</span>
                        <span className="text-sm font-medium text-foreground">{state.name}</span>
                        <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono">{state.uf}</span>
                      </div>
                      {/* Score bar — inlined */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-emerald-500"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${state.score}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' as const }}
                          />
                        </div>
                        <span className="text-sm font-semibold tabular-nums w-8 text-right text-emerald-600">{state.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom 5 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-5">
                  <TrendingDown size={18} className="text-red-500" />
                  <h3 className="font-semibold text-foreground font-heading">Menor conformidade</h3>
                </div>
                <div className="flex flex-col gap-4">
                  {home.ranking.bottomStates.map((state, i) => (
                    <div key={state.id}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground w-4 tabular-nums">{i + 1}.</span>
                        <span className="text-sm font-medium text-foreground">{state.name}</span>
                        <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono">{state.uf}</span>
                      </div>
                      {/* Score bar — inlined, color driven by status value */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${state.status === 'critico' ? 'bg-red-500' : 'bg-amber-400'}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${state.score}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' as const }}
                          />
                        </div>
                        <span className={`text-sm font-semibold tabular-nums w-8 text-right ${state.status === 'critico' ? 'text-red-600' : 'text-amber-600'}`}>
                          {state.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Conforme (≥ 80)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-400 inline-block" /> Em alerta (50–79)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500 inline-block" /> Crítico (&lt; 50)</span>
            </div>
          </div>
        </section>

        {/* ── RELATÓRIOS ────────────────────────────────────────────────────── */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: 'easeOut' as const }}
                  className="text-3xl md:text-4xl font-bold text-foreground font-heading mb-2"
                >
                  {home.reports.title}
                </motion.h2>
                <p className="text-muted-foreground max-w-lg">{home.reports.subtitle}</p>
              </div>
              <Link
                to="/relatorios"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                {home.reports.cta} <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {home.reports.items.map((report, i) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
                  className="bg-card border border-border rounded-xl p-6 flex flex-col hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                      {report.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{report.date}</span>
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <FileText size={20} className="text-muted-foreground shrink-0 mt-0.5" />
                    <h3 className="text-sm font-semibold text-foreground font-heading leading-snug">
                      {report.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-5">
                    {report.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">{report.entity}</span>
                    <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                      <Download size={13} />
                      <span>Download</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DOAÇÃO PIX ─────────────────────────────────────────────────────── */}
        <DoacaoPix />

        {/* ── CTA FINAL ─────────────────────────────────────────────────────── */}
        <section className="py-20 relative overflow-hidden bg-foreground">
          <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden lg:flex items-end gap-2 opacity-10" aria-hidden="true">
            {[60, 80, 45, 90, 70, 55, 85, 40, 75, 65].map((h, i) => (
              <div
                key={i}
                className="w-6 bg-background rounded-t"
                style={{ height: `${h * 1.4}px` }}
              />
            ))}
          </div>

          <div className="relative container mx-auto px-4">
            <div className="max-w-xl">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="text-3xl md:text-4xl font-bold text-background font-heading mb-4"
              >
                {home.cta.title}
              </motion.h2>
              <p className="text-background/70 text-lg mb-8 leading-relaxed">
                {home.cta.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 items-start">
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
                >
                  {home.cta.button}
                  <ArrowRight size={16} />
                </Link>
                <p className="text-background/40 text-xs self-center">{home.cta.note}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

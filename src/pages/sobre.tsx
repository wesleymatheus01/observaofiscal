import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Database, Users, ArrowRight, BarChart2 } from 'lucide-react';
import DoacaoPix from '@/components/DoacaoPix';
import { sobre } from 'virtual:content';

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield size={24} />,
  database: <Database size={24} />,
  users: <Users size={24} />,
};

const site = 'https://observaofiscal.org';
const pageUrl = `${site}/sobre`;
const title = 'Quem Somos — Observa o Fiscal';
const description = 'Conheça a missão, metodologia e pilares do Observa o Fiscal — iniciativa cidadã independente de monitoramento da Lei de Responsabilidade Fiscal no Brasil.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${pageUrl}#webpage`,
  name: title,
  url: pageUrl,
  description,
  isPartOf: { '@id': `${site}/#website` },
  about: { '@id': `${site}/#organization` },
};

export default function SobrePage() {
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
          {/* Decorative vertical lines */}
          <div className="absolute right-0 top-0 h-full w-px bg-primary-foreground/10 pointer-events-none" />
          <div className="absolute right-16 top-0 h-full w-px bg-primary-foreground/5 pointer-events-none" />
          <div className="absolute right-32 top-0 h-full w-px bg-primary-foreground/5 pointer-events-none" />

          <div className="container mx-auto px-4 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const }}
              className="max-w-2xl"
            >
              <span className="inline-block text-xs font-semibold text-primary-foreground/60 uppercase tracking-widest mb-4 border border-primary-foreground/20 rounded-full px-3 py-1">
                {sobre.hero.eyebrow}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground leading-tight font-heading mb-6">
                {sobre.hero.title}
              </h1>
              <p className="text-lg text-primary-foreground/75 leading-relaxed max-w-xl">
                {sobre.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── MISSÃO ───────────────────────────────────────────────────────── */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
              {/* Story */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-6">
                  {sobre.story.title}
                </h2>
                <div className="flex flex-col gap-4">
                  {sobre.story.paragraphs.map((p) => (
                    <p key={p.id} className="text-muted-foreground leading-relaxed">
                      {p.text}
                    </p>
                  ))}
                </div>
              </motion.div>

              {/* Mission box */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
              >
                <div className="bg-primary rounded-2xl p-8 relative overflow-hidden">
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage: `linear-gradient(hsl(var(--primary-foreground) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground) / 0.04) 1px, transparent 1px)`,
                      backgroundSize: '32px 32px',
                    }}
                  />
                  <div className="relative">
                    <span className="text-xs font-semibold text-primary-foreground/60 uppercase tracking-widest mb-4 block">
                      {sobre.mission.title}
                    </span>
                    <blockquote className="text-primary-foreground text-lg leading-relaxed font-medium italic">
                      "{sobre.mission.text}"
                    </blockquote>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── PILARES ──────────────────────────────────────────────────────── */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="text-3xl md:text-4xl font-bold text-foreground font-heading mb-3"
              >
                {sobre.pillars.title}
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {sobre.pillars.items.map((pillar, i) => (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    {iconMap[pillar.icon] ?? <Shield size={24} />}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground font-heading mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── METODOLOGIA ──────────────────────────────────────────────────── */}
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
                {sobre.methodology.title}
              </motion.h2>
              <p className="text-muted-foreground max-w-xl mx-auto">{sobre.methodology.subtitle}</p>
            </div>

            <div className="max-w-3xl mx-auto flex flex-col gap-6">
              {sobre.methodology.steps.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' as const }}
                  className="flex gap-6 items-start"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold font-heading text-sm">
                    {step.number}
                  </div>
                  <div className="pt-1">
                    <h3 className="font-semibold text-foreground font-heading mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── O QUE É A LRF ────────────────────────────────────────────────── */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="mb-10"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-foreground font-heading mb-3">
                  {sobre.lrf.title}
                </h2>
                <p className="text-muted-foreground max-w-xl">{sobre.lrf.subtitle}</p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                <motion.p
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: 'easeOut' as const }}
                  className="text-muted-foreground leading-relaxed"
                >
                  {sobre.lrf.text}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: 'easeOut' as const }}
                  className="flex flex-col gap-4"
                >
                  {sobre.lrf.highlights.map((h) => (
                    <div key={h.id} className="bg-card border border-border rounded-xl px-6 py-4 flex items-center gap-5">
                      <div className="text-3xl font-bold text-primary font-heading tabular-nums shrink-0">
                        {h.value}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{h.label}</div>
                        <div className="text-xs text-muted-foreground">{h.description}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ── DOAÇÃO PIX ───────────────────────────────────────────────── */}
        <DoacaoPix />

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="py-20 bg-foreground relative overflow-hidden">
          <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden lg:flex items-end gap-2 opacity-10" aria-hidden="true">
            {[50, 70, 40, 85, 60, 75, 45, 90, 55, 65].map((h, i) => (
              <div key={i} className="w-6 bg-background rounded-t" style={{ height: `${h * 1.4}px` }} />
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
                {sobre.cta.title}
              </motion.h2>
              <p className="text-background/70 text-lg mb-8 leading-relaxed">
                {sobre.cta.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
                >
                  {sobre.cta.button}
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/painel"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-background/20 text-background font-semibold text-sm hover:bg-background/10 transition-colors"
                >
                  <BarChart2 size={16} />
                  <span>{sobre.cta.secondaryButton}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

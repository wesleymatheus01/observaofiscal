import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Github, Code2, Database, Server, Layout, FolderOpen, FileJson, GitBranch, GitPullRequest, ExternalLink, Copy, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { codigo } from 'virtual:content';

// ── Icon map ──────────────────────────────────────────────────────────────────
const stackIconMap: Record<string, React.ReactNode> = {
  react:   <Code2 size={20} />,
  vite:    <Code2 size={20} />,
  tailwind:<Layout size={20} />,
  router:  <GitBranch size={20} />,
  express: <Server size={20} />,
  node:    <Server size={20} />,
  json:    <FileJson size={20} />,
  data:    <Database size={20} />,
};

const categoryColors: Record<string, string> = {
  Frontend: 'bg-primary/10 text-primary border-primary/20',
  Backend:  'bg-secondary/10 text-secondary border-secondary/20',
  Dados:    'bg-accent/10 text-accent border-accent/20',
};

// ── SEO ───────────────────────────────────────────────────────────────────────
const site    = 'https://observaofiscal.org';
const pageUrl = `${site}/codigo`;
const title   = 'Código Aberto — Observa o Fiscal';
const desc    = 'O Observa o Fiscal é um projeto de código aberto sob licença MIT. Conheça a stack tecnológica, a arquitetura e como contribuir com o observatório fiscal.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${pageUrl}#webpage`,
  name: title,
  url: pageUrl,
  description: desc,
  isPartOf: { '@id': `${site}/#website` },
  about: { '@id': `${site}/#organization` },
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function CodigoPage() {
  const [copied, setCopied] = useState(false);

  function handleCopyLicense() {
    navigator.clipboard.writeText(
      `MIT License\n\nCopyright (c) ${codigo.license.year} ${codigo.license.holder}\n\n${codigo.license.fullText}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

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
          {/* Decorative code lines */}
          <div className="absolute right-0 top-0 h-full w-1/3 pointer-events-none hidden lg:flex flex-col justify-center gap-3 pr-16 opacity-10">
            {[
              "const ente = await fetch('/api/ranking');",
              'const icf = calcularICF(pessoal, divida);',
              "if (icf >= 70) status = 'conforme';",
              'export default function Painel() {',
              '  return <Indicadores data={ente} />',
              '}',
            ].map((line, i) => (
              <div key={i} className="font-mono text-sm text-primary-foreground whitespace-nowrap">{line}</div>
            ))}
          </div>

          <div className="container mx-auto px-4 py-16 md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="max-w-2xl"
            >
              <span className="inline-block text-xs font-semibold text-primary-foreground/60 uppercase tracking-widest mb-4 border border-primary-foreground/20 rounded-full px-3 py-1">
                {codigo.hero.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight font-heading mb-4">
                {codigo.hero.title}
              </h1>
              <p className="text-primary-foreground/70 leading-relaxed max-w-xl">
                {codigo.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── GITHUB CTA ───────────────────────────────────────────────────── */}
        <section className="py-10 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 bg-card border border-border rounded-2xl p-6 md:p-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-foreground text-background flex items-center justify-center shrink-0">
                  <Github size={24} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">{codigo.github.label}</div>
                  <div className="font-mono text-sm font-semibold text-foreground break-all">
                    {codigo.github.url}
                  </div>
                </div>
              </div>
              <a
                href={codigo.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background font-semibold text-sm hover:bg-foreground/90 transition-colors shrink-0"
              >
                <Github size={15} />
                <span>{codigo.github.buttonLabel}</span>
                <ExternalLink size={13} className="opacity-60" />
              </a>
            </motion.div>
            <p className="text-xs text-muted-foreground mt-3 text-center">{codigo.github.note}</p>
          </div>
        </section>

        {/* ── STACK ────────────────────────────────────────────────────────── */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-2">
                {codigo.stack.title}
              </h2>
              <p className="text-muted-foreground">{codigo.stack.subtitle}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {codigo.stack.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.07, ease: 'easeOut' as const }}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3 hover:border-primary/30 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      {stackIconMap[item.icon] ?? <Code2 size={20} />}
                    </div>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${categoryColors[item.category] ?? 'bg-muted text-muted-foreground border-border'}`}>
                      {item.category}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground font-heading text-sm mb-1">{item.name}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ARCHITECTURE ─────────────────────────────────────────────────── */}
        <section className="py-16 bg-muted/20 border-y border-border">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-2">
                {codigo.architecture.title}
              </h2>
              <p className="text-muted-foreground">{codigo.architecture.subtitle}</p>
            </motion.div>

            <div className="max-w-2xl">
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                {/* Header bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-foreground/5 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-400/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <div className="w-3 h-3 rounded-full bg-green-400/60" />
                  <span className="ml-2 text-xs font-mono text-muted-foreground">observaofiscal/</span>
                </div>
                <div className="divide-y divide-border">
                  {codigo.architecture.items.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.06, ease: 'easeOut' as const }}
                      className="flex items-start gap-4 px-5 py-4 hover:bg-muted/30 transition-colors"
                    >
                      <FolderOpen size={16} className="text-primary shrink-0 mt-0.5" />
                      <div>
                        <code className="text-sm font-mono font-semibold text-foreground">{item.path}</code>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTRIBUTE ───────────────────────────────────────────────────── */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-2">
                {codigo.contribute.title}
              </h2>
              <p className="text-muted-foreground">{codigo.contribute.subtitle}</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {codigo.contribute.steps.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' as const }}
                  className="relative"
                >
                  {i < codigo.contribute.steps.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-border -translate-x-1/2 z-0" />
                  )}
                  <div className="relative z-10 bg-card border border-border rounded-xl p-5">
                    <div className="text-3xl font-black text-primary/20 font-heading tabular-nums mb-3 leading-none">
                      {step.number}
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
                      <GitPullRequest size={16} />
                    </div>
                    <h3 className="font-semibold text-foreground font-heading text-sm mb-1">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LICENSE ──────────────────────────────────────────────────────── */}
        <section className="py-16 bg-muted/20 border-y border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-foreground font-heading mb-2">
                  {codigo.license.title}
                </h2>
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    <Check size={13} />
                    <span>{codigo.license.name}</span>
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Copyright © <span>{codigo.license.year}</span> <span>{codigo.license.holder}</span>
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {codigo.license.summary}
                </p>

                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-foreground/5 border-b border-border">
                    <span className="text-xs font-mono text-muted-foreground">LICENSE</span>
                    <button
                      onClick={handleCopyLicense}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Copiar licença MIT"
                    >
                      {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                      <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                    </button>
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                      <span>MIT License</span>{'\n\n'}
                      <span>Copyright (c) </span>
                      <span>{codigo.license.year}</span>
                      <span> </span>
                      <span>{codigo.license.holder}</span>
                      {'\n\n'}
                      <span>{codigo.license.fullText}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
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
                {codigo.cta.title}
              </motion.h2>
              <p className="text-background/70 mb-6 leading-relaxed">
                {codigo.cta.subtitle}
              </p>
              <Link
                to="/contato"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                <span>{codigo.cta.button}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

import { Helmet } from '@dr.pogodin/react-helmet';
import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Clock, Calendar, Database, Users, Newspaper, Lightbulb, CheckCircle2, AlertCircle } from 'lucide-react';
import { contato } from 'virtual:content';

// ── Icon map ──────────────────────────────────────────────────────────────────
const iconMap: Record<string, React.ReactNode> = {
  database:  <Database size={20} />,
  users:     <Users size={20} />,
  newspaper: <Newspaper size={20} />,
  lightbulb: <Lightbulb size={20} />,
};

// ── Form state ────────────────────────────────────────────────────────────────
type FormStatus = 'idle' | 'sending' | 'success' | 'error';

// ── SEO ───────────────────────────────────────────────────────────────────────
const site    = 'https://observaofiscal.org';
const pageUrl = `${site}/contato`;
const title   = 'Contato — Observa o Fiscal';
const desc    = 'Entre em contato com o Observa o Fiscal. Dúvidas sobre dados, parcerias, imprensa ou sugestões. Respondemos em até 2 dias úteis.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${pageUrl}#webpage`,
  name: title,
  url: pageUrl,
  description: desc,
  isPartOf: { '@id': `${site}/#website` },
  about: { '@id': `${site}/#organization` },
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ContatoPage() {
  const [status,   setStatus]   = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot check
    if (data.get('_gotcha')) return;

    const name    = String(data.get('name')    ?? '').trim();
    const email   = String(data.get('email')   ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    setStatus('sending');
    setErrorMsg('');

    try {
      // Field mapping: only the message textarea goes in messages_attributes[0].body.
      // All other fields (dropdowns, radios, checkboxes) must be added to conversation.data as { "Label": value } pairs.
      const res = await fetch('/api/contact/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'Nova mensagem de contato' }],
            data: {
              __gd_contact_form_title: 'Contato — Observa o Fiscal',
              'Assunto': subject,
            },
          },
          user: { email, name },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Erro ao enviar mensagem.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : contato.form.errorText);
    }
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
          <div className="container mx-auto px-4 py-16 md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="max-w-2xl"
            >
              <span className="inline-block text-xs font-semibold text-primary-foreground/60 uppercase tracking-widest mb-4 border border-primary-foreground/20 rounded-full px-3 py-1">
                {contato.hero.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight font-heading mb-4">
                {contato.hero.title}
              </h1>
              <p className="text-primary-foreground/70 leading-relaxed">
                {contato.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── TOPICS ───────────────────────────────────────────────────────── */}
        <section className="py-10 bg-muted/20 border-b border-border">
          <div className="container mx-auto px-4">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-5">
              {contato.topics.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contato.topics.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07, ease: 'easeOut' as const }}
                  className="bg-card border border-border rounded-xl p-4 flex gap-3"
                >
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center mt-0.5">
                    {iconMap[item.icon] ?? <Mail size={20} />}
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

        {/* ── FORM + INFO ──────────────────────────────────────────────────── */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">

              {/* Form — 2 cols */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="lg:col-span-2"
              >
                <h2 className="text-2xl font-bold text-foreground font-heading mb-1">
                  {contato.form.title}
                </h2>
                <p className="text-sm text-muted-foreground mb-7">{contato.form.subtitle}</p>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center"
                  >
                    <CheckCircle2 size={40} className="text-emerald-500 mx-auto mb-3" />
                    <h3 className="font-bold text-foreground font-heading text-lg mb-2">
                      {contato.form.successTitle}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
                      {contato.form.successText}
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-5 text-xs font-semibold text-primary hover:underline"
                    >
                      Enviar outra mensagem
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ position: 'absolute', left: '-9999px' }}
                      aria-hidden="true"
                    />

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-sm font-medium text-foreground">
                          {contato.form.fields.name} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          className="px-3 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm font-medium text-foreground">
                          {contato.form.fields.email} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          className="px-3 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="subject" className="text-sm font-medium text-foreground">
                        {contato.form.fields.subject} <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        defaultValue=""
                        className="px-3 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground"
                      >
                        <option value="" disabled>Selecione um assunto...</option>
                        {contato.form.subjects.map(s => (
                          <option key={s.id} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-sm font-medium text-foreground">
                        {contato.form.fields.message} <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder={contato.form.fields.messagePlaceholder}
                        className="px-3 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                      />
                    </div>

                    {/* Error */}
                    {status === 'error' && (
                      <div role="alert" className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                        <AlertCircle size={16} className="shrink-0 mt-0.5" />
                        <span>{errorMsg || contato.form.errorText}</span>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          <span>{contato.form.sendingLabel}</span>
                        </>
                      ) : (
                        <span>{contato.form.submitLabel}</span>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Info sidebar */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
                className="flex flex-col gap-5"
              >
                <h2 className="text-lg font-bold text-foreground font-heading">
                  {contato.info.title}
                </h2>

                <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-5">
                  {/* Email */}
                  <div className="flex gap-3 items-start">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">{contato.info.emailLabel}</div>
                      <a
                        href={`mailto:${contato.info.email}`}
                        className="text-sm font-semibold text-primary hover:underline break-all"
                      >
                        {contato.info.email}
                      </a>
                    </div>
                  </div>

                  <div className="w-full h-px bg-border" />

                  {/* Response time */}
                  <div className="flex gap-3 items-start">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Clock size={16} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">{contato.info.responseTimeLabel}</div>
                      <div className="text-sm font-semibold text-foreground">{contato.info.responseTime}</div>
                    </div>
                  </div>

                  <div className="w-full h-px bg-border" />

                  {/* Availability */}
                  <div className="flex gap-3 items-start">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Calendar size={16} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">{contato.info.availabilityLabel}</div>
                      <div className="text-sm font-semibold text-foreground">{contato.info.availability}</div>
                    </div>
                  </div>
                </div>

                {/* Note */}
                <div className="bg-muted/40 border border-border rounded-xl p-4 text-xs text-muted-foreground leading-relaxed">
                  O Observa o Fiscal é uma iniciativa independente. Não temos vínculos com partidos políticos ou governos. Todas as análises são baseadas em dados oficiais.
                </div>
              </motion.div>

            </div>
          </div>
        </section>
      </main>
    </>
  );
}

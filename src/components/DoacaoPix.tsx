import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Heart, QrCode } from 'lucide-react';

const CHAVE_PIX = '31984511788';

export default function DoacaoPix() {
  const [copiado, setCopiado] = useState(false);

  function copiarChave() {
    navigator.clipboard.writeText(CHAVE_PIX).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    });
  }

  return (
    <section className="py-20 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">

          {/* Cabeçalho */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-4">
              <Heart size={16} className="fill-primary" />
              <span>Apoie a iniciativa</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-heading mb-4">
              Doe via Pix e mantenha o observatório ativo
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
              O Observa o Fiscal é uma iniciativa independente, sem fins lucrativos.
              Sua contribuição garante a continuidade do monitoramento e a publicação de novos relatórios.
            </p>
          </motion.div>

          {/* Card principal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">

              {/* QR Code */}
              <div className="bg-primary flex flex-col items-center justify-center p-10 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-lg">
                  <div className="flex items-center justify-center w-44 h-44">
                    {/* QR Code gerado via API pública do Pix */}
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=176x176&data=${encodeURIComponent(CHAVE_PIX)}&bgcolor=ffffff&color=0D6E7A&margin=4`}
                      alt="QR Code Pix para doação ao Observa o Fiscal"
                      width={176}
                      height={176}
                      className="rounded"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                  <QrCode size={14} />
                  <span>Aponte a câmera do celular</span>
                </div>
              </div>

              {/* Instruções */}
              <div className="p-8 md:p-10 flex flex-col justify-center gap-6">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                    Chave Pix (celular)
                  </p>
                  <div className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3 border border-border">
                    <span className="font-mono text-lg font-bold text-foreground tracking-widest flex-1 select-all">
                      {CHAVE_PIX}
                    </span>
                    <button
                      onClick={copiarChave}
                      aria-label="Copiar chave Pix"
                      className="shrink-0 flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      {copiado ? (
                        <>
                          <Check size={14} />
                          <span>Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Passos */}
                <ol className="flex flex-col gap-3">
                  {[
                    'Abra o app do seu banco',
                    'Acesse a área Pix → Transferir',
                    'Cole ou escaneie a chave acima',
                    'Escolha o valor e confirme',
                  ].map((passo, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span>{passo}</span>
                    </li>
                  ))}
                </ol>

                <p className="text-xs text-muted-foreground border-t border-border pt-4">
                  Qualquer valor é bem-vindo. Não há contrapartidas — apenas transparência e dados públicos para todos.
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <img
                src="/airo-assets/images/logo/horizontal/dark"
                alt="Observa o Fiscal"
                className="block h-auto max-h-10 w-auto max-w-[200px] object-contain self-center"
              />
            </Link>
            <p className="text-sm text-background/70 leading-relaxed max-w-sm">
              Observatório independente do cumprimento da Lei de Responsabilidade Fiscal no Brasil.
              Monitoramos União, Estados e Municípios com dados públicos e metodologia transparente.
            </p>
            <p className="text-xs text-background/50 mt-4">
              Fontes: TCU · STN · SICONFI · Portal da Transparência
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-background mb-4 uppercase tracking-wide">Navegação</h3>
            <nav aria-label="Links do rodapé" className="flex flex-col gap-2">
              {[
                { href: '/painel', label: 'Painel de Indicadores' },
                { href: '/ranking', label: 'Ranking de Conformidade' },
                { href: '/relatorios', label: 'Relatórios e Publicações' },
                { href: '/sobre', label: 'Sobre o Observatório' },
                { href: '/contato', label: 'Contato' },
                { href: '/codigo', label: 'Código Aberto' },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-sm text-background/60 hover:text-background transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Metodologia */}
          <div>
            <h3 className="text-sm font-semibold text-background mb-4 uppercase tracking-wide">Metodologia</h3>
            <p className="text-sm text-background/60 leading-relaxed">
              Os indicadores são calculados com base nos relatórios de gestão fiscal (RGF) e
              relatórios resumidos de execução orçamentária (RREO), conforme a LRF (Lei Complementar nº 101/2000).
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-background/40">
            © {currentYear} observaofiscal.org — Dados públicos, análise independente.
          </p>
          <div className="flex gap-4">
            <Link to="/sobre" className="text-xs text-background/40 hover:text-background/70 transition-colors">
              Metodologia
            </Link>
            <Link to="/contato" className="text-xs text-background/40 hover:text-background/70 transition-colors">
              Contato
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

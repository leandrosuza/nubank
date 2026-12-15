'use client';

export default function Footer() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#0e0517] border-t border-white/10 py-14 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-7 bg-[#820AD1] rounded-lg flex items-center justify-center shrink-0">
                <svg width="16" height="10" viewBox="0 0 36 22" fill="none" aria-hidden="true">
                  <path
                    d="M2 20V8.5C2 4.91015 4.91015 2 8.5 2C12.0899 2 15 4.91015 15 8.5V20"
                    stroke="white"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M21 2V13.5C21 17.0899 23.9101 20 27.5 20C31.0899 20 34 17.0899 34 13.5V2"
                    stroke="white"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-white font-semibold text-base">Nubank</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
              Uma nova experiência financeira, construída para acompanhar a sua evolução.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Produto</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => handleNavClick(e, '#hero')}
                  className="text-neutral-400 hover:text-white text-sm"
                >
                  Cartão 3D
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  onClick={(e) => handleNavClick(e, '#features')}
                  className="text-neutral-400 hover:text-white text-sm"
                >
                  Recursos
                </a>
              </li>
              <li>
                <a
                  href="#freedom"
                  onClick={(e) => handleNavClick(e, '#freedom')}
                  className="text-neutral-400 hover:text-white text-sm"
                >
                  Sem anuidade
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Experiência</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#card-section"
                  onClick={(e) => handleNavClick(e, '#card-section')}
                  className="text-neutral-400 hover:text-white text-sm"
                >
                  Seu cartão
                </a>
              </li>
              <li>
                <a
                  href="#closing"
                  onClick={(e) => handleNavClick(e, '#closing')}
                  className="text-neutral-400 hover:text-white text-sm"
                >
                  Abrir conta
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Aviso</h4>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Projeto conceitual independente e interativo, não afiliado oficialmente ao Nubank.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-neutral-500 text-xs">
            © 2026 Nubank 3D Concept
          </p>
          <p className="text-neutral-500 text-xs">
            Feito com Three.js · React Three Fiber
          </p>
        </div>
      </div>
    </footer>
  );
}

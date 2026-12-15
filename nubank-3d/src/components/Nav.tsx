'use client';

import { useState, useEffect } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0e0517]/95 border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between gap-8 h-16 md:h-20">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleSmoothScroll(e, '#hero')}
            className="flex items-center gap-2.5 text-white font-semibold text-lg tracking-tight whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-[#820AD1] flex items-center justify-center shrink-0">
              <svg
                width="18"
                height="12"
                viewBox="0 0 36 22"
                fill="none"
                aria-hidden="true"
              >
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
            <span>Nubank</span>
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#hero"
              onClick={(e) => handleSmoothScroll(e, '#hero')}
              className="text-sm font-medium text-neutral-300 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Início
            </a>
            <a
              href="#features"
              onClick={(e) => handleSmoothScroll(e, '#features')}
              className="text-sm font-medium text-neutral-300 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Recursos
            </a>
            <a
              href="#freedom"
              onClick={(e) => handleSmoothScroll(e, '#freedom')}
              className="text-sm font-medium text-neutral-300 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Anuidade
            </a>
            <a
              href="#card-section"
              onClick={(e) => handleSmoothScroll(e, '#card-section')}
              className="text-sm font-medium text-neutral-300 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Cartão
            </a>
          </nav>

          {/* Zone 3: Primary action */}
          <button
            type="button"
            onClick={(e) => handleSmoothScroll(e, '#closing')}
            className="px-5 py-2.5 bg-[#820AD1] hover:bg-[#9D25F0] text-white text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            Abrir conta
          </button>
        </div>
      </div>
    </header>
  );
}

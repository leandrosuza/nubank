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
          ? 'bg-[#09060D]/95 border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleSmoothScroll(e, '#hero')}
            className="text-white font-semibold text-lg tracking-tight whitespace-nowrap shrink-0"
          >
            Nubank
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#hero"
              onClick={(e) => handleSmoothScroll(e, '#hero')}
              className="text-sm font-medium text-[#aa68ff] hover:text-[#820AD1] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Início
            </a>
            <a
              href="#features"
              onClick={(e) => handleSmoothScroll(e, '#features')}
              className="text-sm font-medium text-[#aa68ff] hover:text-[#820AD1] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Recursos
            </a>
            <a
              href="#freedom"
              onClick={(e) => handleSmoothScroll(e, '#freedom')}
              className="text-sm font-medium text-[#aa68ff] hover:text-[#820AD1] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Anuidade
            </a>
            <a
              href="#card-section"
              onClick={(e) => handleSmoothScroll(e, '#card-section')}
              className="text-sm font-medium text-[#aa68ff] hover:text-[#820AD1] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Cartão
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

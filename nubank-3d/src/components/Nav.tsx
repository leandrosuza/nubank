'use client';

import { useState, useEffect } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#09060D]/90 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#820AD1] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-white font-semibold text-xl">Nubank</span>
          </div>

          {/* Navigation links */}
          <div className="hidden md:flex items-center gap-10">
            <a 
              href="#hero" 
              onClick={(e) => handleSmoothScroll(e, '#hero')}
              className="text-gray-400 hover:text-[#820AD1] transition-colors duration-200 text-sm font-medium"
            >
              Início
            </a>
            <a 
              href="#freedom" 
              onClick={(e) => handleSmoothScroll(e, '#freedom')}
              className="text-gray-400 hover:text-[#820AD1] transition-colors duration-200 text-sm font-medium"
            >
              Recursos
            </a>
            <a 
              href="#card-section" 
              onClick={(e) => handleSmoothScroll(e, '#card-section')}
              className="text-gray-400 hover:text-[#820AD1] transition-colors duration-200 text-sm font-medium"
            >
              Cartão
            </a>
            <a 
              href="#closing" 
              onClick={(e) => handleSmoothScroll(e, '#closing')}
              className="text-gray-400 hover:text-[#820AD1] transition-colors duration-200 text-sm font-medium"
            >
              Começar
            </a>
          </div>

          {/* CTA Button */}
          <button className="px-6 py-3 bg-[#820AD1] hover:bg-[#A855F7] text-white text-sm font-semibold rounded-full transition-all duration-200 transform hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-purple-500/30">
            Abrir conta
          </button>
        </div>
      </div>
    </nav>
  );
}

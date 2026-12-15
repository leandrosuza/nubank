'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useInView } from 'react-intersection-observer';

export default function Freedom() {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inView) {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }
        );
      }
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
        );
      }
    }
  }, [inView]);

  return (
    <section 
      id="freedom"
      ref={ref}
      data-enter
      className="relative w-full h-screen flex items-center bg-[#09060D]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div ref={contentRef}>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[0.95]">
              Sem<br />
              <span className="text-[#820AD1]">anuidade.</span>
            </h2>
            
            <p className="text-xl text-gray-400 leading-relaxed font-light">
              Conta digital sem custo mensal. Sem letras miúdas. Sem complicações.
            </p>
          </div>

          <div ref={statsRef} className="space-y-12">
            <div className="border-t border-white/10 pt-6">
              <div className="text-5xl font-bold text-white mb-2">R$ 0</div>
              <div className="text-gray-500 text-lg">Mensal</div>
            </div>
            
            <div className="border-t border-white/10 pt-6">
              <div className="text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-gray-500 text-lg">Pix instantâneo</div>
            </div>
            
            <div className="border-t border-white/10 pt-6">
              <div className="text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-gray-500 text-lg">Digital</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

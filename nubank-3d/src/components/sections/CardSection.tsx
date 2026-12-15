'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useInView } from 'react-intersection-observer';

export default function CardSection() {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inView) {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }
        );
      }
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { x: 60, opacity: 0, rotation: 10 },
          { x: 0, opacity: 1, rotation: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 }
        );
      }
    }
  }, [inView]);

  return (
    <section 
      id="card-section"
      ref={ref} 
      className="relative w-full h-screen flex items-center bg-[#09060D]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div ref={contentRef} className="order-2 lg:order-1">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[0.95]">
              Seu cartão.<br />
              <span className="text-[#820AD1]">Suas regras.</span>
            </h2>
            
            <p className="text-xl text-gray-400 leading-relaxed font-light mb-10">
              Controle total. Ajuste limites, bloqueie temporariamente, acompanhe em tempo real.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-[#820AD1] rounded-full" />
                <span className="text-white text-lg">Limite em tempo real</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-[#820AD1] rounded-full" />
                <span className="text-white text-lg">Bloqueio pelo app</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-[#820AD1] rounded-full" />
                <span className="text-white text-lg">Notificações instantâneas</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-[#820AD1] rounded-full" />
                <span className="text-white text-lg">Cartão virtual</span>
              </div>
            </div>
          </div>

          <div ref={cardRef} className="order-1 lg:order-2 flex justify-center">
            <div className="w-full max-w-md aspect-[1.586/1] bg-gradient-to-br from-[#820AD1] to-[#18002E] rounded-2xl shadow-2xl flex items-center justify-center">
              <div className="text-white text-4xl font-bold tracking-wider">
                NUBANK
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

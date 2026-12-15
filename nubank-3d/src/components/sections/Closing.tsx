'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { useInView } from 'react-intersection-observer';

export default function Closing() {
  const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: true });
  const contentRef = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    if (!inView || !contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }, [inView]);

  return (
    <section
      id="closing"
      ref={ref}
      className="relative w-full py-28 md:py-36 flex items-center justify-center bg-[#0e0517] border-t border-white/5"
    >
      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <div ref={contentRef}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
            Uma nova forma de <span className="text-[#a855f7]">se relacionar</span> com seu dinheiro.
          </h2>

          <p className="mt-5 text-base md:text-lg text-neutral-300 leading-relaxed max-w-xl mx-auto">
            Abra sua conta em minutos e controle o cartão direto pelo celular,
            sem filas e sem anuidade.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setRequested(true)}
              className="px-8 py-4 bg-[#820AD1] hover:bg-[#9D25F0] text-white font-semibold rounded-lg text-base whitespace-nowrap cursor-pointer"
            >
              {requested ? 'Solicitação enviada' : 'Comece agora'}
            </button>

            {requested && (
              <p className="text-sm text-purple-200/80">
                Este é um projeto conceitual interativo — nenhuma conta real foi criada.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

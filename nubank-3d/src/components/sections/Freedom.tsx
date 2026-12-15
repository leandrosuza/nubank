'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useInView } from 'react-intersection-observer';

const STATS = [
  { value: 'R$ 0', label: 'Anuidade e manutenção mensal' },
  { value: '24/7', label: 'Pix instantâneo e atendimento humano' },
  { value: '100%', label: 'Controle pelo app, sem agências' },
];

export default function Freedom() {
  const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: true });
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inView) return;
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.12,
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [inView]);

  return (
    <section
      id="freedom"
      ref={ref}
      className="relative w-full py-24 md:py-32 bg-[#0e0517] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">
          <div ref={contentRef}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
              Sem <span className="text-[#a855f7]">anuidade.</span>
            </h2>

            <p className="mt-5 text-base md:text-lg text-neutral-300 leading-relaxed max-w-md">
              Conta digital sem custo mensal. Sem tarifas escondidas e com
              transparência total desde o primeiro dia.
            </p>
          </div>

          <div ref={statsRef} className="divide-y divide-white/10 border-t border-b border-white/10">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div className="text-4xl md:text-5xl font-semibold text-white tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-neutral-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

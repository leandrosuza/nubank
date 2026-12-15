'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 'R$ 0', label: 'Anuidade e tarifas' },
  { value: '100% do CDI', label: 'Rendimento automático' },
  { value: '24/7', label: 'Pix e transferências' },
];

export default function Freedom() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Content slide-in with blur
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { x: -50, opacity: 0, filter: 'blur(6px)' },
          {
            x: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats with stagger and number counting
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        
        gsap.fromTo(
          statItems,
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform,opacity',
          }
        );

        // Animate numbers with counting effect
        statItems.forEach((item) => {
          const valueEl = item.querySelector('.stat-value');
          if (valueEl) {
            const text = valueEl.textContent || '';
            const hasNumber = /\d/.test(text);
            
            if (hasNumber) {
              const numMatch = text.match(/[\d,]+/);
              if (numMatch) {
                const targetNum = parseFloat(numMatch[0].replace(',', '.'));
                const unit = text.replace(numMatch[0], '');
                
                gsap.fromTo(
                  { val: 0 },
                  { val: targetNum },
                  {
                    val: targetNum,
                    duration: 1.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                      trigger: item,
                      start: 'top 85%',
                    },
                    onUpdate: function() {
                      const currentVal = Math.round(this.targets()[0].val);
                      valueEl.textContent = `${currentVal}${unit}`;
                    },
                  }
                );
              }
            }
          }
        });
      }

      // Parallax on section
      gsap.to(section, {
        backgroundPositionY: 50,
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="freedom"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-[#09060D] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">
          <div ref={contentRef}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
              Sem <span className="text-[#aa68ff]">anuidade.</span>
            </h2>

            <p className="mt-5 text-base md:text-lg text-neutral-300 leading-relaxed max-w-md">
              Conta digital e cartão de crédito sem custo mensal. Transparência total desde o primeiro dia.
            </p>
          </div>

          <div ref={statsRef} className="divide-y divide-white/10 border-t border-b border-white/10">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="stat-item py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div className="stat-value text-4xl md:text-5xl font-semibold text-white tabular-nums tracking-tight">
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

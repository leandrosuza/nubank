'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    index: '01',
    title: 'Conta com rendimento automático',
    description:
      'Seu dinheiro rende 100% do CDI, melhor que a poupança. Sem precisar fazer nada, o rendimento é automático.',
    span: 'md:col-span-2',
    visual: (
      <div className="relative w-full h-36 rounded-xl bg-gray-50 border border-gray-200 p-5 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl font-bold text-[#820AD1] tabular-nums">100%</p>
          <p className="text-sm text-neutral-600 mt-1">do CDI</p>
        </div>
      </div>
    ),
  },
  {
    index: '02',
    title: 'Cartão sem anuidade',
    description:
      'O famoso roxinho sem mensalidade. Use sem custo e aproveite todos os benefícios.',
    span: 'md:col-span-1',
    visual: (
      <div className="relative w-full h-36 rounded-xl bg-gray-50 border border-gray-200 p-5 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl font-bold text-[#820AD1] tabular-nums">R$ 0</p>
          <p className="text-sm text-neutral-600 mt-1">de anuidade</p>
        </div>
      </div>
    ),
  },
  {
    index: '03',
    title: 'Pix e transferências gratuitas',
    description:
      'Envie e receba dinheiro na hora, para qualquer banco, sem pagar nada. Ilimitado e transparente.',
    span: 'md:col-span-3',
    visual: (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        {[
          { label: 'Pix 24h', detail: 'Transferências instantâneas' },
          { label: 'TEDs grátis', detail: 'Sem tarifas' },
          { label: 'Sem limite', detail: 'Movimentação ilimitada' },
          { label: 'Para qualquer banco', detail: 'Transferências totais' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5"
          >
            <p className="text-sm font-semibold text-neutral-900">{item.label}</p>
            <p className="text-xs text-neutral-600 mt-1">{item.detail}</p>
          </div>
        ))}
      </div>
    ),
  },
];

export default function FeatureHighlight() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation with blur-in
      const header = section.querySelector('.feat-header');
      if (header) {
        gsap.fromTo(
          header,
          { y: 40, opacity: 0, filter: 'blur(8px)' },
          {
            y: 0,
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

      // Bento grid items with scale and rotation reveal
      const items = section.querySelectorAll('.feat-reveal');
      gsap.fromTo(
        items,
        { y: 50, scale: 0.92, opacity: 0, rotationX: 8 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotationX: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
          clearProps: 'transform,opacity',
        }
      );

      // Parallax effect on cards within grid
      items.forEach((item, i) => {
        gsap.to(item, {
          y: -20 + (i % 3) * 10,
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-white text-neutral-900"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="feat-header max-w-2xl mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
            Feito para simplificar sua vida financeira
          </h2>
          <p className="mt-4 text-base md:text-lg text-neutral-600 leading-relaxed">
            Sem anuidade, sem tarifas escondidas. Tudo que você precisa em um só app,
            com transparência total.
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <article
              key={feature.index}
              className={`feat-reveal ${feature.span} bg-white rounded-2xl p-6 md:p-8 border border-neutral-200 flex flex-col justify-between gap-6`}
            >
              <div>
                <span className="text-xs font-mono text-neutral-500 tabular-nums">
                  {feature.index}.
                </span>
                <h3 className="mt-2 text-xl md:text-2xl font-semibold text-neutral-900 leading-tight">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm md:text-base text-neutral-600 leading-relaxed max-w-prose">
                  {feature.description}
                </p>
              </div>
              {feature.visual}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

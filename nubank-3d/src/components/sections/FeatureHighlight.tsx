'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const FEATURES = [
  {
    index: '01',
    title: 'Controle total em tempo real',
    description:
      'Acompanhe cada transação com notificações instantâneas. Defina alertas, categorize gastos e ajuste o limite direto pelo app.',
    span: 'md:col-span-2',
    visual: (
      <div className="relative w-full h-36 rounded-xl bg-[#f4f1f8] border border-[#e7e0f2] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-neutral-500">Fatura atual</p>
            <p className="text-2xl font-semibold text-neutral-900 tabular-nums mt-0.5">
              R$ 1.840,00
            </p>
          </div>
          <span className="text-xs font-medium text-[#6b07ad]">
            Limite disponível: R$ 6.160,00
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
            <div className="h-full w-[23%] bg-[#820AD1] rounded-full" />
          </div>
          <div className="flex justify-between text-xs text-neutral-500 tabular-nums">
            <span>23% utilizado</span>
            <span>R$ 8.000,00</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    index: '02',
    title: 'Segurança sem complicações',
    description:
      'Bloqueio instantâneo do cartão pelo app e confirmação por biometria em todas as compras.',
    span: 'md:col-span-1',
    visual: (
      <div className="relative w-full h-36 rounded-xl bg-[#f4f1f8] border border-[#e7e0f2] p-5 flex items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-white border border-[#e7e0f2] flex items-center justify-center">
          <svg
            className="w-7 h-7 text-[#820AD1]"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
      </div>
    ),
  },
  {
    index: '03',
    title: 'Tudo em um só app',
    description:
      'Cartão, conta digital, investimentos e seguros integrados sem taxas escondidas.',
    span: 'md:col-span-3',
    visual: (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        {[
          { label: 'Conta digital', detail: 'Rendimento automático' },
          { label: 'Cartão virtual', detail: 'Compras online seguras' },
          { label: 'Caixinhas', detail: 'Metas com liquidez diária' },
          { label: 'Pix 24h', detail: 'Transferências instantâneas' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-[#f4f1f8] border border-[#e7e0f2] px-4 py-3.5"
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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              section.querySelectorAll('.feat-reveal'),
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-[#fafafa] text-neutral-900"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="feat-reveal max-w-2xl mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
            Feito para simplificar a sua vida financeira
          </h2>
          <p className="mt-4 text-base md:text-lg text-neutral-600 leading-relaxed">
            Sem burocracia, sem letras miúdas. Tudo que você precisa em um só lugar,
            com clareza em cada movimentação.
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

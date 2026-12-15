'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function FeatureHighlight() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate header
            gsap.fromTo(
              '.feat-header',
              {
                y: 40,
                opacity: 0
              },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out'
              }
            );

            // Animate cards stagger
            gsap.fromTo(
              '.feat-card',
              {
                y: 60,
                opacity: 0,
                scale: 0.95
              },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.9,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.2
              }
            );
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: 'Controle total em tempo real',
      description: 'Acompanhe cada transação com notificações instantâneas. Seus gastos, suas regras.',
      gradient: 'from-purple-500 to-pink-500',
      visual: (
        <div className="relative w-full h-32">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg" />
          <div className="absolute top-4 left-4 w-12 h-8 bg-white/80 rounded-md shadow-sm" />
          <div className="absolute top-4 right-4 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="absolute bottom-4 left-4 right-4 h-2 bg-white/60 rounded-full" />
          <div className="absolute bottom-4 left-4 w-1/2 h-2 bg-[#820AD1] rounded-full" />
        </div>
      )
    },
    {
      title: 'Segurança sem complicações',
      description: 'Bloqueio instantâneo do cartão pelo app. Compras seguras com confirmação por biometria.',
      gradient: 'from-purple-600 to-indigo-600',
      visual: (
        <div className="relative w-full h-32">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-lg" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 rounded-full shadow-lg flex items-center justify-center">
            <svg className="w-8 h-8 text-[#820AD1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div className="absolute top-4 left-4 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <div className="absolute top-4 right-4 w-2 h-2 bg-green-500 rounded-full animate-pulse delay-100" />
        </div>
      )
    },
    {
      title: 'Tudo em um só app',
      description: 'Cartão, conta, investimentos e seguros. Tudo integrado, simples e sem taxas escondidas.',
      gradient: 'from-pink-500 to-rose-500',
      visual: (
        <div className="relative w-full h-32">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-lg" />
          <div className="absolute top-4 left-4 right-4 h-10 bg-white/80 rounded-lg shadow-sm flex items-center justify-center gap-2">
            <div className="w-6 h-6 bg-[#820AD1] rounded-md" />
            <div className="flex-1 h-2 bg-gray-300 rounded-full" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
            <div className="h-8 bg-white/70 rounded-lg" />
            <div className="h-8 bg-white/70 rounded-lg" />
            <div className="h-8 bg-white/70 rounded-lg" />
          </div>
        </div>
      )
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-[#FAFAFA]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="feat-header text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Feito para simplificar
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Bancário sem burocracia. Tudo que você precisa em um app que se adapta ao seu jeito de viver.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <article
              key={index}
              className="feat-card group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              {/* Visual Panel */}
              <div className="relative mb-6 overflow-hidden rounded-2xl bg-gray-50">
                {feature.visual}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Hover accent */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl`} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

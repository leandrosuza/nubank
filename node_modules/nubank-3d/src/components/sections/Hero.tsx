'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CardTierKey } from '../3d/Card3D';

gsap.registerPlugin(ScrollTrigger);

const Scene = dynamic(() => import('../3d/Scene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-64 sm:w-80 aspect-[1.586/1] rounded-[18px] border border-white/15 bg-[linear-gradient(135deg,#820AD1_0%,#aa68ff_50%,#490b75_100%)] opacity-40" />
    </div>
  ),
});

export default function Hero() {
  const tierKey = 'classic' as CardTierKey;
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Cinematic entrance animation
    const ctx = gsap.context(() => {
      // Animate entire content container
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.2 }
        );
      }

      // Card parallax on scroll
      if (cardRef.current) {
        gsap.to(cardRef.current, {
          y: -100,
          rotateX: 15,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden select-none"
    >
      {/* Wavy purple background extending to next section */}
      <div className="absolute inset-0 bg-white">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 1440 1800"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L850,0 C920,200 960,450 920,700 C880,950 840,1250 800,1800 L0,1800 Z"
            fill="#490b75"
          />
        </svg>
      </div>

      {/* Content overlay with equal edges */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-8 lg:gap-16 items-center">
          {/* Left panel - Copy - centered over purple area */}
          <div ref={contentRef} className="flex flex-col justify-center max-w-sm">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.02] tracking-tight mb-6">
              Seu dinheiro.<br />
              Seu mundo.
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-10 max-w-md">
              Uma nova experiência financeira.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.getElementById('closing')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-[#FFDD00] hover:bg-[#E5C700] text-[#1A1A1A] font-semibold rounded-full transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                Começar
              </button>
              <button
                onClick={() => document.getElementById('freedom')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-medium rounded-full transition-all duration-200"
              >
                Explorar
              </button>
            </div>
          </div>

          {/* Right panel - 3D Card */}
          <div ref={cardRef} className="relative h-[350px] sm:h-[400px] lg:h-[450px] flex items-center justify-center">
            <Scene
              tierKey={tierKey}
              autoRotate={false}
              isFlipped={false}
              resetSignal={0}
              onDoubleFlip={() => {}}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-10 border border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}

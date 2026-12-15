'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Closing() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Content scale-up with blur effect
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { scale: 0.92, opacity: 0, filter: 'blur(12px)' },
          {
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Stagger text elements
        const textElements = contentRef.current.querySelectorAll('h2, p');
        gsap.fromTo(
          textElements,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform,opacity',
          }
        );
      }

      // Button scale animation with bounce
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { scale: 0.85, opacity: 0, y: 20 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform,opacity',
          }
        );
      }

      // Parallax glow effect
      const glow = section.querySelector('.closing-glow');
      if (glow) {
        gsap.to(glow, {
          scale: 1.3,
          opacity: 0.3,
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="closing"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 flex items-center justify-center bg-[#09060D] border-t border-white/5 overflow-hidden"
    >
      {/* Ambient glow effect */}
      <div className="closing-glow absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(130,10,209,0.15)_0%,transparent_70%)] scale-100 opacity-0 pointer-events-none" />
      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <div ref={contentRef}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
            Comece sua jornada <span className="text-[#aa68ff]">hoje.</span>
          </h2>

          <p className="mt-5 text-base md:text-lg text-neutral-300 leading-relaxed max-w-xl mx-auto">
            Abra sua conta em minutos. Sem anuidade, sem tarifas escondidas, com rendimento automático e controle total pelo app.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              ref={buttonRef}
              type="button"
              className="px-8 py-4 bg-[#FFDD00] hover:bg-[#E5C700] text-[#1A1A1A] font-semibold rounded-lg text-base whitespace-nowrap cursor-pointer"
            >
              Abrir minha conta
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CARD_BENEFITS = [
  { label: 'Ajuste de limite em tempo real pelo app' },
  { label: 'Bloqueio e desbloqueio instantâneo em um toque' },
  { label: 'Notificações instantâneas a cada compra' },
  { label: 'Cartão virtual exclusivo para compras online' },
];

export default function CardSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Content slide-in from left with blur
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { x: -60, opacity: 0, filter: 'blur(8px)' },
          {
            x: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Stagger list items
        const listItems = contentRef.current.querySelectorAll('li');
        gsap.fromTo(
          listItems,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform,opacity',
          }
        );
      }

      // Card 3D rotation reveal from right
      if (cardRef.current) {
        const cardInner = cardRef.current.querySelector('.card-inner');
        
        gsap.fromTo(
          cardRef.current,
          { x: 80, opacity: 0, rotationY: 25, scale: 0.9 },
          {
            x: 0,
            opacity: 1,
            rotationY: 0,
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
            clearProps: 'transform,opacity',
          }
        );

        // Subtle hover-like effect on scroll
        if (cardInner) {
          gsap.to(cardInner, {
            rotateY: 5,
            rotateX: -5,
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          });
        }
      }

      // Parallax section background
      gsap.to(section, {
        backgroundPositionY: 30,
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
      id="card-section"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-[#0a0710] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          <div ref={contentRef} className="order-2 lg:order-1">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
              Cartão <span className="text-[#aa68ff]">sem anuidade.</span>
            </h2>

            <p className="mt-5 text-base md:text-lg text-neutral-300 leading-relaxed max-w-md">
              Controle total pelo app. Ajuste limites, bloqueie temporariamente e acompanhe cada compra em tempo real.
            </p>

            <ul className="mt-8 divide-y divide-white/10 border-t border-white/10">
              {CARD_BENEFITS.map((item, idx) => (
                <li
                  key={item.label}
                  className="py-4 flex items-center gap-4 text-neutral-200 text-sm md:text-base"
                >
                  <span className="font-mono text-xs text-purple-300 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Faithful Nubank Card visual matching the 3D card */}
          <div ref={cardRef} className="order-1 lg:order-2 flex justify-center">
            <div className="card-inner relative w-full max-w-[440px] aspect-[1.586/1] rounded-[20px] p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-[0_32px_64px_rgba(0,0,0,0.55)] border border-white/15 bg-[linear-gradient(135deg,#820AD1_0%,#aa68ff_50%,#490b75_100%)]">
              {/* Subtle metallic sheen */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0) 70%)',
                }}
              />

              {/* Top row: Mastercard logo */}
              <div className="relative flex justify-end">
                <svg
                  width="54"
                  height="34"
                  viewBox="0 0 64 40"
                  fill="none"
                  aria-label="Mastercard"
                >
                  <circle cx="22" cy="20" r="18" fill="#EB001B" />
                  <circle cx="42" cy="20" r="18" fill="#F79E1B" />
                  <path
                    d="M32 6.08a18 18 0 0 0 0 27.84 18 18 0 0 0 0-27.84Z"
                    fill="#FF5F00"
                  />
                </svg>
              </div>

              {/* Middle row: EMV Chip + Contactless */}
              <div className="relative flex items-center gap-4">
                <div className="w-12 h-9 rounded-lg border border-black/30 bg-[linear-gradient(135deg,#fff5cc_0%,#e5c158_45%,#9c7c28_100%)] relative overflow-hidden">
                  <div className="absolute inset-y-0 left-[34%] w-px bg-black/30" />
                  <div className="absolute inset-y-0 left-[66%] w-px bg-black/30" />
                  <div className="absolute top-[34%] left-0 w-[34%] h-px bg-black/30" />
                  <div className="absolute top-[66%] left-0 w-[34%] h-px bg-black/30" />
                  <div className="absolute top-[34%] right-0 w-[34%] h-px bg-black/30" />
                  <div className="absolute top-[66%] right-0 w-[34%] h-px bg-black/30" />
                </div>

                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white/85"
                  aria-hidden="true"
                >
                  <path
                    d="M8.5 8.5a5 5 0 0 1 0 7M12 6a8.5 8.5 0 0 1 0 12M15.5 3.5a12 12 0 0 1 0 17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Bottom row: nu logo */}
              <div className="space-y-2.5">
                <svg
                  width="58"
                  height="34"
                  viewBox="0 0 100 60"
                  fill="none"
                  aria-label="Nu"
                >
                  <path
                    d="M8 52V22C8 12.6112 15.6112 5 25 5C34.3888 5 42 12.6112 42 22V52"
                    stroke="white"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M58 8V38C58 47.3888 65.6112 55 75 55C84.3888 55 92 47.3888 92 38V8"
                    stroke="white"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

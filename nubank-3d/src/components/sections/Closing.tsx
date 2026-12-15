'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useInView } from 'react-intersection-observer';

export default function Closing() {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (inView) {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
        );
      }
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)', delay: 0.4 }
        );
      }
    }
  }, [inView]);

  return (
    <section 
      id="closing"
      ref={ref}
      data-enter
      className="relative w-full h-screen flex items-center justify-center bg-[#09060D]"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <div ref={contentRef}>
          <h2 className="text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-8 leading-[0.95]">
            Uma nova forma de<br />
            <span className="text-[#820AD1]">se relacionar</span><br />
            com seu dinheiro.
          </h2>
          
          <button 
            ref={buttonRef}
            className="px-12 py-6 bg-[#820AD1] hover:bg-[#A855F7] text-white font-semibold rounded-full transition-all duration-200 transform hover:scale-105 active:scale-95 text-lg hover:shadow-lg hover:shadow-purple-500/30"
          >
            Comece agora
          </button>

          <p className="mt-16 text-sm text-gray-500">
            Projeto conceitual independente.
          </p>
        </div>
      </div>
    </section>
  );
}

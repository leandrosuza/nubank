'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BackgroundTransitionProps {
  sections: Array<{
    id: string;
    fromColor: string;
    toColor: string;
  }>;
}

export default function BackgroundTransition({ sections }: BackgroundTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create gradient layers for smooth transitions
    sections.forEach((section, index) => {
      const sectionEl = document.getElementById(section.id);
      if (!sectionEl) return;

      const gradient = document.createElement('div');
      gradient.className = 'absolute inset-0 pointer-events-none transition-transform duration-700 ease-out';
      gradient.style.background = `linear-gradient(180deg, ${section.fromColor} 0%, ${section.toColor} 100%)`;
      gradient.style.zIndex = '-1';
      gradient.style.opacity = '0';
      
      sectionEl.style.position = 'relative';
      sectionEl.insertBefore(gradient, sectionEl.firstChild);

      // Animate gradient fade in on scroll
      gsap.to(gradient, {
        opacity: 1,
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [sections]);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none -z-10" />;
}

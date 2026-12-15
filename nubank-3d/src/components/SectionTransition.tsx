'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationType = 'fade-up' | 'fade-down' | 'slide-left' | 'slide-right' | 'scale-up' | 'blur-in' | 'parallax' | 'rotate-in';

interface SectionTransitionProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  stagger?: number;
  className?: string;
  threshold?: number;
  parallaxSpeed?: number;
}

export default function SectionTransition({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 0.8,
  stagger = 0,
  className = '',
  threshold = 0.15,
  parallaxSpeed = 0.3,
}: SectionTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll('.animate-item');
    const hasMultiple = elements.length > 1;

    const animationConfig: Record<AnimationType, gsap.TweenVars> = {
      'fade-up': { y: 60, opacity: 0 },
      'fade-down': { y: -60, opacity: 0 },
      'slide-left': { x: 80, opacity: 0 },
      'slide-right': { x: -80, opacity: 0 },
      'scale-up': { scale: 0.85, opacity: 0 },
      'blur-in': { filter: 'blur(20px)', opacity: 0 },
      'parallax': { y: 100 },
      'rotate-in': { y: 40, rotationX: 15, opacity: 0 },
    };

    const toConfig: Record<AnimationType, gsap.TweenVars> = {
      'fade-up': { y: 0, opacity: 1 },
      'fade-down': { y: 0, opacity: 1 },
      'slide-left': { x: 0, opacity: 1 },
      'slide-right': { x: 0, opacity: 1 },
      'scale-up': { scale: 1, opacity: 1 },
      'blur-in': { filter: 'blur(0px)', opacity: 1 },
      'parallax': { y: -50 },
      'rotate-in': { y: 0, rotationX: 0, opacity: 1 },
    };

    const from = animationConfig[animation];
    const to = toConfig[animation];

    // Set initial state
    if (animation === 'parallax') {
      gsap.set(elements, { y: 0 });
      
      // Parallax scroll effect
      elements.forEach((el) => {
        gsap.to(el, {
          y: -50 * parallaxSpeed,
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    } else {
      gsap.set(elements, from);
    }

    // Entrance animation
    if (animation !== 'parallax') {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          end: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(elements, {
        ...to,
        duration,
        ease: 'power3.out',
        delay,
        stagger: hasMultiple ? stagger : 0,
        clearProps: 'all',
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === container || container.contains(trigger.trigger as Element)) {
          trigger.kill();
        }
      });
    };
  }, [animation, delay, duration, stagger, threshold, parallaxSpeed]);

  return (
    <div ref={containerRef} className={className}>
      {Array.isArray(children) ? (
        children.map((child, i) => (
          <div key={i} className="animate-item">
            {child}
          </div>
        ))
      ) : (
        <div className="animate-item">{children}</div>
      )}
    </div>
  );
}

// Hook for programmatic scroll animations
export function useScrollAnimation() {
  const animateElement = (
    element: HTMLElement,
    animation: AnimationType = 'fade-up',
    options: { duration?: number; delay?: number; ease?: string } = {}
  ) => {
    const { duration = 0.8, delay = 0, ease = 'power3.out' } = options;

    const animationConfig: Record<AnimationType, gsap.TweenVars> = {
      'fade-up': { y: 60, opacity: 0 },
      'fade-down': { y: -60, opacity: 0 },
      'slide-left': { x: 80, opacity: 0 },
      'slide-right': { x: -80, opacity: 0 },
      'scale-up': { scale: 0.85, opacity: 0 },
      'blur-in': { filter: 'blur(20px)', opacity: 0 },
      'parallax': { y: 100 },
      'rotate-in': { y: 40, rotationX: 15, opacity: 0 },
    };

    const toConfig: Record<AnimationType, gsap.TweenVars> = {
      'fade-up': { y: 0, opacity: 1 },
      'fade-down': { y: 0, opacity: 1 },
      'slide-left': { x: 0, opacity: 1 },
      'slide-right': { x: 0, opacity: 1 },
      'scale-up': { scale: 1, opacity: 1 },
      'blur-in': { filter: 'blur(0px)', opacity: 1 },
      'parallax': { y: -50 },
      'rotate-in': { y: 0, rotationX: 0, opacity: 1 },
    };

    gsap.fromTo(element, animationConfig[animation], {
      ...toConfig[animation],
      duration,
      delay,
      ease,
      clearProps: 'all',
    });
  };

  return { animateElement };
}

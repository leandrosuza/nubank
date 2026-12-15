'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import Scene from '../3d/Scene';

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setIsLoaded(true)
    });

    // Animate headline words with stagger
    tl.fromTo(
      '.hero-word',
      {
        y: 100,
        opacity: 0,
        rotationX: -15
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
      }
    );

    // Animate subtitle
    tl.fromTo(
      '.hero-subtitle',
      {
        y: 30,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
      },
      '-=0.6'
    );

    // Animate button with scale effect
    tl.fromTo(
      buttonRef.current,
      {
        y: 30,
        opacity: 0,
        scale: 0.8
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)'
      },
      '-=0.4'
    );

    // Parallax on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (textRef.current) {
        gsap.to(textRef.current, {
          y: scrollY * 0.3,
          duration: 0.5,
          ease: 'power2.out'
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleButtonHover = (isEntering: boolean) => {
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: isEntering ? 1.05 : 1,
        y: isEntering ? -4 : 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  const handleButtonPress = () => {
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
    }
  };

  return (
    <section 
      id="hero"
      className="relative w-full h-screen flex items-center justify-center bg-[#09060D] overflow-hidden"
    >
      {/* 3D Scene Background */}
      <Scene autoRotate={autoRotate} />

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-[#09060D] pointer-events-none" />

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 text-center"
      >
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-8 leading-[0.9] tracking-tight">
          <span className="hero-word inline-block">Seu</span>{' '}
          <span className="hero-word inline-block text-[#820AD1]">dinheiro.</span><br />
          <span className="hero-word inline-block">Seu</span>{' '}
          <span className="hero-word inline-block text-[#820AD1]">mundo.</span>
        </h1>

        <p className="hero-subtitle text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Uma nova experiência financeira.
        </p>

        <button
          ref={buttonRef}
          className="relative z-20 px-10 py-5 bg-white text-black font-semibold rounded-full transition-all duration-300 hover:bg-[#820AD1] hover:text-white shadow-lg hover:shadow-[#820AD1]/50"
          onMouseEnter={() => handleButtonHover(true)}
          onMouseLeave={() => handleButtonHover(false)}
          onMouseDown={handleButtonPress}
        >
          Comece agora
        </button>
      </div>

      {/* Controls panel */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-4 pointer-events-none">
        {/* Auto-rotate toggle */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className="pointer-events-auto flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-sm hover:bg-white/20 transition-all"
        >
          <span className={`w-2 h-2 rounded-full ${autoRotate ? 'bg-emerald-400' : 'bg-purple-400/50'}`} />
          <span>Auto-rotate: {autoRotate ? 'ON' : 'OFF'}</span>
        </button>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-gray-500 text-sm tracking-widest uppercase">
            Arraste o cartão • Scroll
          </div>
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-[#820AD1] rounded-full animate-bounce" />
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-[#820AD1] rounded-full animate-pulse" />
      <div className="absolute top-40 right-20 w-3 h-3 bg-[#820AD1] rounded-full animate-pulse delay-100" />
      <div className="absolute bottom-40 left-20 w-2 h-2 bg-[#820AD1] rounded-full animate-pulse delay-200" />
    </section>
  );
}

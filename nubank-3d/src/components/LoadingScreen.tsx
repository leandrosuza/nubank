'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [fadeProgress, setFadeProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setVisible(false);
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  useEffect(() => {
    if (progress === 100) {
      const fadeInterval = setInterval(() => {
        setFadeProgress((prev) => {
          if (prev >= 100) {
            clearInterval(fadeInterval);
            return 100;
          }
          return prev + 2;
        });
      }, 15);
      return () => clearInterval(fadeInterval);
    }
  }, [progress]);

  if (!mounted || !visible) return null;

  const scale = 1 + (fadeProgress / 100) * 0.5;
  const opacity = 1 - (fadeProgress / 100);

  // Calculate chip progress - only starts when card outline is ~70% complete
  const chipProgress = progress > 70 ? ((progress - 70) / 30) * 100 : 0;
  // Calculate contactless progress - only starts when card outline is ~80% complete
  const contactlessProgress = progress > 80 ? ((progress - 80) / 20) * 100 : 0;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09060D]"
      style={{ opacity }}
    >
      {/* Animated SVG - Card outline drawing */}
      <svg
        className="w-40 h-24 transition-transform duration-700 ease-out"
        viewBox="0 0 160 96"
        fill="none"
        style={{ transform: `scale(${scale})` }}
      >
        {/* Card outline */}
        <rect
          x="8"
          y="8"
          width="144"
          height="80"
          rx="10"
          stroke="#820AD1"
          strokeWidth="2"
          strokeDasharray="448"
          strokeDashoffset={448 - (448 * progress) / 100}
          className="transition-all duration-300"
        />
        
        {/* Chip - appears only when card outline is ~70% complete */}
        <rect
          x="20"
          y="24"
          width="20"
          height="16"
          rx="2"
          stroke="#aa68ff"
          strokeWidth="1.5"
          strokeDasharray="72"
          strokeDashoffset={72 - (72 * chipProgress) / 100}
          className="transition-all duration-300"
          style={{ opacity: chipProgress > 0 ? 1 : 0 }}
        />
        
        {/* Contactless - appears only when card outline is ~80% complete */}
        <circle
          cx="132"
          cy="32"
          r="7"
          stroke="#aa68ff"
          strokeWidth="1.5"
          strokeDasharray="44"
          strokeDashoffset={44 - (44 * contactlessProgress) / 100}
          className="transition-all duration-300"
          style={{ opacity: contactlessProgress > 0 ? 1 : 0 }}
        />

        {/* NU Logo - appears after 60% */}
        <text
          x="24"
          y="70"
          fill="#FFFFFF"
          fontSize="24"
          fontWeight="bold"
          opacity={progress > 60 ? (progress - 60) / 40 : 0}
          className="transition-opacity duration-300"
        >
          NU
        </text>
      </svg>
    </div>
  );
}

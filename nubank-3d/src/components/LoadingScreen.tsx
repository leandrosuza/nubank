'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 450);
    const hideTimer = setTimeout(() => setVisible(false), 800);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0e0517] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-[#820AD1] flex items-center justify-center shadow-lg shadow-purple-950/60">
          <svg width="34" height="22" viewBox="0 0 36 22" fill="none">
            <path
              d="M2 20V8.5C2 4.91015 4.91015 2 8.5 2C12.0899 2 15 4.91015 15 8.5V20"
              stroke="white"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M21 2V13.5C21 17.0899 23.9101 20 27.5 20C31.0899 20 34 17.0899 34 13.5V2"
              stroke="white"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

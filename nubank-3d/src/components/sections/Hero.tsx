'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { CARD_TIERS, CardTierKey } from '../3d/Card3D';

const Scene = dynamic(() => import('../3d/Scene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-64 sm:w-80 aspect-[1.586/1] rounded-[18px] border border-white/15 bg-[linear-gradient(135deg,#820AD1_0%,#9D25F0_55%,#580591_100%)] opacity-40" />
    </div>
  ),
});

const TIER_ORDER: CardTierKey[] = ['classic', 'ultraviolet', 'platinum'];

export default function Hero() {
  const [tierKey, setTierKey] = useState<CardTierKey>('classic');
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFlipped, setIsFlipped] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [dockOpen, setDockOpen] = useState(true);

  const activeTier = CARD_TIERS[tierKey];

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleReset = useCallback(() => {
    setIsFlipped(false);
    setResetSignal((prev) => prev + 1);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen h-[100svh] bg-[#0e0517] overflow-hidden select-none"
    >
      {/* Dynamic ambient glow matching reference HTML */}
      <div
        className="ambient-glow"
        style={{
          background: `radial-gradient(circle, ${activeTier.glowColor} 0%, rgba(14, 5, 23, 0) 70%)`,
        }}
      />

      {/* Interactive 3D Card Background Viewport */}
      <Scene
        tierKey={tierKey}
        autoRotate={autoRotate}
        isFlipped={isFlipped}
        resetSignal={resetSignal}
        onDoubleFlip={handleFlip}
      />

      {/* Minimal top-left editorial headline floating cleanly over the 3D background */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 md:pt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-[1.08]">
              Seu dinheiro. <span className="text-[#a855f7]">Seu mundo.</span>
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-purple-100/75">
              {activeTier.subtitle}
            </p>
          </div>

          <p className="hidden lg:block text-xs text-purple-200/65 whitespace-nowrap">
            Arraste para girar · Clique duplo para virar · Role abaixo para explorar
          </p>
        </div>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 w-[min(94vw,680px)] pointer-events-none">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          className="pointer-events-auto px-3.5 py-1.5 rounded-md control-dock text-xs font-medium text-purple-100/85 hover:text-white cursor-pointer whitespace-nowrap"
          aria-expanded={dockOpen}
        >
          {dockOpen ? '▾ Ocultar controles' : '▴ Mostrar controles'}
        </button>

        {dockOpen && (
          <div className="pointer-events-auto w-full control-dock rounded-2xl p-2 flex flex-col sm:flex-row items-center justify-between gap-2">
            {/* Tier selector */}
            <div
              className="flex items-center gap-1.5 w-full sm:w-auto justify-center"
              role="group"
              aria-label="Modelos de cartão"
            >
              {TIER_ORDER.map((key) => {
                const tier = CARD_TIERS[key];
                const isActive = key === tierKey;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTierKey(key)}
                    aria-pressed={isActive}
                    className={`tier-btn flex-1 sm:flex-initial px-3 py-2 rounded-xl text-xs font-medium border flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'tier-btn-active text-white'
                        : 'border-transparent text-purple-100/80 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: tier.swatch,
                        border: `1px solid ${tier.swatchBorder}`,
                      }}
                    />
                    <span>{tier.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:block w-px h-6 bg-white/10" aria-hidden="true" />

            {/* Action controls */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto justify-center">
              <button
                type="button"
                onClick={handleFlip}
                className="px-3.5 py-2 rounded-xl text-xs font-medium text-white bg-white/5 hover:bg-purple-700/35 border border-white/10 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 text-purple-300 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                <span>{isFlipped ? 'Ver frente' : 'Virar cartão'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-pressed={autoRotate}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border whitespace-nowrap cursor-pointer ${
                  autoRotate
                    ? 'bg-purple-700/35 border-purple-400/50 text-white'
                    : 'bg-white/5 border-white/10 text-purple-100/75 hover:text-white'
                }`}
              >
                {autoRotate ? 'Rotação: ON' : 'Rotação: OFF'}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2 rounded-xl text-xs font-medium text-purple-200/85 hover:text-white hover:bg-white/5 border border-transparent whitespace-nowrap cursor-pointer"
              >
                Resetar
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

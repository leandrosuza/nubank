'use client';

import { useEffect, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import Card3D, { CardTierKey } from './Card3D';
import FloatingParticles from './FloatingParticles';

interface SceneProps {
  tierKey: CardTierKey;
  autoRotate: boolean;
  isFlipped: boolean;
  resetSignal: number;
  onDoubleFlip: () => void;
}

export default function Scene({
  tierKey,
  autoRotate,
  isFlipped,
  resetSignal,
  onDoubleFlip,
}: SceneProps) {
  const [contextLost, setContextLost] = useState(false);
  const zoomRef = useRef(6.2);

  useEffect(() => {
    const updateInitialZoom = () => {
      const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      zoomRef.current = aspect < 0.75 ? 8.4 : 6.2;
    };
    updateInitialZoom();
    window.addEventListener('resize', updateInitialZoom);
    return () => window.removeEventListener('resize', updateInitialZoom);
  }, []);

  if (contextLost) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-[#0e0517] text-purple-200/80 text-sm">
        Visualização 3D pausada. Recarregue a página para restaurar.
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 w-full h-full z-[1] cursor-grab active:cursor-grabbing touch-none"
      onDoubleClick={onDoubleFlip}
    >
      <Canvas
        style={{ width: '100%', height: '100%', display: 'block' }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.setClearColor(0x000000, 0);
          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          canvas.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={40} />

        {/* Studio softbox environment reflections */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            position={[0, 6, 4]}
            rotation={[Math.PI / 3, 0, 0]}
            scale={[10, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#b84dff"
            position={[-6, 2, -2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[8, 6, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#6d28d9"
            position={[6, -3, 2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[8, 5, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#e9d5ff"
            position={[0, -5, 4]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={6}
          />
        </Environment>

        {/* Studio lighting calibrated for Three.js r187 physical lights */}
        <ambientLight intensity={0.75} />
        <hemisphereLight args={['#f3e8ff', '#140820', 0.5]} />

        {/* Main front key light */}
        <directionalLight position={[4, 6, 7]} intensity={1.6} />

        {/* Vibrant purple rim light 1 (decay=0 matches reference r128 falloff) */}
        <pointLight
          position={[-5, 3, -3]}
          intensity={2.4}
          color="#b84dff"
          distance={20}
          decay={0}
        />

        {/* Deep violet rim light 2 */}
        <pointLight
          position={[5, -4, 3]}
          intensity={1.9}
          color="#6d28d9"
          distance={20}
          decay={0}
        />

        {/* Soft bottom fill light for beveled edges */}
        <directionalLight position={[-3, -5, 4]} intensity={0.65} color="#e9d5ff" />

        {/* Horizon-matched exponential fog */}
        <fogExp2 attach="fog" args={['#0e0517', 0.045]} />

        <FloatingParticles />
        <Card3D
          tierKey={tierKey}
          autoRotate={autoRotate}
          isFlipped={isFlipped}
          resetSignal={resetSignal}
          zoomRef={zoomRef}
        />
      </Canvas>
    </div>
  );
}

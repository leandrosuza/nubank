'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingParticles() {
  const groupRef = useRef<THREE.Group>(null);

  const floatingItems = useMemo(() => {
    const items: Array<{ pos: [number, number, number]; scale: number; speed: number }> = [
      { pos: [-2.6, 1.4, -1.2], scale: 0.16, speed: 1.1 },
      { pos: [2.7, -1.2, -0.8], scale: 0.22, speed: 0.9 },
      { pos: [-2.1, -1.6, 0.6], scale: 0.09, speed: 1.4 },
      { pos: [2.2, 1.5, -1.5], scale: 0.12, speed: 1.2 },
      { pos: [0.4, 2.2, -1.8], scale: 0.08, speed: 0.8 },
    ];

    return items.map((item, i) => ({
      ...item,
      phase: (i * 1.25) % (Math.PI * 2),
    }));
  }, []);

  const ringGeo1 = useMemo(() => new THREE.TorusGeometry(2.65, 0.014, 16, 100), []);
  const ringGeo2 = useMemo(() => new THREE.TorusGeometry(3.2, 0.009, 16, 100), []);
  const sphereGeo = useMemo(() => new THREE.SphereGeometry(1, 32, 32), []);

  useEffect(() => {
    return () => {
      ringGeo1.dispose();
      ringGeo2.dispose();
      sphereGeo.dispose();
    };
  }, [ringGeo1, ringGeo2, sphereGeo]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    groupRef.current.children.forEach((child, idx) => {
      if (idx < 2) {
        child.rotation.z += (idx === 0 ? 0.12 : -0.09) * dt;
      } else if (child.userData.baseY !== undefined) {
        child.position.y =
          child.userData.baseY +
          Math.sin(time * child.userData.speed + child.userData.phase) * 0.18;
      }
    });
  });

  const glassMaterialProps = {
    color: '#aa68ff',
    metalness: 0.15,
    roughness: 0.12,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  };

  return (
    <group ref={groupRef}>
      <mesh geometry={ringGeo1} rotation={[Math.PI * 0.38, Math.PI * 0.15, 0]}>
        <meshPhysicalMaterial {...glassMaterialProps} />
      </mesh>

      <mesh geometry={ringGeo2} rotation={[-Math.PI * 0.25, -Math.PI * 0.2, 0]}>
        <meshPhysicalMaterial {...glassMaterialProps} opacity={0.38} />
      </mesh>

      {floatingItems.map((item, i) => (
        <mesh
          key={i}
          geometry={sphereGeo}
          position={item.pos}
          scale={item.scale}
          userData={{ baseY: item.pos[1], speed: item.speed, phase: item.phase }}
        >
          <meshPhysicalMaterial {...glassMaterialProps} opacity={0.62} />
        </mesh>
      ))}
    </group>
  );
}

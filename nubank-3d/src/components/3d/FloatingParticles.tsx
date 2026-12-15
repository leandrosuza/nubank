'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

export default function FloatingParticles() {
  const groupRef = useRef<THREE.Group>(null);

  const floatingItems = useMemo(() => {
    const items = [
      { pos: [-2.6, 1.4, -1.2], scale: 0.16, speed: 1.1 },
      { pos: [2.7, -1.2, -0.8], scale: 0.22, speed: 0.9 },
      { pos: [-2.1, -1.6, 0.6], scale: 0.09, speed: 1.4 },
      { pos: [2.2, 1.5, -1.5], scale: 0.12, speed: 1.2 },
      { pos: [0.4, 2.2, -1.8], scale: 0.08, speed: 0.8 }
    ];

    return items.map((item, i) => ({
      ...item,
      phase: Math.random() * Math.PI * 2
    }));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsed;

      groupRef.current.children.forEach((child, idx) => {
        if (idx < 2) {
          // Orbital rings
          child.rotation.z += (idx === 0 ? 0.002 : -0.0015);
        } else if (child.userData.baseY !== undefined) {
          // Floating spheres
          child.position.y = child.userData.baseY + Math.sin(time * child.userData.speed + child.userData.phase) * 0.18;
        }
      });
    }
  });

  const glassMaterial = {
    color: '#a855f7',
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.75,
    transparent: true,
    opacity: 0.65,
    ior: 1.45
  };

  return (
    <group ref={groupRef}>
      {/* Orbital ring 1 */}
      <mesh rotation={[Math.PI * 0.38, Math.PI * 0.15, 0]}>
        <torusGeometry args={[2.65, 0.014, 16, 100]} />
        <meshPhysicalMaterial {...glassMaterial} />
      </mesh>

      {/* Orbital ring 2 */}
      <mesh rotation={[-Math.PI * 0.25, -Math.PI * 0.2, 0]}>
        <torusGeometry args={[3.2, 0.009, 16, 100]} />
        <meshPhysicalMaterial {...glassMaterial} />
      </mesh>

      {/* Floating spheres */}
      {floatingItems.map((item, i) => (
        <mesh
          key={i}
          position={item.pos}
          scale={item.scale}
          userData={{ baseY: item.pos[1], speed: item.speed, phase: item.phase }}
        >
          <sphereGeometry args={[1, 32, 32]} />
          <meshPhysicalMaterial {...glassMaterial} />
        </mesh>
      ))}
    </group>
  );
}

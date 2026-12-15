'use client';

import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import Card3D from './Card3D';
import FloatingParticles from './FloatingParticles';

interface SceneProps {
  autoRotate?: boolean;
}

export default function Scene({ autoRotate = true }: SceneProps) {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={40} />

        {/* Studio lighting setup from HTML example */}
        <ambientLight intensity={0.55} />

        {/* Main front light */}
        <directionalLight position={[4, 6, 7]} intensity={1.35} />

        {/* Purple rim light 1 */}
        <pointLight position={[-5, 3, -3]} intensity={2.2} color="#b84dff" distance={20} />

        {/* Purple rim light 2 */}
        <pointLight position={[5, -4, 3]} intensity={1.8} color="#6d28d9" distance={20} />

        {/* Fill light */}
        <directionalLight position={[-3, -5, 4]} intensity={0.5} color="#e9d5ff" />

        {/* Fog for depth */}
        <fog attach="fog" args={['#09060D', 10, 30]} />

        <FloatingParticles />
        <Card3D autoRotate={autoRotate} />
      </Canvas>
    </div>
  );
}

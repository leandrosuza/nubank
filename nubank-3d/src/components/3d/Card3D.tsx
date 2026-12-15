'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Card tier definitions from the HTML example
const CARD_TIERS = {
  classic: {
    bgPrimary: '#820AD1',
    bgSecondary: '#580591',
    bgAccent: '#9D25F0',
    metalness: 0.55,
    roughness: 0.24,
    clearcoat: 0.85,
    chipColor: '#e5c158',
  },
  ultraviolet: {
    bgPrimary: '#190f24',
    bgSecondary: '#0c0612',
    bgAccent: '#381d54',
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.95,
    chipColor: '#c4b5d6',
  },
  platinum: {
    bgPrimary: '#4b0d7a',
    bgSecondary: '#270542',
    bgAccent: '#7c1cc4',
    metalness: 0.72,
    roughness: 0.18,
    clearcoat: 1.0,
    chipColor: '#d8dee9',
  }
};

interface Card3DProps {
  autoRotate?: boolean;
}

export default function Card3D({ autoRotate: propAutoRotate = true }: Card3DProps) {
  const cardRef = useRef<THREE.Group>(null);
  const tier = CARD_TIERS.classic;
  const [isDragging, setIsDragging] = useState(false);
  const [targetRotation, setTargetRotation] = useState({ x: 0.12, y: -0.35 });
  const [currentRotation, setCurrentRotation] = useState({ x: 0.12, y: -0.35 });

  // Generate procedural front texture
  const frontTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 646;
    const ctx = canvas.getContext('2d');

    if (!ctx) return new THREE.CanvasTexture(canvas);

    // Gradient base
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, tier.bgPrimary);
    grad.addColorStop(0.55, tier.bgAccent);
    grad.addColorStop(1, tier.bgSecondary);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Brushed metal texture
    ctx.save();
    ctx.globalAlpha = 0.04;
    for (let y = 0; y < canvas.height; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? '#ffffff' : '#000000';
      ctx.fillRect(0, y, canvas.width, 1);
    }
    ctx.restore();

    // Diagonal sheen
    const sheen = ctx.createLinearGradient(0, 0, canvas.width * 0.8, canvas.height * 0.8);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // EMV Chip
    const chipGrad = ctx.createLinearGradient(115, 215, 115 + 112, 215 + 86);
    chipGrad.addColorStop(0, '#fff5cc');
    chipGrad.addColorStop(0.4, tier.chipColor);
    chipGrad.addColorStop(1, '#9c7c28');
    ctx.fillStyle = chipGrad;
    ctx.beginPath();
    ctx.roundRect(115, 215, 112, 86, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Chip trails
    ctx.beginPath();
    ctx.moveTo(115 + 112 * 0.35, 215);
    ctx.lineTo(115 + 112 * 0.35, 215 + 86);
    ctx.moveTo(115 + 112 * 0.65, 215);
    ctx.lineTo(115 + 112 * 0.65, 215 + 86);
    ctx.moveTo(115, 215 + 86 * 0.35);
    ctx.lineTo(115 + 112 * 0.35, 215 + 86 * 0.35);
    ctx.moveTo(115, 215 + 86 * 0.65);
    ctx.lineTo(115 + 112 * 0.35, 215 + 86 * 0.65);
    ctx.moveTo(115 + 112 * 0.65, 215 + 86 * 0.35);
    ctx.lineTo(115 + 112, 215 + 86 * 0.35);
    ctx.moveTo(115 + 112 * 0.65, 215 + 86 * 0.65);
    ctx.lineTo(115 + 112, 215 + 86 * 0.65);
    ctx.stroke();

    // Contactless icon
    ctx.strokeStyle = '#ffffff';
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(265, 258, i * 11, -Math.PI * 0.28, Math.PI * 0.28);
      ctx.stroke();
    }

    // Nu logo
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(115, 52);
    ctx.lineTo(115, 20);
    ctx.arc(134, 20, 19, Math.PI, 0, false);
    ctx.lineTo(153, 52);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(171, 2);
    ctx.lineTo(171, 34);
    ctx.arc(190, 34, 19, Math.PI, 0, true);
    ctx.lineTo(209, 2);
    ctx.stroke();

    // Card holder name
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '500 26px Inter, sans-serif';
    ctx.letterSpacing = '3px';
    ctx.fillText('ALEXANDRE M SILVA', 115, 578);

    // Mastercard logo
    const r = 38;
    const offset = 23;
    ctx.fillStyle = '#EB001B';
    ctx.beginPath();
    ctx.arc(845 - offset, 125, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F79E1B';
    ctx.beginPath();
    ctx.arc(845 + offset, 125, r, 0, Math.PI * 2);
    ctx.fill();

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 16;
    texture.needsUpdate = true;
    return texture;
  }, [tier]);

  // Generate procedural back texture
  const backTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 646;
    const ctx = canvas.getContext('2d');

    if (!ctx) return new THREE.CanvasTexture(canvas);

    const grad = ctx.createLinearGradient(canvas.width, 0, 0, canvas.height);
    grad.addColorStop(0, tier.bgSecondary);
    grad.addColorStop(0.5, tier.bgPrimary);
    grad.addColorStop(1, tier.bgSecondary);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Magnetic stripe
    const magGrad = ctx.createLinearGradient(0, 65, 0, 165);
    magGrad.addColorStop(0, '#09040d');
    magGrad.addColorStop(0.5, '#1c1424');
    magGrad.addColorStop(1, '#07030a');
    ctx.fillStyle = magGrad;
    ctx.fillRect(0, 65, canvas.width, 102);

    // Signature strip
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.roundRect(75, 215, 540, 64, 8);
    ctx.fill();

    // CVV box
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(520, 221, 86, 52, 6);
    ctx.fill();
    ctx.fillStyle = '#180b26';
    ctx.font = 'italic 700 24px Inter, sans-serif';
    ctx.fillText('842', 540, 255);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 16;
    texture.needsUpdate = true;
    return texture;
  }, [tier]);

  // Create rounded card geometry (body with edges)
  const cardGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const width = 3.42;
    const height = 2.16;
    const radius = 0.16;
    const x = -width / 2;
    const y = -height / 2;

    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);

    const extrudeSettings = {
      depth: 0.036,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.015,
      bevelThickness: 0.015,
      curveSegments: 24
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();
    return geometry;
  }, []);

  // Create face geometry with rounded corners and normalized UVs
  const faceGeometry = useMemo(() => {
    const width = 3.42;
    const height = 2.16;
    const radius = 0.16;
    const fx = -width / 2;
    const fy = -height / 2;

    const faceShape = new THREE.Shape();
    faceShape.moveTo(fx + radius, fy);
    faceShape.lineTo(fx + width - radius, fy);
    faceShape.quadraticCurveTo(fx + width, fy, fx + width, fy + radius);
    faceShape.lineTo(fx + width, fy + height - radius);
    faceShape.quadraticCurveTo(fx + width, fy + height, fx + width - radius, fy + height);
    faceShape.lineTo(fx + radius, fy + height);
    faceShape.quadraticCurveTo(fx, fy + height, fx, fy + height - radius);
    faceShape.lineTo(fx, fy + radius);
    faceShape.quadraticCurveTo(fx, fy, fx + radius, fy);

    const geometry = new THREE.ShapeGeometry(faceShape, 24);

    // Normalize UVs from 0 to 1
    const pos = geometry.attributes.position;
    const uvs = geometry.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) + width / 2) / width;
      const v = (pos.getY(i) + height / 2) / height;
      uvs.setXY(i, u, v);
    }

    return geometry;
  }, []);

  useFrame((state) => {
    if (cardRef.current) {
      const time = state.clock.elapsed;

      // Floating animation
      cardRef.current.position.y = Math.sin(time * 1.6) * 0.08;

      // Auto rotation when not dragging
      if (propAutoRotate && !isDragging) {
        setTargetRotation(prev => ({ ...prev, y: prev.y + 0.0045 }));
      }

      // Smooth damping interpolation
      setCurrentRotation(prev => ({
        x: prev.x + (targetRotation.x - prev.x) * 0.08,
        y: prev.y + (targetRotation.y - prev.y) * 0.08
      }));

      cardRef.current.rotation.x = currentRotation.x;
      cardRef.current.rotation.y = currentRotation.y;
    }
  });

  return (
    <group
      ref={cardRef}
      position={[0, 0, 0]}
      onPointerDown={(e) => {
        e.stopPropagation();
        setIsDragging(true);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerMove={(e) => {
        if (isDragging) {
          setTargetRotation(prev => ({
            x: Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, prev.x + e.movementY * 0.0085)),
            y: prev.y + e.movementX * 0.0085
          }));
        }
      }}
    >
      {/* Card body with rounded edges */}
      <mesh geometry={cardGeometry}>
        <meshPhysicalMaterial
          color={tier.bgPrimary}
          metalness={0.85}
          roughness={0.2}
          clearcoat={1.0}
        />
      </mesh>

      {/* Front face - simplified without texture for now */}
      <mesh geometry={faceGeometry} position={[0, 0, 0.036 / 2 + 0.016]}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={tier.metalness}
          roughness={tier.roughness}
          clearcoat={tier.clearcoat}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* Back face - simplified without texture for now */}
      <mesh geometry={faceGeometry} position={[0, 0, -(0.036 / 2 + 0.016)]} rotation={[0, Math.PI, 0]}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={tier.metalness}
          roughness={tier.roughness}
          clearcoat={tier.clearcoat}
          clearcoatRoughness={0.12}
        />
      </mesh>
    </group>
  );
}

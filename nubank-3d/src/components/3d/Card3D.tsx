'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type CardTierKey = 'classic' | 'ultraviolet' | 'platinum';

export interface CardTierConfig {
  id: CardTierKey;
  label: string;
  subtitle: string;
  swatch: string;
  swatchBorder: string;
  bgPrimary: string;
  bgSecondary: string;
  bgAccent: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  chipColor: string;
  textColor: string;
  subTextColor: string;
  glowColor: string;
}

export const CARD_TIERS: Record<CardTierKey, CardTierConfig> = {
  classic: {
    id: 'classic',
    label: 'Roxo Clássico',
    subtitle: 'Edição Clássica · Acabamento Metálico',
    swatch: '#820AD1',
    swatchBorder: 'rgba(255,255,255,0.45)',
    bgPrimary: '#820AD1',
    bgSecondary: '#580591',
    bgAccent: '#9D25F0',
    metalness: 0.55,
    roughness: 0.24,
    clearcoat: 0.85,
    chipColor: '#e5c158',
    textColor: '#ffffff',
    subTextColor: 'rgba(255,255,255,0.78)',
    glowColor: 'rgba(130, 10, 209, 0.30)',
  },
  ultraviolet: {
    id: 'ultraviolet',
    label: 'Ultravioleta',
    subtitle: 'Ultravioleta · Metal Escovado Escuro',
    swatch: '#241336',
    swatchBorder: 'rgba(192,132,252,0.6)',
    bgPrimary: '#190f24',
    bgSecondary: '#0c0612',
    bgAccent: '#381d54',
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.95,
    chipColor: '#c4b5d6',
    textColor: '#f3e8ff',
    subTextColor: 'rgba(216, 180, 254, 0.68)',
    glowColor: 'rgba(168, 85, 247, 0.24)',
  },
  platinum: {
    id: 'platinum',
    label: 'Rewards',
    subtitle: 'Rewards · Roxo Profundo Iridescente',
    swatch: '#4e1878',
    swatchBorder: 'rgba(240,171,252,0.6)',
    bgPrimary: '#4b0d7a',
    bgSecondary: '#270542',
    bgAccent: '#7c1cc4',
    metalness: 0.72,
    roughness: 0.18,
    clearcoat: 1.0,
    chipColor: '#d8dee9',
    textColor: '#ffffff',
    subTextColor: 'rgba(255,255,255,0.82)',
    glowColor: 'rgba(192, 38, 211, 0.26)',
  },
};

function drawEMVChip(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  baseColor: string
) {
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, '#fff5cc');
  grad.addColorStop(0.4, baseColor);
  grad.addColorStop(1, '#9c7c28');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + w * 0.35, y);
  ctx.lineTo(x + w * 0.35, y + h);
  ctx.moveTo(x + w * 0.65, y);
  ctx.lineTo(x + w * 0.65, y + h);
  ctx.moveTo(x, y + h * 0.35);
  ctx.lineTo(x + w * 0.35, y + h * 0.35);
  ctx.moveTo(x, y + h * 0.65);
  ctx.lineTo(x + w * 0.35, y + h * 0.65);
  ctx.moveTo(x + w * 0.65, y + h * 0.35);
  ctx.lineTo(x + w, y + h * 0.35);
  ctx.moveTo(x + w * 0.65, y + h * 0.65);
  ctx.lineTo(x + w, y + h * 0.65);
  ctx.stroke();
  ctx.restore();
}

function drawContactlessIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';

  for (let i = 1; i <= 4; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, i * 11, -Math.PI * 0.28, Math.PI * 0.28);
    ctx.stroke();
  }
  ctx.restore();
}

function drawNuLogo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';

  // 'n'
  ctx.beginPath();
  ctx.moveTo(0, 52);
  ctx.lineTo(0, 20);
  ctx.arc(19, 20, 19, Math.PI, 0, false);
  ctx.lineTo(38, 52);
  ctx.stroke();

  // 'u'
  ctx.beginPath();
  ctx.moveTo(56, 2);
  ctx.lineTo(56, 34);
  ctx.arc(75, 34, 19, Math.PI, 0, true);
  ctx.lineTo(94, 2);
  ctx.stroke();

  ctx.restore();
}

function drawMastercardLogo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  monochrome: boolean
) {
  ctx.save();
  const r = 38;
  const offset = 23;

  if (monochrome) {
    ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
    ctx.beginPath();
    ctx.arc(cx - offset, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
    ctx.beginPath();
    ctx.arc(cx + offset, cy, r, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#EB001B';
    ctx.beginPath();
    ctx.arc(cx - offset, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F79E1B';
    ctx.beginPath();
    ctx.arc(cx + offset, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx - offset, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#FF5F00';
    ctx.beginPath();
    ctx.arc(cx + offset, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function generateFrontTexture(tierKey: CardTierKey, maxAnisotropy: number) {
  const tier = CARD_TIERS[tierKey];
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 646;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // 1. Metallic base gradient
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, tier.bgPrimary);
    grad.addColorStop(0.55, tier.bgAccent);
    grad.addColorStop(1, tier.bgSecondary);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Subtle brushed metal micro-lines
    ctx.save();
    ctx.globalAlpha = tierKey === 'ultraviolet' ? 0.09 : 0.04;
    for (let y = 0; y < canvas.height; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? '#ffffff' : '#000000';
      ctx.fillRect(0, y, canvas.width, 1);
    }
    ctx.restore();

    // 3. Soft diagonal sheen
    const sheen = ctx.createLinearGradient(0, 0, canvas.width * 0.8, canvas.height * 0.8);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 4. Metallic EMV chip
    drawEMVChip(ctx, 115, 215, 112, 86, tier.chipColor);

    // 5. Contactless icon
    drawContactlessIcon(ctx, 265, 258, tier.textColor);

    // 6. Geometric "nu" logo (bottom-left)
    drawNuLogo(ctx, 115, 455, 1.38, tier.textColor);

    // 7. Card holder name
    ctx.fillStyle = tier.subTextColor;
    ctx.font = '500 26px "Plus Jakarta Sans", Inter, sans-serif';
    if ('letterSpacing' in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '3px';
    }
    ctx.fillText('ALEXANDRE M SILVA', 115, 578);

    // 8. Mastercard logo (top-right)
    drawMastercardLogo(ctx, 845, 125, tierKey === 'ultraviolet');

    // 9. Tier mark (top-left)
    if (tierKey === 'ultraviolet') {
      ctx.fillStyle = 'rgba(216, 180, 254, 0.68)';
      ctx.font = '600 18px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillText('ULTRAVIOLETA', 115, 95);
    } else if (tierKey === 'platinum') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.font = '600 18px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillText('REWARDS', 115, 95);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function generateBackTexture(tierKey: CardTierKey, maxAnisotropy: number) {
  const tier = CARD_TIERS[tierKey];
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 646;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Base gradient
    const grad = ctx.createLinearGradient(canvas.width, 0, 0, canvas.height);
    grad.addColorStop(0, tier.bgSecondary);
    grad.addColorStop(0.5, tier.bgPrimary);
    grad.addColorStop(1, tier.bgSecondary);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle metallic lines
    ctx.save();
    ctx.globalAlpha = 0.05;
    for (let y = 0; y < canvas.height; y += 2) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, y, canvas.width, 1);
    }
    ctx.restore();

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

    // Security lines on signature strip
    ctx.strokeStyle = 'rgba(130, 10, 209, 0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(90, 227 + i * 8);
      ctx.lineTo(490, 227 + i * 8);
      ctx.stroke();
    }

    // CVV box
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(520, 221, 86, 52, 6);
    ctx.fill();

    ctx.fillStyle = '#180b26';
    ctx.font = 'italic 700 24px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('842', 540, 255);

    // Card number and expiry on back
    ctx.fillStyle = tier.textColor;
    ctx.font = '500 28px "JetBrains Mono", monospace';
    ctx.fillText('5390  ••••  ••••  9042', 75, 365);

    ctx.fillStyle = tier.subTextColor;
    ctx.font = '500 16px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('VALIDADE', 75, 415);
    ctx.fillText('CVV', 225, 415);

    ctx.fillStyle = tier.textColor;
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('09/31', 75, 445);
    ctx.fillText('842', 225, 445);

    // Hologram / Cirrus seal
    const holoGrad = ctx.createRadialGradient(845, 480, 5, 845, 480, 55);
    holoGrad.addColorStop(0, '#e2e8f0');
    holoGrad.addColorStop(0.5, '#94a3b8');
    holoGrad.addColorStop(1, '#475569');
    ctx.fillStyle = holoGrad;
    ctx.beginPath();
    ctx.ellipse(845, 480, 56, 36, 0, 0, Math.PI * 2);
    ctx.fill();

    // Institutional footer text
    ctx.fillStyle = tier.subTextColor;
    ctx.font = '400 14px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('Emitido por Nu Pagamentos S.A. · Atendimento 24h: 0800 608 6236', 75, 575);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createRoundedShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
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
  return shape;
}

interface Card3DProps {
  tierKey: CardTierKey;
  autoRotate: boolean;
  isFlipped: boolean;
  resetSignal: number;
  zoomRef: React.MutableRefObject<number>;
}

export default function Card3D({
  tierKey,
  autoRotate,
  isFlipped,
  resetSignal,
  zoomRef,
}: Card3DProps) {
  const cardRef = useRef<THREE.Group>(null);
  const { gl, size } = useThree();
  const tier = CARD_TIERS[tierKey];

  // Store all animation/interaction state in refs to avoid React re-renders in useFrame
  const isDraggingRef = useRef(false);
  const previousPointerRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0.12, y: -0.35 });
  const currentRotationRef = useRef({ x: 0.12, y: -0.35 });
  const currentFlipYRef = useRef(0);
  const currentZoomRef = useRef(6.2);
  const autoRotateRef = useRef(autoRotate);
  const isFlippedRef = useRef(isFlipped);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    isFlippedRef.current = isFlipped;
  }, [isFlipped]);

  useEffect(() => {
    if (resetSignal > 0) {
      targetRotationRef.current = { x: 0.12, y: -0.35 };
      const aspect = size.width / Math.max(size.height, 1);
      zoomRef.current = aspect < 0.75 ? 8.4 : 6.2;
    }
  }, [resetSignal, size.width, size.height, zoomRef]);

  // Global pointer listeners so dragging remains smooth even if pointer leaves the card mesh
  useEffect(() => {
    const dom = gl.domElement;
    let pinchDistance = 0;

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      isDraggingRef.current = true;
      previousPointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current || e.pointerType === 'touch') return;
      const dx = e.clientX - previousPointerRef.current.x;
      const dy = e.clientY - previousPointerRef.current.y;
      targetRotationRef.current.y += dx * 0.0085;
      targetRotationRef.current.x = Math.max(
        -Math.PI / 2.2,
        Math.min(Math.PI / 2.2, targetRotationRef.current.x + dy * 0.0085)
      );
      previousPointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousPointerRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      } else if (e.touches.length === 2) {
        isDraggingRef.current = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchDistance = Math.hypot(dx, dy);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && isDraggingRef.current) {
        const dx = e.touches[0].clientX - previousPointerRef.current.x;
        const dy = e.touches[0].clientY - previousPointerRef.current.y;
        targetRotationRef.current.y += dx * 0.01;
        targetRotationRef.current.x = Math.max(
          -Math.PI / 2.2,
          Math.min(Math.PI / 2.2, targetRotationRef.current.x + dy * 0.01)
        );
        previousPointerRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const delta = pinchDistance - dist;
        zoomRef.current = Math.max(3.8, Math.min(10.5, zoomRef.current + delta * 0.015));
        pinchDistance = dist;
      }
    };

    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      // Only zoom when hovering directly over the 3D canvas with Ctrl/Meta or allow gentle wheel zoom inside canvas
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        zoomRef.current = Math.max(3.8, Math.min(10.5, zoomRef.current + e.deltaY * 0.004));
      }
    };

    dom.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    dom.addEventListener('touchstart', handleTouchStart, { passive: true });
    dom.addEventListener('touchmove', handleTouchMove, { passive: true });
    dom.addEventListener('touchend', handleTouchEnd);
    dom.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      dom.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      dom.removeEventListener('touchstart', handleTouchStart);
      dom.removeEventListener('touchmove', handleTouchMove);
      dom.removeEventListener('touchend', handleTouchEnd);
      dom.removeEventListener('wheel', handleWheel);
    };
  }, [gl.domElement, zoomRef]);

  const maxAnisotropy = useMemo(() => gl.capabilities.getMaxAnisotropy(), [gl]);

  const frontTexture = useMemo(
    () => generateFrontTexture(tierKey, maxAnisotropy),
    [tierKey, maxAnisotropy]
  );

  const backTexture = useMemo(
    () => generateBackTexture(tierKey, maxAnisotropy),
    [tierKey, maxAnisotropy]
  );

  useEffect(() => {
    return () => {
      frontTexture.dispose();
    };
  }, [frontTexture]);

  useEffect(() => {
    return () => {
      backTexture.dispose();
    };
  }, [backTexture]);

  const width = 3.42;
  const height = 2.16;
  const radius = 0.16;
  const depth = 0.036;

  const cardGeometry = useMemo(() => {
    const shape = createRoundedShape(width, height, radius);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.015,
      bevelThickness: 0.015,
      curveSegments: 24,
    });
    geometry.center();
    return geometry;
  }, []);

  const faceGeometry = useMemo(() => {
    const faceShape = createRoundedShape(width, height, radius);
    const geometry = new THREE.ShapeGeometry(faceShape, 24);
    const pos = geometry.attributes.position;
    const uvs = geometry.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) + width / 2) / width;
      const v = (pos.getY(i) + height / 2) / height;
      uvs.setXY(i, u, v);
    }
    return geometry;
  }, []);

  useEffect(() => {
    return () => {
      cardGeometry.dispose();
      faceGeometry.dispose();
    };
  }, [cardGeometry, faceGeometry]);

  useFrame((state, delta) => {
    if (!cardRef.current) return;
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    // Gentle vertical float
    cardRef.current.position.y = Math.sin(elapsed * 1.6) * 0.08;

    // Auto rotation when not dragging
    if (autoRotateRef.current && !isDraggingRef.current) {
      targetRotationRef.current.y += 0.27 * dt;
    }

    // Frame-rate independent exponential damping
    const rotLambda = 5.0;
    currentRotationRef.current.x = THREE.MathUtils.damp(
      currentRotationRef.current.x,
      targetRotationRef.current.x,
      rotLambda,
      dt
    );
    currentRotationRef.current.y = THREE.MathUtils.damp(
      currentRotationRef.current.y,
      targetRotationRef.current.y,
      rotLambda,
      dt
    );

    const targetFlipY = isFlippedRef.current ? Math.PI : 0;
    currentFlipYRef.current = THREE.MathUtils.damp(
      currentFlipYRef.current,
      targetFlipY,
      6.0,
      dt
    );

    cardRef.current.rotation.x = currentRotationRef.current.x;
    cardRef.current.rotation.y = currentRotationRef.current.y + currentFlipYRef.current;

    // Smooth camera zoom
    currentZoomRef.current = THREE.MathUtils.damp(
      currentZoomRef.current,
      zoomRef.current,
      5.0,
      dt
    );
    state.camera.position.z = currentZoomRef.current;
  });

  return (
    <group ref={cardRef} position={[0, 0, 0]}>
      {/* Metallic beveled card body */}
      <mesh geometry={cardGeometry}>
        <meshPhysicalMaterial
          color={tier.bgPrimary}
          metalness={0.85}
          roughness={0.2}
          clearcoat={1.0}
        />
      </mesh>

      {/* Textured front face */}
      <mesh geometry={faceGeometry} position={[0, 0, depth / 2 + 0.016]}>
        <meshPhysicalMaterial
          key={`front-${tierKey}`}
          map={frontTexture}
          metalness={tier.metalness}
          roughness={tier.roughness}
          clearcoat={tier.clearcoat}
          clearcoatRoughness={0.12}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>

      {/* Textured back face */}
      <mesh
        geometry={faceGeometry}
        position={[0, 0, -(depth / 2 + 0.016)]}
        rotation={[0, Math.PI, 0]}
      >
        <meshPhysicalMaterial
          key={`back-${tierKey}`}
          map={backTexture}
          metalness={tier.metalness}
          roughness={tier.roughness}
          clearcoat={tier.clearcoat}
          clearcoatRoughness={0.12}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>
    </group>
  );
}

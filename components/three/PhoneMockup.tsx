'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

type Screen = 'ring' | 'chart' | 'streak' | 'brand';

const W = 1.6;
const H = 3.3;
const D = 0.18;
const R = 0.32;
const FRAME = 0.06;

function drawScreen(kind: Screen): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 540;
  c.height = 1170;
  const ctx = c.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 0, c.height);
  bg.addColorStop(0, '#FAFAFA');
  bg.addColorStop(1, '#F0F1F4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);

  // status bar
  ctx.fillStyle = '#0A0A0A';
  ctx.font = '600 26px sans-serif';
  ctx.fillText('9:41', 36, 60);
  ctx.textAlign = 'right';
  ctx.fillText('●●●●', c.width - 36, 60);
  ctx.textAlign = 'left';

  // notch
  ctx.fillStyle = '#0A0A0A';
  ctx.beginPath();
  ctx.roundRect(c.width / 2 - 70, 20, 140, 32, 18);
  ctx.fill();

  ctx.font = '700 44px sans-serif';
  ctx.fillStyle = '#0A0A0A';
  ctx.fillText('Today', 48, 170);
  ctx.font = '500 24px sans-serif';
  ctx.fillStyle = '#52525B';
  ctx.fillText('Saturday, May 23', 48, 210);

  if (kind === 'ring') {
    const cx = c.width / 2;
    const cy = 600;
    const radius = 200;
    ctx.lineWidth = 40;
    ctx.strokeStyle = '#F0F1F4';
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    const grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    grad.addColorStop(0, '#4F8CFF');
    grad.addColorStop(1, '#A26BFA');
    ctx.strokeStyle = grad;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.6);
    ctx.stroke();
    ctx.fillStyle = '#0A0A0A';
    ctx.font = '700 90px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('8,420', cx, cy + 10);
    ctx.font = '500 28px sans-serif';
    ctx.fillStyle = '#52525B';
    ctx.fillText('steps today', cx, cy + 56);
    ctx.textAlign = 'left';
    // stats row
    const cards = [
      { l: 'Distance', v: '6.2 km' },
      { l: 'Active', v: '47 min' },
      { l: 'Calories', v: '412' },
    ];
    const cardY = 920;
    const cardH = 130;
    const cardW = 150;
    const gap = 12;
    const startX = (c.width - (cardW * 3 + gap * 2)) / 2;
    cards.forEach((card, i) => {
      const x = startX + i * (cardW + gap);
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.roundRect(x, cardY, cardW, cardH, 18);
      ctx.fill();
      ctx.fillStyle = '#52525B';
      ctx.font = '500 18px sans-serif';
      ctx.fillText(card.l, x + 16, cardY + 36);
      ctx.fillStyle = '#0A0A0A';
      ctx.font = '700 28px sans-serif';
      ctx.fillText(card.v, x + 16, cardY + 80);
    });
  }

  // home indicator
  ctx.fillStyle = '#0A0A0A';
  ctx.beginPath();
  ctx.roundRect(c.width / 2 - 90, c.height - 28, 180, 6, 3);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

export function PhoneMockup({ screen = 'ring' }: { screen?: Screen }) {
  const bodyGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const x = -W / 2;
    const y = -H / 2;
    shape.moveTo(x + R, y);
    shape.lineTo(x + W - R, y);
    shape.quadraticCurveTo(x + W, y, x + W, y + R);
    shape.lineTo(x + W, y + H - R);
    shape.quadraticCurveTo(x + W, y + H, x + W - R, y + H);
    shape.lineTo(x + R, y + H);
    shape.quadraticCurveTo(x, y + H, x, y + H - R);
    shape.lineTo(x, y + R);
    shape.quadraticCurveTo(x, y, x + R, y);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: D,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 24,
    });
    geo.translate(0, 0, -D / 2);
    return geo;
  }, []);

  const screenTex = useMemo(() => drawScreen(screen), [screen]);

  return (
    <group>
      <mesh geometry={bodyGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#0A0A0A" roughness={0.35} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0, D / 2 + 0.002]}>
        <planeGeometry args={[W - FRAME * 2, H - FRAME * 2]} />
        <meshBasicMaterial map={screenTex} toneMapped={false} />
      </mesh>
    </group>
  );
}

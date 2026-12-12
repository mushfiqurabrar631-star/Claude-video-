import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {U, W} from '../lib';
import {Cam, clamp01, lerp, rnd, smooth, useCardboard} from './common';

// A whole business balanced on one thin pillar ("one page"). Shocks at each spoken risk, then it topples.
const BOXES: {p: [number, number, number]; s: [number, number, number]; red?: boolean; paper?: boolean}[] = [
  {p: [-0.9, 0.45, 0.2], s: [1.4, 0.9, 1.1]},
  {p: [0.75, 0.4, -0.1], s: [1.3, 0.8, 1.2], red: true},
  {p: [-0.3, 0.45, -0.9], s: [1.0, 0.9, 0.8], paper: true},
  {p: [-0.4, 1.35, 0.0], s: [1.6, 0.9, 1.3]},
  {p: [0.9, 1.25, 0.3], s: [1.0, 0.7, 0.9], paper: true},
  {p: [0.1, 2.2, -0.2], s: [1.3, 0.8, 1.1], red: true},
  {p: [-0.7, 2.1, 0.6], s: [0.8, 0.6, 0.7]},
  {p: [0.2, 2.95, 0.1], s: [1.0, 0.7, 0.9]},
  {p: [0.1, 3.55, 0.0], s: [0.6, 0.5, 0.6], paper: true},
];
const PILLAR = 4.2;

export const Tower3D: React.FC<{start: number}> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps + start;
  const card = useCardboard();

  const grow = smooth((t - U(146)) / 0.6);
  const hits = [W(146, 'অ্যালগরিদম'), W(146, 'বিজ্ঞাপনের খরচ'), W(146, 'পেজ বন্ধ')];
  const amp = [0.035, 0.06, 0.09];
  let tilt = 0;
  let flash = 0;
  hits.forEach((h, i) => {
    const d = t - h;
    if (d > 0) {
      tilt += amp[i] * Math.sin(d * 9) * Math.exp(-d * 2.2);
      flash = Math.max(flash, Math.exp(-d * 3.5));
    }
  });
  // lean grows after each hit
  tilt += hits.reduce((a, h, i) => a + (t > h ? 0.012 * (i + 1) * smooth((t - h) / 0.5) : 0), 0);
  const fallAt = W(146, 'থেমে যায়');
  const fd = Math.max(0, t - fallAt);
  const pillarRot = tilt + (fd > 0 ? 1.45 * Math.min(1, (fd / 0.95) ** 2) : 0);
  const detach = 0.42; // seconds after fall start when the load leaves the platform

  // platform top position in world space for a given pillar rotation (rotation about z at base)
  const top = (rot: number, yOff = 0): [number, number, number] => [-Math.sin(rot) * (PILLAR + yOff), Math.cos(rot) * (PILLAR + yOff), 0];

  const camP = smooth((t - start) / 10.5);
  const pos: [number, number, number] = [lerp(-2.5, 1.5, camP), lerp(5.4, 4.8, camP), lerp(24, 22.5, camP)];
  const look: [number, number, number] = [lerp(4.2, 3.8, camP), 5.3, 0];

  return (
    <ThreeCanvas width={width} height={height} gl={{antialias: true}}>
      <Cam pos={pos} look={look} fov={36} />
      <color attach="background" args={['#121416']} />
      <fog attach="fog" args={['#121416', 16, 42]} />
      <hemisphereLight args={['#cfd6de', '#1d1b18', 0.55]} />
      <spotLight position={[-6, 14, 8]} angle={0.5} penumbra={0.6} intensity={420} distance={40} color="#ffe2bd" />
      <directionalLight position={[8, 6, -6]} intensity={0.6} color="#9db4d4" />
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#1c1e21" roughness={0.55} metalness={0.2} />
      </mesh>
      {/* plinth */}
      <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[1.0, 1.15, 0.3, 40]} /><meshStandardMaterial color="#3a3d42" roughness={0.6} /></mesh>
      {/* pillar, pivoting at its base */}
      <group position={[0, 0.3, 0]} rotation={[0, 0, pillarRot]}>
        <mesh position={[0, (PILLAR * grow) / 2, 0]} scale={[1, Math.max(0.001, grow), 1]}>
          <cylinderGeometry args={[0.09, 0.13, PILLAR, 20]} />
          <meshStandardMaterial color={flash > 0.05 ? '#e8d6d0' : '#c9c3b6'} emissive="#d7262e" emissiveIntensity={flash * 1.8} roughness={0.4} metalness={0.3} />
        </mesh>
        {grow > 0.98 && fd < detach && (
          <group position={[0, PILLAR, 0]}>
            <mesh position={[0, 0.06, 0]}><boxGeometry args={[3.2, 0.12, 2.6]} /><meshStandardMaterial color="#2c2f34" roughness={0.5} metalness={0.4} /></mesh>
            {BOXES.map((b, i) => {
              const land = smooth((t - (U(146) + 0.55 + i * 0.09)) / 0.35);
              if (land <= 0) return null;
              return (
                <mesh key={i} position={[b.p[0], 0.12 + b.p[1] + (1 - land) * 3, b.p[2]]}>
                  <boxGeometry args={b.s} />
                  <meshStandardMaterial map={b.red || b.paper ? undefined : card} color={b.red ? '#b8232a' : b.paper ? '#ddd5c6' : '#ffffff'} roughness={0.85} />
                </mesh>
              );
            })}
          </group>
        )}
      </group>
      {/* after detaching: boxes fly off and fall (ballistic, deterministic) */}
      {fd >= detach && (
        <group>
          <mesh position={(() => { const r = 0.3 + pillarRot * 0 + 1.45 * Math.min(1, (detach / 0.95) ** 2); const tp = top(r); const tau = fd - detach; return [tp[0] - 1.8 * tau, Math.max(0.06, 0.3 + tp[1] + 0.06 - 4.9 * tau * tau), 0] as [number, number, number]; })()} rotation={[0, 0, Math.min(fd - detach, 0.6) * 2.2]}>
            <boxGeometry args={[3.2, 0.12, 2.6]} /><meshStandardMaterial color="#2c2f34" roughness={0.5} metalness={0.4} />
          </mesh>
          {BOXES.map((b, i) => {
            const r0 = 1.45 * Math.min(1, (detach / 0.95) ** 2);
            const base = top(r0);
            const lx = b.p[0] * Math.cos(r0) - (b.p[1] + 0.12) * Math.sin(r0);
            const ly = b.p[0] * Math.sin(r0) + (b.p[1] + 0.12) * Math.cos(r0);
            const x0 = base[0] + lx, y0 = 0.3 + base[1] + ly, z0 = b.p[2];
            const vx = -2.2 - (b.p[1] * 1.3) - rnd(i) * 1.2, vy = 0.6 + rnd(i + 3) * 1.4, vz = (rnd(i + 7) - 0.5) * 3;
            const tau = fd - detach;
            const yHalf = b.s[1] / 2;
            // time to hit the floor
            const g = 9.8;
            const disc = vy * vy + 2 * g * (y0 - yHalf);
            const tl = (vy + Math.sqrt(Math.max(0, disc))) / g;
            const tt = Math.min(tau, tl);
            const slide = Math.max(0, tau - tl);
            const slideP = 1 - Math.exp(-slide * 4);
            const x = x0 + vx * tt + vx * 0.25 * slideP;
            const z = z0 + vz * tt + vz * 0.25 * slideP;
            const y = tau < tl ? y0 + vy * tau - 0.5 * g * tau * tau : yHalf;
            const spin = clamp01(tt / Math.max(tl, 0.01));
            const rz = r0 + spin * (1.2 + rnd(i + 11) * 2.2) * (rnd(i + 13) > 0.5 ? 1 : -1);
            const rz2 = tau >= tl ? Math.round(rz / (Math.PI / 2)) * (Math.PI / 2) * slideP + rz * (1 - slideP) : rz;
            return (
              <mesh key={i} position={[x, y, z]} rotation={[spin * (rnd(i + 17) - 0.5) * 1.5, spin * (rnd(i + 19) - 0.5) * 2, rz2]}>
                <boxGeometry args={b.s} />
                <meshStandardMaterial map={b.red || b.paper ? undefined : card} color={b.red ? '#b8232a' : b.paper ? '#ddd5c6' : '#ffffff'} roughness={0.85} />
              </mesh>
            );
          })}
        </group>
      )}
    </ThreeCanvas>
  );
};

import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Cam, lerp, rnd, smooth, useRibTexture} from './common';

// Illustrative container terminal at dusk. Not a specific real port.
const CONT = [6.1, 2.6, 2.44] as const; // length (x), height (y), width (z)
const PALETTE = ['#8e3b2f', '#2f4a6b', '#3d5a48', '#6b6f73', '#9a6a2e', '#5a2e33', '#2e5f66', '#7a7d6e', '#b1452f'];

type Inst = {p: [number, number, number]; c: string};

const Containers: React.FC<{items: Inst[]}> = ({items}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const rib = useRibTexture(28);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const col = new THREE.Color();
    items.forEach((it, i) => {
      m.makeTranslation(...it.p);
      ref.current!.setMatrixAt(i, m);
      ref.current!.setColorAt(i, col.set(it.c));
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]}>
      <boxGeometry args={[CONT[0], CONT[1], CONT[2]]} />
      <meshStandardMaterial map={rib} roughness={0.75} metalness={0.15} />
    </instancedMesh>
  );
};

const Beam: React.FC<{a: [number, number, number]; s: [number, number, number]; c?: string}> = ({a, s, c = '#b9bcbf'}) => (
  <mesh position={a}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.6} metalness={0.4} />
  </mesh>
);

// ship-to-shore gantry crane; trolley z position and hoist height animated
const Crane: React.FC<{x: number; trolleyZ: number; hoistY: number; load?: string}> = ({x, trolleyZ, hoistY, load}) => {
  const H = 38;
  return (
    <group position={[x, 0, 0]}>
      {[-9, 9].map((dx) =>
        [-24, -4].map((z) => <Beam key={dx + '_' + z} a={[dx, 3 + H / 2, z]} s={[1.2, H, 1.2]} />),
      )}
      {[-24, -4].map((z) => <Beam key={'cb' + z} a={[0, 3 + H * 0.55, z]} s={[19, 1, 1]} />)}
      {[-9, 9].map((dx) => <Beam key={'sl' + dx} a={[dx, 3 + H * 0.55, -14]} s={[1, 1, 20]} />)}
      {/* boom over the water */}
      {[-6.5, 6.5].map((dx) => <Beam key={'bm' + dx} a={[dx, 3 + H, 6]} s={[1.1, 1.6, 64]} />)}
      <Beam a={[0, 3 + H + 8, -18]} s={[2, 16, 2]} c="#d7262e" />
      <Beam a={[0, 3 + H + 0.2, -26]} s={[14, 3, 6]} c="#8d9196" />
      {/* trolley + cables + spreader */}
      <group position={[0, 3 + H - 1.2, trolleyZ]}>
        <Beam a={[0, 0, 0]} s={[14, 1.4, 3]} c="#30343a" />
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 2, -(3 + H - 1.2 - hoistY) / 2, 0]}>
            <boxGeometry args={[0.08, 3 + H - 1.2 - hoistY, 0.08]} />
            <meshStandardMaterial color="#222" />
          </mesh>
        ))}
        <group position={[0, -(3 + H - 1.2 - hoistY), 0]}>
          <Beam a={[0, 0.2, 0]} s={[6.3, 0.4, 2.6]} c="#c9a227" />
          {load && (
            <mesh position={[0, -1.3 - 0.1, 0]}>
              <boxGeometry args={[CONT[0], CONT[1], CONT[2]]} />
              <meshStandardMaterial color={load} roughness={0.7} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  );
};

const Truck: React.FC<{x: number; z: number; load?: string}> = ({x, z, load}) => (
  <group position={[x, 3, z]}>
    <mesh position={[3.9, 1.4, 0]}><boxGeometry args={[2.2, 2.4, 2.3]} /><meshStandardMaterial color="#d9d4c8" roughness={0.5} /></mesh>
    <mesh position={[0, 0.7, 0]}><boxGeometry args={[6.4, 0.4, 2.3]} /><meshStandardMaterial color="#25282c" /></mesh>
    {load && <mesh position={[0, 2.2, 0]}><boxGeometry args={[CONT[0], CONT[1], CONT[2]]} /><meshStandardMaterial color={load} roughness={0.7} /></mesh>}
    <mesh position={[4.95, 1.6, 0]}><boxGeometry args={[0.05, 0.3, 1.8]} /><meshStandardMaterial color="#fff3c4" emissive="#ffd27a" emissiveIntensity={2} /></mesh>
  </group>
);

export const Port3D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  const T = durationInFrames / fps;

  const yard = useMemo(() => {
    const out: Inst[] = [];
    let k = 0;
    for (let ix = -16; ix <= 16; ix++) {
      for (let iz = 0; iz < 11; iz++) {
        k++;
        if (iz === 5) continue; // lane
        const hgt = 1 + Math.floor(rnd(k) * 4.2);
        for (let h = 0; h < hgt; h++) out.push({p: [ix * 6.6, 3 + CONT[1] / 2 + h * CONT[1], -36 - iz * 2.7], c: PALETTE[Math.floor(rnd(k * 7 + h) * PALETTE.length)]});
      }
    }
    return out;
  }, []);
  const deck = useMemo(() => {
    const out: Inst[] = [];
    let k = 900;
    for (let ix = -9; ix <= 8; ix++) {
      for (let iz = 0; iz < 10; iz++) {
        k++;
        const hgt = 2 + Math.floor(rnd(k) * 4);
        for (let h = 0; h < hgt; h++) out.push({p: [ix * 6.5 + 4, 9 + CONT[1] / 2 + h * CONT[1], 13 + iz * 2.6], c: PALETTE[Math.floor(rnd(k * 3 + h) * PALETTE.length)]});
      }
    }
    return out;
  }, []);

  // crane cycle: pick at quay (z=-12) -> lift -> travel over ship (z=24) -> lower -> return
  const cyc = (off: number) => {
    const c = ((t + off) % 9) / 9;
    const seg = (a: number, b: number) => smooth((c - a) / (b - a));
    const up = seg(0.05, 0.25), across = seg(0.25, 0.5), down = seg(0.5, 0.62), up2 = seg(0.66, 0.78), back = seg(0.78, 0.98);
    const z = lerp(lerp(-12, 24, across), -12, back);
    const lowY = c < 0.5 ? 7.2 : 22;
    let y = lerp(7.2, 30, up);
    if (c >= 0.5) y = lerp(lerp(30, 22, down), 30, up2);
    if (c > 0.78) y = lerp(30, 7.2, back);
    const loaded = c < 0.64;
    return {z, y: Math.max(y, lowY - 0.0001), loaded};
  };
  const cr = [cyc(0), cyc(3.1), cyc(6.3)];

  // slow crane-shot: high oblique to lower, closer, with gentle lateral drift
  const p = smooth(t / T);
  const pos: [number, number, number] = [lerp(-150, -96, p), lerp(70, 44, p), lerp(130, 112, p)];
  const look: [number, number, number] = [lerp(-10, 8, p), lerp(8, 12, p), lerp(-6, 0, p)];

  return (
    <ThreeCanvas width={width} height={height} gl={{antialias: true}} style={{background: '#1b2229'}}>
      <Cam pos={pos} look={look} fov={34} />
      <color attach="background" args={['#202830']} />
      <fog attach="fog" args={['#26303a', 90, 330]} />
      <hemisphereLight args={['#9fb2c6', '#2b2a28', 0.9]} />
      <directionalLight position={[-160, 60, 90]} intensity={2.4} color="#ffc98f" />
      <directionalLight position={[120, 80, -60]} intensity={0.5} color="#8fb0d8" />
      {/* water */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 80]}>
        <planeGeometry args={[1400, 300]} />
        <meshStandardMaterial color="#1d2b34" roughness={0.55} metalness={0.25} />
      </mesh>
      {/* quay & yard ground */}
      <mesh position={[0, 1.5, -60]}>
        <boxGeometry args={[1400, 3, 120]} />
        <meshStandardMaterial color="#4b4a46" roughness={0.95} />
      </mesh>
      <mesh position={[0, 3.02, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1400, 0.4]} />
        <meshStandardMaterial color="#d8c36a" />
      </mesh>
      <Containers items={yard} />
      {/* ship */}
      <group>
        <mesh position={[0, 4, 24]}><boxGeometry args={[132, 10, 30]} /><meshStandardMaterial color="#25282d" roughness={0.6} metalness={0.3} /></mesh>
        <mesh position={[0, 0.6, 24]}><boxGeometry args={[132.2, 2.2, 30.2]} /><meshStandardMaterial color="#7a2a26" roughness={0.7} /></mesh>
        <mesh position={[-66, 4, 24]} rotation={[0, Math.PI / 4, 0]}><boxGeometry args={[21.2, 10, 21.2]} /><meshStandardMaterial color="#25282d" roughness={0.6} /></mesh>
        <mesh position={[60, 15, 24]}><boxGeometry args={[7, 13, 24]} /><meshStandardMaterial color="#cfccc4" roughness={0.5} /></mesh>
        <mesh position={[60, 22.5, 24]}><boxGeometry args={[8, 2, 30]} /><meshStandardMaterial color="#bdb9b0" roughness={0.5} /></mesh>
        <mesh position={[63, 26, 24]}><cylinderGeometry args={[1.2, 1.4, 6, 16]} /><meshStandardMaterial color="#8f1a20" /></mesh>
        {Array.from({length: 4}).map((_, i) => (
          <mesh key={i} position={[56.4, 11 + i * 2.9, 24]}><boxGeometry args={[0.1, 0.7, 21]} /><meshStandardMaterial color="#ffe2a8" emissive="#ffcf7a" emissiveIntensity={1.4} /></mesh>
        ))}
        <Containers items={deck} />
      </group>
      {[-26, 4, 34].map((x, i) => (
        <Crane key={i} x={x} trolleyZ={cr[i].z} hoistY={cr[i].y} load={cr[i].loaded ? PALETTE[(i * 3 + 1) % PALETTE.length] : undefined} />
      ))}
      {/* trucks along the quay lane */}
      {Array.from({length: 7}).map((_, i) => {
        const x = ((i * 47 + t * (6 + (i % 3))) % 340) - 170;
        return <Truck key={i} x={x} z={-14 - (i % 2) * 4.5} load={i % 3 !== 2 ? PALETTE[(i * 5) % PALETTE.length] : undefined} />;
      })}
      {/* yard light masts */}
      {Array.from({length: 9}).map((_, i) => (
        <group key={i} position={[-120 + i * 30, 3, -30]}>
          <mesh position={[0, 14, 0]}><cylinderGeometry args={[0.25, 0.35, 28, 8]} /><meshStandardMaterial color="#555" /></mesh>
          <mesh position={[0, 28.5, 0]}><boxGeometry args={[3, 0.8, 1]} /><meshStandardMaterial color="#fff1cc" emissive="#ffd98a" emissiveIntensity={3} /></mesh>
        </group>
      ))}
    </ThreeCanvas>
  );
};

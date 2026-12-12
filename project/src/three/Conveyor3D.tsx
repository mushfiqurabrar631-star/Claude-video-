import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Cam, lerp, rnd, smooth, useCardboard} from './common';

// Illustrative: one parcel at the end of a long line of process stations.
const STATION_GAP = 10;
const N_STATIONS = 14;

const Station: React.FC<{x: number; i: number}> = ({x, i}) => (
  <group position={[x, 0, 0]}>
    {[-1.9, 1.9].map((z) => (
      <mesh key={z} position={[0, 1.6, z]}><boxGeometry args={[0.25, 3.2, 0.25]} /><meshStandardMaterial color="#6d7177" metalness={0.5} roughness={0.5} /></mesh>
    ))}
    <mesh position={[0, 3.25, 0]}><boxGeometry args={[0.6, 0.35, 4.1]} /><meshStandardMaterial color="#3a3e44" metalness={0.4} roughness={0.5} /></mesh>
    <mesh position={[0, 3.25, 2.08]}><boxGeometry args={[0.5, 0.18, 0.02]} /><meshStandardMaterial color={i % 3 === 0 ? '#ff4d55' : '#ffe0a0'} emissive={i % 3 === 0 ? '#d7262e' : '#ffcf7a'} emissiveIntensity={2.5} /></mesh>
    {/* side desk / work bench */}
    <mesh position={[0.6, 0.55, -3.3]}><boxGeometry args={[2.4, 1.1, 1.2]} /><meshStandardMaterial color="#4a4d52" roughness={0.8} /></mesh>
    <mesh position={[0.6, 1.25, -3.3]}><boxGeometry args={[0.7 + rnd(i) * 0.6, 0.3 + rnd(i + 3) * 0.4, 0.6]} /><meshStandardMaterial color="#9c7a50" roughness={0.9} /></mesh>
  </group>
);

export const Conveyor3D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  const T = durationInFrames / fps;
  const card = useCardboard();
  const pull = smooth((t - 2.6) / 3.6);
  const pos: [number, number, number] = [lerp(9.5, 22, pull), lerp(2.6, 9.5, pull), lerp(6.5, 17, pull)];
  const look: [number, number, number] = [lerp(4, -18, pull), lerp(1.3, 0.5, pull), lerp(0, -2, pull)];
  const len = N_STATIONS * STATION_GAP + 20;
  return (
    <ThreeCanvas width={width} height={height} gl={{antialias: true}}>
      <Cam pos={pos} look={look} fov={38} />
      <color attach="background" args={['#14171b']} />
      <fog attach="fog" args={['#14171b', 18, 120]} />
      <hemisphereLight args={['#c9d2dc', '#24211d', 0.7]} />
      <directionalLight position={[20, 30, 20]} intensity={1.6} color="#ffe1b8" />
      <pointLight position={[5, 4.5, 2]} intensity={40} distance={20} color="#ffd9a0" />
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-60, 0, 0]}>
        <planeGeometry args={[300, 80]} />
        <meshStandardMaterial color="#2a2c2f" roughness={0.85} />
      </mesh>
      {/* belt */}
      <mesh position={[-len / 2 + 8, 0.9, 0]}><boxGeometry args={[len, 0.18, 2.4]} /><meshStandardMaterial color="#1b1c1e" roughness={0.9} /></mesh>
      {[-1.3, 1.3].map((z) => (
        <mesh key={z} position={[-len / 2 + 8, 1.0, z]}><boxGeometry args={[len, 0.3, 0.12]} /><meshStandardMaterial color="#8a8f95" metalness={0.6} roughness={0.4} /></mesh>
      ))}
      {Array.from({length: 40}).map((_, i) => (
        <group key={i}>{[-1.1, 1.1].map((z) => <mesh key={z} position={[8 - i * 4, 0.42, z]}><boxGeometry args={[0.14, 0.84, 0.14]} /><meshStandardMaterial color="#5a5f66" metalness={0.5} roughness={0.5} /></mesh>)}</group>
      ))}
      {Array.from({length: N_STATIONS}).map((_, i) => <Station key={i} x={-4 - i * STATION_GAP} i={i} />)}
      {/* parcels moving toward camera */}
      {Array.from({length: 46}).map((_, i) => {
        const x = -i * 3.3 + ((t * 0.9) % 3.3) - 0.5;
        if (x > 7) return null;
        const s = 0.7 + rnd(i) * 0.5;
        return (
          <mesh key={i} position={[x, 1.0 + (s * 0.7) / 2 + 0.02, (rnd(i + 5) - 0.5) * 0.6]} rotation={[0, (rnd(i + 2) - 0.5) * 0.5, 0]}>
            <boxGeometry args={[s, s * 0.7, s * 0.9]} />
            <meshStandardMaterial map={card} roughness={0.95} />
          </mesh>
        );
      })}
      {/* hero parcel at the end of the line */}
      <mesh position={[6.3, 1.0 + 0.55, 0]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[1.4, 1.1, 1.1]} />
        <meshStandardMaterial map={card} roughness={0.9} />
      </mesh>
      <mesh position={[6.3, 1.0 + 1.11, 0]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[0.5, 0.01, 0.35]} />
        <meshStandardMaterial color="#d7262e" />
      </mesh>
      {/* overhead tube lights */}
      {Array.from({length: 16}).map((_, i) => (
        <mesh key={i} position={[4 - i * 9, 6.5, 0]}><boxGeometry args={[3, 0.08, 0.15]} /><meshStandardMaterial color="#fff" emissive="#fff2d6" emissiveIntensity={3} /></mesh>
      ))}
      {/* shelving in the dark */}
      {Array.from({length: 12}).map((_, i) => (
        <group key={i} position={[-10 - i * 11, 0, -9]}>
          {[0, 1, 2, 3].map((r) => (
            <mesh key={r} position={[0, 0.6 + r * 1.3, 0]}><boxGeometry args={[8, 0.9 * (0.5 + rnd(i * 4 + r) * 0.5), 1.4]} /><meshStandardMaterial map={card} roughness={1} color="#8a8a8a" /></mesh>
          ))}
        </group>
      ))}
    </ThreeCanvas>
  );
};

import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame} from 'remotion';
export const Test3D: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ThreeCanvas width={640} height={360} style={{background: '#222'}}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      <mesh rotation={[0.4, f * 0.05, 0]}><boxGeometry args={[1.5, 1.5, 1.5]} /><meshStandardMaterial color="#d7262e" /></mesh>
    </ThreeCanvas>
  );
};

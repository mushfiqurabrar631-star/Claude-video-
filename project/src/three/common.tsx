import React, {useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

// deterministic pseudo-random
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => {
  const p = clamp01(x);
  return p * p * (3 - 2 * p);
};

// sets camera position/target every frame (Remotion renders each frame independently)
export const Cam: React.FC<{pos: [number, number, number]; look: [number, number, number]; fov?: number}> = ({pos, look, fov = 35}) => {
  const {camera} = useThree();
  const c = camera as THREE.PerspectiveCamera;
  c.fov = fov;
  c.near = 0.5;
  c.far = 2000;
  c.position.set(...pos);
  c.lookAt(...look);
  c.updateProjectionMatrix();
  return null;
};

// grayscale corrugation texture for container sides
export const useRibTexture = (ribs = 24) =>
  useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 64;
    const g = cv.getContext('2d')!;
    for (let i = 0; i < ribs; i++) {
      const x0 = (i / ribs) * 256;
      const grd = g.createLinearGradient(x0, 0, x0 + 256 / ribs, 0);
      grd.addColorStop(0, '#9a9a9a');
      grd.addColorStop(0.5, '#ffffff');
      grd.addColorStop(1, '#8a8a8a');
      g.fillStyle = grd;
      g.fillRect(x0, 0, 256 / ribs, 64);
    }
    g.fillStyle = 'rgba(0,0,0,0.25)';
    g.fillRect(0, 0, 256, 3);
    g.fillRect(0, 61, 256, 3);
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 4;
    return tx;
  }, [ribs]);

// cardboard texture with tape stripe
export const useCardboard = () =>
  useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 256;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#b08a5c';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,240,210' : '60,40,20'},${0.04 + rnd(i + 9) * 0.05})`;
      g.fillRect(rnd(i + 1) * 256, rnd(i + 2) * 256, 1 + rnd(i + 3) * 3, 1 + rnd(i + 4) * 3);
    }
    g.fillStyle = 'rgba(210,190,150,0.85)';
    g.fillRect(112, 0, 32, 256);
    g.strokeStyle = 'rgba(70,45,20,0.35)';
    g.lineWidth = 3;
    g.strokeRect(2, 2, 252, 252);
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  }, []);

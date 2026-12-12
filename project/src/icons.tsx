import React from 'react';
import {C, E} from './theme';
import {prog, useT} from './lib';

// Line icons, 64x64 grid, drawn on with stroke animation.
const P: Record<string, string[]> = {
  factory: ['M6 56V30l12 8V30l12 8V30l12 8V14h8v42z', 'M6 56h52', 'M16 48h6M28 48h6M40 48h6', 'M44 14V6h4v8'],
  camera: ['M8 20h12l4-6h16l4 6h12v32H8z', 'M32 26a10 10 0 1 0 0.01 0', 'M48 26h4'],
  video: ['M6 18h36v28H6z', 'M42 28l16-8v24l-16-8', 'M18 26l10 6-10 6z'],
  megaphone: ['M8 26h10l26-14v40L18 38H8z', 'M18 38l4 16h6l-3-16', 'M50 24c4 4 4 12 0 16'],
  search: ['M27 10a17 17 0 1 0 0.01 0', 'M39 39l16 16'],
  phone: ['M20 4h24v56H20z', 'M28 52h8', 'M20 12h24M20 46h24'],
  wallet: ['M8 18h44v32H8z', 'M40 28h16v12H40z', 'M8 18l30-10 4 10', 'M45 34h2'],
  truck: ['M4 16h34v28H4z', 'M38 26h12l10 10v8H38', 'M16 50a5 5 0 1 0 0.01 0M48 50a5 5 0 1 0 0.01 0', 'M4 44h4M24 44h18'],
  box: ['M8 20l24-12 24 12v26L32 58 8 46z', 'M8 20l24 12 24-12', 'M32 32v26', 'M20 14l24 12'],
  globe: ['M32 6a26 26 0 1 0 0.01 0', 'M6 32h52', 'M32 6c-10 10-10 42 0 52M32 6c10 10 10 42 0 52', 'M10 18h44M10 46h44'],
  person: ['M32 8a9 9 0 1 0 0.01 0', 'M14 58c0-14 8-22 18-22s18 8 18 22'],
  people: ['M22 12a7 7 0 1 0 0.01 0', 'M44 12a7 7 0 1 0 0.01 0', 'M6 52c0-12 7-18 16-18s16 6 16 18', 'M30 40c3-4 8-6 14-6 9 0 16 6 16 18'],
  shop: ['M8 26h48v30H8z', 'M4 26l6-16h44l6 16z', 'M26 56V40h12v16', 'M4 26c4 6 12 6 14 0 2 6 12 6 14 0 2 6 12 6 14 0 2 6 10 6 14 0'],
  bank: ['M6 24L32 8l26 16z', 'M10 28v22M22 28v22M42 28v22M54 28v22', 'M4 54h56'],
  ship: ['M6 40h52l-8 14H14z', 'M16 40V26h20v14', 'M36 32h12v8', 'M22 26V16h8v10', 'M4 60c6-3 10-3 14 0s10 3 14 0 10-3 14 0 8 3 14 0'],
  plane: ['M58 30c0-3-3-4-6-4H40L26 6h-6l8 20H14l-6-8H4l4 14-4 14h4l6-8h14l-8 20h6l14-20h12c3 0 6-1 6-4z'],
  doc: ['M14 4h26l12 12v44H14z', 'M40 4v12h12', 'M22 28h22M22 36h22M22 44h14'],
  card: ['M4 16h56v34H4z', 'M4 26h56', 'M12 40h14'],
  cash: ['M4 18h56v30H4z', 'M32 25a8 8 0 1 0 0.01 0', 'M12 24v18M52 24v18'],
  warehouse: ['M4 24L32 8l28 16v34H4z', 'M14 58V32h36v26', 'M14 40h36M14 48h36'],
  customs: ['M10 58V10h44v48', 'M10 22h44', 'M22 34l6 6 12-12', 'M4 58h56'],
  chat: ['M6 10h44v28H24l-12 10V38H6z', 'M16 20h26M16 28h16', 'M54 24h4v22h-6v8l-8-8H30'],
  home: ['M6 30L32 8l26 22', 'M12 26v30h40V26', 'M26 56V40h12v16'],
  laptop: ['M12 12h40v28H12z', 'M4 48h56l-4-8H8z'],
  play: ['M6 14h52v36H6z', 'M26 22l14 10-14 10z'],
  money: ['M32 6a26 26 0 1 0 0.01 0', 'M24 22h16M24 30h16M28 22c8 0 8 12 0 12h-4l14 12'],
  chip: ['M18 18h28v28H18z', 'M26 26h12v12H26z', 'M24 8v10M32 8v10M40 8v10M24 46v10M32 46v10M40 46v10M8 24h10M8 32h10M8 40h10M46 24h10M46 32h10M46 40h10'],
  info: ['M32 6a26 26 0 1 0 0.01 0', 'M32 28v18', 'M32 18v2'],
  scale: ['M32 8v48', 'M16 56h32', 'M10 18h44', 'M10 18L4 34h12zM54 18l-6 16h12z'],
  bolt: ['M36 4L14 36h16l-4 24 24-34H34z'],
  wifi: ['M8 26c14-14 34-14 48 0', 'M16 34c9-9 23-9 32 0', 'M24 42c5-5 11-5 16 0', 'M32 50v2'],
  road: ['M22 58L28 6M42 58L36 6', 'M32 50v-6M32 36v-6M32 22v-6'],
  check: ['M10 34l14 14 30-32'],
  cross: ['M14 14l36 36M50 14L14 50'],
  shield: ['M32 4l24 10v16c0 16-10 26-24 30C18 56 8 46 8 30V14z', 'M22 32l8 8 14-14'],
  alert: ['M32 6l28 50H4z', 'M32 24v16', 'M32 46v2'],
  tag: ['M6 30V8h22l30 30-22 22z', 'M16 18a3 3 0 1 0 0.01 0'],
  return: ['M50 22H18l10-10M18 22l10 10', 'M14 42h32', 'M8 34v24h48V34'],
  ledger: ['M10 6h40v52H10z', 'M18 6v52', 'M24 18h20M24 26h20M24 34h20M24 42h20'],
  pin: ['M32 58S12 38 12 24a20 20 0 0 1 40 0c0 14-20 34-20 34z', 'M32 17a7 7 0 1 0 0.01 0'],
  hand: ['M14 40l10-8h14c4 0 4 6 0 6h-8', 'M4 36h10v20H4z', 'M14 52h22l20-14c3-3 0-7-4-5l-14 8'],
  live: ['M32 26a6 6 0 1 0 0.01 0', 'M20 18c-7 7-7 21 0 28M44 18c7 7 7 21 0 28', 'M12 10c-12 12-12 32 0 44M52 10c12 12 12 32 0 44'],
  pallet: ['M8 14h20v20H8zM36 14h20v20H36zM22 34h20v14H22z', 'M4 52h56M8 52v6M32 52v6M56 52v6'],
};

export const Icon: React.FC<{name: string; at: number; size?: number; color?: string; sw?: number; dur?: number}> = ({name, at, size = 64, color = C.paper, sw = 2.6, dur = 0.9}) => {
  const t = useT();
  const paths = P[name];
  if (!paths) throw new Error('icon ' + name);
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{overflow: 'visible'}}>
      {paths.map((d, i) => {
        const p = prog(t, at + i * 0.08, dur, E.inOut);
        return <path key={i} d={d} pathLength={1} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - p} />;
      })}
    </svg>
  );
};

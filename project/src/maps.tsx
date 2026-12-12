import React from 'react';
import {C, E, F} from './theme';
import {prog, useT} from './lib';
import bd from './data/bd.json';
import world from './data/world.json';
import asia from './data/asia.json';

type Pt = {x: number; y: number; name: string};
export const BD = bd as {outline: string; neighbors: string[]; cities: Record<string, Pt>};
export const WORLD = world as {countries: {id: string; d: string}[]; sphere: string; grat: string; pts: Record<string, Pt>};
export const ASIA = asia as {countries: {id: string; d: string}[]; pts: Record<string, Pt>};

export type Route = {a: string; b: string; at: number; dur?: number; color?: string; bend?: number; width?: number; dash?: boolean};
export type NodeSpec = {k: string; at: number; label?: boolean; color?: string; r?: number; labelDx?: number; labelDy?: number; text?: string};

const arcPath = (a: Pt, b: Pt, bend = 0.25) => {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const dx = b.x - a.x, dy = b.y - a.y;
  const cx = mx - dy * bend, cy = my + dx * bend;
  return `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
};

export const RouteLine: React.FC<{d: string; at: number; dur?: number; color?: string; width?: number; dash?: boolean; travel?: boolean}> = ({d, at, dur = 1.6, color = C.red, width = 3, dash, travel = true}) => {
  const t = useT();
  const p = prog(t, at, dur, E.inOut);
  // a moving "parcel" pulse along the line after it is drawn
  return (
    <g>
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash ? '0.006 0.01' : 1} strokeDashoffset={dash ? 0 : 1 - p} opacity={dash ? p : 1} />
      {travel && p >= 1 && (
        <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={width + 1.5} strokeLinecap="round" strokeDasharray="0.025 1" strokeDashoffset={-(((t - at - dur) * 0.35) % 1)} opacity={0.85} />
      )}
    </g>
  );
};

export const Node: React.FC<{x: number; y: number; at: number; r?: number; color?: string; label?: string; dx?: number; dy?: number; size?: number; dark?: number}> = ({x, y, at, r = 7, color = C.paper, label, dx = 14, dy = 8, size = 30, dark = 0}) => {
  const t = useT();
  const p = prog(t, at, 0.6);
  const pulse = (Math.sin((t - at) * 3) + 1) / 2;
  const lit = 1 - dark;
  return (
    <g opacity={p}>
      <circle cx={x} cy={y} r={r * 2.4 * (0.6 + 0.4 * pulse) * lit} fill={color} opacity={0.18 * lit} />
      <circle cx={x} cy={y} r={r * p} fill={dark > 0.5 ? '#333' : color} stroke={C.ink} strokeWidth={1.5} />
      {label && (
        <text x={x + dx} y={y + dy} fontFamily={F.sans} fontWeight={600} fontSize={size} fill={C.paper} opacity={0.35 + 0.65 * lit} style={{paintOrder: 'stroke'}} stroke={C.ink} strokeWidth={6}>
          {label}
        </text>
      )}
    </g>
  );
};

// Bangladesh: real outline (Natural Earth 1:50m via world-atlas)
export const BDMap: React.FC<{
  at: number; nodes?: NodeSpec[]; routes?: Route[]; dark?: number; mesh?: {at: number; keys: string[]}; scale?: number; tx?: number; ty?: number; outlineColor?: string; fill?: string; children?: React.ReactNode;
}> = ({at, nodes = [], routes = [], dark = 0, mesh, scale = 1, tx = 0, ty = 0, outlineColor = C.line, fill = 'rgba(236,230,218,0.04)', children}) => {
  const t = useT();
  const p = prog(t, at, 2.2, E.inOut);
  const c = BD.cities;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${960 + tx} ${540 + ty}) scale(${scale}) translate(-960 -540)`}>
        {BD.neighbors.map((d, i) => <path key={i} d={d} fill="none" stroke="rgba(236,230,218,0.10)" strokeWidth={1.2 / scale} opacity={p} />)}
        <path d={BD.outline} fill={fill} opacity={p} />
        <path d={BD.outline} pathLength={1} fill="none" stroke={outlineColor} strokeWidth={2.2 / scale} strokeDasharray={1} strokeDashoffset={1 - p} />
        {mesh && mesh.keys.flatMap((a, i) => mesh.keys.slice(i + 1).map((b, j) => {
          const A = c[a], B = c[b];
          const dist = Math.hypot(A.x - B.x, A.y - B.y);
          if (dist > 330) return null;
          const q = prog(t, mesh.at + (i + j) * 0.05, 0.8);
          return <line key={a + b} x1={A.x} y1={A.y} x2={A.x + (B.x - A.x) * q} y2={A.y + (B.y - A.y) * q} stroke={dark > 0.5 ? 'rgba(80,80,80,0.4)' : 'rgba(236,230,218,0.35)'} strokeWidth={1.4 / scale} />;
        }))}
        {routes.map((r, i) => <RouteLine key={i} d={arcPath(c[r.a], c[r.b], r.bend ?? 0.18)} at={r.at} dur={r.dur} color={r.color} width={(r.width ?? 3) / scale} dash={r.dash} />)}
        {nodes.map((n) => <Node key={n.k} x={c[n.k].x} y={c[n.k].y} at={n.at} r={(n.r ?? 7) / scale} color={n.color} label={n.label === false ? undefined : n.text ?? c[n.k].name} size={30 / scale} dx={(n.labelDx ?? 14) / scale} dy={(n.labelDy ?? 9) / scale} dark={dark} />)}
        {children}
      </g>
    </svg>
  );
};

export const WorldMap: React.FC<{at: number; arcs?: Route[]; nodes?: NodeSpec[]; hi?: string[]; scale?: number; tx?: number; ty?: number; glowAll?: number; children?: React.ReactNode}> = ({at, arcs = [], nodes = [], hi = [], scale = 1, tx = 0, ty = 0, glowAll = 0, children}) => {
  const t = useT();
  const p = prog(t, at, 1.6, E.inOut);
  const pts = WORLD.pts;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${960 + tx} ${540 + ty}) scale(${scale}) translate(-960 -540)`} opacity={p}>
        <path d={WORLD.grat} fill="none" stroke="rgba(236,230,218,0.06)" strokeWidth={1 / scale} />
        <path d={WORLD.sphere} fill="none" stroke="rgba(236,230,218,0.15)" strokeWidth={1.2 / scale} />
        {WORLD.countries.map((c) => (
          <path key={c.id + c.d.length} d={c.d} fill={hi.includes(c.id) ? 'rgba(215,38,46,0.55)' : `rgba(236,230,218,${0.07 + glowAll * 0.06})`} stroke="rgba(236,230,218,0.28)" strokeWidth={0.7 / scale} />
        ))}
        {arcs.map((r, i) => <RouteLine key={i} d={arcPath(pts[r.a], pts[r.b], r.bend ?? -0.22)} at={r.at} dur={r.dur ?? 1.4} color={r.color ?? C.red} width={(r.width ?? 3) / scale} dash={r.dash} />)}
        {nodes.map((n) => <Node key={n.k} x={pts[n.k].x} y={pts[n.k].y} at={n.at} r={(n.r ?? 6) / scale} color={n.color} label={n.label === false ? undefined : n.text ?? pts[n.k].name} size={28 / scale} dx={(n.labelDx ?? 12) / scale} dy={(n.labelDy ?? 8) / scale} />)}
        {children}
      </g>
    </svg>
  );
};

export const AsiaMap: React.FC<{at: number; arcs?: Route[]; nodes?: NodeSpec[]; hi?: string[]; scale?: number; tx?: number; ty?: number}> = ({at, arcs = [], nodes = [], hi = [], scale = 1, tx = 0, ty = 0}) => {
  const t = useT();
  const p = prog(t, at, 1.4, E.inOut);
  const pts = ASIA.pts;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${960 + tx} ${540 + ty}) scale(${scale}) translate(-960 -540)`} opacity={p}>
        {ASIA.countries.map((c, i) => (
          <path key={i} d={c.d} fill={hi.includes(c.id) ? 'rgba(215,38,46,0.35)' : 'rgba(236,230,218,0.06)'} stroke="rgba(236,230,218,0.28)" strokeWidth={0.9 / scale} />
        ))}
        {arcs.map((r, i) => <RouteLine key={i} d={arcPath(pts[r.a], pts[r.b], r.bend ?? 0.2)} at={r.at} dur={r.dur ?? 1.6} color={r.color ?? C.red} width={(r.width ?? 3.5) / scale} dash={r.dash} />)}
        {nodes.map((n) => <Node key={n.k} x={pts[n.k].x} y={pts[n.k].y} at={n.at} r={(n.r ?? 7) / scale} color={n.color} label={n.label === false ? undefined : n.text ?? pts[n.k].name} size={30 / scale} dx={(n.labelDx ?? 14) / scale} dy={(n.labelDy ?? 9) / scale} />)}
      </g>
    </svg>
  );
};

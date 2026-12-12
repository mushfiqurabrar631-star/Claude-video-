// v4: motion pieces added for the shot-by-shot editing blueprint
// (THE_HIDDEN_ECONOMY_SHOT_BY_SHOT_PREMIUM_EDITING_BLUEPRINT.xlsx).
// Rule from the blueprint's Animation Bible: every animation explains a fact or connects two shots.
import React from 'react';
import {C, E, F} from './theme';
import {Abs, prog, useT, bn} from './lib';
import {Icon} from './icons';

// 2-frame white flash, used only on the hook's number hit
export const Flash: React.FC<{at: number; frames?: number; a?: number}> = ({at, frames = 2, a = 0.85}) => {
  const t = useT();
  const on = t >= at && t < at + frames / 25;
  return on ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: a, pointerEvents: 'none'}} /> : null;
};

// order slips / parcel labels that fly in and assemble under a number
export const Slips: React.FC<{at: number; x: number; y: number; n?: number; spread?: number}> = ({at, x, y, n = 14, spread = 900}) => {
  const t = useT();
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const p = prog(t, at + i * 0.035, 0.55, E.out);
        const gone = prog(t, at + 0.75, 0.4, E.in);
        const a = i * 2.39996;
        const sx = Math.cos(a) * spread * (0.6 + ((i * 37) % 10) / 25), sy = Math.sin(a) * spread * 0.45;
        const tx = ((i % 7) - 3) * 70, ty = (Math.floor(i / 7) - 0.5) * 46;
        return (
          <div key={i} style={{position: 'absolute', left: x + sx + (tx - sx) * p, top: y + sy + (ty - sy) * p, width: 96, height: 34, background: i % 4 === 0 ? C.red : '#e9e3d6', opacity: Math.min(1, p * 2) * (1 - gone) * 0.9, transform: `translate(-50%,-50%) rotate(${(1 - p) * (i % 2 ? 40 : -40) + ((i % 5) - 2) * 4}deg)`, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 8, top: 8, width: 46, height: 4, background: 'rgba(20,20,20,0.6)'}} />
            <div style={{position: 'absolute', left: 8, top: 18, width: 70, height: 3, background: 'rgba(20,20,20,0.35)'}} />
          </div>
        );
      })}
    </>
  );
};

// network signal bars that drain one by one
export const SignalBars: React.FC<{x: number; y: number; at: number; size?: number}> = ({x, y, at, size = 1}) => {
  const t = useT();
  return (
    <Abs x={x} y={y}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 10 * size, transform: `scale(${size})`, transformOrigin: '0 100%'}}>
        {[0, 1, 2, 3].map((i) => {
          const off = prog(t, at + (3 - i) * 0.28, 0.2, E.inOut);
          return <div key={i} style={{width: 18, height: 22 + i * 18, background: off > 0.5 ? 'rgba(236,230,218,0.14)' : C.paper, border: `1px solid ${C.lineDim}`}} />;
        })}
        <div style={{marginLeft: 16, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: C.red, opacity: prog(t, at + 1.1, 0.3)}}>সংযোগ নেই</div>
      </div>
    </Abs>
  );
};

// CRT / no-signal texture: scanlines plus a slow rolling band
export const NoSignal: React.FC<{at: number; a?: number}> = ({at, a = 1}) => {
  const t = useT();
  const p = prog(t, at, 0.6) * a;
  if (p <= 0) return null;
  const roll = ((t * 120) % 1200) - 120;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: p}}>
      <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(180deg, rgba(0,0,0,0.0) 0 2px, rgba(0,0,0,0.28) 2px 4px)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: roll, height: 90, background: 'linear-gradient(180deg, rgba(236,230,218,0), rgba(236,230,218,0.05), rgba(236,230,218,0))'}} />
    </div>
  );
};

// 13-day timeline drawing left to right, one tick per day
export const DayLine: React.FC<{x: number; y: number; w: number; at: number; days?: number; dur?: number; color?: string; label?: string}> = ({x, y, w, at, days = 13, dur = 2.2, color = C.red, label = '১৩ দিন'}) => {
  const t = useT();
  const p = prog(t, at, dur, E.inOut);
  return (
    <Abs x={x} y={y}>
      <svg width={w + 20} height={70} style={{overflow: 'visible'}}>
        <line x1={0} y1={30} x2={w * p} y2={30} stroke={color} strokeWidth={4} />
        {Array.from({length: days}).map((_, i) => {
          const fx = (w * i) / (days - 1);
          const q = prog(t, at + (dur * i) / (days - 1) - 0.05, 0.15);
          return <line key={i} x1={fx} y1={30 - 12 * q} x2={fx} y2={30 + 12 * q} stroke={i === 0 || i === days - 1 ? color : 'rgba(30,30,30,0.7)'} strokeWidth={i === 0 || i === days - 1 ? 4 : 2} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, top: 48, fontFamily: F.sans, fontWeight: 700, fontSize: 20, color: '#555', opacity: prog(t, at, 0.4)}}>দিন ১</div>
      <div style={{position: 'absolute', left: w - 60, top: 48, fontFamily: F.sans, fontWeight: 700, fontSize: 20, color: '#555', opacity: prog(t, at + dur - 0.2, 0.4)}}>দিন ১৩</div>
      <div style={{position: 'absolute', left: w / 2 - 50, top: -16, fontFamily: F.sans, fontWeight: 800, fontSize: 24, color, opacity: prog(t, at + dur * 0.5, 0.4)}}>{label}</div>
    </Abs>
  );
};

// highlighter marker that swipes under a line of text (document evidence)
export const Marker: React.FC<{at: number; dur?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at, dur = 0.5, color = 'rgba(215,38,46,0.28)', children, style}) => {
  const t = useT();
  const p = prog(t, at, dur, E.inOut);
  return (
    <span style={{position: 'relative', display: 'inline-block', ...style}}>
      <span style={{position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.18em', bottom: '0.05em', background: color, transform: `scaleX(${p})`, transformOrigin: '0 50%'}} />
      <span style={{position: 'relative'}}>{children}</span>
    </span>
  );
};

// a parcel that travels along a polyline, reaching point i at time ts[i] (pauses at each station)
export const Traveler: React.FC<{pts: [number, number][]; ts: number[]; size?: number; color?: string; move?: number}> = ({pts, ts, size = 40, color = C.red, move = 0.5}) => {
  const t = useT();
  if (t < ts[0] - 0.2) return null;
  let x = pts[0][0], y = pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const p = prog(t, ts[i] - move, move, E.inOut);
    if (p <= 0) break;
    x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * p;
    y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * p;
  }
  const o = prog(t, ts[0] - 0.2, 0.3);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', opacity: o}}>
      <div style={{width: size, height: size * 0.78, background: color, boxShadow: '0 8px 22px rgba(0,0,0,0.55)', position: 'relative'}}>
        <div style={{position: 'absolute', left: '42%', top: 0, width: '16%', height: '100%', background: 'rgba(255,255,255,0.35)'}} />
      </div>
    </div>
  );
};

// light pulses travelling along straight segments (routes "carry" something)
export const Pulses: React.FC<{segs: {x1: number; y1: number; x2: number; y2: number; at: number}[]; color?: string; speed?: number}> = ({segs, color = C.paper, speed = 0.7}) => {
  const t = useT();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {segs.map((s, i) => {
        if (t < s.at + 0.4) return null;
        return [0, 0.5].map((ph, j) => {
          const k = ((t - s.at) * speed + ph + i * 0.13) % 1;
          return <circle key={i + '-' + j} cx={s.x1 + (s.x2 - s.x1) * k} cy={s.y1 + (s.y2 - s.y1) * k} r={6} fill={color} opacity={Math.sin(k * Math.PI) * prog(t, s.at + 0.4, 0.4)} />;
        });
      })}
    </svg>
  );
};

// ledger grid whose rows stay blank: the unregistered market, not quantified
export const Ledger: React.FC<{x: number; y: number; w: number; rows: number; at: number; a?: number}> = ({x, y, w, rows, at, a = 0.5}) => {
  const t = useT();
  return (
    <Abs x={x} y={y}>
      <div style={{width: w, opacity: a}}>
        {Array.from({length: rows}).map((_, i) => {
          const p = prog(t, at + i * 0.09, 0.5);
          return (
            <div key={i} style={{display: 'flex', height: 46, borderBottom: `1px solid rgba(236,230,218,${0.22 * p})`, opacity: p}}>
              <div style={{width: 90, borderRight: `1px solid ${C.lineDim}`, fontFamily: F.sans, fontSize: 20, color: C.muted, paddingTop: 12, paddingLeft: 10}}>{bn(i + 1)}</div>
              <div style={{flex: 1, borderRight: `1px solid ${C.lineDim}`}} />
              <div style={{width: 200}} />
            </div>
          );
        })}
      </div>
    </Abs>
  );
};

// camera-shutter frame freeze: corner brackets snap in and a short exposure flash
export const Shutter: React.FC<{at: number; x?: number; y?: number; w?: number; h?: number}> = ({at, x = 160, y = 600, w = 640, h = 380}) => {
  const t = useT();
  const d = t - at;
  if (d < 0 || d > 1.4) return null;
  const p = prog(t, at, 0.18, E.out);
  const o = 1 - prog(t, at + 0.9, 0.5);
  const L = 54;
  const corner = (cx: number, cy: number, sx: number, sy: number, k: number) => <path key={k} d={`M${cx + sx * L} ${cy} H${cx} V${cy + sy * L}`} fill="none" stroke={C.paper} strokeWidth={4} />;
  const inset = (1 - p) * 40;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: Math.max(0, 0.35 - d * 2.2), pointerEvents: 'none'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
        {corner(x - inset, y - inset, 1, 1, 0)}{corner(x + w + inset, y - inset, -1, 1, 1)}{corner(x - inset, y + h + inset, 1, -1, 2)}{corner(x + w + inset, y + h + inset, -1, -1, 3)}
        <circle cx={x + w - 30} cy={y + 26} r={9} fill={C.red} />
      </svg>
    </>
  );
};

// status pill that flips from one state to another (e.g. COD: pending -> paid)
export const StatusFlip: React.FC<{x: number; y: number; at: number; flip: number; a: string; b: string}> = ({x, y, at, flip, a, b}) => {
  const t = useT();
  const p = prog(t, at, 0.5);
  const f = prog(t, flip, 0.5, E.inOut);
  const rot = f * 180;
  const showB = rot > 90;
  return (
    <Abs x={x} y={y}>
      <div style={{perspective: 800, opacity: p}}>
        <div style={{transform: `rotateX(${showB ? rot - 180 : rot}deg)`, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 26px', border: `2px solid ${showB ? C.paper : C.red}`, background: 'rgba(12,13,15,0.82)'}}>
          <div style={{width: 16, height: 16, borderRadius: 8, background: showB ? C.paper : C.red}} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.paper, whiteSpace: 'nowrap'}}>{showB ? b : a}</div>
        </div>
      </div>
    </Abs>
  );
};

// receipt that unfolds line by line: sales minus costs, with the remainder left without a figure
export const Receipt: React.FC<{x: number; y: number; at: number; lines: {l: string; at: number}[]; total: {l: string; at: number}; head: string}> = ({x, y, at, lines, total, head}) => {
  const t = useT();
  const open = prog(t, at, 0.8, E.out);
  return (
    <Abs x={x} y={y}>
      <div style={{width: 560, background: 'linear-gradient(180deg,#efe9dd,#e2dbcc)', color: '#1a1a1a', boxShadow: '0 40px 80px rgba(0,0,0,0.55)', padding: '26px 34px 34px', fontFamily: F.sans, transform: `rotate(-1.2deg) translateY(${(1 - open) * 50}px)`, opacity: open, clipPath: `inset(0 0 ${(1 - open) * 85}% 0)`}}>
        <div style={{fontWeight: 800, fontSize: 30, borderBottom: '2px dashed #555', paddingBottom: 12}}>{head}</div>
        {lines.map((ln, i) => {
          const p = prog(t, ln.at, 0.35);
          return (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 28, marginTop: 12, opacity: p, transform: `translateX(${(1 - p) * 20}px)`}}>
              <span>− {ln.l}</span>
              <span style={{color: '#888', fontFamily: 'monospace', fontSize: 26}}>······</span>
            </div>
          );
        })}
        <div style={{borderTop: '2px solid #222', marginTop: 18, paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 34, color: C.red, opacity: prog(t, total.at, 0.4)}}>
          <span>= {total.l}</span><span>?</span>
        </div>
      </div>
    </Abs>
  );
};

// question shown word by word with generous negative space
export const WordByWord: React.FC<{at: number; text: string; gap?: number; size?: number; color?: string; redFrom?: number}> = ({at, text, gap = 0.22, size = 64, color = C.paper, redFrom}) => {
  const t = useT();
  const words = text.split(' ');
  return (
    <div style={{fontFamily: F.serif, fontSize: size, color, lineHeight: 1.35, textAlign: 'center', textShadow: '0 2px 26px rgba(0,0,0,0.8)'}}>
      {words.map((w, i) => {
        const p = prog(t, at + i * gap, 0.6, E.out);
        return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 14}px)`, filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined, marginRight: '0.28em', color: redFrom !== undefined && i >= redFrom ? C.red : color}}>{w}</span>;
      })}
    </div>
  );
};

// small grid of markers (e.g. "43 countries" scope)
export const DotGrid: React.FC<{x: number; y: number; n: number; cols: number; at: number; gap?: number; color?: string}> = ({x, y, n, cols, at, gap = 26, color = C.paper}) => {
  const t = useT();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const p = prog(t, at + i * 0.025, 0.3);
        return <rect key={i} x={x + (i % cols) * gap - 7 * p} y={y + Math.floor(i / cols) * gap - 7 * p} width={14 * p} height={14 * p} fill={color} opacity={0.85} />;
      })}
    </svg>
  );
};

// loop arrow (returns): parcel route reversing back to the seller
export const LoopArrow: React.FC<{x: number; y: number; r?: number; at: number}> = ({x, y, r = 70, at}) => {
  const t = useT();
  const p = prog(t, at, 0.9, E.inOut);
  const spin = t > at + 0.9 ? (t - at - 0.9) * 40 : 0;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform={`rotate(${-spin} ${x} ${y})`}>
        <path d={`M${x + r} ${y} A${r} ${r} 0 1 0 ${x} ${y + r}`} pathLength={1} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray={1} strokeDashoffset={1 - p} />
        {p > 0.95 && <path d={`M${x - 14} ${y + r - 14} L${x} ${y + r} L${x - 14} ${y + r + 14}`} fill="none" stroke={C.red} strokeWidth={6} />}
      </g>
    </svg>
  );
};

// ghost alternative channel node (dim until shown)
export const GhostNode: React.FC<{x: number; y: number; at: number; icon: string; label: string; a?: number}> = ({x, y, at, icon, label, a = 0.4}) => {
  const t = useT();
  const p = prog(t, at, 0.6);
  return (
    <Abs x={x} y={y} center>
      <div style={{opacity: p * a, display: 'flex', alignItems: 'center', gap: 12, border: `1px dashed ${C.line}`, padding: '8px 18px'}}>
        <Icon name={icon} at={at} size={44} color={C.paperDim} />
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 26, color: C.paperDim, whiteSpace: 'nowrap'}}>{label}</div>
      </div>
    </Abs>
  );
};

// horizontal scan line sweeping a region (customs scanner)
export const ScanLine: React.FC<{at: number; x: number; y: number; w: number; h: number; dur?: number}> = ({at, x, y, w, h, dur = 1.6}) => {
  const t = useT();
  const d = t - at;
  if (d < 0 || d > dur + 0.3) return null;
  const p = Math.min(1, d / dur);
  return <div style={{position: 'absolute', left: x, top: y + h * p, width: w, height: 3, background: C.red, boxShadow: `0 0 18px 6px rgba(215,38,46,0.45)`, opacity: 1 - prog(t, at + dur, 0.3)}} />;
};

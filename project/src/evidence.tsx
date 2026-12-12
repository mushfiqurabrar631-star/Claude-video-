import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, E, F} from './theme';
import {prog, useT} from './lib';

// STYLE B: the white investigative evidence board.
// Every page shown here is a genuine page rendered from a PDF the user supplied (pdftoppm, 150 dpi).
// Highlight boxes are placed from the PDF's own word coordinates (pdftotext -bbox), not by eye.

export type Hl = {box: [number, number, number, number]; at: number; kind?: 'marker' | 'box' | 'under' | 'circle'};
type Cam = {t: number; cx: number; cy: number; s: number};

const PAPER = '#efebe3';
const INK = '#1d1d1f';

const Paper: React.FC = () => (
  <AbsoluteFill style={{background: PAPER}}>
    {/* fibre and uneven light: plain CSS, no stock texture */}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 45% 40%, rgba(255,255,255,0.55), rgba(255,255,255,0) 70%)'}} />
    <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.018) 0 1px, rgba(0,0,0,0) 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.012) 0 1px, rgba(0,0,0,0) 1px 4px)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(60,45,30,0.22) 100%)'}} />
  </AbsoluteFill>
);

const camAt = (t: number, cams: Cam[]) => {
  if (t <= cams[0].t) return cams[0];
  for (let i = 0; i < cams.length - 1; i++) {
    const a = cams[i], b = cams[i + 1];
    if (t < b.t) {
      const k = E.inOut(Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))));
      return {t, cx: a.cx + (b.cx - a.cx) * k, cy: a.cy + (b.cy - a.cy) * k, s: a.s + (b.s - a.s) * k};
    }
  }
  return cams[cams.length - 1];
};

// A page print that the camera pushes into; highlights live in page pixel space.
export const PagePrint: React.FC<{src: string; pw: number; ph: number; at: number; cams: Cam[]; hls: Hl[]; tilt?: number; screen?: [number, number]}> = ({src, pw, ph, at, cams, hls, tilt = -1.2, screen = [1150, 520]}) => {
  const t = useT();
  const c = camAt(t, cams);
  const enter = prog(t, at, 0.8, E.out);
  const x = screen[0] - c.cx * c.s + (1 - enter) * 500;
  const y = screen[1] - c.cy * c.s;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: pw, height: ph, transformOrigin: '0 0', transform: `translate(${x}px, ${y}px) scale(${c.s}) rotate(${tilt * (1 - 0.6 * prog(t, at + 1, 1.5))}deg)`, opacity: enter, boxShadow: '0 30px 60px rgba(40,30,20,0.35), 0 4px 10px rgba(40,30,20,0.25)', background: '#fff'}}>
      <Img src={staticFile(src)} style={{width: pw, height: ph, display: 'block'}} />
      {hls.map((h, i) => {
        const p = prog(t, h.at, h.kind === 'circle' ? 0.9 : 0.5, E.out);
        const [x0, y0, x1, y1] = h.box;
        const pad = 6;
        if (h.kind === 'circle') {
          const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 + 20, ry = (y1 - y0) / 2 + 20;
          return (
            <svg key={i} width={pw} height={ph} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.red} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform={`rotate(-8 ${cx} ${cy})`} strokeLinecap="round" />
            </svg>
          );
        }
        if (h.kind === 'box') return <div key={i} style={{position: 'absolute', left: x0 - pad, top: y0 - pad, width: (x1 - x0 + 2 * pad) * p, height: y1 - y0 + 2 * pad, border: `4px solid ${C.red}`, borderRightWidth: p < 1 ? 0 : 4}} />;
        if (h.kind === 'under') return <div key={i} style={{position: 'absolute', left: x0, top: y1 + 2, width: (x1 - x0) * p, height: 5, background: C.red}} />;
        return <div key={i} style={{position: 'absolute', left: x0 - 3, top: y0 - 2, width: (x1 - x0 + 6) * p, height: y1 - y0 + 4, background: 'rgba(215,38,46,0.30)', mixBlendMode: 'multiply'}} />;
      })}
    </div>
  );
};

// Small print (cover, photo) pinned to the board.
export const Pin: React.FC<{src: string; x: number; y: number; w: number; at: number; rot?: number; caption?: string}> = ({src, x, y, w, at, rot = -4, caption}) => {
  const t = useT();
  const p = prog(t, at, 0.7, E.out);
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 60, width: w, opacity: p, transform: `rotate(${rot}deg)`, background: '#fff', padding: 10, paddingBottom: caption ? 6 : 10, boxShadow: '0 18px 36px rgba(40,30,20,0.3)'}}>
      <Img src={staticFile(src)} style={{width: '100%', display: 'block'}} />
      {caption && <div style={{fontFamily: F.noto, fontSize: 17, color: '#555', marginTop: 6, lineHeight: 1.3}}>{caption}</div>}
    </div>
  );
};

// Source tag: institution, document, page, year. Always the real reference.
export const SourceTag: React.FC<{at: number; x: number; y: number; inst: string; doc: string; page: string; year: string; w?: number}> = ({at, x, y, inst, doc, page, year, w = 560}) => {
  const t = useT();
  const p = prog(t, at, 0.6, E.out);
  return (
    <div style={{position: 'absolute', left: x - (1 - p) * 40, top: y, width: w, opacity: p, borderLeft: `5px solid ${C.red}`, paddingLeft: 18}}>
      <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 24, letterSpacing: '0.12em', color: C.red}}>{inst}</div>
      <div style={{fontFamily: F.serif, fontSize: 34, color: INK, lineHeight: 1.2, marginTop: 4}}>{doc}</div>
      <div style={{fontFamily: 'monospace', fontWeight: 700, fontSize: 21, color: '#555', marginTop: 8}}>{page} · {year}</div>
    </div>
  );
};

export const BoardNote: React.FC<{at: number; x: number; y: number; w?: number; size?: number; color?: string; children: React.ReactNode}> = ({at, x, y, w = 600, size = 44, color = INK, children}) => {
  const t = useT();
  const p = prog(t, at, 0.6, E.out);
  return <div style={{position: 'absolute', left: x, top: y + (1 - p) * 20, width: w, opacity: p, fontFamily: F.display, fontWeight: 700, fontSize: size, lineHeight: 1.25, color}}>{children}</div>;
};

export const ReviewTag: React.FC<{at: number; x: number; y: number; w?: number; children: React.ReactNode}> = ({at, x, y, w = 560, children}) => {
  const t = useT();
  const p = prog(t, at, 0.5, E.out);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, border: `2px dashed ${C.red}`, padding: '10px 16px', fontFamily: F.noto, fontWeight: 600, fontSize: 21, color: '#3a3a3a', background: 'rgba(255,255,255,0.6)', lineHeight: 1.4}}>
      <span style={{color: C.red, fontWeight: 800}}>যাচাই বাকি · </span>{children}
    </div>
  );
};

// Thin red thread from a note to the highlighted line.
export const Thread: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number}> = ({at, x1, y1, x2, y2}) => {
  const t = useT();
  const p = prog(t, at, 0.7, E.inOut);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={C.red} strokeWidth={2.5} />
      <circle cx={x1} cy={y1} r={6 * Math.min(1, p * 3)} fill={C.red} />
    </svg>
  );
};

// Board wrapper: paper ground, then a wipe back to dark at the end so the cut to footage reads as a turn of the page.
export const Board: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const t = useT();
  const wipe = prog(t, at - 0.15, 0.55, E.inOut);
  return (
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${interpolate(wipe, [0, 1], [100, 0])}%)`}}>
      <Paper />
      {children}
    </AbsoluteFill>
  );
};

// Paper panel over the left of the board so notes sit on the "board", the pushed-in page tucked under it.
export const LeftPanel: React.FC<{w?: number}> = ({w = 780}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w + 120, height: 1080, background: `linear-gradient(90deg, ${PAPER} 0%, ${PAPER} ${Math.round((w / (w + 120)) * 100)}%, rgba(239,235,227,0) 100%)`}} />
);

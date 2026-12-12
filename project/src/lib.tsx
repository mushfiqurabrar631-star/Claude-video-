import React, {createContext, useContext} from 'react';
import {interpolate, Img, staticFile} from 'remotion';
import {C, E, F} from './theme';
import align from './data/align.json';
import {lookAt, rgb, slate} from './looks';

type Unit = {sec: string; text: string; kind: string; start: number; end: number};
export const UNITS = align as Unit[];

// sentence start/end (seconds) from audio alignment
export const U = (i: number) => UNITS[i].start;
export const UE = (i: number) => UNITS[i].end;
const clean = (s: string) => s.replace(/[\s,।?:"“”\-–]/g, '');
// estimated time of a phrase inside sentence i (proportional by spoken weight:
// a written digit is spoken as a whole word, so it weighs ~3 letters)
const wlen = (s: string) => Array.from(s).reduce((a, ch) => a + (/[০-৯0-9]/.test(ch) ? 3 : 1), 0);
export const W = (i: number, sub: string, frac = 0) => {
  const u = UNITS[i];
  const full = clean(u.text);
  const idx = full.indexOf(clean(sub));
  if (idx < 0) throw new Error(`phrase not found in unit ${i}: ${sub}`);
  const p = (wlen(full.slice(0, idx)) + frac * wlen(clean(sub))) / wlen(full);
  return u.start + p * (u.end - u.start);
};

// absolute time context
export const TimeCtx = createContext(0);
export const useT = () => useContext(TimeCtx);

// start time of the nearest enclosing <Appear>, so type inside it can time itself
export const AppearCtx = createContext<number | null>(null);

export const prog = (t: number, at: number, dur = 0.7, ease = E.out) =>
  interpolate(t, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

// Entrance: opacity + translateY + scale + blur, eased (never a lone fade)
export const Appear: React.FC<{
  at: number; dur?: number; y?: number; x?: number; s?: number; out?: number; style?: React.CSSProperties; children: React.ReactNode;
}> = ({at, dur = 0.7, y = 26, x = 0, s = 0.96, out, style, children}) => {
  const t = useT();
  const p = prog(t, at, dur);
  const q = out !== undefined ? prog(t, out, 0.35, E.in) : 0;
  const o = p * (1 - q);
  return (
    <div
      style={{
        opacity: o,
        transform: `translate(${(1 - p) * x}px, ${(1 - p) * y - q * 12}px) scale(${s + (1 - s) * p})`,
        filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined,
        ...style,
      }}
    >
      <AppearCtx.Provider value={at}>{children}</AppearCtx.Provider>
    </div>
  );
};

export const Abs: React.FC<{x: number; y: number; w?: number; center?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, w, center, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, transform: center ? 'translate(-50%,-50%)' : undefined, ...style}}>{children}</div>
);

// ---------- TYPE ENGINE ----------
// Tokenise children into words / spaces / opaque nodes, keeping span styles.
type Tok = {k: 'w'; s: string; style?: React.CSSProperties} | {k: 'sp'} | {k: 'n'; node: React.ReactNode};
const flat = (ch: React.ReactNode, style: React.CSSProperties | undefined, out: Tok[]): Tok[] => {
  React.Children.forEach(ch, (c) => {
    if (c === null || c === undefined || c === false || c === true) return;
    if (typeof c === 'string' || typeof c === 'number') {
      String(c).split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) out.push({k: 'sp'});
        else out.push({k: 'w', s: p, style});
      });
    } else if (React.isValidElement(c) && c.type === 'span') {
      const pr = c.props as {children?: React.ReactNode; style?: React.CSSProperties};
      flat(pr.children, {...style, ...(pr.style || {})}, out);
    } else out.push({k: 'n', node: c});
  });
  return out;
};

// Narration sync: each word lands when it is spoken (if it is spoken nearby),
// otherwise it follows its neighbour by a short beat.
const cleanW = (s: string) => s.replace(/[\s,।?:;!'"“”‘’()\-–—~→=+·.]/g, '');
export const syncTimes = (words: string[], at: number): number[] => {
  const cand = UNITS.map((_, i) => i).filter((i) => UNITS[i].start >= at - 1.5 && UNITS[i].start <= at + 9);
  let cu = 0, cpos = 0, prev = at - 0.06;
  return words.map((w) => {
    const cw = cleanW(w);
    let found = -1;
    if (cw.length >= 2) {
      for (let j = cu; j < cand.length && found < 0; j++) {
        const u = UNITS[cand[j]];
        const full = cleanW(u.text);
        const idx = full.indexOf(cw, j === cu ? cpos : 0);
        if (idx >= 0) {
          const tt = u.start + (wlen(full.slice(0, idx)) / wlen(full)) * (u.end - u.start);
          if (tt <= at + 7.5) { found = tt; cu = j; cpos = idx + cw.length; }
          break;
        }
      }
    }
    let tt = found >= 0 ? Math.max(found - 0.12, prev + 0.05) : prev + 0.07;
    tt = Math.max(tt, at);
    prev = tt;
    return tt;
  });
};

// REDACTION REVEAL: a censor bar sweeps over each word and lifts off it, leaving
// the word printed with a red ink-registration ghost that settles into place.
const RWord: React.FC<{s: string; style?: React.CSSProperties; at: number; t: number}> = ({s, style, at, t}) => {
  const g = prog(t, at, 0.16, E.inOut);
  const r = prog(t, at + 0.15, 0.36, E.out);
  const q = prog(t, at + 0.3, 0.6, E.out);
  const red = style?.color === C.red;
  const bar = red ? C.red : C.paper;
  const clip = `inset(-0.6em ${(1 - r) * 100}% -0.7em -0.15em)`;
  const u = prog(t, at + 0.5, 0.45, E.inOut);
  if (g <= 0) return <span style={{display: 'inline-block', whiteSpace: 'nowrap', visibility: 'hidden', ...style}}>{s}</span>;
  return (
    <span style={{position: 'relative', display: 'inline-block', whiteSpace: 'nowrap'}}>
      <span style={{position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap', ...style, color: red ? C.paper : C.red, opacity: (1 - q) * 0.75, transform: `translate(${(1 - q) * 6}px, ${-(1 - q) * 4}px)`, clipPath: clip}}>{s}</span>
      <span style={{position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', ...style, clipPath: clip, transform: `scaleX(${1.06 - 0.06 * r})`, transformOrigin: '0% 50%'}}>{s}</span>
      {red && <span style={{position: 'absolute', left: 0, right: 0, bottom: '0.06em', height: '0.075em', background: C.red, transform: `scaleX(${u})`, transformOrigin: '0% 50%'}} />}
      {r < 1 && <span style={{position: 'absolute', left: '-0.04em', right: '-0.04em', top: '0.2em', bottom: '0.06em', background: bar, transform: r > 0 ? `scaleX(${1 - r})` : `scaleX(${g})`, transformOrigin: r > 0 ? '100% 50%' : '0% 50%'}} />}
    </span>
  );
};

export const Headline: React.FC<{size?: number; color?: string; serif?: boolean; weight?: number; at?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 96, color = C.paper, serif = false, weight, at, style, children}) => {
  const t = useT();
  const ctx = useContext(AppearCtx);
  const start = at ?? ctx;
  const base: React.CSSProperties = {fontFamily: F.display, fontWeight: weight ?? (serif ? 300 : 800), fontStretch: serif ? '118%' : '92%', fontSize: size, lineHeight: 1.22, color, letterSpacing: serif ? '-0.01em' : '-0.005em', textShadow: '0 2px 26px rgba(0,0,0,0.78), 0 1px 3px rgba(0,0,0,0.55)', ...style};
  if (start === null || start === undefined) return <div style={base}>{children}</div>;
  const toks = flat(children, undefined, []);
  const words = toks.filter((x) => x.k === 'w') as {k: 'w'; s: string}[];
  const times = syncTimes(words.map((w) => w.s), start);
  let wi = 0;
  let last = start;
  return (
    <div style={base}>
      {toks.map((tk, i) => {
        if (tk.k === 'sp') return ' ';
        if (tk.k === 'n') return <AppearCtx.Provider key={i} value={last}>{tk.node}</AppearCtx.Provider>;
        const tt = times[wi++];
        last = tt;
        return <RWord key={i} s={tk.s} style={tk.style} at={tt} t={t} />;
      })}
    </div>
  );
};

// TYPEWRITER LEDGER: secondary lines are typed grapheme by grapheme behind a red cursor.
const seg = typeof Intl !== 'undefined' && (Intl as any).Segmenter ? new (Intl as any).Segmenter('bn', {granularity: 'grapheme'}) : null;
const graphemes = (s: string): string[] => (seg ? Array.from(seg.segment(s) as Iterable<{segment: string}>, (x) => x.segment) : Array.from(s));
export const Kicker: React.FC<{color?: string; size?: number; at?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color = C.paperDim, size = 30, at, style, children}) => {
  const t = useT();
  const ctx = useContext(AppearCtx);
  const start = at ?? ctx;
  const base: React.CSSProperties = {fontFamily: F.display, fontWeight: 500, fontStretch: '108%', fontSize: size, color, lineHeight: 1.4, letterSpacing: '0.01em', textShadow: '0 1px 14px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.6)', ...style};
  if (start === null || start === undefined) return <div style={base}>{children}</div>;
  const toks = flat(children, undefined, []);
  const items: {g: string; style?: React.CSSProperties; node?: React.ReactNode}[] = [];
  toks.forEach((tk) => {
    if (tk.k === 'sp') items.push({g: ' '});
    else if (tk.k === 'n') items.push({g: '', node: tk.node});
    else graphemes(tk.s).forEach((g) => items.push({g, style: tk.style}));
  });
  const rate = 42; // graphemes per second
  const n = Math.max(0, (t - start - 0.05) * rate);
  const done = n >= items.length;
  const blink = done ? (t - start - items.length / rate < 0.9 && Math.floor((t - start) * 3) % 2 === 0) : true;
  const cursor = (
    <span key="cur" style={{position: 'relative', display: 'inline-block', width: 0}}>
      <span style={{position: 'absolute', left: '0.08em', top: '0.22em', width: '0.09em', height: '1.05em', background: C.red, opacity: blink && t >= start ? 1 : 0}} />
    </span>
  );
  const out: React.ReactNode[] = [];
  items.forEach((it, i) => {
    const vis = i < n;
    if (it.node) out.push(<span key={i} style={{opacity: vis ? 1 : 0}}><AppearCtx.Provider value={start + i / rate}>{it.node}</AppearCtx.Provider></span>);
    else out.push(<span key={i} style={{...it.style, opacity: vis ? 1 : 0}}>{it.g}</span>);
    if (i === Math.floor(n) - 1 && !done) out.push(cursor);
  });
  if (done) out.push(cursor);
  return <div style={base}>{out}</div>;
};

// red underline that draws on
export const RedRule: React.FC<{at: number; w: number; h?: number; style?: React.CSSProperties}> = ({at, w, h = 6, style}) => {
  const t = useT();
  const p = prog(t, at, 0.6, E.inOut);
  return <div style={{width: w * p, height: h, background: C.red, ...style}} />;
};

// source attribution, always visible on data graphics
export const Source: React.FC<{at: number; children: React.ReactNode; out?: number}> = ({at, children, out}) => (
  <Abs x={90} y={46}>
    <Appear at={at} y={-10} out={out}>
      <div style={{fontFamily: F.sans, fontWeight: 500, fontSize: 24, color: C.paperDim, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 26, height: 2, background: C.red}} />
        {children}
      </div>
    </Appear>
  </Abs>
);

export const Flag: React.FC<{at: number; text?: string; x?: number; y?: number}> = ({at, text = 'যাচাই প্রয়োজন: প্রাথমিক রিপোর্টের সঙ্গে মেলানো বাকি', x = 1180, y = 104}) => (
  <Abs x={x} y={y}>
    <Appear at={at} y={-10}>
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 21, color: C.red, border: `2px solid ${C.red}`, padding: '6px 14px', background: 'rgba(12,13,15,0.6)'}}>{text}</div>
    </Appear>
  </Abs>
);

export const Recon: React.FC<{at: number; text?: string}> = ({at, text = 'প্রতীকী পুনর্নির্মাণ'}) => (
  <div style={{position: 'absolute', right: 60, top: 46}}>
    <Appear at={at} y={-8}>
      <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 20, color: C.paperDim, border: `1px solid ${C.lineDim}`, padding: '5px 12px', background: 'rgba(12,13,15,0.5)', whiteSpace: 'nowrap'}}>{text}</div>
    </Appear>
  </div>
);

// paper evidence card with subtle 3D tilt ("evidence table")
export const Card: React.FC<{at: number; w: number; tilt?: number; dark?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({at, w, tilt = 0, dark = false, style, children}) => {
  const t = useT();
  const p = prog(t, at, 0.9);
  const breathe = Math.sin(t * 0.8) * 0.4;
  return (
    <div style={{perspective: 1600}}>
      <div
        style={{
          width: w,
          opacity: p,
          transform: `translateY(${(1 - p) * 60}px) rotateX(${(1 - p) * 18 + 4}deg) rotateZ(${tilt + breathe * 0.15}deg) scale(${0.94 + 0.06 * p})`,
          background: dark ? 'rgba(20,22,26,0.92)' : 'linear-gradient(160deg,#efe9dd 0%,#e3dccd 60%,#d6cdbb 100%)',
          color: dark ? C.paper : '#1a1a1a',
          boxShadow: '0 40px 80px rgba(0,0,0,0.55), 0 6px 18px rgba(0,0,0,0.35)',
          border: dark ? `1px solid ${C.lineDim}` : undefined,
          padding: '34px 40px',
          fontFamily: F.sans,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Count-up for Bengali numerals
const BN = '০১২৩৪৫৬৭৮৯';
export const bn = (s: string | number) => String(s).replace(/[0-9]/g, (d) => BN[+d]);
export const bnGroup = (n: number) => {
  // Indian grouping 1,700 / 2,185
  const s = Math.round(n).toString();
  if (s.length <= 3) return bn(s);
  const last3 = s.slice(-3);
  let rest = s.slice(0, -3);
  const parts: string[] = [];
  while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
  if (rest) parts.unshift(rest);
  return bn(parts.join(',') + ',' + last3);
};
// ODOMETER: each digit is a rolling drum; the number lands with a small overshoot.
const BND = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const Count: React.FC<{at: number; to: number; dur?: number; from?: number; dec?: number; group?: boolean}> = ({at, to, dur = 1.6, from = 0, dec = 0, group = true}) => {
  const t = useT();
  const p = prog(t, at, dur, E.out);
  const v = from + (to - from) * p;
  if (dec > 0) return <>{bn(v.toFixed(dec))}</>;
  const fmt = group ? bnGroup(to) : bn(Math.round(to));
  const nd = fmt.replace(/[^০-৯]/g, '').length;
  let place = nd - 1;
  const land = prog(t, at + dur - 0.05, 0.35, E.out);
  const pop = 1 + Math.sin(land * Math.PI) * 0.06;
  return (
    <span style={{display: 'inline-block', transform: `scale(${pop})`, transformOrigin: '50% 70%'}}>
      {Array.from(fmt).map((ch, i) => {
        if (!/[০-৯]/.test(ch)) return <span key={i}>{ch}</span>;
        const k = place--;
        const d = v / 10 ** k;
        const frac = d % 1;
        const pos = k === 0 ? v % 10 : (Math.floor(d) % 10) + (frac > 0.9 ? (frac - 0.9) * 10 : 0);
        const hide = k > 0 && v < 10 ** k - 0.5 ? 0.22 : 1;
        const fin = BND.indexOf(ch);
        return (
          <span key={i} style={{position: 'relative', display: 'inline-block', verticalAlign: 'top', opacity: hide, clipPath: 'inset(0 -0.4em 0 -0.4em)'}}>
            <span style={{visibility: 'hidden'}}>{BND[fin]}</span>
            <span style={{position: 'absolute', left: '50%', top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translate(-50%, ${-pos * 1.22}em)`}}>
              {[...BND, BND[0]].map((dd, j) => <span key={j} style={{height: '1.22em', lineHeight: '1.22em'}}>{dd}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
};

export const Bg: React.FC<{v?: 'v7' | 'v21' | 'v99'; tone?: 'char' | 'slate' | 'black'; drift?: number}> = ({v = 'v7', tone = 'char', drift = 0}) => {
  const t = useT();
  const lk = lookAt(t);
  const c = tone === 'slate' ? lk.bg.map(slate) : lk.bg;
  const base = tone === 'black' ? '#050506' : `radial-gradient(ellipse at 50% 40%, ${rgb(c[0])} 0%, ${rgb(c[1])} 65%, ${rgb(c[2])} 100%)`;
  const s = 1.08 + Math.sin(t * 0.05 + drift) * 0.02;
  return (
    <div style={{position: 'absolute', inset: 0, background: base, overflow: 'hidden'}}>
      {tone !== 'black' && (
        <Img src={staticFile(`img/topo_${v}.png`)} style={{position: 'absolute', left: -240, top: -135, width: 2400, height: 1350, transform: `scale(${s}) translate(${Math.sin(t * 0.04 + drift) * 30}px, ${Math.cos(t * 0.03) * 18}px)`, opacity: 0.9}} />
      )}
    </div>
  );
};

// chapter light: a soft coloured key light from the upper left, between the image and the graphics
export const Glow: React.FC = () => {
  const t = useT();
  const lk = lookAt(t);
  return <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 75% 85% at 22% 18%, ${rgb(lk.glow, 1)} 0%, ${rgb(lk.glow, 0)} 70%)`, mixBlendMode: 'screen', opacity: lk.glowA, pointerEvents: 'none'}} />;
};

export const Finish: React.FC = () => {
  const t = useT();
  const fi = Math.floor(t * 25) % 4;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,${lookAt(t).vig}) 100%)`, pointerEvents: 'none'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(40,30,20,0.06), rgba(0,10,20,0.08))', mixBlendMode: 'overlay'}} />
      <Img src={staticFile(`img/grain${fi}.png`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, opacity: 0.07, mixBlendMode: 'overlay'}} />
    </>
  );
};

import React from 'react';
import {C, E, F} from './theme';
import {Abs, Appear, Headline, Kicker, prog, RedRule, useT, bn} from './lib';
import {Icon} from './icons';

// CASE-FILE chapter card: an outlined numeral fills with red ink from the bottom,
// the title is uncovered word by word as it is spoken, and a 1–9 index marks progress.
const BN_N = ['১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const SectionCard: React.FC<{num: string; title: string; at: number}> = ({num, title, at}) => {
  const t = useT();
  const p = prog(t, at - 0.3, 1.0, E.out);
  const f = prog(t, at + 0.2, 1.1, E.inOut);
  const cur = BN_N.indexOf(num);
  const numStyle: React.CSSProperties = {fontFamily: F.display, fontWeight: 800, fontStretch: '75%', fontSize: 560, lineHeight: 0.9, position: 'absolute', left: 0, top: 0};
  return (
    <>
      <div style={{position: 'absolute', left: 120, top: 150, width: 420, height: 560, opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>
        <div style={{...numStyle, color: 'transparent', WebkitTextStroke: `3px ${C.red}`}}>{num}</div>
        <div style={{...numStyle, color: C.red, clipPath: `inset(${(1 - f) * 100}% -10% -10% -10%)`}}>{num}</div>
      </div>
      <Abs x={600} y={330} w={1200}>
        <Appear at={at - 0.25} x={0} y={0} s={1}>
          <Kicker color={C.paperDim} size={28} style={{letterSpacing: '0.04em'}}>ফাইল {num} / ৯ · পর্দার আড়ালের অর্থনীতি</Kicker>
        </Appear>
        <Appear at={at} x={0} y={0} s={1}>
          <Headline size={124}>{title}</Headline>
        </Appear>
        <RedRule at={at + 0.9} w={520} style={{marginTop: 22}} />
      </Abs>
      <div style={{position: 'absolute', left: 600, top: 800, display: 'flex', alignItems: 'center', gap: 0}}>
        {BN_N.map((n, i) => {
          const q = prog(t, at - 0.2 + i * 0.05, 0.5, E.out);
          const on = i === cur;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', opacity: q * (on ? 1 : i < cur ? 0.75 : 0.35)}}>
              <div style={{fontFamily: F.display, fontWeight: on ? 800 : 500, fontSize: on ? 40 : 26, color: on ? C.red : C.paperDim, width: 44, textAlign: 'center'}}>{n}</div>
              {i < 8 && <div style={{width: 64, height: 2, background: i < cur ? C.red : C.lineDim}} />}
            </div>
          );
        })}
      </div>
    </>
  );
};

export type ChainItem = {icon: string; label: string; at: number; sub?: string; hi?: boolean};
// Horizontal process chain; the connector draws as each node is named
export const Chain: React.FC<{items: ChainItem[]; y?: number; x0?: number; x1?: number; size?: number; labelSize?: number}> = ({items, y = 470, x0 = 170, x1 = 1750, size = 84, labelSize = 32}) => {
  const t = useT();
  const n = items.length;
  const xs = items.map((_, i) => (n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1)));
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {items.slice(1).map((it, i) => {
          const p = prog(t, it.at - 0.45, 0.6, E.inOut);
          return <line key={i} x1={xs[i] + 62} y1={y} x2={xs[i] + 62 + (xs[i + 1] - xs[i] - 124) * p} y2={y} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />;
        })}
      </svg>
      {items.map((it, i) => (
        <Abs key={i} x={xs[i]} y={y} center>
          <Appear at={it.at} y={20}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 240}}>
              <div style={{width: 124, height: 124, borderRadius: 62, border: `2px solid ${it.hi ? C.red : C.lineDim}`, background: 'rgba(12,13,15,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={it.icon} at={it.at} size={size * 0.75} color={it.hi ? C.red : C.paper} />
              </div>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: labelSize, color: C.paper, marginTop: 18, textAlign: 'center', lineHeight: 1.3}}>{it.label}</div>
              {it.sub && <div style={{fontFamily: F.sans, fontWeight: 500, fontSize: 22, color: C.paperDim, marginTop: 6, textAlign: 'center'}}>{it.sub}</div>}
            </div>
          </Appear>
        </Abs>
      ))}
    </>
  );
};

export type ListItem = {text: string; at: number; icon?: string; strike?: number; red?: boolean};
export const List: React.FC<{items: ListItem[]; x: number; y: number; w?: number; size?: number; gap?: number; mark?: 'box' | 'num' | 'icon' | 'dash'}> = ({items, x, y, w, size = 44, gap = 22, mark = 'dash'}) => {
  const t = useT();
  return (
    <Abs x={x} y={y} w={w}>
      <div style={{display: 'flex', flexDirection: 'column', gap}}>
        {items.map((it, i) => {
          const sp = it.strike !== undefined ? prog(t, it.strike, 0.5, E.inOut) : 0;
          return (
            <Appear key={i} at={it.at} x={-30} y={0}>
              <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                {mark === 'box' && <div style={{width: size * 0.62, height: size * 0.62, border: `3px solid ${it.red ? C.red : C.paper}`, flexShrink: 0}} />}
                {mark === 'num' && <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: size * 0.8, color: C.red, width: size}}>{bn(i + 1)}</div>}
                {mark === 'dash' && <div style={{width: 28, height: 4, background: C.red, flexShrink: 0}} />}
                {mark === 'icon' && it.icon && <Icon name={it.icon} at={it.at} size={size * 1.15} color={it.red ? C.red : C.paper} />}
                <div style={{position: 'relative', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: it.red ? C.red : C.paper, lineHeight: 1.3, opacity: 1 - sp * 0.45}}>
                  {it.text}
                  <div style={{position: 'absolute', left: 0, top: '55%', height: 5, width: `${sp * 100}%`, background: C.red}} />
                </div>
              </div>
            </Appear>
          );
        })}
      </div>
    </Abs>
  );
};

// phone frame used for illustrative (generic, unbranded) UI reconstruction
export const Phone: React.FC<{x: number; y: number; at: number; children?: React.ReactNode; scale?: number}> = ({x, y, at, children, scale = 1}) => {
  const t = useT();
  const p = prog(t, at, 1.0);
  return (
    <Abs x={x} y={y}>
      <div style={{width: 380, height: 760, borderRadius: 46, border: '10px solid #2a2c30', background: 'linear-gradient(180deg,#121417,#0d0e10)', boxShadow: '0 50px 90px rgba(0,0,0,0.6)', transform: `translateY(${(1 - p) * 80}px) scale(${scale}) rotateZ(${-2 + Math.sin(t * 0.7) * 0.4}deg)`, opacity: p, overflow: 'hidden', position: 'relative'}}>
        <div style={{position: 'absolute', top: 14, left: 150, width: 60, height: 8, borderRadius: 4, background: '#2a2c30'}} />
        <div style={{position: 'absolute', inset: '42px 22px 22px 22px'}}>{children}</div>
      </div>
    </Abs>
  );
};

export const Bubble: React.FC<{at: number; side?: 'l' | 'r'; children: React.ReactNode; red?: boolean}> = ({at, side = 'l', children, red}) => (
  <Appear at={at} y={16} style={{display: 'flex', justifyContent: side === 'l' ? 'flex-start' : 'flex-end', marginBottom: 16}}>
    <div style={{maxWidth: 280, padding: '14px 18px', borderRadius: 18, background: red ? C.red : side === 'l' ? '#2a2e34' : '#e9e3d6', color: side === 'l' || red ? C.paper : '#151515', fontFamily: F.sans, fontWeight: 600, fontSize: 26, lineHeight: 1.35}}>{children}</div>
  </Appear>
);

export const Stamp: React.FC<{at: number; text: string; x: number; y: number; rot?: number; size?: number}> = ({at, text, x, y, rot = -6, size = 40}) => {
  const t = useT();
  const p = prog(t, at, 0.35, E.out);
  return (
    <Abs x={x} y={y} center>
      <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: size, color: C.red, border: `4px solid ${C.red}`, padding: '8px 22px', transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * p})`, opacity: p, whiteSpace: 'nowrap', background: 'rgba(12,13,15,0.35)'}}>{text}</div>
    </Abs>
  );
};

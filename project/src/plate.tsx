import React from 'react';
import {lookAt} from './looks';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {C, E, F, FPS} from './theme';
import {Appear, prog} from './lib';

// A photographic / footage / 3D background "plate" under a scene's graphics.
export type PlateDef = {
  src: string; // path under public/
  video?: boolean;
  credit: string; // always shown on screen: what it is and where it came from
  dim?: number; // brightness multiplier (graphics stay readable on top)
  from?: number; // seconds into the source clip
  rate?: number; // playback rate for footage
  pan?: [number, number]; // Ken Burns drift in px over the scene (images only)
  zoom?: [number, number];
  locked?: boolean; // 3D plates rendered to the scene's own timing: no Ken Burns
  hits?: number[]; // narration-synced camera punch-ins (seconds)
  through?: string; // keyword the shot is first seen through, then zoomed into
};

export const Plate: React.FC<{p: PlateDef; at: number; next: number; t: number; offset: number}> = ({p, at, next, t, offset}) => {
  const k = interpolate(t, [at, next + 0.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const [z0, z1] = p.zoom ?? (p.locked ? [1, 1] : [1.04, 1.12]);
  const [px, py] = p.pan ?? [-30, -12];
  // punch-ins: each spoken keyword steps the camera in, like a cut-zoom, with a short exposure flash
  let punch = 0;
  let flash = 0;
  (p.hits ?? []).forEach((h) => {
    const d = t - h;
    if (d > 0) {
      punch += 0.045 * prog(t, h, 0.2, E.out);
      flash = Math.max(flash, Math.exp(-d * 7));
    }
  });
  // handheld drift (documentary camera), not on locked 3D plates
  const hh = p.locked ? '' : ` rotate(${Math.sin(t * 0.7) * 0.15 + Math.sin(t * 1.31) * 0.07}deg) translate(${Math.sin(t * 0.93) * 3}px, ${Math.cos(t * 1.17) * 2.4}px)`;
  const zth = p.through ? prog(t, at + 0.45, 0.8, E.in) : 1;
  const focus = p.through || p.locked ? 1 : prog(t, at - 0.1, 0.9, E.out);
  const lk = lookAt(t);
  const lum = Math.min(1.25, Math.min(1.04, (p.dim ?? 0.55) * 1.42 + 0.06) * lk.b);
  const style: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${z0 + (z1 - z0) * k + punch})${hh} translate(${px * k}px, ${py * k}px)`,
    filter: `brightness(${lum * (1 + flash * 0.3)}) saturate(${0.88 * lk.s}) contrast(1.08) sepia(${lk.sepia})${lk.hue ? ` hue-rotate(${lk.hue}deg)` : ''}${focus < 1 ? ` blur(${(1 - focus) * 14}px)` : ''}`,
  };
  const intro = prog(t, at - 0.1, 0.9, E.out);
  const leak = prog(t, at - 0.1, 1.4, E.inOut);
  const vis = p.through ? interpolate(zth, [0.45, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0.35 + 0.65 * intro;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: vis, overflow: 'hidden'}}>
        {p.video ? (
          <Sequence from={Math.round((at - offset) * FPS)} layout="none">
            <OffthreadVideo src={staticFile(p.src)} startFrom={Math.round((p.from ?? 0) * FPS)} playbackRate={p.rate ?? 1} muted style={style} />
          </Sequence>
        ) : (
          <Img src={staticFile(p.src)} style={style} />
        )}
      </AbsoluteFill>
      {/* the shot first appears inside the keyword's letters, then the camera dives through them */}
      {p.through && zth < 1 && (
        <AbsoluteFill
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: F.display, fontWeight: 800, fontStretch: '75%', fontSize: 470, lineHeight: 1, whiteSpace: 'nowrap',
            color: 'transparent', backgroundImage: `url(${staticFile(p.src)})`, backgroundSize: 'cover', backgroundPosition: 'center',
            WebkitBackgroundClip: 'text', backgroundClip: 'text',
            filter: `brightness(1.05) saturate(0.85) contrast(1.06)`,
            opacity: prog(t, at - 0.15, 0.35, E.out) * (1 - interpolate(zth, [0.8, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})),
            transform: `scale(${1 + 0.06 * prog(t, at - 0.15, 0.6, E.out) + zth ** 3 * 26})`,
            transformOrigin: '50% 52%',
          }}
        >
          {p.through}
        </AbsoluteFill>
      )}
      {/* warm light leak sweeping across on entrance */}
      {!p.locked && leak < 1 && (
        <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 70% at ${-20 + leak * 140}% 40%, rgba(255,170,90,0.32), rgba(255,120,60,0) 70%)`, mixBlendMode: 'screen', opacity: Math.sin(leak * Math.PI)}} />
      )}
      {flash > 0.01 && <AbsoluteFill style={{background: 'rgba(255,240,220,1)', opacity: flash * 0.08, mixBlendMode: 'screen'}} />}
      {/* grade: keep the headline zone and the subtitle zone darker */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(12,13,15,0.5) 0%, rgba(12,13,15,0.06) 34%, rgba(12,13,15,0.08) 68%, rgba(12,13,15,0.5) 100%)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.3) 100%)'}} />
      <div style={{position: 'absolute', right: 60, top: 92}}>
        <Appear at={at + 0.4} y={-6}>
          <div style={{fontFamily: F.noto, fontWeight: 600, fontSize: 17, color: C.paperDim, background: 'rgba(12,13,15,0.55)', padding: '4px 10px', whiteSpace: 'nowrap', borderLeft: `3px solid ${C.red}`}}>{p.credit}</div>
        </Appear>
      </div>
    </AbsoluteFill>
  );
};

import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Composition, continueRender, delayRender, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {FPS, W as WIDTH, H as HEIGHT, E} from './theme';
import {Bg, Finish, Glow, TimeCtx, prog, U} from './lib';
import {F, C as COL} from './theme';
import {SCENES1, SceneDef} from './scenes1';
import {SCENES2} from './scenes2';
import {SCENES3} from './scenes3';
import {Plate} from './plate';
import {PLATES} from './plates';
const withPlates = (a: SceneDef[]) => a.map((s) => (PLATES.get(s.C) ? {...s, plate: PLATES.get(s.C)} : s));

const SCENES: SceneDef[] = withPlates([...SCENES1, ...SCENES2, ...SCENES3]).sort((a, b) => a.at - b.at);
export const TOTAL = 752.0; // voice ends 746.79s; +5.2s end title: final question word by word, then a natural tail (blueprint #41)

const fontCss = `
@font-face{font-family:AnekBangla;font-weight:100 800;font-stretch:75% 125%;src:url(${staticFile('fonts/anek-bangla-bengali-standard-normal.woff2')}) format('woff2');unicode-range:U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0,U+1CD2,U+1CD5-1CD6,U+1CD8,U+1CE1,U+1CEA,U+1CED,U+1CF2,U+1CF5-1CF7,U+200C-200D,U+20B9,U+25CC,U+A8F1;}
@font-face{font-family:AnekBangla;font-weight:100 800;font-stretch:75% 125%;src:url(${staticFile('fonts/anek-bangla-latin-standard-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+2074,U+20AC,U+2122,U+2190-2195,U+2212,U+2215,U+FEFF,U+FFFD;}
@font-face{font-family:TiroBangla;font-weight:400;src:url(${staticFile('fonts/tiro-bangla-bengali-400-normal.woff2')}) format('woff2');}
${[400, 500, 600, 700, 800, 900].map((w) => `@font-face{font-family:NotoSansBengali;font-weight:${w};src:url(${staticFile(`fonts/noto-sans-bengali-bengali-${w}-normal.woff2`)}) format('woff2');unicode-range:U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0,U+1CD2,U+1CD5-1CD6,U+1CD8,U+1CE1,U+1CEA,U+1CED,U+1CF2,U+1CF5-1CF7,U+200C-200D,U+20B9,U+25CC,U+A8F1;}`).join('\n')}
${[400, 600, 700, 800].map((w) => `@font-face{font-family:NotoSansBengali;font-weight:${w};src:url(${staticFile(`fonts/noto-sans-bengali-latin-${w}-normal.woff2`)}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+2074,U+20AC,U+2122,U+2190-2195,U+2212,U+2215,U+FEFF,U+FFFD;}`).join('\n')}
${[400, 500, 600, 700, 800, 900].map((w) => `@font-face{font-family:NotoSerifBengali;font-weight:${w};src:url(${staticFile(`fonts/noto-serif-bengali-bengali-${w}-normal.woff2`)}) format('woff2');}`).join('\n')}
`;

const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const loads = ['400', '600', '700', '800', '900'].flatMap((w) => [document.fonts.load(`${w} 40px NotoSansBengali`, 'বাংলা ক্ষ'), document.fonts.load(`${w} 40px NotoSerifBengali`, 'বাংলা ক্ষ')]);
    loads.push(document.fonts.load('700 40px NotoSansBengali', 'Ab12'));
    ['300', '500', '800'].forEach((w) => loads.push(document.fonts.load(`${w} 40px AnekBangla`, 'বাংলা ক্ষ ১২'), document.fonts.load(`${w} 40px AnekBangla`, 'Ab12')));
    loads.push(document.fonts.load('400 40px TiroBangla', 'বাংলা ক্ষ'));
    Promise.all(loads).then(() => document.fonts.ready).then(() => continueRender(h));
  }, [h]);
};

// Ghost type: each chapter's keyword, huge and outlined, drifting behind the scenes.
const GHOST: [number, string][] = [[0, 'অদৃশ্য অর্থনীতি'], [U(21) - 0.5, 'দোকান'], [U(40) - 0.5, 'পেজ'], [U(55) - 0.5, 'অর্ডার'], [U(71) - 0.5, 'হিসাব'], [U(88) - 0.5, 'আমদানি'], [U(106) - 0.5, 'রপ্তানি'], [U(125) - 0.5, 'অবকাঠামো'], [U(135) - 0.5, 'ঝুঁকি'], [U(154) - 0.5, 'পথ']];
const Ghost: React.FC<{t: number}> = ({t}) => {
  let k = 0;
  GHOST.forEach(([s], i) => { if (t >= s) k = i; });
  const [s0, word] = GHOST[k];
  const s1 = GHOST[k + 1]?.[0] ?? TOTAL;
  const a = Math.min(1, (t - s0) / 1.5) * Math.min(1, (s1 - t) / 1.0);
  const x = 1920 - (t - s0) * 22;
  return (
    <div style={{position: 'absolute', left: x, top: 600, whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: 800, fontStretch: '75%', fontSize: 520, lineHeight: 1, color: 'transparent', WebkitTextStroke: `2px ${COL.paper}`, opacity: 0.055 * Math.max(0, a), pointerEvents: 'none'}}>{word}</div>
  );
};

const Film: React.FC<{offset?: number}> = ({offset = 0}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS + offset;
  const idx = SCENES.findIndex((s, i) => t >= s.at && (i === SCENES.length - 1 || t < SCENES[i + 1].at));
  const cur = Math.max(0, idx);
  const fade = 0.55;
  // previous scene remains underneath while the current one fades in
  const layers: {s: SceneDef; o: number; k: number}[] = [];
  const s = SCENES[cur];
  const pIn = cur === 0 ? 1 : prog(t, s.at, fade, E.inOut);
  if (pIn < 1 && cur > 0) layers.push({s: SCENES[cur - 1], o: 1, k: cur - 1});
  layers.push({s, o: pIn, k: cur});
  return (
    <TimeCtx.Provider value={t}>
      <AbsoluteFill style={{background: '#0c0d0f'}}>
        <style>{fontCss}</style>
        {layers.map(({s: sc, o, k}) => {
          const next = SCENES[k + 1]?.at ?? TOTAL;
          const push = interpolate(t, [sc.at, next + 0.6], [1.0, 1.035], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <AbsoluteFill key={k} style={{opacity: o}}>
              <Bg v={sc.bg} tone={sc.tone} drift={k} />
              {sc.plate && <Plate p={sc.plate} at={sc.at} next={next} t={t} offset={offset} />}
              {sc.tone !== 'black' && <Glow />}
              {sc.tone !== 'black' && <Ghost t={t} />}
              <AbsoluteFill style={{transform: `scale(${push})`, filter: o < 1 ? `blur(${(1 - o) * 6}px)` : undefined}}>
                <sc.C />
              </AbsoluteFill>
            </AbsoluteFill>
          );
        })}
        <Finish />
        {t > TOTAL - 0.6 && <div style={{position: 'absolute', inset: 0, background: '#000', opacity: Math.min(1, (t - (TOTAL - 0.6)) / 0.45)}} />}
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition id="HiddenEconomy" component={Film} durationInFrames={Math.round(TOTAL * FPS)} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);

// Per-chapter colour moods. Each chapter has its own light: dark where the story is
// tense (hook, risk), bright where it is about opportunity (shop->digital, numbers, export, ending).
import {U} from './lib';

type RGB = [number, number, number];
export type Look = {bg: [RGB, RGB, RGB]; b: number; s: number; sepia: number; hue: number; glow: RGB; glowA: number; vig: number};
const hx = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const L = (a: string, b: string, c: string, o: Omit<Look, 'bg'>): Look => ({bg: [hx(a), hx(b), hx(c)], ...o});

let _L: [number, string, Look][] | null = null;
const looks = (): [number, string, Look][] => (_L ??= [
  [0, 'noir-cool', L('#26292e', '#16181b', '#0b0c0e', {b: 0.86, s: 0.72, sepia: 0, hue: -6, glow: [90, 125, 175], glowA: 0.1, vig: 0.5})],
  [U(21) - 0.5, 'daylight', L('#4d453a', '#2f2a25', '#1d1a17', {b: 1.13, s: 0.96, sepia: 0.1, hue: 0, glow: [255, 205, 150], glowA: 0.17, vig: 0.26})],
  [U(40) - 0.5, 'warm-vivid', L('#4e3631', '#2f221f', '#1c1514', {b: 1.08, s: 1.06, sepia: 0.06, hue: -3, glow: [255, 150, 110], glowA: 0.15, vig: 0.3})],
  [U(55) - 0.5, 'industrial-teal', L('#2c3f42', '#1b282a', '#101819', {b: 1.0, s: 0.84, sepia: 0, hue: 6, glow: [120, 205, 205], glowA: 0.1, vig: 0.36})],
  [U(71) - 0.5, 'clean-paper', L('#504c45', '#34312d', '#211f1c', {b: 1.16, s: 0.9, sepia: 0.04, hue: 0, glow: [255, 245, 225], glowA: 0.15, vig: 0.22})],
  [U(88) - 0.5, 'navy-dusk', L('#27334d', '#182131', '#0e131c', {b: 0.95, s: 0.86, sepia: 0, hue: 5, glow: [110, 145, 235], glowA: 0.13, vig: 0.38})],
  [U(106) - 0.5, 'golden', L('#52432a', '#33291c', '#1f1a12', {b: 1.15, s: 1.05, sepia: 0.12, hue: 0, glow: [255, 190, 95], glowA: 0.19, vig: 0.24})],
  [U(125) - 0.5, 'steel', L('#363a41', '#22262a', '#141619', {b: 1.0, s: 0.76, sepia: 0, hue: 3, glow: [180, 200, 225], glowA: 0.09, vig: 0.32})],
  [U(135) - 0.5, 'crimson-noir', L('#2c1618', '#190c0e', '#0a0506', {b: 0.8, s: 0.7, sepia: 0, hue: -4, glow: [210, 40, 40], glowA: 0.09, vig: 0.56})],
  [U(154) - 0.5, 'dawn', L('#3e3a46', '#27232c', '#17151a', {b: 1.06, s: 0.95, sepia: 0.05, hue: 0, glow: [255, 180, 140], glowA: 0.15, vig: 0.3})],
  [U(169) - 0.3, 'sunrise', L('#5c4d3e', '#3b3229', '#251f1a', {b: 1.12, s: 1.05, sepia: 0.08, hue: 0, glow: [255, 210, 160], glowA: 0.23, vig: 0.2})],
]);
const BLEND = 1.4;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mixRGB = (a: RGB, b: RGB, k: number): RGB => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

export const lookAt = (t: number): Look => {
  const LOOKS = looks();
  let i = 0;
  LOOKS.forEach(([s], j) => { if (t >= s) i = j; });
  const cur = LOOKS[i][2];
  const prev = LOOKS[Math.max(0, i - 1)][2];
  const k = i === 0 ? 1 : Math.min(1, (t - LOOKS[i][0]) / BLEND);
  const e = k * k * (3 - 2 * k);
  return {
    bg: [mixRGB(prev.bg[0], cur.bg[0], e), mixRGB(prev.bg[1], cur.bg[1], e), mixRGB(prev.bg[2], cur.bg[2], e)],
    b: mix(prev.b, cur.b, e), s: mix(prev.s, cur.s, e), sepia: mix(prev.sepia, cur.sepia, e), hue: mix(prev.hue, cur.hue, e),
    glow: mixRGB(prev.glow, cur.glow, e), glowA: mix(prev.glowA, cur.glowA, e), vig: mix(prev.vig, cur.vig, e),
  };
};
export const lookNames = () => looks().map(([s, n]) => [s, n] as [number, string]);
export const rgb = (c: RGB, a = 1) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;
const SLATE: RGB = [28, 42, 51];
export const slate = (c: RGB): RGB => mixRGB(c, SLATE, 0.4);

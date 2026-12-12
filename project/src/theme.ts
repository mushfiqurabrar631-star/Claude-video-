import {Easing} from 'remotion';

export const FPS = 25;
export const W = 1920;
export const H = 1080;

export const C = {
  ink: '#0c0d0f',
  char: '#15171a',
  slate: '#1c242b',
  paper: '#ece6da',
  paperDim: '#b9b1a2',
  beige: '#b9a988',
  muted: '#7d776c',
  red: '#d7262e',
  redDeep: '#8f1a20',
  line: 'rgba(236,230,218,0.55)',
  lineDim: 'rgba(236,230,218,0.18)',
};

export const F = {
  display: '"AnekBangla", "NotoSansBengali", sans-serif',
  sans: '"AnekBangla", "NotoSansBengali", sans-serif',
  serif: '"TiroBangla", "NotoSerifBengali", serif',
  noto: '"NotoSansBengali", sans-serif',
};

export const E = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.55, 0, 1, 0.45),
  soft: Easing.bezier(0.33, 1, 0.68, 1),
};

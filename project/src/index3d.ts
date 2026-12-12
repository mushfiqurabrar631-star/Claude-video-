import {registerRoot, Composition} from 'remotion';
import React from 'react';
import {U} from './lib';
import {Port3D} from './three/Port3D';
import {Conveyor3D} from './three/Conveyor3D';
import {Tower3D} from './three/Tower3D';
import {Test3D} from './three/Test3D';

// each plate covers its scene plus the 0.55 s crossfade into the next one
export const PLATES3D = {
  port: {start: U(122) - 0.3, end: U(125) - 0.5 + 0.6},
  conveyor: {start: U(56) - 0.3, end: U(58) - 0.3 + 0.6},
  tower: {start: U(145) - 0.3, end: U(147) - 0.3 + 0.6},
};
const d = (k: keyof typeof PLATES3D) => Math.ceil((PLATES3D[k].end - PLATES3D[k].start) * 25);
const R: React.FC = () =>
  React.createElement(React.Fragment, null,
    React.createElement(Composition, {id: 'T3', component: Test3D, durationInFrames: 10, fps: 25, width: 640, height: 360}),
    React.createElement(Composition, {id: 'Port3D', component: Port3D, durationInFrames: d('port'), fps: 25, width: 1920, height: 1080}),
    React.createElement(Composition, {id: 'Conveyor3D', component: Conveyor3D, durationInFrames: d('conveyor'), fps: 25, width: 1920, height: 1080}),
    React.createElement(Composition, {id: 'Tower3D', component: Tower3D as React.FC<any>, durationInFrames: d('tower'), fps: 25, width: 1920, height: 1080, defaultProps: {start: PLATES3D.tower.start}}),
  );
registerRoot(R);

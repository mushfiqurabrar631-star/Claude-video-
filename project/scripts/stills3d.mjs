import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const browserExecutable = fs.readFileSync('.browser','utf8').trim();
const [id, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index3d.ts')});
const composition = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions: {gl: 'angle'}});
for (const f of frames) { const t0=Date.now();
  await renderStill({serveUrl, composition, frame: Number(f), output: `out/chk/${id}_${f}.png`, browserExecutable, chromiumOptions: {gl: 'angle'}, overwrite: true, scale: 0.5});
  console.log('ok', id, f, Date.now()-t0, 'ms'); }

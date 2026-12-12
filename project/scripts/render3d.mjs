import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const browserExecutable = fs.readFileSync('.browser','utf8').trim();
const serveUrl = await bundle({entryPoint: path.resolve('src/index3d.ts')});
for (const id of process.argv.slice(2)) {
  const composition = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions: {gl: 'angle'}});
  const t0 = Date.now();
  await renderMedia({serveUrl, composition, codec: 'h264', crf: 16, outputLocation: `public/plates/${id}.mp4`, browserExecutable, chromiumOptions: {gl: 'angle'}, concurrency: 4, muted: true, imageFormat: 'jpeg', jpegQuality: 94});
  console.log('rendered', id, composition.durationInFrames, 'frames', ((Date.now()-t0)/1000).toFixed(0), 's');
}

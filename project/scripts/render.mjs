import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
const browserExecutable = fs.existsSync('.browser') ? fs.readFileSync('.browser', 'utf8').trim() : undefined; // optional: path to a Chromium headless shell
const [a,b,out,conc] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'HiddenEconomy', browserExecutable});
const t0=Date.now(); let last=0;
await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, outputLocation: out, browserExecutable,
  frameRange: [Number(a), Math.min(Number(b), composition.durationInFrames-1)], concurrency: Number(conc||4), muted: true, imageFormat: 'jpeg', jpegQuality: 92,
  onProgress: ({progress}) => { if (progress - last > 0.05) { last = progress; console.log(`${(progress*100).toFixed(0)}% ${((Date.now()-t0)/1000).toFixed(0)}s`); } },
});
console.log('done', ((Date.now()-t0)/1000).toFixed(0), 's');

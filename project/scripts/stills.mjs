import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
const browserExecutable = fs.readFileSync('.browser','utf8').trim();
const secs = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'HiddenEconomy', browserExecutable});
fs.mkdirSync('out/chk',{recursive:true});
for (const s of secs) {
  const frame = Math.round(s*25);
  await renderStill({serveUrl, composition, frame, output: `out/chk/t${String(s).replace('.','_')}.png`, browserExecutable, imageFormat:'png', scale: 0.5});
  console.log('ok', s);
}

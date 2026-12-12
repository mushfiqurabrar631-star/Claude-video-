import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const browserExecutable = fs.readFileSync('.browser','utf8').trim();
const [entry, id, frame, out, gl] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve(entry)});
const composition = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions: {gl: gl || 'angle'}});
await renderStill({serveUrl, composition, frame: Number(frame), output: out, browserExecutable, chromiumOptions: {gl: gl || 'angle'}, overwrite: true});
console.log('ok', out);

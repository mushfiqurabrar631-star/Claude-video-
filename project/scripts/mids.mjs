// compute scene midpoints by importing alignment
import fs from 'fs';
const a=JSON.parse(fs.readFileSync('src/data/align.json'));
const idx=[0,2,4,6,7,13,15,17,21,22,25,28,31,32,35,38,40,41,44,47,49,52,55,56,58,60,61,63,66,68,71,72,75,79,82,87,88,89,91,93,95,101,104,106,107,111,113,115,119,122,125,126,130,133,135,136,137,141,145,147,151,154,155,158,165,167,171,174];
const out=[];
for(let i=0;i<idx.length-1;i++){const s=a[idx[i]].start, e=idx[i+1]<a.length?a[idx[i+1]].start:746.7; out.push(((s+e)/2+ (e-s)*0.25).toFixed(1));}
console.log(out.join(' '));

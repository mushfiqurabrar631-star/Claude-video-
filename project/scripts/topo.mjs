import {contours} from 'd3-contour';
import {geoPath} from 'd3-geo';
import fs from 'fs';
// deterministic value-noise fbm -> contour paths, 3 variants
function rng(seed){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function field(W,H,seed){
  const r=rng(seed); const G=[];const gs=64;
  for(let i=0;i<gs*gs;i++)G.push(r());
  const g=(x,y)=>G[((y%gs+gs)%gs)*gs+((x%gs+gs)%gs)];
  const sm=t=>t*t*(3-2*t);
  const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=sm(x-xi),yf=sm(y-yi);
    const a=g(xi,yi),b=g(xi+1,yi),c=g(xi,yi+1),d=g(xi+1,yi+1);
    return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf};
  const v=new Float64Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    let s=0,amp=1,f=1/38;for(let o=0;o<4;o++){s+=amp*vn(x*f+o*17,y*f+o*31);amp*=0.5;f*=2}
    v[y*W+x]=s;}
  return v;
}
const W=240,H=135;
const out={};
for(const seed of [7,21,99]){
  const v=field(W,H,seed);
  const th=[];for(let i=0;i<34;i++)th.push(0.35+i*0.035);
  const cs=contours().size([W,H]).thresholds(th)(Array.from(v));
  const p=geoPath();
  out['v'+seed]=cs.map((c,i)=>({d:p(c),major:i%5===0}));
}
fs.writeFileSync('src/data/topo.json',JSON.stringify(out));
console.log('ok',Object.values(out).map(a=>a.length));

const {chromium}=require('playwright');
const fs=require('fs');
const topo=JSON.parse(fs.readFileSync('src/data/topo.json'));
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:2400,height:1350}});
 for(const [k,arr] of Object.entries(topo)){
  const paths=arr.map(p=>`<path d="${p.d}" fill="none" stroke="${p.major?'rgba(214,196,160,0.20)':'rgba(214,196,160,0.09)'}" stroke-width="${p.major?0.16:0.09}"/>`).join('');
  await pg.setContent(`<html><body style="margin:0;background:transparent"><svg width="2400" height="1350" viewBox="0 0 240 135">${paths}</svg></body></html>`);
  await pg.screenshot({path:`public/img/topo_${k}.png`,omitBackground:true});
 }
 await b.close();
})();

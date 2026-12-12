import {feature} from 'topojson-client';
import {geoMercator, geoEqualEarth, geoPath, geoGraticule10} from 'd3-geo';
import fs from 'fs';
const topo=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const countries=feature(topo,topo.objects.countries);
const land110=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
const c110=feature(land110,land110.objects.countries);
const bd=countries.features.find(f=>f.id==='050');
// Bangladesh projection: fit into box centered at (960,540) height 940
const pBD=geoMercator().fitExtent([[560,70],[1360,1010]],bd);
const pathBD=geoPath(pBD);
const cities={
 dhaka:[90.4125,23.8103,'ঢাকা'], ctg:[91.7832,22.3569,'চট্টগ্রাম'], khulna:[89.5403,22.8456,'খুলনা'],
 rajshahi:[88.6042,24.3745,'রাজশাহী'], sylhet:[91.8687,24.8949,'সিলেট'], rangpur:[89.2752,25.7439,'রংপুর'],
 barishal:[90.3535,22.701,'বরিশাল'], mymensingh:[90.4073,24.7471,'ময়মনসিংহ'],
 mongla:[89.6,22.48,'মোংলা'], benapole:[88.905,23.04,'বেনাপোল'], bogura:[89.37,24.85,'বগুড়া'],
 cumilla:[91.18,23.46,'কুমিল্লা'], jessore:[89.21,23.17,'যশোর'], dinajpur:[88.64,25.63,'দিনাজপুর'], coxs:[91.98,21.43,'কক্সবাজার'], tangail:[89.92,24.25,'টাঙ্গাইল'], noakhali:[91.1,22.87,'নোয়াখালী'], pabna:[89.24,24.0,'পাবনা']
};
const bdOut={outline:pathBD(bd),neighbors:countries.features.filter(f=>['356','104'].includes(f.id)).map(f=>pathBD(f)),cities:{}};
for(const [k,[lon,lat,name]] of Object.entries(cities)){const [x,y]=pBD([lon,lat]);bdOut.cities[k]={x:+x.toFixed(1),y:+y.toFixed(1),name}}
fs.writeFileSync('src/data/bd.json',JSON.stringify(bdOut));
// world
const pW=geoEqualEarth().fitExtent([[40,60],[1880,1020]],{type:'Sphere'});
const pathW=geoPath(pW);
const wpts={dhaka:[90.41,23.81,'বাংলাদেশ'],china:[113.26,23.13,'চীন'],india:[77.2,28.6,'ভারত'],europe:[8.68,50.11,'ইউরোপ'],namerica:[-74.0,40.7,'উত্তর আমেরিকা'],mideast:[55.27,25.2,'মধ্যপ্রাচ্য'],
 tokyo:[139.7,35.7,''],sao:[-46.6,-23.5,''],lagos:[3.4,6.5,''],sydney:[151.2,-33.9,''],london:[-0.1,51.5,''],la:[-118.2,34.0,''],singapore:[103.8,1.35,''],jo:[28.0,-26.2,''],moscow:[37.6,55.75,''],mexico:[-99.1,19.4,''],seoul:[127,37.5,''],istanbul:[29,41,'']};
const wOut={countries:c110.features.map(f=>({id:f.id,d:pathW(f)})),sphere:pathW({type:'Sphere'}),grat:pathW(geoGraticule10()),pts:{}};
for(const [k,[lon,lat,name]] of Object.entries(wpts)){const [x,y]=pW([lon,lat]);wOut.pts[k]={x:+x.toFixed(1),y:+y.toFixed(1),name}}
fs.writeFileSync('src/data/world.json',JSON.stringify(wOut));
// zoomed South/East Asia map for import route
const pA=geoMercator().center([96,26]).scale(1700).translate([960,560]);
const pathA=geoPath(pA);
const aOut={countries:countries.features.map(f=>({id:f.id,d:pathA(f)})).filter(c=>c.d && c.d.length<400000),pts:{}};
const apts={dhaka:[90.41,23.81,'ঢাকা'],ctg:[91.78,22.36,'চট্টগ্রাম বন্দর'],guangzhou:[113.26,23.13,'চীন'],yiwu:[120.07,29.3,''],kolkata:[88.36,22.57,'ভারত'],delhi:[77.2,28.6,''],benapole:[88.905,23.04,'বেনাপোল'],singapore:[103.8,1.35,'']};
for(const [k,[lon,lat,name]] of Object.entries(apts)){const [x,y]=pA([lon,lat]);aOut.pts[k]={x:+x.toFixed(1),y:+y.toFixed(1),name}}
aOut.countries=aOut.countries.filter(c=>{return true});
fs.writeFileSync('src/data/asia.json',JSON.stringify(aOut));
console.log('ok',bdOut.cities.dhaka,wOut.pts.dhaka,aOut.pts.dhaka, fs.statSync('src/data/asia.json').size);

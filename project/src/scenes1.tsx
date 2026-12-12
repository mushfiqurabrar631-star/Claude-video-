import React from 'react';
import {C, E, F} from './theme';
import {Abs, Appear, Card, Count, Headline, Kicker, prog, RedRule, Source, Recon, U, UE, useT, W, bn} from './lib';
import {Icon} from './icons';
import {BDMap, WorldMap, Node} from './maps';
import {Chain, List, SectionCard, Phone, Bubble, Stamp} from './parts';
import {DayLine, DotGrid, Flash, Ledger, Marker, NoSignal, Pulses, Receipt, Shutter, SignalBars, Slips, StatusFlip, Traveler} from './blueprint';

export type SceneDef = {at: number; bg?: 'v7' | 'v21' | 'v99'; tone?: 'char' | 'slate' | 'black'; C: React.FC; plate?: import('./plate').PlateDef};

const ALL = ['dhaka', 'ctg', 'khulna', 'rajshahi', 'sylhet', 'rangpur', 'barishal', 'mymensingh', 'bogura', 'cumilla', 'jessore', 'dinajpur', 'coxs', 'tangail', 'noakhali', 'pabna'];

// ---------- HOOK ----------
const H1: React.FC = () => {
  const t = useT();
  const p2 = prog(t, U(1), 0.5);
  // blueprint #1: number builds in 3 beats, assembles from order slips, 2-frame flash on the hit
  const b2 = prog(t, W(1, 'কোটি'), 0.35), b3 = prog(t, W(1, 'টাকা'), 0.35);
  return (
    <>
      <Slips at={U(1) - 0.55} x={960} y={660} />
      <Abs x={960} y={420} center>
        <Appear at={U(0) + 0.05} dur={0.5} y={30} s={0.9}>
          <Headline serif size={210} style={{textAlign: 'center'}}>১৩ দিন</Headline>
        </Appear>
      </Abs>
      <Abs x={960} y={660} center>
        <div style={{opacity: p2, transform: `scale(${1.15 - 0.15 * p2})`, filter: `blur(${(1 - p2) * 10}px)`}}>
          <div style={{display: 'flex', gap: 34, alignItems: 'baseline', whiteSpace: 'nowrap'}}>
            <Headline size={170} color={C.red}>১,৭০০</Headline>
            <div style={{opacity: b2, transform: `translateY(${(1 - b2) * 20}px)`}}><Headline size={150} color={C.paper}>কোটি</Headline></div>
            <div style={{opacity: b3, transform: `translateY(${(1 - b3) * 20}px)`}}><Headline size={150} color={C.paper}>টাকা</Headline></div>
          </div>
        </div>
      </Abs>
      <Abs x={960} y={800} center>
        <div style={{opacity: prog(t, W(1, 'টাকা') + 0.3, 0.5), fontFamily: F.sans, fontWeight: 600, fontSize: 30, color: C.paperDim, letterSpacing: '0.02em', whiteSpace: 'nowrap'}}>ডিজিটাল কমার্স খাতের <span style={{fontVariant: 'small-caps', letterSpacing: '0.08em'}}>e-CAB</span> অনুমান</div>
      </Abs>
      <Flash at={U(1)} />
    </>
  );
};

const H2: React.FC = () => {
  const t = useT();
  const dark = prog(t, W(2, 'বন্ধ ছিল'), 1.2, E.inOut);
  return (
    <>
      <BDMap at={U(2) - 0.3} mesh={{at: U(2), keys: ALL}} dark={dark} nodes={ALL.map((k, i) => ({k, at: U(2) + i * 0.04, label: ['dhaka', 'ctg', 'khulna', 'rajshahi', 'sylhet', 'rangpur'].includes(k), color: C.paper}))} scale={0.9} tx={-330} />
      <NoSignal at={W(2, 'বন্ধ ছিল')} a={1 - prog(t, U(3) + 0.2, 0.8)} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {/* thin connection line across the map that breaks at the shutdown */}
        <line x1={250} y1={560} x2={250 + 330 * (1 - prog(t, W(2, 'বন্ধ ছিল') + 0.1, 0.25))} y2={560} stroke={C.paper} strokeWidth={2} opacity={0.7 * (1 - dark * 0.6)} />
        <line x1={980 - 330 * (1 - prog(t, W(2, 'বন্ধ ছিল') + 0.1, 0.25))} y1={560} x2={980} y2={560} stroke={C.paper} strokeWidth={2} opacity={0.7 * (1 - dark * 0.6)} />
      </svg>
      <SignalBars x={1120} y={60} at={W(2, 'বন্ধ ছিল') - 0.4} size={0.9} />
      <Abs x={1120} y={160} w={760}>
        <Appear at={U(2) + 0.2}>
          <div style={{fontFamily: 'monospace', fontWeight: 700, fontSize: 22, color: C.paperDim, letterSpacing: '0.12em'}}>REC · ARCHIVE</div>
          <Kicker color={C.red} size={40}>জুলাই ২০২৪</Kicker>
        </Appear>
        <div style={{opacity: prog(t, W(2, 'ইন্টারনেট') , 0.6)}}><Headline size={58}>ইন্টারনেট ও ফেসবুক বন্ধ</Headline></div>
      </Abs>
      <Abs x={1150} y={420} w={680}>
        <Card at={U(3) + 0.3} w={660} tilt={-1.2}>
          {/* blueprint #3: source-card hierarchy; e-CAB small caps, "প্রায়" and "১৩ দিন" separate */}
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontSize: 26, fontWeight: 800, color: '#6a1418', fontVariant: 'small-caps', letterSpacing: '0.1em'}}>e-CAB · ই-ক্যাব</div>
            <div style={{fontSize: 20, fontWeight: 600, color: '#666'}}>ই-কমার্স ব্যবসায়ীদের সংগঠন</div>
          </div>
          <div style={{fontSize: 34, fontWeight: 700, color: '#444', marginTop: 10}}>প্রায়</div>
          <div style={{fontSize: 74, fontWeight: 800, color: C.red, lineHeight: 1.1, whiteSpace: 'nowrap'}}><Marker at={W(3, 'প্রায় ১')} dur={0.6}><Count at={U(3) + 0.6} to={1700} dur={2.2} /> কোটি টাকা</Marker></div>
          <div style={{fontSize: 30, fontWeight: 600, marginTop: 6}}>ডিজিটাল কমার্স খাত</div>
          <div style={{height: 110}} />
          <div style={{fontSize: 22, fontWeight: 500, marginTop: 4, color: '#555'}}>পুরো খাতের আনুমানিক ক্ষতি; শুধু ফেসবুক-ভিত্তিক ব্যবসার নিরীক্ষিত হিসাব নয়</div>
        </Card>
        <DayLine x={40} y={292} w={560} at={W(3, 'এই ১৩ দিনে') - 0.2} dur={2.0} />
      </Abs>
      <Source at={U(3) + 0.6}>সূত্র: ই-ক্যাব, দ্য বিজনেস স্ট্যান্ডার্ডে প্রকাশিত (জুলাই ২০২৪)</Source>
    </>
  );
};

const H3: React.FC = () => {
  const t = useT();
  const s = prog(t, U(4) + 0.6, 0.5, E.inOut);
  return (
    <>
      <Abs x={960} y={250} center>
        <Appear at={U(4)} y={20}>
          <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 30}}>
            <Icon name="shop" at={U(4)} size={120} color={C.paperDim} />
            <Headline size={90} color={C.paperDim}>শোরুম</Headline>
            <div style={{position: 'absolute', left: -20, right: -20, top: '50%', height: 8, background: C.red, transform: `scaleX(${s})`, transformOrigin: 'left'}} />
          </div>
        </Appear>
      </Abs>
      <Chain y={600} x0={460} x1={1460} items={[
        {icon: 'laptop', label: 'একটা ফেসবুক পেজ', at: W(5, 'একটা ফেসবুক পেজ')},
        {icon: 'phone', label: 'একটা মোবাইল ফোন', at: W(5, 'একটা মোবাইল ফোন')},
        {icon: 'truck', label: 'কুরিয়ারের নম্বর', at: W(5, 'কয়েকজন কুরিয়ারের')},
      ]} />
      {/* blueprint #4: "শোরুম নেই" first, then page / phone / courier in three staggered beats */}
      <Abs x={960} y={845} center>
        <div style={{display: 'flex', gap: 22, alignItems: 'baseline', whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: 800, fontSize: 52, color: C.paper, textShadow: '0 2px 20px rgba(0,0,0,0.8)'}}>
          <span style={{opacity: prog(t, W(4, 'শোরুম নেই'), 0.4), color: C.red}}>শোরুম নেই।</span>
          <span style={{opacity: prog(t, U(5), 0.4)}}>আছে</span>
          {[['পেজ,', W(5, 'ফেসবুক পেজ')], ['ফোন,', W(5, 'মোবাইল ফোন')], ['কুরিয়ার।', W(5, 'কুরিয়ারের')]].map(([w, a], i) => {
            const q = prog(t, a as number, 0.35);
            return <span key={i} style={{opacity: q, transform: `translateY(${(1 - q) * 16}px)`, display: 'inline-block'}}>{w}</span>;
          })}
        </div>
      </Abs>
    </>
  );
};

const H4: React.FC = () => {
  const t = useT();
  return (
    <>
      <BDMap at={U(6) - 1} mesh={{at: U(6) - 1, keys: ALL}} nodes={ALL.map((k, i) => ({k, at: U(6) - 1 + i * 0.03, label: false, color: C.paperDim}))} scale={1.25} tx={250} outlineColor="rgba(236,230,218,0.25)" />
      <Abs x={150} y={400} w={1000}>
        <Appear at={U(6)} y={30}>
          <Headline serif size={110}>কোথায় ঘুরছিল<span style={{color: C.red}}>?</span></Headline>
        </Appear>
        <RedRule at={U(6) + 0.7} w={300} />
      </Abs>
    </>
  );
};

const H5: React.FC = () => {
  const t = useT();
  const pull = prog(t, U(12), 1.6, E.inOut);
  // blueprint #5: one word per stage, the verb lands on the action; a parcel travels the whole chain
  const journey = [
    {icon: 'factory', label: 'তৈরি', sub: 'ছোট কারখানা', at: W(7, 'ছোট কারখানায়')},
    {icon: 'camera', label: 'ছবি', sub: 'ছবি ও ভিডিও', at: U(8)},
    {icon: 'megaphone', label: 'বিজ্ঞাপন', sub: 'সামাজিক মাধ্যম', at: U(9)},
    {icon: 'search', label: 'খোঁজ', sub: 'সার্চ ইঞ্জিনে', at: W(10, 'গুগলে')},
    {icon: 'tag', label: 'অর্ডার', at: W(10, 'অর্ডার দিলেন')},
    {icon: 'wallet', label: 'পেমেন্ট', sub: 'মোবাইল ব্যাংকিং', at: W(10, 'মোবাইল ব্যাংকিংয়ে')},
    {icon: 'truck', label: 'ডেলিভারি', sub: 'দেশের অন্য প্রান্তে', at: U(11) + 0.6, hi: true},
  ];
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 - pull * 0.28}) translateY(${-pull * 120}px)`, transformOrigin: '50% 45%'}}>
        <Chain y={430} x0={150} x1={1770} labelSize={34} items={journey} />
        <Traveler pts={journey.map((_, i) => [150 + (1620 * i) / 6, 330] as [number, number])} ts={journey.map((j) => j.at)} size={42} />
      </div>
      <WorldMap at={U(12)} scale={0.55} ty={240} arcs={[{a: 'dhaka', b: 'europe', at: U(12) + 0.3}, {a: 'dhaka', b: 'namerica', at: U(12) + 0.5, bend: -0.3}]} nodes={[{k: 'dhaka', at: U(12), label: false, color: C.red}, {k: 'europe', at: U(12) + 1.2, label: false}, {k: 'namerica', at: U(12) + 1.4, label: false}]} />
      <Abs x={960} y={850} center>
        <Appear at={U(12) + 0.3}><Kicker size={34} color={C.paper}>কখনো অন্য কোনো মহাদেশেও</Kicker></Appear>
      </Abs>
      <Recon at={U(7)} text="প্রতীকী উদাহরণ" />
    </>
  );
};

const H6: React.FC = () => {
  const t = useT();
  const words = [
    {w: 'পণ্য', x: 560, y: 330, ic: 'box'}, {w: 'প্রযুক্তি', x: 1360, y: 320, ic: 'chip'}, {w: 'টাকা', x: 470, y: 690, ic: 'money'}, {w: 'তথ্য', x: 1450, y: 680, ic: 'info'}, {w: 'মানুষ', x: 960, y: 800, ic: 'people'},
  ];
  const ats = [W(14, 'পণ্য'), W(14, 'প্রযুক্তি'), W(14, 'টাকা'), W(14, 'তথ্য'), W(14, 'অনেক মানুষের')];
  // deterministic web points
  const pts = Array.from({length: 46}, (_, i) => ({x: 960 + Math.cos(i * 2.4) * (180 + (i * 37) % 420), y: 530 + Math.sin(i * 2.4) * (110 + (i * 53) % 250)}));
  const web = prog(t, W(14, 'একটা জাল'), 1.4, E.inOut);
  return (
    <>
      <Abs x={960} y={130} center>
        <Appear at={U(13)}><Headline size={64}>এখানে কোনো একটা <span style={{color: C.red}}>দোকান নেই</span></Headline></Appear>
      </Abs>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {pts.map((a, i) => pts.slice(i + 1, i + 4).map((b, j) => <line key={i + '-' + j} x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * web} y2={a.y + (b.y - a.y) * web} stroke="rgba(236,230,218,0.22)" strokeWidth={1.2} />))}
        {pts.map((a, i) => <circle key={i} cx={a.x} cy={a.y} r={4 * web} fill={i % 7 === 0 ? C.red : C.paper} opacity={0.8} />)}
        {words.map((w, i) => <line key={'l' + i} x1={960} y1={530} x2={960 + (w.x - 960) * prog(t, ats[i], 0.6)} y2={530 + (w.y - 530) * prog(t, ats[i], 0.6)} stroke={C.red} strokeWidth={2.5} />)}
      </svg>
      {/* blueprint #6: light travels along each route once its node is named */}
      <Pulses segs={words.map((w, i) => ({x1: 960, y1: 530, x2: w.x, y2: w.y, at: ats[i]}))} />
      {words.map((w, i) => (
        <Abs key={i} x={w.x} y={w.y} center>
          <Appear at={ats[i]}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(12,13,15,0.8)', padding: '10px 22px', border: `1px solid ${C.lineDim}`}}>
              <Icon name={w.ic} at={ats[i]} size={50} />
              <Headline size={46}>{w.w}</Headline>
            </div>
          </Appear>
        </Abs>
      ))}
    </>
  );
};

const H7: React.FC = () => {
  const t = useT();
  return (
    <>
      <Abs x={160} y={200} w={760}>
        <Appear at={U(15)}><Kicker size={34}>আমরা একে বলি</Kicker><Headline serif size={100}>অনলাইন শপিং</Headline></Appear>
        <Appear at={W(16, 'তার হিসাব')} style={{marginTop: 40}}>
          <Headline size={50} color={C.paperDim}>পেছনের অর্থনীতির হিসাব</Headline>
          <Headline size={50} color={C.red}>বেশিরভাগ সময় কোথাও লেখা থাকে না</Headline>
        </Appear>
      </Abs>
    </>
  );
};

const H8: React.FC = () => (
  <>
    <Abs x={170} y={150}>
      <Appear at={U(17)}><Kicker size={34} color={C.red}>এই ভিডিওতে তিনটা প্রশ্ন</Kicker></Appear>
    </Abs>
    <List x={170} y={300} size={58} gap={46} mark="box" items={[
      {text: 'বাংলাদেশের ডিজিটাল বাণিজ্য কত বড়?', at: U(18)},
      {text: 'এটা অর্থনীতিকে কীভাবে বদলাচ্ছে?', at: U(19)},
      {text: 'বিশ্ববাজারে প্রতিযোগিতার জন্য আমরা কতটা প্রস্তুত?', at: U(20), red: true},
    ]} />
  </>
);

// ---------- 1 ----------
const S1a: React.FC = () => <SectionCard num="১" title="দোকান থেকে ডিজিটাল বাজার" at={U(21)} />;

const S1b: React.FC = () => {
  const t = useT();
  const walk = prog(t, U(23), 2.0, E.inOut);
  return (
    <>
      <Recon at={U(22)} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={120} y1={700} x2={1800} y2={700} stroke={C.lineDim} strokeWidth={2} />
      </svg>
      {[{x: 1200, at: W(22, 'দোকান')}, {x: 1440, at: W(22, 'শোরুম')}, {x: 1680, at: W(22, 'বাজারের')}].map((s, i) => (
        <Abs key={i} x={s.x} y={560} center><Icon name={i === 2 ? 'pallet' : 'shop'} at={s.at} size={190} color={i === 0 ? C.paper : C.paperDim} /></Abs>
      ))}
      <Abs x={260 + walk * 760} y={590} center><Appear at={U(23)}><Icon name="person" at={U(23)} size={150} color={C.red} /></Appear></Abs>
      <Abs x={160} y={130} w={1000}>
        <Appear at={U(22)}><Headline size={62}>একসময় ব্যবসা মানে ছিল <span style={{color: C.red}}>একটা জায়গা</span></Headline></Appear>
        <Appear at={U(23)}><Kicker size={34} style={{marginTop: 12}}>ক্রেতাকে যেতে হতো বিক্রেতার কাছে</Kicker></Appear>
      </Abs>
      <Abs x={160} y={790} w={1600}>
        <Appear at={U(24)}><div style={{display: 'flex', gap: 60, alignItems: 'center'}}><Kicker size={34} color={C.paper}>ব্যবসা বাড়াতে লাগত:</Kicker><Headline size={44}>নতুন দোকান</Headline><Headline size={44} color={C.red}>বড় পুঁজি</Headline></div></Appear>
      </Abs>
    </>
  );
};

const S1c: React.FC = () => {
  const t = useT();
  // blueprint #7: a shop shutter rolls up and the storefront behind it is a phone
  const up = prog(t, W(25, 'বদলে দিয়েছে') - 0.3, 0.9, E.inOut);
  const gone = prog(t, U(26) - 0.2, 0.5);
  return (
  <>
    <div style={{position: 'absolute', left: 760, top: 250, width: 400, height: 520, opacity: 1 - gone, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 90, top: 30, width: 220, height: 460, borderRadius: 30, border: '8px solid #2a2c30', background: '#121417', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18}}>
        <Icon name="shop" at={W(25, 'বদলে দিয়েছে')} size={90} color={C.red} />
        <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 30, color: C.paper}}>ডিজিটাল দোকান</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 520 * (1 - up), background: 'repeating-linear-gradient(180deg,#6b6e73 0 18px,#4a4d52 18px 22px)', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} />
    </div>
    <Abs x={960} y={850} center><div style={{opacity: (1 - gone) * prog(t, U(25), 0.4), fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.paper, whiteSpace: 'nowrap'}}>দোকান <span style={{color: C.red}}>→</span> ডিজিটাল দোকান</div></Abs>
    <Abs x={960} y={130} center>
      <Appear at={U(25)}><Headline serif size={70}>ইন্টারনেট এই হিসাব <span style={{color: C.red}}>বদলে দিয়েছে</span></Headline></Appear>
    </Abs>
    <Chain y={520} x0={300} x1={1620} items={[
      {icon: 'laptop', label: 'ফেসবুক', sub: 'দোকান', at: W(26, 'ফেসবুকে')},
      {icon: 'doc', label: 'নিজের ওয়েবসাইট', sub: 'পণ্যের বিস্তারিত', at: W(27, 'নিজের ওয়েবসাইটে')},
      {icon: 'play', label: 'ইউটিউব', sub: 'ভিডিও', at: W(27, 'ইউটিউবে')},
      {icon: 'megaphone', label: 'ইনস্টাগ্রাম', sub: 'বিজ্ঞাপন', at: W(27, 'ইনস্টাগ্রামে')},
    ]} />
    <Abs x={960} y={820} center><Appear at={U(26)}><Kicker size={26}>প্ল্যাটফর্মের নাম শুধু উদাহরণ; লোগো বা আসল স্ক্রিন ব্যবহার করা হয়নি</Kicker></Appear></Abs>
  </>
  );
};

const S1d: React.FC = () => {
  const t = useT();
  const steps = [
    {x: 300, y: 620, ic: 'play', l: 'ভিডিও দেখলেন', at: W(28, 'ভিডিও')},
    {x: 760, y: 380, ic: 'search', l: 'গুগলে খুঁজলেন', at: W(29, 'গুগলে')},
    {x: 1200, y: 620, ic: 'doc', l: 'ওয়েবসাইটে দাম মেলালেন', at: W(29, 'ওয়েবসাইটে')},
    {x: 1620, y: 380, ic: 'tag', l: 'অর্ডার দিলেন', at: W(29, 'অর্ডার দিলেন'), hi: true},
  ];
  // blueprint #8: দেখা → খোঁজা → দাম মেলানো → অর্ডার, then the four steps collapse into one order card
  const col = prog(t, U(30) - 0.1, 0.9, E.inOut);
  const tags = ['দেখা', 'খোঁজা', 'দাম মেলানো', 'অর্ডার'];
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 1 - col}}>
        {steps.slice(1).map((s, i) => {
          const a = steps[i];
          const p = prog(t, s.at - 0.5, 0.6, E.inOut);
          return <line key={i} x1={a.x} y1={a.y} x2={a.x + (s.x - a.x) * p} y2={a.y + (s.y - a.y) * p} stroke={C.red} strokeWidth={3} strokeDasharray="12 8" />;
        })}
      </svg>
      {steps.map((s, i) => (
        <Abs key={i} x={s.x + (960 - s.x) * col} y={s.y + (520 - s.y) * col} center>
          <div style={{opacity: s.hi ? 1 : 1 - col, transform: `scale(${s.hi ? 1 + col * 0.25 : 1 - col * 0.4})`}}>
          <Appear at={s.at}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, background: 'rgba(12,13,15,0.8)', padding: 24, border: `1px solid ${s.hi ? C.red : C.lineDim}`}}>
              <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 22, color: C.red, letterSpacing: '0.04em'}}>{bn(i + 1)} · {tags[i]}</div>
              <Icon name={s.ic} at={s.at} size={80} color={s.hi ? C.red : C.paper} />
              <Kicker size={30} color={C.paper}>{s.hi && col > 0.5 ? 'একটা অর্ডার · চার ধাপ' : s.l}</Kicker>
            </div>
          </Appear>
          </div>
        </Abs>
      ))}
      <Abs x={960} y={850} center>
        <Appear at={U(30)}><Headline size={50}>শুরু এক প্ল্যাটফর্মে, <span style={{color: C.red}}>শেষ আরেকটায়</span></Headline></Appear>
      </Abs>
    </>
  );
};

const S1e: React.FC = () => (
  <>
    <WorldMap at={U(31) - 0.4} glowAll={1} nodes={['china', 'india', 'europe', 'namerica', 'mideast', 'tokyo', 'sao', 'lagos', 'sydney', 'london', 'la', 'singapore', 'jo', 'moscow', 'mexico', 'seoul', 'istanbul', 'dhaka'].map((k, i) => ({k, at: U(31) + i * 0.06, label: false, color: k === 'dhaka' ? C.red : C.paper}))} />
    <Abs x={960} y={880} center><Appear at={U(31)}><Headline size={58}>এই পরিবর্তন <span style={{color: C.red}}>সারা পৃথিবীতেই</span></Headline></Appear></Abs>
  </>
);

const S1f: React.FC = () => {
  const t = useT();
  const b1 = prog(t, W(32, 'প্রায় ১৭'), 1.2);
  const b2 = prog(t, W(33, 'প্রায় ২৭'), 1.4);
  const base = 760, k = 17;
  const split = prog(t, U(34), 1.0, E.inOut);
  return (
    <>
      <Abs x={140} y={110} w={900}>
        <Appear at={U(32)}><Kicker color={C.red} size={30}>আঙ্কটাড · ডিজিটাল ইকোনমি রিপোর্ট ২০২৪</Kicker><Headline size={56}>৪৩টি দেশের ব্যবসা-প্রতিষ্ঠানের অনলাইন বিক্রি</Headline><Kicker size={28}>পণ্য ও সেবা · ট্রিলিয়ন মার্কিন ডলার</Kicker></Appear>
      </Abs>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={1100} y1={base} x2={1780} y2={base} stroke={C.line} strokeWidth={2} />
        <rect x={1180} y={base - 17 * k * b1} width={180} height={17 * k * b1} fill={C.paperDim} />
        <rect x={1500} y={base - 27 * k * b2} width={180} height={27 * k * b2} fill={C.red} />
        {split > 0 && <rect x={1500} y={base - 27 * k * b2} width={180 * split} height={27 * k * b2 * 0.8} fill="url(#hatch)" opacity={0.9} />}
        <defs><pattern id="hatch" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={14} height={14} fill="rgba(12,13,15,0.0)" /><line x1={0} y1={0} x2={0} y2={14} stroke="rgba(12,13,15,0.55)" strokeWidth={6} /></pattern></defs>
      </svg>
      <Abs x={1270} y={base + 20} center><Kicker size={34} color={C.paper}>২০১৬</Kicker></Abs>
      <Abs x={1590} y={base + 20} center><Kicker size={34} color={C.paper}>২০২২</Kicker></Abs>
      <Abs x={1270} y={base - 17 * k * b1 - 60} center><div style={{opacity: b1}}><Headline size={56}>~<Count at={W(32, 'প্রায় ১৭')} to={17} dur={1.2} /></Headline></div></Abs>
      <Abs x={1590} y={base - 27 * k * b2 - 60} center><div style={{opacity: b2}}><Headline size={56} color={C.red}>~<Count at={W(33, 'প্রায় ২৭')} from={17} to={27} dur={1.4} /></Headline></div></Abs>
      <Abs x={140} y={560} w={820}>
        <Appear at={U(34)}>
          <div style={{display: 'flex', gap: 18, alignItems: 'center'}}><div style={{width: 40, height: 40, background: 'repeating-linear-gradient(45deg,#d7262e 0 6px,#5a1216 6px 12px)'}} /><Headline size={40}>বড় অংশ: প্রতিষ্ঠান ↔ প্রতিষ্ঠান কেনাবেচা</Headline></div>
          <Kicker size={26} style={{marginTop: 8}}>হ্যাচ করা অংশ শুধু ধারণা দেখাতে; সঠিক অনুপাত নয়</Kicker>
        </Appear>
      </Abs>
      {/* blueprint #9: 43 small country markers show the survey's scope */}
      <DotGrid x={160} y={420} n={43} cols={15} at={W(32, '৪৩টি') - 0.2} gap={30} color={C.paperDim} />
      <Abs x={630} y={410}><div style={{opacity: prog(t, W(32, '৪৩টি'), 0.5), fontFamily: F.sans, fontWeight: 700, fontSize: 26, color: C.paper}}>৪৩টি দেশের তথ্য</div></Abs>
      <Source at={U(32) + 0.5}>সূত্র: UNCTAD, Digital Economy Report 2024; Business e-commerce sales and the role of online platforms</Source>
    </>
  );
};

const S1g: React.FC = () => (
  <>
    <WorldMap at={U(35) - 0.5} nodes={[{k: 'dhaka', at: U(35), label: false}, {k: 'china', at: U(35), label: false}, {k: 'europe', at: U(35), label: false}, {k: 'namerica', at: U(35), label: false}, {k: 'mideast', at: U(35), label: false}, {k: 'sao', at: U(35), label: false}, {k: 'tokyo', at: U(35), label: false}, {k: 'sydney', at: U(35), label: false}]}
      arcs={[{a: 'china', b: 'europe', at: U(35)}, {a: 'namerica', b: 'europe', at: U(35) + 0.3, bend: 0.2}, {a: 'tokyo', b: 'namerica', at: U(35) + 0.5, bend: 0.15}, {a: 'china', b: 'sydney', at: U(35) + 0.7}, {a: 'dhaka', b: 'mideast', at: U(35) + 0.9}, {a: 'namerica', b: 'sao', at: U(35) + 1.1}]} scale={0.92} ty={-40} />
    <Abs x={140} y={700} w={1260}>
      <Appear at={U(36)}>
        {/* blueprint #10: the figure is a map legend with a dotted outline, not a floating claim */}
        <div style={{border: `2px dashed ${C.line}`, padding: '18px 28px', background: 'rgba(12,13,15,0.72)'}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 22, color: C.paperDim, letterSpacing: '0.08em'}}>মানচিত্রের সূচক · LEGEND</div>
          <Kicker color={C.red} size={30}>২০২১ · আঙ্কটাডের অনুমান</Kicker>
          <Headline size={54}>অনলাইন অর্ডারে সীমান্ত পেরোনো রপ্তানি: প্রায় <span style={{color: C.red}}>২.৫ ট্রিলিয়ন ডলার</span></Headline>
          <div style={{fontFamily: F.sans, fontWeight: 500, fontSize: 22, color: C.paperDim, marginTop: 6}}>রেখাগুলো প্রতীকী; কোনো রুটের মাপা বাণিজ্য নয়</div>
        </div>
      </Appear>
    </Abs>
    <Stamp at={U(37)} text="পরীক্ষামূলক হিসাব" x={1560} y={760} />
    <Source at={U(36) + 0.4}>সূত্র: UNCTAD (পরীক্ষামূলক অনুমান, ২০২১); চূড়ান্ত বৈশ্বিক মোট নয়</Source>
  </>
);

const S1h: React.FC = () => (
  <>
    <Abs x={160} y={150}><Appear at={U(38)}><Headline size={58}>শুধু <span style={{color: C.red}}>কোথায় তৈরি</span>, সেটা দেখলে চলে না</Headline></Appear></Abs>
    <List x={220} y={360} size={54} gap={40} mark="icon" items={[
      {icon: 'search', text: 'কোথায় দেখা যাচ্ছে', at: W(39, 'কোথায় দেখা যাচ্ছে')},
      {icon: 'person', text: 'কে কিনছে', at: W(39, 'কে কিনছে')},
      {icon: 'truck', text: 'কীভাবে পৌঁছাচ্ছে', at: W(39, 'কীভাবে পৌঁছাচ্ছে')},
    ]} />
    <Abs x={1300} y={420}><Appear at={W(39, 'সমান জরুরি')}><Headline size={64} color={C.red}>সমান জরুরি</Headline></Appear></Abs>
  </>
);

// ---------- 2 ----------
const S2a: React.FC = () => <SectionCard num="২" title="ফেসবুক পেজ থেকে ব্যবসা" at={U(40)} />;

const S2b: React.FC = () => {
  const t = useT();
  return (
    <>
      <Abs x={140} y={130} w={900}>
        <Appear at={U(41)}><Headline size={58}>অনলাইন ব্যবসার বড় অংশ চলে <span style={{color: C.red}}>ফেসবুকে</span></Headline></Appear>
      </Abs>
      <List x={160} y={360} size={46} gap={26} items={[
        {text: 'ওয়েবসাইট নেই', at: W(42, 'কোনো ওয়েবসাইট'), strike: W(42, 'কোনো ওয়েবসাইট') + 0.4},
        {text: 'অ্যাপ নেই', at: W(42, 'কোনো অ্যাপ'), strike: W(42, 'কোনো অ্যাপ') + 0.4},
      ]} />
      <List x={160} y={560} size={44} gap={22} mark="icon" items={[
        {icon: 'camera', text: 'পণ্যের ছবি', at: W(43, 'পণ্যের ছবি')},
        {icon: 'live', text: 'লাইভে পণ্য দেখানো', at: W(43, 'লাইভে')},
        {icon: 'chat', text: 'অর্ডার আসে ইনবক্সে', at: W(43, 'অর্ডার আসে'), red: true},
      ]} />
      <Phone x={1260} y={150} at={U(41) + 0.3}>
        <div style={{height: 180, background: 'linear-gradient(135deg,#3a3f46,#22262b)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="box" at={U(41) + 0.8} size={90} color={C.paperDim} /></div>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 26, color: C.paper, marginTop: 14}}>পণ্যের পেজ</div>
        {[0, 1, 2].map((i) => <div key={i} style={{height: 90, marginTop: 14, borderRadius: 10, background: '#1e2226', opacity: prog(t, W(43, 'পণ্যের ছবি') + i * 0.2, 0.5)}} />)}
        <div style={{position: 'absolute', bottom: 10, left: 0, right: 0, display: 'flex', alignItems: 'center', gap: 10, opacity: prog(t, W(43, 'লাইভে'), 0.4)}}><div style={{width: 14, height: 14, borderRadius: 7, background: C.red}} /><span style={{fontFamily: F.sans, fontWeight: 700, color: C.red, fontSize: 24}}>লাইভ</span></div>
      </Phone>
      <Recon at={U(41) + 0.5} text="প্রতীকী পুনর্নির্মাণ · কোনো আসল পেজ নয়" />
    </>
  );
};

const S2c: React.FC = () => (
  <>
    <Phone x={170} y={150} at={U(44) - 0.3}>
      <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 22, color: C.paperDim, marginBottom: 18}}>কমেন্ট</div>
      <Bubble at={U(44) + 0.2}>দাম কত?</Bubble>
      <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 22, color: C.paperDim, margin: '26px 0 18px'}}>ইনবক্স</div>
      <Bubble at={U(45)} side="r">দাম পাঠানো হলো</Bubble>
      <Bubble at={W(46, 'ঠিকানা নেওয়া')}>ঠিকানা: ······</Bubble>
    </Phone>
    <Chain y={460} x0={760} x1={1720} items={[
      {icon: 'box', label: 'পার্সেল', at: W(46, 'কুরিয়ারে পার্সেল') - 0.2},
      {icon: 'truck', label: 'কুরিয়ার', at: W(46, 'কুরিয়ারে পার্সেল') + 0.4},
      {icon: 'hand', label: 'হাতে হাতে টাকা', sub: 'ডেলিভারির সময়', at: W(46, 'হাতে হাতে'), hi: true},
    ]} />
    <Recon at={U(44)} text="প্রতীকী পুনর্নির্মাণ · কোনো আসল কথোপকথন নয়" />
    {/* blueprint #11: পেজ | লাইভ | ইনবক্স | কুরিয়ার | COD */}
    <Abs x={1240} y={760} center>
      <Appear at={W(46, 'হাতে হাতে') + 0.3}>
        <div style={{display: 'flex', gap: 0, fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.paper, whiteSpace: 'nowrap', background: 'rgba(12,13,15,0.75)', border: `1px solid ${C.lineDim}`}}>
          {['পেজ', 'লাইভ', 'ইনবক্স', 'কুরিয়ার', 'COD'].map((w, i) => <div key={i} style={{padding: '10px 24px', borderLeft: i ? `1px solid ${C.lineDim}` : undefined, color: i === 4 ? C.red : C.paper}}>{w}</div>)}
        </div>
      </Appear>
    </Abs>
  </>
);

const S2d: React.FC = () => {
  const t = useT();
  return (
    <>
      <Abs x={140} y={170} w={1100}>
        <Appear at={U(47)}>
          <Kicker size={32} color={C.red}>এখনো প্রধান পদ্ধতি</Kicker>
          <Headline serif size={110}>ক্যাশ অন ডেলিভারি</Headline>
          <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 30, color: C.paperDim, letterSpacing: '0.06em'}}>Cash on Delivery · পণ্য হাতে পেয়ে টাকা</div>
        </Appear>
      </Abs>
      {/* blueprint #12: COD lands as a parcel stamp; payment status flips from pending to paid; no percentage */}
      <Abs x={1560} y={300} center>
        <div style={{width: 300, height: 220, background: 'linear-gradient(160deg,#b08a5a,#8a6a43)', boxShadow: '0 30px 60px rgba(0,0,0,0.55)', opacity: prog(t, U(47), 0.6), transform: `rotate(3deg) translateY(${(1 - prog(t, U(47), 0.6)) * 40}px)`}}>
          <div style={{position: 'absolute', left: 130, top: 0, width: 40, height: 220, background: 'rgba(230,220,190,0.35)'}} />
        </div>
      </Abs>
      <Stamp at={W(47, 'প্রধান পদ্ধতি')} text="COD" x={1560} y={300} rot={-10} size={64} />
      <StatusFlip x={1380} y={470} at={U(47) + 0.6} flip={W(48, 'হাতে না পেয়ে') + 0.4} a="পেমেন্ট: বাকি" b="পণ্য হাতে · টাকা পরিশোধ" />
      <Abs x={140} y={520}>
        <Appear at={W(48, 'কার্ড')}>
          <div style={{display: 'flex', gap: 60}}>
            {[['card', 'কার্ড'], ['wallet', 'মোবাইল ব্যাংকিং']].map(([ic, l], i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16}}><Icon name={ic} at={W(48, 'কার্ড') + i * 0.2} size={70} /><Headline size={44}>{l}</Headline><Headline size={44} color={C.red}>↑</Headline></div>
            ))}
          </div>
        </Appear>
        <Appear at={W(48, 'কিন্তু অনেক')} style={{marginTop: 50}}>
          <Headline size={46} color={C.paperDim}>অনেক ক্রেতা পণ্য হাতে না পেয়ে টাকা দিতে চান না</Headline>
        </Appear>
      </Abs>
      <Source at={U(47) + 0.5}>সূত্র: ই-ক্যাব প্রশাসক, দ্য ডেইলি স্টারে প্রকাশিত</Source>
    </>
  );
};

const Dots: React.FC<{n: number; at: number; cols: number; x: number; y: number; color: string; hollow?: boolean; dur?: number}> = ({n, at, cols, x, y, color, hollow, dur = 1.6}) => {
  const t = useT();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const p = prog(t, at + (i / n) * dur, 0.3);
        const cx = x + (i % cols) * 22, cy = y + Math.floor(i / cols) * 22;
        return <circle key={i} cx={cx} cy={cy} r={7 * p} fill={hollow ? 'none' : color} stroke={color} strokeWidth={hollow ? 2 : 0} />;
      })}
    </svg>
  );
};

const S2e: React.FC = () => (
  <>
    <Abs x={140} y={110}><Appear at={U(49)}><Headline size={60}>কত মানুষ এর সঙ্গে জড়িত?</Headline></Appear></Abs>
    <Dots n={350} at={W(50, 'সাড়ে ৩ লাখ')} cols={25} x={160} y={330} color={C.red} />
    <Dots n={200} at={W(51, '২ লাখ')} cols={25} x={1000} y={330} color={C.paper} hollow />
    {/* blueprint #13: two separate counters, each with its own e-CAB tag */}
    <Abs x={160} y={640} w={760}><Appear at={W(50, 'সাড়ে ৩ লাখ')}><Headline size={64} color={C.red}>~<Count at={W(50, 'সাড়ে ৩ লাখ')} to={3.5} dec={1} dur={1.4} /> লাখ <span style={{color: C.paper, fontSize: 44}}>সরাসরি</span></Headline><Kicker size={30} color={C.paper}>সরাসরি ই-কমার্স ব্যবসায় যুক্ত</Kicker><div style={{display: 'inline-block', marginTop: 8, fontFamily: F.sans, fontWeight: 700, fontSize: 20, color: C.paperDim, border: `1px solid ${C.lineDim}`, padding: '3px 10px'}}>সূত্র: ই-ক্যাব</div></Appear></Abs>
    <Abs x={1000} y={640} w={760}><Appear at={W(51, '২ লাখ')}><Headline size={64}>~<Count at={W(51, '২ লাখ')} to={2} dur={1.0} group={false} /> লাখ <span style={{color: C.paperDim, fontSize: 44}}>খণ্ডকালীন</span></Headline><Kicker size={30} color={C.paper}>অনেকে ঘরে বসে ব্যবসা চালান</Kicker><div style={{display: 'inline-block', marginTop: 8, fontFamily: F.sans, fontWeight: 700, fontSize: 20, color: C.paperDim, border: `1px solid ${C.lineDim}`, padding: '3px 10px'}}>সূত্র: ই-ক্যাব · জাতীয় শুমারি নয়</div></Appear></Abs>
    <Abs x={1420} y={130}><Appear at={U(50)}><Kicker size={24}>প্রতিটি বিন্দু = ১,০০০ জন</Kicker></Appear></Abs>
    <Source at={U(50)}>সূত্র: ই-ক্যাবের হিসাব, ফিন্যান্সিয়াল এক্সপ্রেসে প্রকাশিত (আনুমানিক)</Source>
  </>
);

const S2f: React.FC = () => {
  const t = useT();
  const curtain = prog(t, W(54, 'পর্দার আড়ালের'), 1.2, E.inOut);
  return (
    <>
      {/* blueprint #14: labels become rows of an invisible register; the rows stay blank, nothing is counted */}
      <Ledger x={1000} y={120} w={820} rows={14} at={U(52) + 0.2} a={0.55} />
      <Abs x={140} y={130}><Appear at={U(52)}><Headline size={54}>বেশিরভাগ ব্যবসা <span style={{color: C.red}}>কোথাও নিবন্ধিত নয়</span></Headline></Appear></Abs>
      <div style={{position: 'absolute', left: 140, top: 300, display: 'flex', gap: 60}}>
        {[['কত পেজ', W(53, 'কত পেজ')], ['কত অর্ডার', W(53, 'কত অর্ডার')], ['কত টাকা', W(53, 'কত টাকা')]].map(([l, a], i) => (
          <Card key={i} at={a as number} w={420} tilt={i - 1} dark>
            <Kicker size={34} color={C.paper}>{l}</Kicker>
            <Headline size={120} color={C.red}>?</Headline>
          </Card>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1080 * curtain * 0.42, background: 'linear-gradient(180deg, rgba(5,5,6,0.0), rgba(5,5,6,0.95) 30%)'}} />
      <Abs x={960} y={790} center>
        <Appear at={W(54, 'পর্দার আড়ালের')}><Headline serif size={88}>পর্দার আড়ালের অর্থনীতি</Headline></Appear>
      </Abs>
    </>
  );
};

// ---------- 3 ----------
const S3a: React.FC = () => <SectionCard num="৩" title="একটি অর্ডারের পেছনের অর্থনীতি" at={U(55)} />;

const S3b: React.FC = () => (
  <>
    <Abs x={1560} y={520} center>
      <Card at={U(56)} w={300} dark>
        <Icon name="tag" at={U(56)} size={90} color={C.red} />
        <Headline size={46}>একটা অর্ডার</Headline>
        <Kicker size={26}>= একটা বিক্রি?</Kicker>
      </Card>
    </Abs>
    <Abs x={140} y={150} w={1100}>
      <Appear at={U(57)}><Kicker size={32} color={C.red}>অর্থনীতির চোখে</Kicker><Headline size={60}>অনেক লম্বা প্রক্রিয়ার শেষ ধাপ</Headline></Appear>
      <Appear at={U(57) + 1.2} style={{marginTop: 30}}><Headline size={46} color={C.paperDim}>একটি অর্ডার = <span style={{color: C.red}}>বহু ধাপ</span></Headline></Appear>
    </Abs>
  </>
);

const S3c: React.FC = () => {
  const t = useT();
  const cx = 1180, cy = 560;
  const src = [
    {l: 'স্থানীয় কারখানা', ic: 'factory', x: 520, y: 300, at: W(59, 'স্থানীয় কারখানা')},
    {l: 'পাইকারি বাজার', ic: 'pallet', x: 470, y: 600, at: W(59, 'পাইকারি বাজার')},
    {l: 'বিদেশি সরবরাহকারী', ic: 'ship', x: 560, y: 880, at: W(59, 'বিদেশি সরবরাহকারীর')},
  ];
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {src.map((s, i) => { const p = prog(t, s.at, 0.8, E.inOut); return <line key={i} x1={s.x + 120} y1={s.y - 30} x2={s.x + 120 + (cx - s.x - 220) * p} y2={s.y - 30 + (cy - s.y + 30) * p} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />; })}
      </svg>
      <Abs x={cx} y={cy - 60}>
        <Appear at={U(58)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Icon name="person" at={U(58)} size={130} color={C.red} /><div><Headline size={50}>ঢাকার একজন উদ্যোক্তা</Headline><Kicker size={30}>অনলাইনে পোশাক বিক্রি করেন</Kicker></div></div>
        </Appear>
      </Abs>
      <Abs x={140} y={110}><Appear at={U(59)}><Kicker size={32} color={C.red}>প্রথম ধাপ: কাপড় বা তৈরি পোশাক জোগাড়</Kicker></Appear></Abs>
      {src.map((s, i) => (
        <Abs key={i} x={s.x - 260} y={s.y - 80}>
          <Appear at={s.at}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Icon name={s.ic} at={s.at} size={84} /><Headline size={38}>{s.l}</Headline></div></Appear>
        </Abs>
      ))}
      <Recon at={U(58)} text="প্রতীকী উদাহরণ" />
      {/* blueprint #15: an order ticket anchors the sourcing sequence; red pencil circles the item */}
      <Abs x={1240} y={720}>
        <div style={{width: 420, background: '#ece6da', color: '#1a1a1a', padding: '18px 24px', fontFamily: F.sans, boxShadow: '0 24px 50px rgba(0,0,0,0.55)', transform: `rotate(2deg) translateY(${(1 - prog(t, U(59), 0.7)) * 40}px)`, opacity: prog(t, U(59), 0.7), position: 'relative'}}>
          <div style={{fontWeight: 800, fontSize: 24, borderBottom: '2px dashed #666', paddingBottom: 8}}>অর্ডার স্লিপ · উদাহরণ</div>
          <div style={{fontWeight: 600, fontSize: 26, marginTop: 10}}>পণ্য: পোশাক</div>
          <div style={{fontWeight: 600, fontSize: 26}}>কাপড়ের উৎস: ?</div>
          <svg width={420} height={140} style={{position: 'absolute', left: 0, top: 30, overflow: 'visible'}}>
            <ellipse cx={130} cy={58} rx={110} ry={26} pathLength={1} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray={1} strokeDashoffset={1 - prog(t, U(59) + 0.8, 0.7, E.inOut)} transform="rotate(-3 130 58)" />
          </svg>
        </div>
      </Abs>
    </>
  );
};

const S3d: React.FC = () => (
  <>
    <Abs x={140} y={120}><Appear at={U(60)}><Kicker size={32} color={C.red}>অর্ডারের আগে</Kicker></Appear></Abs>
    <Chain y={420} x0={180} x1={1740} labelSize={28} items={[
      {icon: 'check', label: 'মান যাচাই', at: W(60, 'মান যাচাই')},
      {icon: 'camera', label: 'ছবি তোলা', at: W(60, 'ছবি তোলা')},
      {icon: 'video', label: 'ভিডিও বানানো', at: W(60, 'ভিডিও')},
      {icon: 'doc', label: 'বিবরণ লেখা', at: W(60, 'বিবরণ')},
      {icon: 'tag', label: 'দাম ঠিক করা', at: W(60, 'দাম ঠিক')},
      {icon: 'megaphone', label: 'বিজ্ঞাপন', at: W(60, 'বিজ্ঞাপন'), hi: true},
    ]} />
    {/* blueprint #16: camera-shutter frame freeze on the photo beat */}
    <Shutter at={W(60, 'ছবি তোলা')} x={180} y={600} w={760} h={360} />
  </>
);

const S3e: React.FC = () => (
  <>
    <Abs x={140} y={120}><Appear at={U(61)}><Kicker size={32} color={C.red}>অর্ডার এলে আরেক দফা কাজ</Kicker></Appear></Abs>
    <Chain y={420} x0={200} x1={1720} labelSize={28} items={[
      {icon: 'box', label: 'প্যাকেট করা', at: W(62, 'প্যাকেট')},
      {icon: 'warehouse', label: 'গুদাম সামলানো', at: W(62, 'গুদাম')},
      {icon: 'wallet', label: 'পেমেন্ট মেলানো', at: W(62, 'পেমেন্ট')},
      {icon: 'truck', label: 'কুরিয়ার বুক', at: W(62, 'কুরিয়ার বুক')},
      {icon: 'hand', label: 'ক্রেতার হাতে', at: W(62, 'ক্রেতার হাতে'), hi: true},
    ]} />
    {/* blueprint #17: one parcel travels through the connected stations */}
    <Traveler pts={[0, 1, 2, 3, 4].map((i) => [200 + 380 * i, 318] as [number, number])} ts={['প্যাকেট', 'গুদাম', 'পেমেন্ট', 'কুরিয়ার বুক', 'ক্রেতার হাতে'].map((k) => W(62, k))} size={44} />
  </>
);

const S3f: React.FC = () => {
  const t = useT();
  const jobs = ['কারখানার শ্রমিক', 'আমদানিকারক', 'ফটোগ্রাফার', 'ডিজাইনার', 'কনটেন্ট নির্মাতা', 'ডিজিটাল মার্কেটার', 'সফটওয়্যার ডেভেলপার', 'পেমেন্ট কোম্পানি', 'গুদামকর্মী', 'ডেলিভারিম্যান'];
  const keys = ['কারখানার শ্রমিক', 'আমদানিকারক', 'ফটোগ্রাফার', 'ডিজাইনার', 'কনটেন্ট নির্মাতা', 'ডিজিটাল মার্কেটার', 'সফটওয়্যার ডেভেলপার', 'পেমেন্ট কোম্পানি', 'গুদামকর্মী', 'ডেলিভারিম্যান'];
  const cx = 960, cy = 500;
  const flow = prog(t, U(65), 2.5, E.inOut);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {jobs.map((j, i) => {
          const a = -Math.PI / 2 + (i / jobs.length) * Math.PI * 2;
          const x = cx + Math.cos(a) * 560, y = cy + Math.sin(a) * 300;
          const at = W(64, keys[i]);
          const p = prog(t, at - 0.2, 0.6, E.inOut);
          const mx = cx + Math.cos(a) * 250, my = cy + Math.sin(a) * 80;
          return (
            <g key={i}>
              <path d={`M${cx} ${cy} Q${mx} ${my} ${x} ${y}`} pathLength={1} fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray={1} strokeDashoffset={1 - p} />
              {flow > 0 && <path d={`M${cx} ${cy} Q${mx} ${my} ${x} ${y}`} pathLength={1} fill="none" stroke={C.paper} strokeWidth={5} strokeDasharray="0.04 1" strokeDashoffset={-((flow * 1.2 + i * 0.07) % 1.1)} />}
            </g>
          );
        })}
      </svg>
      {jobs.map((j, i) => {
        const a = -Math.PI / 2 + (i / jobs.length) * Math.PI * 2;
        const x = cx + Math.cos(a) * 560, y = cy + Math.sin(a) * 300;
        return <Abs key={i} x={x} y={y} center><Appear at={W(64, keys[i])} y={12}><div style={{background: 'rgba(12,13,15,0.85)', border: `1px solid ${C.lineDim}`, padding: '8px 18px', fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.paper, whiteSpace: 'nowrap'}}>{j}</div></Appear></Abs>;
      })}
      <Abs x={cx} y={cy} center><Appear at={U(63)}><div style={{background: C.red, padding: '16px 30px', fontFamily: F.sans, fontWeight: 800, fontSize: 40, color: C.paper}}>একটা অর্ডার</div></Appear></Abs>
      <Abs x={960} y={880} center><Appear at={U(65)}><Headline size={44}>ছোট পেজের আয় ভাগ হয়ে যায় <span style={{color: C.red}}>অনেকগুলো খাতে</span></Headline></Appear></Abs>
      <Abs x={140} y={70}><Appear at={U(63)}><Kicker size={30} color={C.red}>একটি অর্ডারের পেছনে বহু পেশা</Kicker></Appear></Abs>
    </>
  );
};

const S3g: React.FC = () => {
  const t = useT();
  const shrink = prog(t, W(67, 'মোবাইল থেকেই'), 1.2, E.inOut);
  return (
    <>
      <Abs x={140} y={140}><Appear at={U(66)}><Headline size={58}>ছোট উদ্যোক্তার জন্য <span style={{color: C.red}}>বড় সুবিধা</span></Headline></Appear></Abs>
      <Abs x={700} y={600} center><div style={{opacity: 1 - shrink * 0.7, transform: `scale(${1 - shrink * 0.4})`}}><Icon name="shop" at={U(67)} size={300} color={C.paperDim} /><Kicker size={34} style={{textAlign: 'center'}}>শোরুম</Kicker></div></Abs>
      <Abs x={1260} y={600} center><Appear at={W(67, 'মোবাইল থেকেই')}><Icon name="phone" at={W(67, 'মোবাইল থেকেই')} size={300} color={C.red} /><Kicker size={34} color={C.paper} style={{textAlign: 'center'}}>ব্যবসার একটা অংশ মোবাইলে</Kicker></Appear></Abs>
      <Abs x={960} y={600} center><Appear at={W(67, 'মোবাইল থেকেই')}><Headline size={90} color={C.red}>→</Headline></Appear></Abs>
    </>
  );
};

const S3h: React.FC = () => {
  const t = useT();
  // blueprint #19: "বিক্রি ≠ লাভ" is the thesis; a receipt subtracts each cost from the sale.
  // No margin, cost split or profit figure is invented: the cost lines carry no amounts and the remainder stays "?".
  const costs = ['পণ্যের দাম', 'বিজ্ঞাপন', 'কর্মীর বেতন', 'প্যাকেট', 'ডেলিভারি', 'ফেরত আসা পণ্য', 'কর'];
  const keys = ['পণ্যের দাম', 'বিজ্ঞাপন', 'কর্মীর বেতন', 'প্যাকেট', 'ডেলিভারি', 'ফেরত আসা পণ্য', 'আর কর'];
  const x0 = 140, x1 = 900, y = 470, h = 90;
  const n = costs.length;
  const shrink = keys.reduce((acc, k) => acc + prog(t, W(69, k), 0.5, E.inOut), 0) / (n + 1);
  return (
    <>
      <Abs x={140} y={110}><Appear at={U(68)}><Headline size={54}>বাজারে ঢোকা সহজ, <span style={{color: C.red}}>টিকে থাকা কঠিন</span></Headline></Appear></Abs>
      <Abs x={140} y={250}><Appear at={W(69, 'বিক্রির টাকা')}><Headline serif size={96}>বিক্রি <span style={{color: C.red}}>≠</span> লাভ</Headline></Appear></Abs>
      <Abs x={x0} y={y - 46}><Appear at={W(69, 'বিক্রির টাকা')}><Kicker size={28} color={C.paper}>বিক্রির টাকা</Kicker></Appear></Abs>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <rect x={x0} y={y} width={(x1 - x0) * prog(t, W(69, 'বিক্রির টাকা'), 0.8)} height={h} fill="rgba(236,230,218,0.12)" stroke={C.line} strokeWidth={2} />
        <rect x={x0} y={y} width={(x1 - x0) * prog(t, W(69, 'বিক্রির টাকা'), 0.8) * (1 - shrink)} height={h} fill={C.paperDim} />
        <rect x={x0} y={y} width={(x1 - x0) * (1 - shrink)} height={h} fill="none" stroke={C.red} strokeWidth={prog(t, W(69, 'আসল লাভ'), 0.4) * 5} />
      </svg>
      <Abs x={x0} y={y + h + 18}><Appear at={W(69, 'আসল লাভ')}><Kicker size={26} color={C.red}>যা থাকে = আসল লাভ (কোনো সংখ্যা দেখানো হয়নি)</Kicker></Appear></Abs>
      <Receipt x={1150} y={180} at={W(69, 'বিক্রির টাকা')} head="বিক্রির টাকা" lines={costs.map((c, i) => ({l: c, at: W(69, keys[i])}))} total={{l: 'আসল লাভ', at: W(69, 'আসল লাভ')}} />
      <Abs x={140} y={760}><Appear at={U(70)}><Headline size={50}>হাজার অর্ডার ≠ লাভ</Headline></Appear></Abs>
      <Abs x={140} y={850}><Appear at={W(69, 'বিক্রির টাকা')}><Kicker size={24}>প্রতিটি খরচ সমান ধাপে দেখানো; প্রকৃত অনুপাত বা মার্জিন নয়</Kicker></Appear></Abs>
    </>
  );
};

export const SCENES1: SceneDef[] = [
  {at: 0, tone: 'black', C: H1},
  {at: U(2) - 0.2, bg: 'v7', C: H2},
  {at: U(4) - 0.3, bg: 'v21', C: H3},
  {at: U(6) - 0.3, bg: 'v99', tone: 'slate', C: H4},
  {at: U(7) - 0.3, bg: 'v7', C: H5},
  {at: U(13) - 0.3, bg: 'v21', C: H6},
  {at: U(15) - 0.3, bg: 'v99', C: H7},
  {at: U(17) - 0.3, bg: 'v7', tone: 'slate', C: H8},
  {at: U(21) - 0.5, bg: 'v21', C: S1a},
  {at: U(22) - 0.4, bg: 'v99', C: S1b},
  {at: U(25) - 0.3, bg: 'v7', C: S1c},
  {at: U(28) - 0.3, bg: 'v21', C: S1d},
  {at: U(31) - 0.3, bg: 'v99', tone: 'slate', C: S1e},
  {at: U(34) - 0.3, bg: 'v7', C: S1f}, // U32-U33 now on the white UNCTAD evidence board (scenes3)
  {at: U(35) - 0.3, bg: 'v21', tone: 'slate', C: S1g},
  {at: U(38) - 0.3, bg: 'v99', C: S1h},
  {at: U(40) - 0.5, bg: 'v7', C: S2a},
  {at: U(41) - 0.3, bg: 'v21', C: S2b},
  {at: U(44) - 0.3, bg: 'v99', C: S2c},
  {at: U(47) - 0.3, bg: 'v7', C: S2d},
  {at: U(49) - 0.3, bg: 'v21', tone: 'slate', C: S2e},
  {at: U(52) - 0.3, bg: 'v99', C: S2f},
  {at: U(55) - 0.5, bg: 'v7', C: S3a},
  {at: U(56) - 0.3, bg: 'v21', C: S3b},
  {at: U(58) - 0.3, bg: 'v99', C: S3c},
  {at: U(60) - 0.3, bg: 'v7', C: S3d},
  {at: U(61) - 0.3, bg: 'v21', C: S3e},
  {at: U(63) - 0.3, bg: 'v99', tone: 'slate', C: S3f},
  {at: U(66) - 0.3, bg: 'v7', C: S3g},
  {at: U(68) - 0.3, bg: 'v21', C: S3h},
];

export const SC1 = {S3f, H2, H3, H4, S1e, H5, H7, H8, S1b, S1c, S2b, S2c, S2d, S2e, S2f, S3b, S3c, S3d, S3e};

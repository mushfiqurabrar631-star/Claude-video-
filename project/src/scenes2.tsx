import React from 'react';
import {C, E, F} from './theme';
import {Abs, Appear, Card, Count, Flag, Headline, Kicker, prog, RedRule, Source, Recon, U, UE, useT, W, bn} from './lib';
import {Icon} from './icons';
import {AsiaMap, BDMap, WorldMap, BD} from './maps';
import {Chain, List, SectionCard, Stamp} from './parts';
import {GhostNode, LoopArrow, Marker, ScanLine, Traveler, WordByWord} from './blueprint';
import type {SceneDef} from './scenes1';

const ALL = ['dhaka', 'ctg', 'khulna', 'rajshahi', 'sylhet', 'rangpur', 'barishal', 'mymensingh', 'bogura', 'cumilla', 'jessore', 'dinajpur', 'coxs', 'tangail', 'noakhali', 'pabna'];

// ---------- 4 ----------
const S4a: React.FC = () => <SectionCard num="৪" title="বাজারটা কত বড়" at={U(71)} />;

const S4b: React.FC = () => (
  <>
    <Abs x={960} y={330} center><Appear at={U(73)}><Headline serif size={96} style={{whiteSpace: 'nowrap'}}>ডিজিটাল বাণিজ্য কত বড়<span style={{color: C.red}}>?</span></Headline></Appear></Abs>
    <Abs x={960} y={600} center><Appear at={U(74)}><Headline size={70} color={C.red} style={{whiteSpace: 'nowrap'}}>কেউ নিশ্চিত জানে না</Headline></Appear></Abs>
    <Abs x={960} y={480} center><Appear at={U(72)}><Kicker size={32}>শুরুর প্রশ্নে ফিরি</Kicker></Appear></Abs>
  </>
);

const S4c: React.FC = () => {
  const t = useT();
  const br = prog(t, U(77), 0.8, E.inOut);
  return (
    <>
      <div style={{position: 'absolute', left: 170, top: 170, display: 'flex', gap: 120}}>
        <Card at={U(75)} w={660} tilt={-1.5}>
          <div style={{fontSize: 26, fontWeight: 700, color: '#6a1418'}}>ই-ক্যাব ও স্ট্যাটিস্টার হিসাব · ২০২৫-২৬</div>
          <div style={{fontSize: 92, fontWeight: 800, color: '#151515', lineHeight: 1.25, marginTop: 10}}>৩–৩.৫</div>
          <div style={{fontSize: 38, fontWeight: 700}}>বিলিয়ন মার্কিন ডলার (প্রায়)</div>
          <div style={{fontSize: 22, fontWeight: 500, color: '#555', marginTop: 16}}>সূত্র: ঢাকা ট্রিবিউন · আনুমানিক বাজারের আকার</div>
        </Card>
        <Card at={U(76)} w={660} tilt={1.5}>
          <div style={{fontSize: 26, fontWeight: 700, color: '#6a1418'}}>ইকমার্স ডিবির হিসাব · ২০২৫</div>
          <div style={{fontSize: 92, fontWeight: 800, color: C.red, lineHeight: 1.25, marginTop: 10}}>~৬</div>
          <div style={{fontSize: 38, fontWeight: 700}}>বিলিয়ন মার্কিন ডলার আয় (প্রায়)</div>
          <div style={{fontSize: 22, fontWeight: 500, color: '#555', marginTop: 16}}>সূত্র: eCommerceDB, Bangladesh 2025 · ভিন্ন পদ্ধতি</div>
        </Card>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d="M500 640 V690 H1450 V640" pathLength={1} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray={1} strokeDashoffset={1 - br} />
      </svg>
      <Abs x={960} y={740} center><Appear at={U(77)}><Headline size={50} style={{whiteSpace: 'nowrap'}}>একই বাজার, এক হিসাব আরেকটার <span style={{color: C.red}}>প্রায় দ্বিগুণ</span></Headline></Appear></Abs>
      <Abs x={960} y={840} center><Appear at={U(78)}><Kicker size={32} color={C.paper}>দুটো হিসাব আলাদা পদ্ধতির; এগুলো যোগ বা গড় করা হয়নি</Kicker></Appear></Abs>
      {/* blueprint #20: the question mark remains between the two report cards */}
      <Abs x={892} y={420} center><div style={{opacity: 0.85 * prog(t, U(76) + 0.6, 0.6), fontFamily: F.display, fontWeight: 800, fontSize: 150, color: C.red, textShadow: '0 4px 30px rgba(0,0,0,0.8)'}}>?</div></Abs>
    </>
  );
};

const S4d: React.FC = () => {
  const t = useT();
  const ex = prog(t, U(81), 0.6);
  const months = ['আগ ২৫', 'সেপ্ট', 'অক্টো', 'নভে', 'ডিসে', 'জানু ২৬', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন ২৬'];
  return (
    <>
      <Abs x={140} y={130} w={1000}>
        <Appear at={U(79)}><Kicker size={32} color={C.red}>যে অংশটা খাতায় ওঠে</Kicker><Headline size={52}>ব্যাংকের হিসাবে · শুধু কার্ডে ই-কমার্স লেনদেন</Headline></Appear>
      </Abs>
      <Abs x={140} y={310}>
        <Appear at={U(80)}>
          <Kicker size={30} color={C.paper}>মাসে গড়ে প্রায়</Kicker>
          <Headline size={128} color={C.red} style={{lineHeight: 1.1}}>৳<Count at={U(80) + 0.5} to={2185} dur={2.4} /> কোটি</Headline>
          <div style={{display: 'flex', gap: 18, alignItems: 'center'}}><Kicker size={30} color={C.paper}>আগস্ট ২০২৫ থেকে জুন ২০২৬</Kicker><div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 26, color: C.paper, background: C.red, padding: '2px 14px'}}>শুধু কার্ড</div></div>
        </Appear>
      </Abs>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {months.map((m, i) => {
          const p = prog(t, U(80) + 0.4 + i * 0.12, 0.4);
          return <line key={i} x1={1400 + i * 40} y1={600} x2={1400 + i * 40} y2={600 - 200 * p} stroke="rgba(236,230,218,0.25)" strokeWidth={22} />;
        })}
        <line x1={1385} y1={400} x2={1385 + 430 * prog(t, W(80, 'মাসে গড়ে'), 1, E.inOut)} y2={400} stroke={C.red} strokeWidth={4} />
      </svg>
      <Abs x={1385} y={620}><Appear at={U(80) + 0.5}><Kicker size={22} style={{width: 440}}>১১ মাসের গড় রেখা (লাল); মাসভিত্তিক আলাদা মান এখানে দেখানো হয়নি</Kicker></Appear></Abs>
      <Abs x={140} y={700}>
        <div style={{display: 'flex', gap: 40, opacity: ex, transform: `translateY(${(1 - ex) * 20}px)`}}>
          {[['wallet', 'মোবাইল ব্যাংকিং ধরা নেই', W(81, 'মোবাইল ব্যাংকিং')], ['cash', 'ক্যাশ অন ডেলিভারিও না', W(81, 'ক্যাশ অন')]].map(([ic, l, a], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, border: `2px solid ${C.red}`, padding: '10px 22px', background: 'rgba(12,13,15,0.7)'}}>
              <Icon name={ic as string} at={a as number} size={56} color={C.red} /><Headline size={38}>{l}</Headline><Icon name="cross" at={(a as number) + 0.3} size={40} color={C.red} />
            </div>
          ))}
        </div>
      </Abs>
      <Source at={U(80)}>সূত্র: বাংলাদেশ ব্যাংক (ফিন্যান্সিয়াল এক্সপ্রেসে প্রকাশিত) · শুধু কার্ড; MFS ও COD বাদ</Source>
    </>
  );
};

const S4e: React.FC = () => (
  <>
    <BDMap at={U(82) - 0.6} scale={0.95} tx={-360} nodes={[{k: 'dinajpur', at: U(83), text: 'দূরের জেলা'}, {k: 'dhaka', at: U(83), color: C.red}, {k: 'rangpur', at: U(85), label: false}, {k: 'sylhet', at: U(85), label: false}, {k: 'khulna', at: U(85), label: false}]}
      routes={[{a: 'dhaka', b: 'dinajpur', at: W(83, 'টাকা নিতে'), bend: 0.2}, {a: 'rangpur', b: 'ctg', at: U(85) + 0.2, color: C.paper, bend: -0.2, width: 2}, {a: 'sylhet', b: 'khulna', at: U(85) + 0.4, color: C.paper, bend: 0.2, width: 2}]} />
    <Abs x={1060} y={160} w={780}>
      <Appear at={U(82)}><Headline size={56}>টাকার চলাচল <span style={{color: C.red}}>অনেক দ্রুত</span></Headline></Appear>
    </Abs>
    {/* blueprint #22: seller stays central; the district is not named or invented */}
    <Abs x={1060} y={830} w={780}><Appear at={U(83)}><Kicker size={30} color={C.paper}>জেলার বিক্রেতা <span style={{color: C.red}}>→</span> দূরের ক্রেতা</Kicker></Appear></Abs>
    <Recon at={U(83)} text="প্রতীকী রুট · কোনো নির্দিষ্ট জেলা বা বিক্রেতা নয়" />
    <List x={1060} y={340} size={38} gap={30} mark="icon" items={[
      {icon: 'wallet', text: 'দূরের বিক্রেতা, ঢাকার ক্রেতা', at: U(83)},
      {icon: 'ledger', text: 'লেনদেনের রেকর্ড থাকছে', at: U(84)},
      {icon: 'factory', text: 'ছোট উৎপাদক, এলাকার বাইরে বিক্রি', at: U(85)},
      {icon: 'home', text: 'নারী উদ্যোক্তা, ঘরে বসে ব্যবসা', at: U(86), red: true},
    ]} />
  </>
);

const S4f: React.FC = () => {
  const t = useT();
  const tilt = Math.sin(t * 0.9) * 4;
  return (
    <>
      <Abs x={140} y={140} w={1640}><Appear at={U(87)}><Headline size={54}>সুযোগ কতটা <span style={{color: C.red}}>টেকসই আয় আর কাজ</span> তৈরি করবে?</Headline></Appear></Abs>
      <Abs x={960} y={560} center><div style={{transform: `rotate(${tilt}deg)`}}><Icon name="scale" at={U(87) + 0.3} size={280} /></div></Abs>
      <Abs x={330} y={560}><Appear at={W(87, 'ভালো পণ্য')}><Headline size={46}>ভালো পণ্য বানানো</Headline></Appear></Abs>
      <Abs x={1240} y={560}><Appear at={W(87, 'সামলাতে')}><Headline size={46}>ব্যবসা সামলানো</Headline></Appear></Abs>
    </>
  );
};

// ---------- 5 ----------
const S5a: React.FC = () => <SectionCard num="৫" title="আমদানি" at={U(88)} />;

const S5b: React.FC = () => {
  const items = [['laptop', 'ইলেকট্রনিকস', 'ইলেকট্রনিকস'], ['tag', 'প্রসাধনী', 'প্রসাধনী'], ['box', 'ফ্যাশন অ্যাকসেসরিজ', 'ফ্যাশন'], ['pallet', 'কাঁচামাল', 'কাঁচামাল']];
  return (
    <>
      <Abs x={140} y={130} w={1600}><Appear at={U(89)}><Headline size={56}>অনলাইনে যা বিক্রি হয়, তার সবকিছু <span style={{color: C.red}}>দেশে তৈরি নয়</span></Headline></Appear></Abs>
      <Abs x={140} y={290}><Appear at={W(90, 'তৈরি পণ্য')}><Kicker size={32} color={C.paper}>বিদেশ থেকে আনা: তৈরি পণ্য ও</Kicker></Appear></Abs>
      <div style={{position: 'absolute', left: 140, top: 380, display: 'flex', gap: 40}}>
        {items.map(([ic, l, k], i) => (
          <Card key={i} at={W(90, k)} w={360} dark tilt={(i - 1.5) * 0.8}>
            <Icon name={ic} at={W(90, k)} size={90} color={i % 2 ? C.paper : C.red} />
            <Headline size={38} style={{marginTop: 10}}>{l}</Headline>
          </Card>
        ))}
      </div>
    </>
  );
};

const S5c: React.FC = () => (
  <>
    <AsiaMap at={U(91) - 0.5} hi={['050']} nodes={[{k: 'guangzhou', at: W(91, 'চীন'), text: 'চীন'}, {k: 'delhi', at: W(91, 'ভারতের'), text: 'ভারত', labelDx: -90, labelDy: -20}, {k: 'dhaka', at: U(91), color: C.red, text: 'বাংলাদেশ', labelDx: -170}]}
      arcs={[{a: 'guangzhou', b: 'dhaka', at: W(91, 'চীন') + 0.3, dash: true, color: C.paper}, {a: 'delhi', b: 'dhaka', at: W(91, 'ভারতের') + 0.3, dash: true, color: C.paper}]} />
    <Abs x={1150} y={760} w={700}>
      <Appear at={U(92)}><Headline size={44}>অনলাইনেই খোঁজা, দরদাম, অর্ডার</Headline><Kicker size={28}>যোগাযোগ এখন অনেক সহজ</Kicker></Appear>
      <Appear at={U(92) + 1.2} style={{marginTop: 18}}><Kicker size={30} color={C.paper}>অনলাইন খোঁজা সহজ; <span style={{color: C.red}}>আমদানি জটিল</span></Kicker></Appear>
    </Abs>
    <Recon at={U(91)} text="উদাহরণ · সব আমদানি এক বা দুই দেশ থেকে আসে না" />
  </>
);

const S5d: React.FC = () => {
  const t = useT();
  const gates = [['tag', 'শুল্ক', 'শুল্ক'], ['customs', 'কাস্টমস', 'কাস্টমস'], ['doc', 'অনুমতি', 'অনুমতি'], ['money', 'ডলারে পেমেন্ট', 'ডলারে পেমেন্ট'], ['check', 'মান যাচাই', 'মান যাচাই'], ['ship', 'জাহাজভাড়া', 'জাহাজভাড়া']];
  return (
    <>
      <Abs x={140} y={130} w={1640}><Appear at={U(93)}><Headline size={52}>খুঁজে পাওয়া আর <span style={{color: C.red}}>দেশে আনা</span> আলাদা কাজ</Headline></Appear></Abs>
      <Chain y={500} x0={190} x1={1730} labelSize={30} items={gates.map(([ic, l, k], i) => ({icon: ic, label: l, at: W(94, k), hi: i === 5}))} />
      <Abs x={960} y={790} center><Appear at={W(94, 'সবই এখনো')}><Headline size={42} color={C.paperDim} style={{whiteSpace: 'nowrap'}}>সবই এখনো আগের মতো লাগে</Headline></Appear></Abs>
      {/* blueprint #24: container scan line; no fake customs interface */}
      <ScanLine at={W(94, 'কাস্টমস')} x={0} y={300} w={1920} h={420} dur={1.8} />
    </>
  );
};

const S5e: React.FC = () => {
  const t = useT();
  const k = 7.2, base = 700;
  const e = prog(t, W(95, 'রপ্তানি'), 1.4), m = prog(t, U(96), 1.4);
  const gap = prog(t, U(99), 0.8, E.inOut);
  return (
    <>
      <Abs x={140} y={120} w={900}>
        <Appear at={U(95)}><Kicker size={30} color={C.red}>বাংলাদেশ ব্যাংক · লেনদেন ভারসাম্যের হিসাব</Kicker><Headline size={50}>২০২৫ অর্থবছর · দেশের পণ্য-বাণিজ্য</Headline></Appear>
      </Abs>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={1050} y1={base} x2={1800} y2={base} stroke={C.line} strokeWidth={2} />
        <rect x={1130} y={base - 43.97 * k * e} width={200} height={43.97 * k * e} fill={C.paperDim} />
        <rect x={1480} y={base - 64.36 * k * m} width={200} height={64.36 * k * m} fill={C.red} />
        <line x1={1330} y1={base - 43.97 * k} x2={1330 + 150 * gap} y2={base - 43.97 * k} stroke={C.paper} strokeWidth={2} strokeDasharray="8 6" opacity={gap} />
      </svg>
      <Abs x={1230} y={base + 16} center><Kicker size={34} color={C.paper}>রপ্তানি</Kicker></Abs>
      <Abs x={1580} y={base + 16} center><Kicker size={34} color={C.paper}>আমদানি</Kicker></Abs>
      <Abs x={1230} y={base - 43.97 * k * e - 56} center><div style={{opacity: e}}><Headline size={46} style={{whiteSpace: 'nowrap'}}>~<Count at={W(95, 'রপ্তানি')} to={43.97} dec={2} dur={1.4} /></Headline></div></Abs>
      <Abs x={1580} y={base - 64.36 * k * m - 56} center><div style={{opacity: m}}><Headline size={46} color={C.red} style={{whiteSpace: 'nowrap'}}>~<Count at={U(96)} to={64.36} dec={2} dur={1.4} /></Headline></div></Abs>
      <Abs x={1050} y={base + 70}><Kicker size={24}>বিলিয়ন মার্কিন ডলার</Kicker></Abs>
      <Abs x={140} y={420} w={820}>
        <Appear at={U(97)}><div style={{border: `2px solid ${C.red}`, padding: '18px 26px', background: 'rgba(12,13,15,0.6)'}}><Headline size={42}>পুরো দেশের হিসাব,</Headline><Headline size={42} color={C.red}>শুধু ই-কমার্সের নয়</Headline></div></Appear>
        <Appear at={U(99)} style={{marginTop: 40}}><Headline size={40}>যত ডলারের পণ্য বিক্রি করি, তার চেয়ে <span style={{color: C.red}}>অনেক বেশি</span> কিনি</Headline></Appear>
        <Appear at={U(100)} style={{marginTop: 24}}><Kicker size={30} color={C.paper}>অনলাইন ব্যবসাও এই হিসাবের বাইরে নয়</Kicker></Appear>
      </Abs>
      <Flag at={U(95) + 0.5} />
      <Source at={U(95)}>সূত্র: বাংলাদেশ ব্যাংক (স্ক্রিপ্টে উল্লিখিত); স্ক্রিপ্ট লেখক আলাদা করে যাচাই করেননি</Source>
    </>
  );
};

const S5f: React.FC = () => {
  const t = useT();
  const o = prog(t, U(102), 1.4, E.inOut), i2 = prog(t, U(103), 1.4, E.inOut);
  return (
    <>
      <BDMap at={U(101) - 0.5} scale={0.75} outlineColor={C.line} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill={C.red} /></marker><marker id="ah2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill={C.paper} /></marker></defs>
        <line x1={900} y1={420} x2={900 - 560 * o} y2={420} stroke={C.red} strokeWidth={10} markerEnd={o > 0.05 ? 'url(#ah)' : undefined} />
        <line x1={1640} y1={660} x2={1640 - 580 * i2} y2={660} stroke={C.paper} strokeWidth={10} markerEnd={i2 > 0.05 ? 'url(#ah2)' : undefined} />
      </svg>
      <Abs x={150} y={200} w={720}><Appear at={U(101)}><Kicker size={30} color={C.paper}>বিদেশি পণ্য এনে বিক্রি</Kicker><Headline size={40}>দেশে আয় ও কাজ হয়</Headline></Appear><Appear at={U(102)}><Headline size={40} color={C.red}>দামের বড় অংশ চলে যায় বাইরে</Headline></Appear></Abs>
      <Abs x={1160} y={720} w={700}><Appear at={U(103)}><Kicker size={30} color={C.paper}>দেশের পণ্য অনলাইনে বিদেশে</Kicker><Headline size={40}>ডলার ঢোকে দেশে</Headline></Appear></Abs>
    </>
  );
};

const S5g: React.FC = () => (
  <>
    <Abs x={960} y={260} center><Appear at={U(104)}><Kicker size={34}>প্রশ্নটা তাই এখানে এসে দাঁড়ায়</Kicker></Appear></Abs>
    <Abs x={480} y={540} center><Appear at={W(105, 'শুধু বিদেশি')}><Icon name="box" at={W(105, 'শুধু বিদেশি')} size={150} color={C.paperDim} /><Headline size={46} color={C.paperDim} style={{textAlign: 'center'}}>শুধু ক্রেতা?</Headline></Appear></Abs>
    <Abs x={960} y={540} center><Appear at={W(105, 'নাকি')}><Headline size={60} color={C.red}>নাকি</Headline></Appear></Abs>
    <Abs x={1440} y={540} center><Appear at={W(105, 'নিজের পণ্যও')}><Icon name="globe" at={W(105, 'নিজের পণ্যও')} size={150} color={C.red} /><Headline size={46} style={{textAlign: 'center'}}>বিশ্ববাজারে নিজের পণ্য?</Headline></Appear></Abs>
  </>
);

// ---------- 6 ----------
const S6a: React.FC = () => <SectionCard num="৬" title="রপ্তানি" at={U(106)} />;

const S6b: React.FC = () => (
  <>
    <WorldMap at={U(107) - 0.5} hi={['050']} nodes={[{k: 'dhaka', at: U(107), color: C.red, text: 'বাংলাদেশের ছোট কারখানা', labelDx: -130, labelDy: 50}, {k: 'europe', at: W(108, 'ইউরোপ')}, {k: 'namerica', at: W(108, 'উত্তর আমেরিকা')}, {k: 'mideast', at: W(108, 'মধ্যপ্রাচ্যের'), labelDy: 40}]}
      arcs={[{a: 'dhaka', b: 'europe', at: W(108, 'ইউরোপ')}, {a: 'dhaka', b: 'namerica', at: W(108, 'উত্তর আমেরিকা'), bend: -0.18}, {a: 'dhaka', b: 'mideast', at: W(108, 'মধ্যপ্রাচ্যের'), bend: 0.25}]} scale={1.15} tx={-120} ty={60} />
    <Abs x={140} y={790} w={1640}>
      <Appear at={U(109)}><Headline size={40}>বিদেশি ক্রেতা মার্কেটপ্লেসে খুঁজে পান → কথা বলেন → অর্ডার দেন</Headline></Appear>
      <Appear at={U(110)}><Kicker size={32} color={C.red}>তারপর শুরু হয় আন্তর্জাতিক পাঠানোর কাজ</Kicker></Appear>
    </Abs>
    <Recon at={U(107)} text="প্রতীকী রুট · প্রকৃত চালানের তথ্য নয়" />
  </>
);

const S6c: React.FC = () => {
  const t = useT();
  const it = [['শুধু পোশাক নয়', 'box', U(111)], ['হস্তশিল্প', 'hand', W(112, 'হস্তশিল্প')], ['পাটের পণ্য', 'pallet', W(112, 'পাটের')], ['চামড়ার জিনিস', 'tag', W(112, 'চামড়ার')], ['ঘর সাজানোর পণ্য', 'home', W(112, 'ঘর সাজানোর')], ['বিশেষ খাবার', 'box', W(112, 'বিশেষ খাবার')]] as const;
  return (
    <>
      <div style={{position: 'absolute', left: 150, top: 200, width: 1620, display: 'flex', flexWrap: 'wrap', gap: 40}}>
        {it.map(([l, ic, a], i) => (
          <Card key={i} at={a} w={500} dark tilt={(i % 3 - 1) * 0.8} style={{padding: '26px 30px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Icon name={ic} at={a} size={80} color={i === 0 ? C.paperDim : C.red} /><Headline size={40} color={i === 0 ? C.paperDim : C.paper}>{l}</Headline></div>
          </Card>
        ))}
      </div>
      {/* blueprint #26: a nakshi-kantha running stitch threads the products and becomes a route line */}
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', clipPath: `inset(0 ${(1 - prog(t, W(112, 'হস্তশিল্প'), 6.0, E.inOut)) * 100}% 0 0)`}}>
        <svg width={1920} height={1080}>
          <path d="M150 640 C 500 580, 700 700, 960 640 S 1500 580, 1780 640" pathLength={1} fill="none" stroke={C.paper} strokeWidth={3} strokeDasharray="0.012 0.008" opacity={0.75} />
        </svg>
      </div>
    </>
  );
};

const S6d: React.FC = () => {
  const t = useT();
  const req = [['পণ্যের মান', 'পণ্যের মান'], ['আন্তর্জাতিক মানদণ্ড', 'আন্তর্জাতিক মানদণ্ড'], ['ঠিক সময়ে সরবরাহ', 'ঠিক সময়ে'], ['ভালো প্যাকেজিং', 'ভালো প্যাকেজিং'], ['কাস্টমসের কাগজ', 'কাস্টমসের কাগজ'], ['ডলারে টাকা নেওয়ার ব্যবস্থা', 'ডলারে টাকা'], ['ক্রেতার অভিযোগ মেটানোর উপায়', 'অভিযোগ']];
  return (
    <>
      <Abs x={140} y={120} w={1640}><Appear at={U(113)}><Headline size={50}>বিদেশের বাজারে <span style={{color: C.red}}>সুন্দর ছবি</span> দিয়ে বেশি দূর যাওয়া যায় না</Headline></Appear></Abs>
      <List x={180} y={280} size={40} gap={20} mark="box" items={req.map(([l, k]) => ({text: l, at: W(114, k)}))} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {req.map(([, k], i) => { const p = prog(t, W(114, k) + 0.3, 0.4, E.out); return <path key={i} d={`M186 ${300 + i * 72} l9 10 l17 -20`} pathLength={1} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray={1} strokeDashoffset={1 - p} />; })}
      </svg>
      <Abs x={1350} y={360}><Icon name="ship" at={U(114)} size={300} color={C.paperDim} sw={1.6} /></Abs>
    </>
  );
};

const S6e: React.FC = () => (
  <>
    <Abs x={170} y={150}>
      <Card at={U(116)} w={940} tilt={-1}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><div style={{fontSize: 28, fontWeight: 700, color: '#6a1418'}}>বাংলাদেশ ব্যাংক · সার্কুলার · ১৫ জুন ২০২৬</div><div style={{fontSize: 20, fontWeight: 700, color: '#555', fontFamily: 'monospace'}}>FEPD-1 · No. 12</div></div>
        <div style={{fontSize: 40, fontWeight: 800, marginTop: 12, lineHeight: 1.35}}>স্বীকৃত আন্তর্জাতিক অনলাইন মার্কেটপ্লেসে পণ্য তুলে সরাসরি বিদেশি ক্রেতার কাছে বিক্রির নিয়ম সহজ</div>
        <div style={{height: 2, background: '#222', margin: '22px 0'}} />
        <div style={{fontSize: 30, fontWeight: 700}}><Marker at={W(118, 'প্রতি চালানে')}>প্রতি চালানে সর্বোচ্চ</Marker></div>
        <div style={{fontSize: 96, fontWeight: 800, color: C.red, lineHeight: 1.2}}><Marker at={W(118, '৫ হাজার')}>৫,০০০ ডলার</Marker></div>
        <div style={{fontSize: 21, fontWeight: 500, color: '#555', marginTop: 10}}>তথ্য কার্ড: স্ক্রিপ্টের সারাংশ থেকে তৈরি; আসল সার্কুলারের ছবি নয়</div>
      </Card>
    </Abs>
    <Abs x={1250} y={230} w={560}><Appear at={U(115)}><Kicker size={34} color={C.red}>নীতিতেও কিছু বদল</Kicker><Headline size={50}>বি-টু-সি রপ্তানি নির্দেশনা</Headline></Appear></Abs>
    <Source at={U(116)}>সূত্র: বাংলাদেশ ব্যাংক, FEPD-1 সার্কুলার নং ১২ (১৫ জুন ২০২৬); বিএসএস</Source>
    <Flag at={U(118)} x={1250} y={560} text="হুবহু শব্দ ও ব্যতিক্রম মূল PDF-এ যাচাই বাকি" />
  </>
);

const S6f: React.FC = () => {
  const t = useT();
  const line = prog(t, U(119), 1.6, E.inOut);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={260} y1={420} x2={260 + 1400 * line} y2={420} stroke={C.line} strokeWidth={3} />
        <rect x={260} y={404} width={1400 * line} height={32} fill="rgba(215,38,46,0.25)" />
      </svg>
      <Abs x={260} y={420} center><Appear at={W(119, '২০১৮')}><div style={{width: 26, height: 26, borderRadius: 13, background: C.paper}} /></Appear></Abs>
      <Abs x={1660} y={420} center><Appear at={U(120)}><div style={{width: 26, height: 26, borderRadius: 13, background: C.red}} /></Appear></Abs>
      <Abs x={200} y={200} w={700}><Appear at={W(119, '২০১৮')}><Headline size={80}>২০১৮</Headline><Kicker size={30} color={C.paper}>৫,০০০ ডলারের সীমা তখন থেকেই</Kicker></Appear></Abs>
      <Abs x={1220} y={200} w={600}><Appear at={U(120)}><Headline size={80} color={C.red}>২০২৬</Headline><Kicker size={30} color={C.paper}>কাগজপত্রের ঝামেলা কমেছে</Kicker></Appear></Abs>
      <Abs x={960} y={470} center><Appear at={W(119, 'নতুন নয়')}><Kicker size={30} color={C.red} style={{whiteSpace: 'nowrap'}}>সীমা নতুন নয়, একই আছে</Kicker></Appear></Abs>
      <Abs x={200} y={600} w={1520}>
        <Appear at={U(121)}>
          <div style={{border: `2px solid ${C.lineDim}`, padding: '22px 30px', background: 'rgba(12,13,15,0.65)', display: 'flex', alignItems: 'center', gap: 26}}>
            <Icon name="doc" at={U(121)} size={80} color={C.red} />
            <div><Headline size={40}>আগাম টাকা পেলে, ১,০০০ ডলারের নিচের চালানে</Headline><Headline size={40} color={C.red}>আলাদা রপ্তানি ফর্ম লাগবে না</Headline></div>
          </div>
        </Appear>
      </Abs>
      <Source at={U(119)}>সূত্র: টিবিএস (২০১৮ সালের ৫,০০০ ডলারের সীমা); সার্কুলারের সারাংশ</Source>
    </>
  );
};

const S6g: React.FC = () => {
  const t = useT();
  const brk = prog(t, W(124, 'নির্ভরযোগ্য না হলে'), 0.6, E.out);
  const nodes = [['factory', 'পণ্য তৈরি'], ['box', 'প্যাকেজিং'], ['customs', 'কাস্টমস'], ['plane', 'পরিবহন'], ['home', 'বিদেশি ক্রেতার দরজা']];
  return (
    <>
      <Abs x={140} y={120} w={1640}>
        <Appear at={U(122)}><Kicker size={32} color={C.paper}>প্রথম পা রাখার জায়গা হতে পারে <span style={{color: C.red}}>অনলাইন মার্কেটপ্লেস</span></Kicker></Appear>
        <Appear at={U(123)}><Headline size={54}>কিন্তু নিয়ম সহজ হলেই রপ্তানি বাড়ে না</Headline></Appear>
      </Abs>
      <Chain y={520} x0={220} x1={1700} labelSize={28} items={nodes.map(([ic, l], i) => ({icon: ic, label: l, at: U(124) + i * 0.5, hi: i === 4}))} />
      <Abs x={960} y={520} center><div style={{opacity: brk, transform: `scale(${1.5 - 0.5 * brk})`}}><Icon name="alert" at={W(124, 'নির্ভরযোগ্য না হলে')} size={90} color={C.red} /></div></Abs>
      {/* blueprint #29: the shipment stalls at each bottleneck on the way */}
      <Traveler pts={[0, 1, 2, 3, 4].map((i) => [220 + 370 * i, 410] as [number, number])} ts={[0, 1, 2, 3, 4].map((i) => U(124) + 0.6 + i * 1.3)} move={0.7} size={40} />
      <Abs x={960} y={780} center><Appear at={W(124, 'আন্তর্জাতিক ব্র্যান্ড')}><Headline size={42} style={{whiteSpace: 'nowrap'}}>পুরো পথ নির্ভরযোগ্য না হলে <span style={{color: C.red}}>আন্তর্জাতিক ব্র্যান্ড</span> হয় না</Headline></Appear></Abs>
    </>
  );
};

// ---------- 7 ----------
const S7a: React.FC = () => <SectionCard num="৭" title="রাষ্ট্র ও অবকাঠামো" at={U(125)} />;

const S7b: React.FC = () => {
  const t = useT();
  const layers = [['road', 'ভালো রাস্তা', 'ভালো রাস্তা'], ['truck', 'কুরিয়ার নেটওয়ার্ক', 'কুরিয়ার নেটওয়ার্ক'], ['bolt', 'বিদ্যুৎ', 'বিদ্যুৎ'], ['wifi', 'ইন্টারনেট', 'ইন্টারনেট'], ['wallet', 'কাজের পেমেন্ট ব্যবস্থা', 'পেমেন্ট ব্যবস্থা']];
  const ports = [['ctg', 'চট্টগ্রাম বন্দর', 'বন্দর'], ['mongla', 'মোংলা বন্দর', 'বন্দর'], ['dhaka', 'বিমানবন্দর', 'বিমানবন্দর'], ['benapole', 'বেনাপোল স্থলবন্দর', 'কাস্টমস']];
  return (
    <>
      <BDMap at={U(126) - 0.6} scale={0.95} tx={-380} mesh={{at: W(127, 'কুরিয়ার নেটওয়ার্ক'), keys: ALL}}
        nodes={[{k: 'dinajpur', at: U(126), text: 'এক মাথা'}, {k: 'coxs', at: U(126) + 0.6, text: 'আরেক মাথা', labelDx: -170}, ...ports.map(([k, l, w], i) => ({k, at: W(128, w) + i * 0.15, text: l, color: C.red, labelDx: k === 'benapole' ? -260 : 14, labelDy: k === 'mongla' ? 40 : 9}))]}
        routes={[{a: 'dinajpur', b: 'coxs', at: U(126) + 0.3, dur: 2.2, bend: 0.1}]} />
      <Abs x={1100} y={130} w={760}><Appear at={U(127)}><Kicker size={30} color={C.red}>দেশের ভেতরে অর্ডার পৌঁছাতে লাগে</Kicker></Appear></Abs>
      <List x={1100} y={200} size={34} gap={14} mark="icon" items={layers.map(([ic, l, k]) => ({icon: ic, text: l, at: W(127, k)}))} />
      <Abs x={1100} y={640} w={760}>
        <Appear at={U(128)}><Kicker size={30} color={C.red}>বিদেশের অর্ডারে যোগ হয়</Kicker><Headline size={34}>বন্দর · বিমানবন্দর · কাস্টমস · ব্যাংক · বৈদেশিক মুদ্রার নিয়ম</Headline></Appear>
        <Appear at={U(129)} style={{marginTop: 22}}><Headline size={38} color={C.red}>এই অংশ কোনো উদ্যোক্তা একা ঠিক করতে পারেন না</Headline></Appear>
      </Abs>
    </>
  );
};

const S7c: React.FC = () => {
  const t = useT();
  const p = prog(t, W(130, 'স্কোর') - 0.4, 1.6, E.out);
  const val = 52 * p;
  const a0 = Math.PI, a = Math.PI + Math.PI * (val / 100);
  const cx = 560, cy = 600, r = 300;
  const arc = (from: number, to: number) => `M${cx + r * Math.cos(from)} ${cy + r * Math.sin(from)} A${r} ${r} 0 ${to - from > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(to)} ${cy + r * Math.sin(to)}`;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d={arc(a0, 2 * Math.PI - 0.0001)} fill="none" stroke="rgba(236,230,218,0.15)" strokeWidth={40} />
        {p > 0.01 && <path d={arc(a0, a)} fill="none" stroke={C.red} strokeWidth={40} />}
      </svg>
      <Abs x={cx} y={cy - 80} center><Headline size={140}>{bn(Math.round(val))}</Headline></Abs>
      <Abs x={cx} y={cy + 30} center><Kicker size={34} color={C.paper}>১০০-তে</Kicker></Abs>
      <Abs x={cx} y={cy + 110} center><Appear at={U(130)}><Kicker size={28} color={C.paper} style={{whiteSpace: 'nowrap', textAlign: 'center'}}>আন্তর্জাতিক বাণিজ্য বিভাগের স্কোর · সামগ্রিক স্কোর নয়</Kicker></Appear></Abs>
      {/* blueprint #31: 51.89 rounds to 52; category only */}
      <Abs x={cx} y={cy + 160} center><Appear at={W(130, '৫২') + 0.8}><div style={{fontFamily: 'monospace', fontWeight: 700, fontSize: 24, color: C.paperDim, whiteSpace: 'nowrap'}}>পিলার-গড় ৫১.৮৮ → প্রোফাইলে ৫২</div></Appear></Abs>
      <Abs x={1000} y={170} w={820}><Appear at={U(130)}><Kicker size={30} color={C.red}>বিশ্বব্যাংক · বিজনেস রেডি ২০২৫</Kicker><Headline size={46}>আন্তর্জাতিক বাণিজ্যে বাংলাদেশ</Headline></Appear></Abs>
      <List x={1000} y={400} w={840} size={34} gap={26} items={[
        {text: 'জাতিসংঘের মূল্যায়ন: কাগজবিহীন সীমান্ত-বাণিজ্যের প্রস্তুতিতে এখনো অনেক পিছিয়ে', at: U(131)},
        {text: 'কাস্টমসের কাজ আরও ডিজিটাল করা দরকার', at: W(132, 'কাস্টমসের'), red: true},
        {text: 'সরকারি দপ্তরের মধ্যে তথ্য আদান-প্রদান বাড়ানো দরকার', at: W(132, 'বিভিন্ন সরকারি'), red: true},
      ]} />
      <Source at={U(130)}>সূত্র: World Bank, Business Ready 2025, Bangladesh economy profile, পৃ. ১ (Topic Scores) · জাতিসংঘের মূল্যায়ন: মূল নথি সরবরাহ করা হয়নি</Source>
    </>
  );
};

const S7d: React.FC = () => {
  const t = useT();
  const inst = [['নীতিনির্ধারক', 'doc', 'নীতিনির্ধারক'], ['ব্যাংক', 'bank', 'ব্যাংক'], ['কাস্টমস', 'customs', 'কাস্টমস'], ['বন্দর', 'ship', 'বন্দর'], ['প্রযুক্তি প্রতিষ্ঠান', 'chip', 'প্রযুক্তি']];
  const cx = 1250, cy = 520, r = 280;
  const ring = prog(t, U(134), 1.6, E.inOut);
  return (
    <>
      <Abs x={140} y={250} w={640}>
        <Appear at={U(133)}><Kicker size={30} color={C.paper}>দেশের ভেতরে</Kicker><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Icon name="truck" at={U(133)} size={110} /><Headline size={44}>একটা কুরিয়ার কোম্পানিই যথেষ্ট</Headline></div></Appear>
        <Appear at={U(134)} style={{marginTop: 60}}><Kicker size={30} color={C.red}>বিদেশে পাঠাতে</Kicker><Headline size={44}>লাগে পুরো ব্যবস্থার সমন্বয়</Headline></Appear>
      </Abs>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#c9a54a" strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform={`rotate(-90 ${cx} ${cy})`} />
      </svg>
      {inst.map(([l, ic, k], i) => {
        const a = -Math.PI / 2 + (i / inst.length) * Math.PI * 2;
        return <Abs key={i} x={cx + Math.cos(a) * r} y={cy + Math.sin(a) * r} center><Appear at={W(134, k)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(12,13,15,0.9)', padding: 12}}><Icon name={ic} at={W(134, k)} size={64} color={C.red} /><Kicker size={28} color={C.paper} style={{whiteSpace: 'nowrap'}}>{l}</Kicker></div></Appear></Abs>;
      })}
      <Abs x={cx} y={cy} center><Appear at={U(134) + 1}><Icon name="box" at={U(134) + 1} size={110} /></Appear></Abs>
    </>
  );
};

// ---------- 8 ----------
const S8a: React.FC = () => <SectionCard num="৮" title="পর্দার আড়ালের ঝুঁকি" at={U(135)} />;

const Chapter: React.FC<{n: string; title: string; at: number}> = ({n, title, at}) => (
  <Abs x={140} y={110}>
    <Appear at={at} x={-30} y={0}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 26}}><Headline size={44} color={C.red}>ঝুঁকি {n}</Headline><Headline serif size={88}>{title}</Headline></div>
    </Appear>
    <RedRule at={at + 0.4} w={360} />
  </Abs>
);

const S8b: React.FC = () => (
  <>
    <Abs x={960} y={500} center><Appear at={U(136)}><Headline size={60} style={{whiteSpace: 'nowrap'}}>বাড়তির গল্পের পাশে <span style={{color: C.red}}>কয়েকটা কঠিন সমস্যা</span></Headline></Appear></Abs>
  </>
);

const S8c: React.FC = () => {
  const t = useT();
  const trust = 1 - prog(t, U(140), 2.2, E.inOut) * 0.85;
  return (
    <>
      <Chapter n="১" title="আস্থা" at={U(137)} />
      <div style={{position: 'absolute', left: 140, top: 330, display: 'flex', gap: 40}}>
        <Card at={U(138)} w={330} dark><Kicker size={26}>ছবিতে যা দেখা</Kicker><div style={{height: 150, background: '#b23a3f', marginTop: 12}} /><Kicker size={26} color={C.paper}>রঙ · মাপ · মান</Kicker></Card>
        <div style={{position: 'relative', transform: t > W(138, 'অন্য রঙ') && t < W(138, 'অন্য রঙ') + 0.5 ? `translate(${Math.sin(t * 90) * 3}px, ${Math.cos(t * 70) * 2}px)` : undefined}}>
          <Card at={W(138, 'হাতে পান')} w={330} dark><Kicker size={26}>হাতে যা আসে</Kicker><div style={{height: 110, width: 200, background: '#556070', marginTop: 12}} /><Kicker size={26} color={C.red}>অন্য রঙ · অন্য মাপ · খারাপ মান</Kicker></Card>
          {/* blueprint #33: red outline marks the mismatch */}
          <div style={{position: 'absolute', inset: -10, border: `4px solid ${C.red}`, opacity: prog(t, W(138, 'অন্য রঙ'), 0.3), transform: `scale(${1.08 - 0.08 * prog(t, W(138, 'অন্য রঙ'), 0.3)})`}} />
        </div>
      </div>
      <Recon at={U(138)} text="প্রতীকী উদাহরণ · কোনো আসল ক্রেতার অভিযোগ নয়" />
      <List x={980} y={330} size={34} gap={16} items={[
        {text: 'আগাম টাকা দিয়ে পণ্য না পাওয়া', at: W(139, 'আগাম টাকা')},
        {text: 'ভুয়া পেজ', at: W(139, 'ভুয়া পেজ')},
        {text: 'নকল পণ্য', at: W(139, 'নকল পণ্য')},
        {text: 'ব্যক্তিগত তথ্যের অপব্যবহার', at: W(139, 'ব্যক্তিগত')},
      ]} />
      <Abs x={980} y={680} w={820}>
        <Appear at={U(140)}>
          <Kicker size={28} color={C.paper}>অনলাইন কেনাকাটার ওপর ভরসা</Kicker>
          <div style={{width: 760, height: 26, border: `2px solid ${C.lineDim}`, marginTop: 10}}><div style={{width: `${trust * 100}%`, height: '100%', background: C.red}} /></div>
          <Kicker size={22} style={{marginTop: 8}}>প্রতীকী সূচক; পরিমাপ করা মান নয়</Kicker>
        </Appear>
      </Abs>
    </>
  );
};

const S8d: React.FC = () => {
  const t = useT();
  return (
  <>
    <Chapter n="২" title="টাকার ঝুঁকি" at={U(141)} />
    {/* blueprint #34: the parcel route reverses back to the seller; unsold stock piles up; no money values */}
    <LoopArrow x={1193} y={360} r={60} at={W(144, 'পার্সেল না নিলে')} />
    <div style={{position: 'absolute', left: 1700, top: 760}}>
      {Array.from({length: 6}).map((_, i) => {
        const p = prog(t, W(144, 'পার্সেল না নিলে') + 0.3 + i * 0.25, 0.35, E.out);
        return <div key={i} style={{position: 'absolute', left: (i % 2) * 70 - (i > 3 ? 35 : 0), top: -Math.floor(i / 2) * 52 - (1 - p) * 60, width: 64, height: 48, background: '#8a6a43', border: '2px solid #5a4329', opacity: p}} />;
      })}
      <div style={{position: 'absolute', left: -30, top: 70, fontFamily: F.sans, fontWeight: 600, fontSize: 22, color: C.paperDim, whiteSpace: 'nowrap', opacity: prog(t, W(144, 'বিক্রেতার ঘাড়েই'), 0.4)}}>ফেরত পণ্য</div>
    </div>
    <Chain y={520} x0={260} x1={1660} items={[
      {icon: 'megaphone', label: 'বিজ্ঞাপনে খরচ', sub: 'অর্ডার না-ও আসতে পারে', at: U(142)},
      {icon: 'cross', label: 'COD অর্ডার বাতিল', at: U(143)},
      {icon: 'return', label: 'পার্সেল ফেরত', sub: 'কুরিয়ার খরচ + প্যাকেট', at: U(144)},
      {icon: 'person', label: 'বিক্রেতার ঘাড়ে', at: W(144, 'বিক্রেতার ঘাড়েই'), hi: true},
    ]} />
  </>
  );
};

const S8e: React.FC = () => {
  const t = useT();
  const hits = [W(146, 'অ্যালগরিদম'), W(146, 'বিজ্ঞাপনের খরচ'), W(146, 'পেজ বন্ধ')];
  const gone = 1 - prog(t, W(146, 'থেমে যায়'), 0.4, E.out);
  return (
    <>
      <Chapter n="৩" title="একটা প্ল্যাটফর্মের ওপর নির্ভরতা" at={U(145)} />
      <div style={{opacity: gone}}>
        <Abs x={150} y={400}><Appear at={U(146) + 1.2} x={-10}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{background: 'rgba(12,13,15,0.85)', border: `2px solid ${C.lineDim}`, padding: '12px 26px'}}><Headline size={40}>পুরো ব্যবসা</Headline></div><div style={{width: 70, height: 2, background: C.line}} /></div></Appear></Abs>
        <Abs x={720} y={700}><Appear at={U(146) + 0.6} x={10}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{width: 70, height: 2, background: C.line}} /><Kicker size={32} color={C.paper}>একটা পেজ</Kicker></div></Appear></Abs>
      </div>
      {/* blueprint #35: the single storefront disconnects; other channels stay faint as unused alternatives */}
      <GhostNode x={420} y={815} at={U(146) + 1.6} icon="laptop" label="নিজের ওয়েবসাইট" a={0.45 * (1 - 0.5 * (1 - gone))} />
      <GhostNode x={820} y={815} at={U(146) + 1.8} icon="shop" label="মার্কেটপ্লেস" a={0.45 * (1 - 0.5 * (1 - gone))} />
      <GhostNode x={1220} y={815} at={U(146) + 2.0} icon="phone" label="ক্রেতার তালিকা" a={0.45 * (1 - 0.5 * (1 - gone))} />
      <Abs x={960} y={540} center><div style={{opacity: (1 - gone) * (t < W(146, 'থেমে যায়') + 2 ? 1 : 0), fontFamily: F.sans, fontWeight: 800, fontSize: 34, color: C.red, border: `3px solid ${C.red}`, padding: '8px 20px', background: 'rgba(12,13,15,0.8)', whiteSpace: 'nowrap'}}>সংযোগ বিচ্ছিন্ন</div></Abs>
      <List x={1150} y={380} size={40} gap={30} mark="icon" items={[
        {icon: 'chip', text: 'অ্যালগরিদম বদলালে', at: hits[0]},
        {icon: 'money', text: 'বিজ্ঞাপনের খরচ বাড়লে', at: hits[1]},
        {icon: 'cross', text: 'পেজ বন্ধ হলে', at: hits[2], red: true},
      ]} />
    </>
  );
};

const S8f: React.FC = () => {
  const t = useT();
  const dark = prog(t, W(148, 'থেমে আছে'), 1.4, E.inOut);
  return (
    <>
      <BDMap at={U(147) - 0.6} mesh={{at: U(147) - 0.6, keys: ALL}} dark={dark} nodes={ALL.map((k, i) => ({k, at: U(147) - 0.6 + i * 0.03, label: false}))} scale={0.9} tx={-380} />
      <Abs x={1050} y={150} w={800}><Appear at={U(147)}><Kicker size={30} color={C.paper}>শুরুর সেই ১৩ দিন</Kicker><Headline size={50}>এই ঝুঁকির সবচেয়ে বড় উদাহরণ</Headline></Appear></Abs>
      <Abs x={1050} y={380} w={800}>
        <Appear at={U(148)}>
          {/* blueprint #36: the 95% is an attributed quote card, kept separate from any context imagery */}
          <div style={{borderLeft: `6px solid ${C.red}`, paddingLeft: 26, background: 'rgba(12,13,15,0.6)', paddingTop: 10, paddingBottom: 14}}>
            <Kicker size={28} color={C.red}>“ই-ক্যাবের বক্তব্য” · জুলাই ২০২৪</Kicker>
            <Headline size={40}>প্রায়</Headline>
            <Headline size={128} color={C.red} style={{lineHeight: 1.0}}><Count at={W(148, '৯৫ শতাংশ') - 0.5} to={95} dur={1.0} group={false} />%</Headline>
            <Headline size={40}>লেনদেন থেমে ছিল</Headline>
            <Kicker size={22} style={{marginTop: 6}}>সংগঠনের বক্তব্য; নিরীক্ষিত সার্বিক পরিমাপ নয়</Kicker>
          </div>
        </Appear>
        <Appear at={U(149)} style={{marginTop: 30}}><Headline size={38} color={C.paper}>দোকান ছিল না, ছিল শুধু একটা পেজ</Headline></Appear>
        <Appear at={U(150)}><Headline size={38} color={C.red}>পেজ না খুললে ব্যবসাও চলে না</Headline></Appear>
      </Abs>
      <Source at={U(148)}>সূত্র: ই-ক্যাব, বিজনেস পোস্টে প্রকাশিত</Source>
    </>
  );
};

// blueprint #37: once the four channels are named, a frame locks around them as one stable system
const LockFrame: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const p = prog(t, at, 0.5, E.out);
  const pad = (1 - p) * 60;
  return <div style={{position: 'absolute', left: 110 - pad, top: 330 - pad, width: 1700 + pad * 2, height: 300 + pad * 2, border: `3px solid ${C.red}`, opacity: p * 0.9}}><div style={{position: 'absolute', right: 14, top: -34, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: C.red, opacity: p}}>একসঙ্গে চারটি</div></div>;
};

const S8g: React.FC = () => (
  <>
    <Abs x={140} y={120}><Appear at={U(151)}><Kicker size={32} color={C.red}>টিকে থাকতে হলে দরকার</Kicker></Appear></Abs>
    <Chain y={430} x0={250} x1={1670} items={[
      {icon: 'shop', label: 'একাধিক বিক্রির জায়গা', at: W(151, 'একাধিক')},
      {icon: 'laptop', label: 'নিজের ওয়েবসাইট', at: W(151, 'নিজের ওয়েবসাইট')},
      {icon: 'phone', label: 'ক্রেতার ফোন নম্বরের তালিকা', at: W(151, 'ক্রেতার ফোন')},
      {icon: 'card', label: 'কয়েক রকম পেমেন্ট', at: W(151, 'কয়েক রকম')},
    ]} />
    <LockFrame at={W(151, 'কয়েক রকম') + 0.6} />
    <Abs x={250} y={720}><Appear at={U(152)}><Headline size={46}>একটা পেজ খোলা: <span style={{color: C.paperDim}}>খুব সহজ</span></Headline></Appear></Abs>
    <Abs x={250} y={800}><Appear at={U(153)}><Headline size={46}>বছরের পর বছর টিকে থাকা প্রতিষ্ঠান: <span style={{color: C.red}}>অনেক কঠিন</span></Headline></Appear></Abs>
  </>
);

// ---------- 9 ----------
const S9a: React.FC = () => <SectionCard num="৯" title="সামনে কোন পথে" at={U(154)} />;

const S9b: React.FC = () => (
  <>
    <WorldMap at={U(155) - 0.5} hi={['050']} scale={1.1} tx={-150}
      nodes={[{k: 'dhaka', at: U(155), label: false, color: C.red}, {k: 'europe', at: U(155) + 0.6, label: false}, {k: 'namerica', at: U(155) + 0.8, label: false}, {k: 'china', at: U(156), label: false}, {k: 'mideast', at: U(155) + 1, label: false}]}
      arcs={[{a: 'dhaka', b: 'europe', at: U(155)}, {a: 'dhaka', b: 'namerica', at: U(155) + 0.3, bend: -0.2}, {a: 'china', b: 'dhaka', at: U(156), color: C.paper, dash: true}]} />
    <Abs x={140} y={760} w={1640}>
      <Appear at={U(157)}><Headline size={56}>সুযোগ বাড়ছে, <span style={{color: C.red}}>প্রতিযোগিতাও বাড়ছে</span></Headline></Appear>
    </Abs>
  </>
);

const S9c: React.FC = () => {
  const t = useT();
  const L = prog(t, U(159), 1.4, E.inOut), R = prog(t, U(161), 1.4, E.inOut);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d="M900 1080 L940 700 L980 1080" fill="rgba(236,230,218,0.07)" />
        <path d="M940 720 C 930 600, 760 520, 560 450" pathLength={1} fill="none" stroke={C.paperDim} strokeWidth={46} strokeDasharray={1} strokeDashoffset={1 - L} strokeLinecap="round" opacity={0.5} />
        <path d="M940 720 C 950 600, 1120 520, 1320 450" pathLength={1} fill="none" stroke={C.red} strokeWidth={46} strokeDasharray={1} strokeDashoffset={1 - R} strokeLinecap="round" opacity={0.8} />
        <line x1={940} y1={1080} x2={940} y2={720} stroke={C.paper} strokeWidth={3} strokeDasharray="20 18" />
      </svg>
      <Abs x={960} y={140} center><Appear at={U(158)}><Headline size={58} style={{whiteSpace: 'nowrap'}}>বাংলাদেশের সামনে <span style={{color: C.red}}>দুটো রাস্তা</span></Headline></Appear></Abs>
      <Recon at={U(158) + 0.5} text="ধারণাগত পথ · প্রকৃত বাণিজ্যপ্রবাহের তথ্য নয়" />
      <Abs x={120} y={250} w={560}><Appear at={U(159)}><Headline size={50} color={C.paper}>আমদানি করে বিক্রি</Headline><Kicker size={28}>দেশে ব্যবসা আর কাজ তৈরি হয়</Kicker></Appear></Abs>
      <Abs x={1300} y={250} w={580}><Appear at={U(161)}><Headline size={50} color={C.red}>দেশের পণ্য বিদেশে</Headline><Kicker size={28} color={C.paper}>উৎপাদন বাড়ে · দামের বড় অংশ দেশে থাকে · ডলার আসে</Kicker></Appear></Abs>
      <Abs x={960} y={560} center><Appear at={U(163)}><Kicker size={30} color={C.paper} style={{whiteSpace: 'nowrap', background: 'rgba(12,13,15,0.8)', padding: '6px 16px'}}>দুটোরই দরকার আছে</Kicker></Appear></Abs>
      <Abs x={1260} y={620} w={600}>
        <List x={0} y={0} size={30} gap={10} items={[
          {text: 'দক্ষ উদ্যোক্তা', at: W(164, 'দক্ষ')},
          {text: 'ভালো মানের পণ্য', at: W(164, 'ভালো মানের')},
          {text: 'নির্ভরযোগ্য ডেলিভারি', at: W(164, 'নির্ভরযোগ্য')},
          {text: 'নিরাপদ পেমেন্ট', at: W(164, 'নিরাপদ')},
          {text: 'সহজ কাস্টমস', at: W(164, 'সহজ কাস্টমস')},
        ]} />
      </Abs>
    </>
  );
};

const S9d: React.FC = () => (
  <>
    <Abs x={140} y={130} w={1640}><Appear at={U(165)}><Headline size={52}>শুধু বিক্রির অঙ্ক দিয়ে মাপলে <span style={{color: C.red}}>ভুল হবে</span></Headline></Appear></Abs>
    <div style={{position: 'absolute', left: 160, top: 360, display: 'flex', gap: 60}}>
      {[['factory', 'কতটা পণ্য দেশে তৈরি', 'কতটা পণ্য'], ['people', 'কত মানুষ কাজ পাচ্ছেন', 'কত মানুষ'], ['money', 'কত ডলার দেশে ঢুকছে', 'কত ডলার']].map(([ic, l, k], i) => (
        <Card key={i} at={W(166, k)} w={470} dark tilt={(i - 1) * 0.8}>
          <Icon name={ic} at={W(166, k)} size={110} color={i === 2 ? C.red : C.paper} />
          <Headline size={40} style={{marginTop: 14}}>{l}</Headline>
        </Card>
      ))}
    </div>
  </>
);

const S9e: React.FC = () => {
  const t = useT();
  const pts = [
    {x: 200, y: 560, ic: 'phone', l: 'কয়েকটা ছবি', at: U(167)},
    {x: 520, y: 330, ic: 'factory', l: 'কারখানা', at: W(168, 'কারখানা')},
    {x: 800, y: 620, ic: 'warehouse', l: 'গুদাম', at: W(168, 'গুদাম')},
    {x: 1040, y: 340, ic: 'people', l: 'কয়েকজন কর্মী', at: W(168, 'কর্মী')},
    {x: 1270, y: 640, ic: 'wallet', l: 'পেমেন্ট ব্যবস্থা', at: W(168, 'পেমেন্ট')},
    {x: 1480, y: 360, ic: 'truck', l: 'কুরিয়ারের নেটওয়ার্ক', at: W(168, 'কুরিয়ারের')},
    {x: 1720, y: 600, ic: 'globe', l: 'হাজার মাইল দূরের ক্রেতা', at: W(168, 'হাজার মাইল'), hi: true},
  ];
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {pts.slice(1).map((p, i) => { const a = pts[i]; const q = prog(t, p.at - 0.4, 0.6, E.inOut); return <line key={i} x1={a.x} y1={a.y} x2={a.x + (p.x - a.x) * q} y2={a.y + (p.y - a.y) * q} stroke={C.red} strokeWidth={3} />; })}
      </svg>
      {pts.map((p, i) => (
        <Abs key={i} x={p.x} y={p.y} center>
          <Appear at={p.at}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(12,13,15,0.85)', border: `1px solid ${p.hi ? C.red : C.lineDim}`, padding: 16}}><Icon name={p.ic} at={p.at} size={70} color={p.hi ? C.red : C.paper} /><Kicker size={26} color={C.paper} style={{whiteSpace: 'nowrap'}}>{p.l}</Kicker></div></Appear>
        </Abs>
      ))}
      <Abs x={960} y={130} center><Appear at={U(167)}><Kicker size={32} color={C.paper} style={{whiteSpace: 'nowrap'}}>একটা ছোট অনলাইন দোকান, শুরুতে কয়েকটা ছবি</Kicker></Appear></Abs>
      {/* blueprint #40: callback; a parcel rides the completed route, ending in the network caption */}
      <Traveler pts={pts.map((p) => [p.x, p.y - 95] as [number, number])} ts={pts.map((p) => p.at)} size={36} move={0.45} />
      <Abs x={960} y={770} center><Appear at={W(168, 'হাজার মাইল') + 0.6}><Kicker size={30} color={C.paper} style={{whiteSpace: 'nowrap'}}>একটি ছোট অনলাইন দোকান <span style={{color: C.red}}>→</span> একটি অর্থনৈতিক নেটওয়ার্ক</Kicker></Appear></Abs>
      <Abs x={960} y={850} center><Appear at={U(169)}><Headline size={50} style={{whiteSpace: 'nowrap'}}>বাজারের ঠিকানা বদলে গেছে। <span style={{color: C.red}}>ব্যবসার সীমানাও।</span></Headline></Appear></Abs>
    </>
  );
};

const S9f: React.FC = () => {
  const t = useT();
  const title = prog(t, UE(173) + 0.25, 1.4, E.out);
  return (
    <>
      <div style={{opacity: 1 - title}}>
        <Abs x={960} y={240} center><Appear at={U(171)}><Kicker size={36} color={C.red}>প্রশ্ন একটাই</Kicker></Appear></Abs>
        <Abs x={960} y={420} center w={1500}><Appear at={U(172)}><Headline serif size={64} style={{textAlign: 'center'}}>আমরা কি শুধু ক্রেতা হয়ে থাকব, নাকি <span style={{color: C.red}}>নিজেদের পণ্য দিয়ে</span> জায়গা নেব?</Headline></Appear></Abs>
        <List x={400} y={700} w={1200} size={34} gap={12} items={[
          {text: 'যারা পণ্য বানাতে পারে', at: W(173, 'যারা পণ্য')},
          {text: 'ক্রেতার আস্থা ধরে রাখতে পারে', at: W(173, 'ক্রেতার আস্থা')},
          {text: 'পৃথিবীর যেকোনো জায়গায় নিজের ক্রেতা খুঁজে নিতে পারে', at: W(173, 'পৃথিবীর'), red: true},
        ]} />
        <Abs x={400} y={640}><Appear at={U(173)}><Kicker size={30} color={C.paper}>ভবিষ্যতের বাজার তাদের,</Kicker></Appear></Abs>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: 0.55 * title}}>
        <WorldMap at={UE(173) - 0.2} hi={['050']} scale={1.0} ty={40} nodes={[{k: 'dhaka', at: UE(173), label: false, color: C.red}, {k: 'europe', at: UE(173) + 0.3, label: false}]} arcs={[{a: 'dhaka', b: 'europe', at: UE(173) + 0.2}]} />
      </div>
      <Abs x={960} y={200} center w={1600}>
        <div style={{opacity: title}}><WordByWord at={UE(173) + 0.35} gap={0.14} size={50} text="আমরা কি শুধু ক্রেতা, নাকি বিশ্ববাজারের বিক্রেতাও?" redFrom={4} /></div>
      </Abs>
      <Abs x={960} y={540} center>
        <div style={{opacity: title, transform: `scale(${0.94 + 0.06 * title})`, textAlign: 'center'}}>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 104, color: C.paper, letterSpacing: 6, whiteSpace: 'nowrap'}}>THE HIDDEN ECONOMY</div>
          <div style={{width: 520 * title, height: 6, background: C.red, margin: '18px auto'}} />
          <Headline serif size={60} style={{textAlign: 'center'}}>পর্দার আড়ালের অর্থনীতি</Headline>
        </div>
      </Abs>
    </>
  );
};

export const SCENES2: SceneDef[] = [
  {at: U(71) - 0.5, bg: 'v99', C: S4a},
  {at: U(72) - 0.3, bg: 'v7', tone: 'slate', C: S4b},
  {at: U(75) - 0.3, bg: 'v21', C: S4c},
  {at: U(79) - 0.3, bg: 'v99', C: S4d},
  {at: U(82) - 0.3, bg: 'v7', tone: 'slate', C: S4e},
  {at: U(87) - 0.3, bg: 'v21', C: S4f},
  {at: U(88) - 0.5, bg: 'v99', C: S5a},
  {at: U(89) - 0.3, bg: 'v7', C: S5b},
  {at: U(91) - 0.3, bg: 'v21', tone: 'slate', C: S5c},
  {at: U(93) - 0.3, bg: 'v99', C: S5d},
  {at: U(95) - 0.3, bg: 'v7', C: S5e},
  {at: U(101) - 0.3, bg: 'v21', tone: 'slate', C: S5f},
  {at: U(104) - 0.3, bg: 'v99', C: S5g},
  {at: U(106) - 0.5, bg: 'v7', C: S6a},
  {at: U(107) - 0.3, bg: 'v21', tone: 'slate', C: S6b},
  {at: U(111) - 0.3, bg: 'v99', C: S6c},
  {at: U(113) - 0.3, bg: 'v7', C: S6d},
  {at: U(115) - 0.3, bg: 'v21', C: S6e},
  {at: U(119) - 0.3, bg: 'v99', C: S6f},
  {at: U(122) - 0.3, bg: 'v7', C: S6g},
  {at: U(125) - 0.5, bg: 'v21', C: S7a},
  {at: U(126) - 0.3, bg: 'v99', tone: 'slate', C: S7b},
  {at: U(131) + 2.2, bg: 'v7', C: S7c}, // U130 now on the white B-READY evidence board (scenes3)
  {at: U(133) - 0.3, bg: 'v21', C: S7d},
  {at: U(135) - 0.5, bg: 'v99', tone: 'black', C: S8a},
  {at: U(136) - 0.3, bg: 'v7', C: S8b},
  {at: U(137) - 0.3, bg: 'v21', C: S8c},
  {at: U(141) - 0.3, bg: 'v99', C: S8d},
  {at: U(145) - 0.3, bg: 'v7', C: S8e},
  {at: U(147) - 0.3, bg: 'v21', tone: 'slate', C: S8f},
  {at: U(151) - 0.3, bg: 'v99', C: S8g},
  {at: U(154) - 0.5, bg: 'v7', C: S9a},
  {at: U(155) - 0.3, bg: 'v21', tone: 'slate', C: S9b},
  {at: U(158) - 0.3, bg: 'v99', C: S9c},
  {at: U(165) - 0.3, bg: 'v7', C: S9d},
  {at: U(167) - 0.3, bg: 'v21', C: S9e},
  {at: U(171) - 0.3, bg: 'v99', tone: 'slate', C: S9f},
];

export const SC2 = {S5e, S4d, S4e, S5b, S5d, S5f, S6b, S6c, S6d, S6g, S7b, S7d, S8c, S8d, S8e, S9b, S9d, S9e, S9f};

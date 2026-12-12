import React from 'react';
import {C, F} from './theme';
import {U, W, useT, prog} from './lib';
import type {SceneDef} from './scenes1';
import {Board, BoardNote, LeftPanel, PagePrint, Pin, ReviewTag, SourceTag, Thread} from './evidence';

// STYLE B evidence boards. Pages are genuine renders of the supplied PDFs:
//  docs/der_cover-001.png  UNCTAD Digital Economy Report 2024, cover (PDF p.1)
//  docs/der_p7-007.png     same report, Foreword, printed p. v (PDF p.7)
//  docs/der_p174-174.png   same report, Chapter V, printed p. 144 (PDF p.174)
//  docs/br_p1-01.png       World Bank B-READY 2025, Bangladesh economy profile, PDF p.1
// Highlight boxes come from pdftotext -bbox word coordinates at 150 dpi.

const Mono: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = '#444', size = 22}) => (
  <div style={{fontFamily: 'monospace', fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap'}}>{children}</div>
);

// UNCTAD: "business sales rise from $17 trillion in 2016 to $27 trillion in 2022 in 43 countries" (Foreword, p. v)
const EvUnctad: React.FC = () => {
  const a = U(32) - 0.3;
  const k43 = W(32, '৪৩টি');
  const k17 = W(32, 'প্রায় ১৭');
  const k27 = W(33, 'প্রায় ২৭');
  return (
    <Board at={a}>
      <PagePrint
        src="real/docs/der_p7-007.png" pw={1275} ph={1650} at={a + 0.1} screen={[1240, 470]}
        cams={[{t: a, cx: 640, cy: 830, s: 0.52}, {t: a + 1.6, cx: 640, cy: 830, s: 0.55}, {t: k43 - 0.5, cx: 590, cy: 1055, s: 1.3}, {t: k27, cx: 560, cy: 1065, s: 1.42}]}
        hls={[
          {box: [460, 1061, 563, 1082], at: k43, kind: 'box'},
          {box: [857, 1036, 957, 1057], at: k17},
          {box: [221, 1061, 261, 1082], at: k17 + 0.2},
          {box: [289, 1061, 435, 1082], at: k27},
          {box: [289, 1061, 435, 1082], at: k27 + 0.3, kind: 'under'},
        ]}
      />
      <LeftPanel w={720} />
      <Pin src="real/docs/der_cover-001.png" x={110} y={110} w={260} at={a + 0.2} rot={-5} />
      <SourceTag at={a + 0.6} x={110} y={480} w={520} inst="UNCTAD · জাতিসংঘ" doc="Digital Economy Report 2024" page="Foreword · p. v" year="2024" />
      <BoardNote at={k17} x={110} y={680} w={640} size={58}>
        <span style={{color: '#1d1d1f'}}>${'১৭'}</span> → <span style={{color: C.red}}>${'২৭'}</span> <span style={{fontSize: 40}}>ট্রিলিয়ন</span>
      </BoardNote>
      <BoardNote at={k17 + 0.3} x={110} y={760} w={640} size={28} color="#444">২০১৬ → ২০২২ · ৪৩টি দেশের ব্যবসা-প্রতিষ্ঠানের অনলাইন বিক্রি</BoardNote>
    </Board>
  );
};

// UNCTAD cross-border e-commerce: the report's own caveat, "based on very limited data" (Chapter V, p. 144)
const EvCross: React.FC = () => {
  const a = U(36) - 0.3;
  const kx = W(36, 'রপ্তানি');
  const kc = U(37);
  return (
    <Board at={a}>
      <PagePrint
        src="real/docs/der_p174-174.png" pw={1275} ph={1650} at={a + 0.1} screen={[1250, 470]}
        cams={[{t: a, cx: 640, cy: 830, s: 0.52}, {t: a + 1.2, cx: 640, cy: 830, s: 0.55}, {t: kx - 0.3, cx: 840, cy: 1270, s: 1.25}, {t: kc + 0.6, cx: 820, cy: 1295, s: 1.4}]}
        hls={[
          {box: [673, 1228, 1012, 1249], at: kx},
          {box: [673, 1253, 1012, 1274], at: kx + 0.25},
          {box: [673, 1278, 780, 1299], at: kx + 0.5},
          {box: [783, 1278, 997, 1299], at: kc - 0.2, kind: 'under'},
          {box: [673, 1303, 806, 1324], at: kc, kind: 'box'},
        ]}
      />
      <LeftPanel w={760} />
      <SourceTag at={a + 0.4} x={110} y={140} w={560} inst="UNCTAD · জাতিসংঘ" doc="Digital Economy Report 2024 · অধ্যায় ৫" page="p. 144" year="2024" />
      <BoardNote at={a + 0.8} x={110} y={330} w={600} size={50}>সীমান্ত পেরোনো <span style={{color: C.red}}>ই-কমার্স</span></BoardNote>
      <BoardNote at={a + 1.0} x={110} y={400} w={600} size={28} color="#444">বিদেশ থেকে অনলাইনে আসা অর্ডারে রপ্তানি (digitally-ordered exports)</BoardNote>
      <BoardNote at={kc} x={110} y={540} w={620} size={46} color={C.red}>“খুব সীমিত তথ্যের ভিত্তিতে”</BoardNote>
      <BoardNote at={kc + 0.2} x={110} y={605} w={620} size={26} color="#444">রিপোর্ট নিজেই অনুমানটাকে এভাবে চিহ্নিত করেছে</BoardNote>
      <ReviewTag at={a + 1.4} x={110} y={700} w={620}>এই পাতায় হিসাবটা ২০২২ সালের, প্রায় ৩ ট্রিলিয়ন ডলার। ন্যারেশনের “২০২১ · আড়াই ট্রিলিয়ন” সংখ্যাটা এই রিপোর্টের লেখায় পাওয়া যায়নি।</ReviewTag>
    </Board>
  );
};

// World Bank B-READY 2025, Bangladesh profile, PDF p.1: Topic Scores, International Trade = 52
const EvBready: React.FC = () => {
  const t = useT();
  const a = U(130) - 0.3;
  const kt = W(130, 'আন্তর্জাতিক');
  const k52 = W(130, '৫২');
  return (
    <Board at={a}>
      <PagePrint
        src="real/docs/br_p1-01.png" pw={1275} ph={1650} at={a + 0.1} screen={[1230, 500]}
        cams={[{t: a, cx: 640, cy: 830, s: 0.53}, {t: kt - 0.4, cx: 640, cy: 1200, s: 0.75}, {t: k52 - 0.2, cx: 200, cy: 1430, s: 1.5}]}
        hls={[
          {box: [95, 1295, 268, 1350], at: kt, kind: 'under'},
          {box: [110, 1380, 255, 1545], at: k52, kind: 'circle'},
        ]}
      />
      <SourceTag at={a + 0.4} x={110} y={130} w={600} inst="বিশ্বব্যাংক · WORLD BANK" doc="Business Ready (B-READY) 2025 · Bangladesh" page="economy profile · PDF p. 1" year="2025" />
      <BoardNote at={k52} x={110} y={360} w={640} size={44}>আন্তর্জাতিক বাণিজ্য</BoardNote>
      <BoardNote at={k52} x={110} y={420} w={640} size={120} color={C.red}>৫২<span style={{fontSize: 40, color: '#1d1d1f'}}> / ১০০</span></BoardNote>
      <div style={{position: 'absolute', left: 110, top: 590, opacity: prog(t, k52 + 0.6, 0.5)}}>
        <Mono>পিলার ১ · ২ · ৩ = ৪০.১৩ · ৪৭.৩৭ · ৬৮.১৫</Mono>
        <Mono>গড় ≈ ৫১.৮৮ → ৫২ (PDF পৃ. ৩১, ৩৫, ৩৭)</Mono>
        <div style={{fontFamily: F.noto, fontWeight: 600, fontSize: 22, color: '#555', marginTop: 10}}>একটি বিষয়ের স্কোর · সামগ্রিক স্কোর নয়</div>
      </div>
      <Thread at={k52 + 0.4} x1={480} y1={490} x2={1058} y2={545} />
    </Board>
  );
};

export const SCENES3: SceneDef[] = [
  {at: U(32) - 0.3, bg: 'v7', C: EvUnctad},
  {at: U(36) - 0.3, bg: 'v7', C: EvCross},
  {at: U(130) - 0.3, bg: 'v7', C: EvBready}, // holds until U(131)+2.2 so the circled 52 is seen
];

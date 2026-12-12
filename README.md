# THE HIDDEN ECONOMY: অদৃশ্য অর্থনীতি

বাংলাদেশের অনলাইন বাণিজ্য নিয়ে ১২ মিনিট ৩২ সেকেন্ডের বাংলা ডকুমেন্টারি। এই রিপোজিটরিতে ভিডিওটা বানানোর সোর্স কোড, অডিও, সাবটাইটেল, শট লিস্ট, QC রিপোর্ট আর একটা প্রিভিউ ভিডিও আছে।

A 12:32 Bengali documentary on Bangladesh's online economy, built in code with Remotion. This repository holds the source, audio, subtitles, shot list, QC report and a preview cut.

## v4: শট-বাই-শট এডিটিং ব্লুপ্রিন্ট অনুযায়ী আপডেট

`deliverables/THE_HIDDEN_ECONOMY_SHOT_BY_SHOT_PREMIUM_EDITING_BLUEPRINT.xlsx`-এর ৪১টা শট ভয়েসের একই লাইনের দৃশ্যের সঙ্গে মিলিয়ে প্রয়োগ করা হয়েছে। কোন শটে কী বদলেছে আর কী বাকি, তা আছে `deliverables/BLUEPRINT_COVERAGE.md`-এ; `shot_list.csv`-এ দুটো নতুন কলাম (`blueprint shot`, `blueprint v4 change`) যোগ হয়েছে।

- নতুন মোশন: হুকে সংখ্যা তিন ধাপে গড়ে ওঠা ও ২-ফ্রেম ফ্ল্যাশ, সিগন্যাল বার নিভে যাওয়া, ১৩ দিনের টাইমলাইন, চলন্ত পার্সেল, শাটার থেকে ফোন-দোকান, চার ধাপ এক অর্ডার কার্ডে মিশে যাওয়া, ফাঁকা খাতা, COD স্ট্যাম্প ও পেমেন্ট স্ট্যাটাস, রসিদে খরচ বাদ (কোনো বানানো অনুপাত নেই), রিটার্ন লুপ, বিচ্ছিন্ন প্ল্যাটফর্ম, শেষে শব্দে শব্দে প্রশ্ন (`project/src/blueprint.tsx`)।
- নতুন সাউন্ড ডিজাইন: ২১৩টা সিঙ্ক করা Foley/UI শব্দ (`project/scripts/sfx_blueprint.py`); মিউজিকে ব্লুপ্রিন্টের বিরতি ও ব্ল্যাকআউটে চাপা শব্দ; নতুন মিক্স স্ক্রিপ্ট `project/scripts/mix.sh` (−14 LUFS)।
- ভয়েসওভারের একটা শব্দও বদলায়নি। শেষে ২ সেকেন্ডের স্বাভাবিক টেইল যোগ হয়েছে, তাই ছবিটা এখন ৭৫২ সেকেন্ড।
- আসল ফুটেজ, রিপোর্টের স্ক্রিনশট আর লোগো এখনো বাকি (এই পরিবেশ থেকে স্টক ফুটেজ ও সরকারি সাইটে যাওয়া যায় না)।

## কী কোথায় আছে

| ফোল্ডার | ভেতরে |
|---|---|
| `deliverables/` | ৭২০p প্রিভিউ (সাবটাইটেলসহ), ৩৪ সেকেন্ডের প্রুফ ক্লিপ, বাংলা `.srt` ও `.ass`, ১৪ কলামের `shot_list.csv`, `QC_REPORT.md`, `ASSET_CREDITS.md` |
| `audio/` | রিয়াদের ভয়েসওভার (`voiceover_riyad.mp3`), ফাইনাল মিক্স (`final_mix_48k.flac`, −14 LUFS, 48 kHz স্টেরিও) |
| `project/` | পুরো Remotion প্রজেক্ট: দৃশ্য, টাইপোগ্রাফি, 3D, কালার মুড, ছবি ও ভিডিও প্লেট |

ফুল কোয়ালিটির মাস্টার ফাইল (৫৬২ MB ও ৭১৯ MB) GitHub-এর ১০০ MB ফাইল সীমার চেয়ে বড়, তাই এখানে রাখা যায়নি। সেগুলো `project/` থেকে আবার রেন্ডার করা যায় (নিচে দেখুন)।

## প্রজেক্টের গঠন (`project/`)

- `src/Root.tsx`: মূল কম্পোজিশন (1920×1080, 25 fps, 750 s), দৃশ্যের ক্রম, ক্রস-ডিজলভ, ঘোস্ট টাইপ
- `src/scenes1.tsx`, `src/scenes2.tsx`: ৬৮টা দৃশ্য, প্রতিটা ভয়েসের বাক্যের সময়ের সাথে বাঁধা (`U(i)`, `W(i, 'শব্দ')`)
- `src/lib.tsx`: টাইপোগ্রাফি ইঞ্জিন: রিড্যাকশন রিভিল, টাইপরাইটার কিকার, ওডোমিটার সংখ্যা
- `src/looks.ts`: অধ্যায়ভিত্তিক কালার মুড (নোয়ার, দিনের আলো, টিল, নেভি, সোনালি, স্টিল, ক্রিমসন, ভোর, সূর্যোদয়)
- `src/plate.tsx`, `src/plates.tsx`: ছবি ও ভিডিও প্লেট: শব্দের সাথে পাঞ্চ-ইন, হ্যান্ডহেল্ড, র‍্যাক ফোকাস, লাইট লিক, অক্ষরের ভেতর দিয়ে জুম-থ্রু
- `src/three/`: নিজস্ব 3D দৃশ্য (কনটেইনার টার্মিনাল, কনভেয়র, ভেঙে পড়া টাওয়ার)
- `src/data/align.json`: অডিওর সাথে প্রতিটা বাক্যের সময়
- `public/ai/`: Figma দিয়ে বানানো AI ছবি; `public/vid/`: আসল ড্রোন ফুটেজ (CC BY 3.0); `public/plates/`: 3D রেন্ডার; `public/fonts/`: বাংলা ফন্ট
- `scripts/render.mjs`: রেন্ডার; `scripts/assemble.sh`: অডিও যোগ, সাবটাইটেল বার্ন-ইন, প্রুফ ক্লিপ; `scripts/shotlist.py`: শট লিস্ট

## আবার রেন্ডার করতে

```bash
cd project
```

```bash
npm install
```

```bash
node scripts/render.mjs 0 18799 out/master_video_silent.mp4 4
```

`scripts/assemble.sh` চালানোর আগে `audio/mix_final.wav` লাগবে। `scripts/mix.sh` সেটা মিউজিক, SFX আর ভয়েস থেকে নতুন করে বানায় (অথবা `../audio/final_mix_48k.flac` থেকে WAV বানিয়ে নিন)। সাবটাইটেল ফাইল `out/`-এ রাখতে হবে (`deliverables/` থেকে কপি করুন)।

```bash
mkdir -p audio out && bash scripts/mix.sh && cp ../deliverables/TheHiddenEconomy_bn.* ../deliverables/shot_list.csv out/
```

```bash
bash scripts/assemble.sh
```

রেন্ডারে WebGL লাগে (3D দৃশ্যের জন্য)। Chromium headless shell-এর পাথ `project/.browser` ফাইলে লিখে রাখলে স্ক্রিপ্ট সেটা ব্যবহার করবে।

## সত্যতা ও লাইসেন্স

- ভয়েসওভারের স্ক্রিপ্ট একটুও বদলানো হয়নি।
- সব AI ছবিতে পর্দায় লেখা আছে "AI-জেনারেটেড প্রতীকী ছবি · আসল ঘটনা বা ব্যক্তি নয়"। 3D দৃশ্যে লেখা "3D পুনর্নির্মাণ"।
- আসল ফুটেজ: Nishaan Ahmed, "Cinematic BANGLADESH in 4K", Wikimedia Commons, CC BY 3.0। পর্দায় ক্রেডিট দেওয়া আছে।
- কোনো ফেক স্ক্রিনশট বা বানানো ডকুমেন্ট নেই। যাচাই দরকার এমন সংখ্যা চিহ্নিত আছে (বিস্তারিত `deliverables/QC_REPORT.md`)।
- বিস্তারিত ক্রেডিট ও লাইসেন্স: `deliverables/ASSET_CREDITS.md`।
- স্টাইলের রেফারেন্স ভিডিও তৃতীয় পক্ষের, তাই সেটা বা তার ফ্রেম এখানে রাখা হয়নি।

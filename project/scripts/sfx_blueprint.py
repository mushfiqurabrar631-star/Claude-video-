# v4: layered Foley / UI sound design from the editing blueprint (column "Sound Design / SFX").
# All sounds are synthesized here (no third-party audio). Output: audio/sfx_bp.wav, 48 kHz stereo.
# Layers follow the Animation Bible: B) action Foley, C) UI/graphic ticks, E) low impacts only on major reveals.
import numpy as np, json, wave, re
SR = 48000; TOT = 752.0; N = int(SR * TOT)
A = json.load(open('src/data/align.json'))
U = lambda i: A[i]['start']; UE = lambda i: A[i]['end']
def _clean(x): return re.sub(r'[\s,।?:"“”\-–]', '', x)
def _wl(x): return sum(3 if re.match(r'[০-৯0-9]', c) else 1 for c in x)
def W(i, sub, frac=0.0):
    f = _clean(A[i]['text']); k = f.index(_clean(sub))
    return A[i]['start'] + (_wl(f[:k]) + frac * _wl(_clean(sub))) / _wl(f) * (A[i]['end'] - A[i]['start'])
rng = np.random.default_rng(42)
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
def add(sig, at, g=1.0, pan=0.0):
    i0 = int(at * SR); i1 = min(N, i0 + len(sig)); s = sig[:i1 - i0] * g
    L[i0:i1] += s * np.sqrt(0.5 * (1 - pan)); R[i0:i1] += s * np.sqrt(0.5 * (1 + pan))
def tt(d): return np.arange(int(d * SR)) / SR
def lp(x, k):  # moving-average low-pass
    return np.convolve(x, np.ones(k) / k, 'same')
def bp(x, k1, k2): return lp(x, k1) - lp(x, k2)
# ---- sound palette ----
def click(f=2400, d=0.025):
    t = tt(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 260) + rng.normal(0, 0.3, len(t)) * np.exp(-t * 600)).astype(np.float32)
def tick(): return click(3200, 0.02) * 0.6
def paper(d=0.35):
    t = tt(d); n = bp(rng.normal(0, 1, len(t)), 3, 30)
    return (n * np.exp(-t * 9) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t) ** 2)).astype(np.float32)
def swipe(d=0.45):  # marker / swipe: band noise rising then falling
    t = tt(d); n = bp(rng.normal(0, 1, len(t)), 2, 12)
    return (n * np.sin(np.pi * t / d) ** 2 * 0.7).astype(np.float32)
def beep(f=1760, d=0.12):
    t = tt(d); return (np.sin(2 * np.pi * f * t) * np.minimum(1, t * 400) * np.exp(-t * 18)).astype(np.float32)
def chime():
    t = tt(0.9); return ((np.sin(2 * np.pi * 1318 * t) + 0.7 * np.sin(2 * np.pi * 1975 * t) * (t > 0.09)) * np.exp(-t * 5) * np.minimum(1, t * 300) * 0.5).astype(np.float32)
def thud(f=80, d=0.4):
    t = tt(d); return (np.sin(2 * np.pi * f * np.exp(-t * 6) * t * 3) * np.exp(-t * 11) + lp(rng.normal(0, 0.5, len(t)), 8) * np.exp(-t * 40)).astype(np.float32)
def stamp():
    s = thud(70, 0.5).copy(); p = paper(0.12) * 0.5; s[:len(p)] += p; return s
def tape(d=0.55):  # tape rip: noisy with fast amplitude flutter
    t = tt(d); n = bp(rng.normal(0, 1, len(t)), 2, 9)
    return (n * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 70 * t * (1 + t)))) * np.exp(-t * 3) * 0.6).astype(np.float32)
def printer(d=0.7):
    t = tt(d); return ((np.sign(np.sin(2 * np.pi * 120 * t)) * 0.25 + bp(rng.normal(0, 1, len(t)), 4, 20) * 0.4) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, t * 40) * np.minimum(1, (d - t) * 40)).astype(np.float32)
def shutter():
    s = np.zeros(int(0.18 * SR), np.float32); c = click(1800, 0.03); s[:len(c)] += c; s[int(0.07 * SR):int(0.07 * SR) + len(c)] += c * 0.8
    return s + paper(0.18)[:len(s)] * 0.3
def roll(d=0.9):  # metal shutter rolling
    t = tt(d); n = bp(rng.normal(0, 1, len(t)), 3, 40)
    return (n * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 34 * t))) * np.minimum(1, t * 10) * np.minimum(1, (d - t) * 6) * 0.5).astype(np.float32)
def pop(): t = tt(0.08); return (np.sin(2 * np.pi * (600 + 900 * t / 0.08) * t) * np.exp(-t * 50) * 0.6).astype(np.float32)
def hum(d):
    t = tt(d); return ((np.sin(2 * np.pi * 50 * t) + 0.4 * np.sin(2 * np.pi * 100 * t)) * 0.12).astype(np.float32)
def dropout(d=0.5):  # broadband noise that cuts dead
    t = tt(d); return (rng.normal(0, 1, len(t)) * np.minimum(1, t * 12) * 0.22).astype(np.float32)
def zipper(d=0.4):
    t = tt(d); return (bp(rng.normal(0, 1, len(t)), 2, 6) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 140 * t))) * np.sin(np.pi * t / d) * 0.5).astype(np.float32)
def scan(d=1.6):
    t = tt(d); return (np.sin(2 * np.pi * (300 + 500 * t / d) * t) * 0.15 * np.sin(np.pi * t / d)).astype(np.float32)
def lock():
    s = click(900, 0.04) * 0.9; c = click(2200, 0.02) * 0.5; s[:len(c)] += c; return s
def keys(n=5):
    s = np.zeros(int(0.12 * SR * n), np.float32)
    for k in range(n):
        c = click(1500 + 300 * (k % 3), 0.03) * 0.6; o = int(k * 0.11 * SR); s[o:o + len(c)] += c
    return s
# ---- cue sheet (timed to the voice alignment, matching the picture) ----
cues = []
C = lambda f, at, g=1.0, pan=0.0: cues.append((f, at, g, pan))
# 1 hook: digital alert cluster, paper ticks synced to the slips, broadband drop-out
for k in range(3): C(beep(1568 + 200 * k, 0.09), 0.25 + k * 0.16, 0.35, -0.3 + 0.3 * k)
for k in range(14): C(tick(), U(1) - 0.55 + k * 0.035 + 0.3, 0.35, ((k % 5) - 2) * 0.2)
C(dropout(0.45), U(2) - 0.5, 0.6)
# 2 blackout: hum, relay click on the cut, signal bars, hum dips out
C(hum(W(2, 'বন্ধ ছিল') - U(2) + 0.2), U(2), 0.5)
C(click(700, 0.05), W(2, 'বন্ধ ছিল'), 0.9)
for k in range(4): C(tick(), W(2, 'বন্ধ ছিল') - 0.4 + (3 - k) * 0.28, 0.5, 0.4)
# 3 e-CAB card: paper, marker, 13 timeline ticks
C(paper(), U(3) + 0.3, 0.7, 0.2); C(swipe(0.6), W(3, 'প্রায় ১'), 0.5)
for k in range(13): C(tick(), W(3, 'এই ১৩ দিনে') - 0.2 + 2.0 * k / 12, 0.45, -0.4 + 0.8 * k / 12)
# 4 no showroom: shutter, phone tap, tape rip
C(roll(0.8), U(4) + 0.1, 0.45, -0.3)
C(click(1900, 0.03), W(5, 'ফেসবুক পেজ'), 0.5); C(click(1900, 0.03), W(5, 'মোবাইল ফোন'), 0.5); C(tape(), W(5, 'কুরিয়ারের'), 0.45)
# 5 journey: machine, shutter, UI tap, payment chime, label printer
C(printer(0.6) * 0.7, W(7, 'ছোট কারখানায়'), 0.4, -0.5); C(shutter(), U(8), 0.6); C(click(2600, 0.02), U(9), 0.4)
C(click(2600, 0.02), W(10, 'গুগলে'), 0.4); C(beep(1046, 0.1), W(10, 'অর্ডার দিলেন'), 0.35); C(chime(), W(10, 'মোবাইল ব্যাংকিংয়ে'), 0.35); C(printer(), U(11) + 0.6, 0.35, 0.4)
# 6 network: map pin clicks
for w in ['পণ্য', 'প্রযুক্তি', 'টাকা', 'তথ্য', 'অনেক মানুষের']: C(click(1200, 0.04), W(14, w), 0.45, 0.2)
# 7 shop -> digital storefront: metal shutter, swipe
C(roll(0.9), W(25, 'বদলে দিয়েছে') - 0.3, 0.5, -0.2); C(swipe(0.4), U(26) - 0.3, 0.4)
# 8 buyer journey: taps, checkout confirmation
for w in ['ভিডিও', 'গুগলে', 'ওয়েবসাইটে', 'অর্ডার দিলেন']: C(click(2400, 0.02), W(29 if w != 'ভিডিও' else 28, w), 0.4)
C(chime(), U(30) - 0.05, 0.3)
# 9 UNCTAD: page turn, block-set impacts
pass  # v5: the UNCTAD figures are now on the evidence board; cues below
# 11 Facebook commerce: message pops, typing, tape
C(pop(), U(44) + 0.2, 0.5); C(pop(), U(45), 0.5); C(keys(4), W(46, 'ঠিকানা নেওয়া') - 0.4, 0.35); C(pop(), W(46, 'ঠিকানা নেওয়া'), 0.5); C(tape(), W(46, 'কুরিয়ারে পার্সেল'), 0.4)
# 12 COD: stamp, footsteps-like thuds, confirmation tone on the status flip
C(stamp(), W(47, 'প্রধান পদ্ধতি'), 0.8); C(chime(), W(48, 'হাতে না পেয়ে') + 0.5, 0.3)
# 13 employment: light counter ticks, tape dispenser
for k in range(10): C(tick(), W(50, 'সাড়ে ৩ লাখ') + k * 0.13, 0.3)
for k in range(6): C(tick(), W(51, '২ লাখ') + k * 0.15, 0.3)
C(tape(0.4), U(51) + 2.5, 0.25)
# 14 ledger: page flip, pencil scratch
C(paper(0.6), U(52) + 0.2, 0.5); C(swipe(0.3) * 0.6, W(53, 'কত টাকা'), 0.4)
# 15 sourcing: paper ticket, pencil circle
C(paper(0.3), U(59), 0.5); C(swipe(0.7), U(59) + 0.8, 0.35)
# 16 content: shutter freeze, keyboard taps, ad whoosh
C(shutter(), W(60, 'ছবি তোলা'), 0.7); C(keys(5), W(60, 'বিবরণ'), 0.35); C(swipe(0.5), W(60, 'বিজ্ঞাপন'), 0.35)
# 17 fulfilment: printer, tape, scanner beep, bag zip
C(printer(), W(62, 'প্যাকেট'), 0.35); C(tape(), W(62, 'গুদাম'), 0.35); C(beep(2093, 0.08), W(62, 'পেমেন্ট'), 0.4); C(zipper(), W(62, 'কুরিয়ার বুক'), 0.4); C(thud(140, 0.25), W(62, 'ক্রেতার হাতে'), 0.4)
# 18 professions: distinct taps per job
for k, w in enumerate(['কারখানার শ্রমিক', 'আমদানিকারক', 'ফটোগ্রাফার', 'ডিজাইনার', 'কনটেন্ট নির্মাতা', 'ডিজিটাল মার্কেটার', 'সফটওয়্যার ডেভেলপার', 'পেমেন্ট কোম্পানি', 'গুদামকর্মী', 'ডেলিভারিম্যান']):
    C(click(900 + 180 * k, 0.03), W(64, w), 0.35, -0.5 + k / 9)
# 19 sale vs profit: receipt printer, calculator key + low thud per deduction
C(printer(0.9), W(69, 'বিক্রির টাকা'), 0.3)
for w in ['পণ্যের দাম', 'বিজ্ঞাপন', 'কর্মীর বেতন', 'প্যাকেট', 'ডেলিভারি', 'ফেরত আসা পণ্য', 'আর কর']:
    C(click(1700, 0.03), W(69, w), 0.4); C(thud(90, 0.25), W(69, w) + 0.05, 0.3)
# 20 market size: two paper placements, opposing ticks
C(paper(0.3), U(75), 0.6, -0.4); C(paper(0.3), U(76), 0.6, 0.4); C(tick(), U(77) + 0.2, 0.4, -0.5); C(tick(), U(77) + 0.4, 0.4, 0.5)
# 21 card: POS beep, card tap, data ticks
C(click(1200, 0.03), U(80) + 0.1, 0.4); C(beep(2349, 0.1), U(80) + 0.3, 0.4)
for k in range(10): C(tick(), U(80) + 0.5 + k * 0.22, 0.25)
# 23-24 import: container clank, scanner sweep, paper stamp, pen
C(thud(60, 0.6), U(89) + 0.2, 0.4); C(scan(1.8), W(94, 'কাস্টমস'), 0.6); C(stamp(), W(94, 'অনুমতি'), 0.5); C(swipe(0.3), W(94, 'ডলারে'), 0.3)
# 25 trade balance: two weighted impacts
C(thud(70, 0.5), W(95, 'রপ্তানি'), 0.5); C(thud(60, 0.5), U(96), 0.55)
# 26 export goods: fabric brush, stitch pull, leather tap
C(paper(0.4), W(112, 'হস্তশিল্প'), 0.35); C(swipe(0.3), W(112, 'পাটের'), 0.3); C(click(600, 0.05), W(112, 'চামড়ার'), 0.45)
# 27 standards: precise ticks, seal press
for w in ['পণ্যের মান', 'আন্তর্জাতিক মানদণ্ড', 'ঠিক সময়ে', 'ভালো প্যাকেজিং', 'কাস্টমসের কাগজ', 'ডলারে টাকা', 'অভিযোগ']: C(tick(), W(114, w) + 0.3, 0.45)
C(thud(120, 0.3), UE(114), 0.4)
# 28 circular: paper slide, stamp thump, marker, focus tick
C(paper(0.5), U(116), 0.6); C(stamp(), U(116) + 0.6, 0.45); C(swipe(0.5), W(118, 'প্রতি চালানে'), 0.4); C(swipe(0.5), W(118, '৫ হাজার'), 0.4); C(tick(), U(118) - 0.1, 0.3)
# 29 export obstacles: stapler, paper shuffle, scanner
C(click(500, 0.05), U(120), 0.5); C(paper(0.5), U(121), 0.45)
for k in range(5): C(beep(1200, 0.06), U(124) + 0.6 + k * 1.3, 0.25)
# 31 B-READY: page turn, gauge ticks, restrained low hit
pass  # v5: B-READY now on the evidence board; cues below
C(thud(55, 0.6), W(130, '৫২'), 0.5)
# 32 institutions: gate latch / stamp per institution
for w in ['নীতিনির্ধারক', 'ব্যাংক', 'কাস্টমস', 'বন্দর', 'প্রযুক্তি']: C(click(800, 0.05), W(134, w), 0.45)
# 33 trust: parcel open, muted error tick
C(paper(0.5), U(138), 0.45); C(beep(330, 0.15), W(138, 'অন্য রঙ'), 0.4)
# 34 money: return scan beep, box set-downs, calculator tick
C(beep(1568, 0.08), W(144, 'পার্সেল না নিলে'), 0.4)
for k in range(6): C(thud(130, 0.2), W(144, 'পার্সেল না নিলে') + 0.3 + k * 0.25 + 0.3, 0.3)
# 35 platform: connection cut, one low impact
C(dropout(0.25), W(146, 'থেমে যায়') - 0.25, 0.5); C(thud(50, 0.7), W(146, 'থেমে যায়'), 0.5)
# 36 95%: short paper tick
C(paper(0.25), U(148), 0.4)
# 37 resilience: four soft lock clicks, reconnect tone
for w in ['একাধিক', 'নিজের ওয়েবসাইট', 'ক্রেতার ফোন', 'কয়েক রকম']: C(lock(), W(151, w), 0.5)
C(chime(), W(151, 'কয়েক রকম') + 0.6, 0.3)
# 38 two roads: inbound ship-horn-like low tone left, outbound scan right
t_ = tt(1.4); C((np.sin(2 * np.pi * 110 * t_) * np.sin(np.pi * t_ / 1.4) * 0.25).astype(np.float32), U(159), 0.6, -0.6); C(beep(1760, 0.1), U(161), 0.35, 0.6)
# 39 future: quality tick, delivery scan, secure payment confirmation
C(tick(), W(164, 'ভালো মানের'), 0.4); C(beep(2093, 0.08), W(164, 'নির্ভরযোগ্য'), 0.35); C(chime(), W(164, 'নিরাপদ'), 0.3)
# 40 callback: opening alert motif transformed into one smooth connected signal; tape and scanner
C(tape(0.4), W(168, 'গুদাম'), 0.25); C(beep(2093, 0.08), W(168, 'কুরিয়ারের'), 0.3)
for k in range(3): C(beep(1568 + 200 * k, 0.25), W(168, 'হাজার মাইল') + 0.6 + k * 0.12, 0.25)
# v5 evidence boards (STYLE B): page slide on entry, soft marker swipes on the highlights, pen circle on the B-READY 52
for at in [U(32) - 0.3, U(36) - 0.3, U(130) - 0.3]: C(paper(0.45), at, 0.4, -0.2)
C(swipe(0.35), W(32, '৪৩টি'), 0.22); C(swipe(0.35), W(32, 'প্রায় ১৭'), 0.22); C(swipe(0.35), W(33, 'প্রায় ২৭'), 0.22)
C(swipe(0.4), W(36, 'রপ্তানি'), 0.22); C(swipe(0.35), U(37), 0.22); C(swipe(0.6), W(130, '৫২'), 0.25)
for f, at, g, pan in cues: add(f, at, g, pan)
x = np.stack([L, R], 1); x = np.clip(x * 0.6, -1, 1)
with wave.open('audio/sfx_bp.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
print('cues', len(cues))

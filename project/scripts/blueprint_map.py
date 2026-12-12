# Maps the 41 shots of the editing blueprint onto the film's scenes and records what v4 applied.
# Writes: ../deliverables/BLUEPRINT_COVERAGE.md and adds two columns to ../deliverables/shot_list.csv
import csv, openpyxl, sys
BP = sys.argv[1] if len(sys.argv) > 1 else '../deliverables/THE_HIDDEN_ECONOMY_SHOT_BY_SHOT_PREMIUM_EDITING_BLUEPRINT.xlsx'
rows = list(openpyxl.load_workbook(BP, data_only=True)['Shot List'].iter_rows(min_row=2, values_only=True))
M = {
 1: ('H1', 'Number builds in 3 beats (১,৭০০ / কোটি / টাকা); order slips fly in and assemble; 2-frame white flash on the hit; small qualifier "ডিজিটাল কমার্স খাতের e-CAB অনুমান". SFX: alert cluster, slip ticks, low hit, broadband drop-out. Music opens near-silent.'),
 2: ('H2', 'Archive-style date stamp "জুলাই ২০২৪" types on, second line fades in ("ইন্টারনেট ও ফেসবুক বন্ধ"); signal bars drain one by one; connection line across the map breaks; CRT/no-signal scanlines. SFX: hum, relay click, bar ticks. Music muffled (low-pass) for ~1.2 s.'),
 3: ('H2', 'Source card: e-CAB in small caps, "প্রায়" and the figure on separate levels, marker highlight on the figure, 13-day timeline draws left to right. No fabricated report page. SFX: paper, marker swipe, 13 timeline ticks.'),
 4: ('H3', '"শোরুম নেই।" lands first, then "আছে পেজ, ফোন, কুরিয়ার।" in three staggered beats. SFX: shutter roll, phone taps, tape rip.'),
 5: ('H5', 'One word per stage (তৈরি / ছবি / বিজ্ঞাপন / খোঁজ / অর্ডার / পেমেন্ট / ডেলিভারি) with a parcel travelling the connector line. Platform names removed from the labels. SFX: machine, shutter, UI tap, payment chime, label printer.'),
 6: ('H6', 'Light pulses travel along each route once its node (পণ্য/প্রযুক্তি/টাকা/তথ্য/মানুষ) is named. SFX: map pin clicks.'),
 7: ('S1b, S1c', 'Motivated match cut: a metal shop shutter rolls up to reveal a phone-shaped storefront; caption "দোকান → ডিজিটাল দোকান". Generic UI, no trademarked storefront. SFX: metal shutter, swipe.'),
 8: ('S1d', 'Steps tagged দেখা → খোঁজা → দাম মেলানো → অর্ডার, then the four collapse into one order card. SFX: taps, checkout confirmation.'),
 9: ('S1f', '43 small country markers show the survey scope; 17T and 27T on the same scale; B2B caveat stays on screen. SFX: page turn, two block-set impacts.'),
 10: ('S1g', 'The 2.5T figure sits in a dotted-outline map legend with year and "experimental estimate"; note that the arcs are illustrative, not measured routes.'),
 11: ('S2b, S2c', 'Channel strip পেজ | লাইভ | ইনবক্স | কুরিয়ার | COD; comment and inbox bubbles; UI labelled as reconstruction. SFX: message pops, typing, tape.'),
 12: ('S2d', 'COD lands as a stamp on a parcel; "Cash on Delivery" paired with the Bangla; payment status flips from pending to paid; no percentage. SFX: stamp thump, confirmation tone.'),
 13: ('S2e', 'Two separate counters (~৩.৫ লাখ সরাসরি, ~২ লাখ খণ্ডকালীন), each with its own e-CAB source tag; "not a national census". SFX: counter ticks.'),
 14: ('S2f', 'Dark ledger: rows of an invisible register appear and stay blank; nothing is counted. SFX: page flip, pencil.'),
 15: ('S3b, S3c', '"একটি অর্ডার = বহু ধাপ"; an order slip anchors the sourcing sequence and a red pencil circles the item. SFX: paper ticket, pencil.'),
 16: ('S3d', 'Camera-shutter frame freeze on "ছবি তোলা". SFX: shutter, keyboard, ad whoosh.'),
 17: ('S3e', 'One parcel travels through the connected stations, pausing at each as it is named. SFX: printer, tape, scanner beep, bag zip.'),
 18: ('S3f', 'Header "একটি অর্ডারের পেছনে বহু পেশা"; a distinct tap per profession.'),
 19: ('S3h', 'Rebuilt: "বিক্রি ≠ লাভ" thesis plus a receipt that subtracts each cost. The old proportional cost bar (made-up shares) was removed; costs are equal steps with no amounts and the remainder is "?". SFX: receipt printer, calculator key + low thud per deduction.'),
 20: ('S4b, S4c', 'Two separate source cards, never averaged; a question mark stays between them. Music dips at "কেউ নিশ্চিত জানে না". SFX: two paper placements, opposing ticks.'),
 21: ('S4d', '৳ figure counts to ২,১৮৫ কোটি with a "শুধু কার্ড" tag; MFS and COD shown excluded. SFX: card tap, POS beep, data ticks.'),
 22: ('S4e', 'Caption "জেলার বিক্রেতা → দূরের ক্রেতা" and a tag that the route is illustrative, not a named district or seller.'),
 23: ('S5b, S5c', '"অনলাইন খোঁজা সহজ; আমদানি জটিল"; tag that imports do not all come from one or two countries. SFX: container clank.'),
 24: ('S5d', 'Checklist gates plus a container scan line; no fake customs interface. SFX: scanner sweep, stamp, pen.'),
 25: ('S5e', 'Already met (two columns, FY2025 labels, whole-country caveat, verification flag). SFX: two weighted impacts.'),
 26: ('S6c', 'A nakshi-kantha running stitch threads the product cards and becomes a route line. SFX: fabric brush, stitch pull, leather tap.'),
 27: ('S6d', 'Already met (checklist tied to each requirement). SFX: precise ticks, seal press.'),
 28: ('S6e', 'Circular number FEPD-1 No. 12 and date pinned; marker highlights the clause and the $5,000 figure; flag that exact wording and exception still need checking in the official PDF. Music drops under the legal wording. SFX: paper slide, stamp, marker.'),
 29: ('S6f, S6g', 'The shipment stalls at each link of the export chain. SFX: stapler, paper shuffle, scanner beeps.'),
 30: ('S7b', 'Already met (layers pulse as the narration names them).'),
 31: ('S7c', 'Note "রিপোর্টে ৫১.৮৯ → রাউন্ড করে ৫২"; category-only label kept. Music pauses at the score. SFX: page turn, gauge ticks, low hit. Earlier QC conflict (a report of 54) is still open.'),
 32: ('S7d', 'Headline now "লাগে পুরো ব্যবস্থার সমন্বয়"; institutions ring. SFX: a gate latch per institution.'),
 33: ('S8c', 'Red outline marks the mismatch with a short jitter; tag that it is an illustrative example, not a real complaint. SFX: parcel open, muted error tick.'),
 34: ('S8d', 'Return loop arrow at the parcel-return node; unsold stock piles up; no money values. SFX: return beep, box set-downs.'),
 35: ('S8e', '"সংযোগ বিচ্ছিন্ন" on the single storefront; website / marketplace / customer list stay as faint ghost alternatives. SFX: connection cut, one low impact.'),
 36: ('S8f', '95% shown as an attributed quote card ("ই-ক্যাবের বক্তব্য", "প্রায় ৯৫% লেনদেন থেমে ছিল"), separate from any context image. No archive footage used.'),
 37: ('S8g', 'Once the four channels are named a frame locks around them. SFX: four lock clicks, reconnect tone.'),
 38: ('S9c', 'Two routes diverge; tag that the routes are conceptual, not trade-flow data. SFX: inbound low tone left, outbound scan right.'),
 39: ('S9c', 'Capability list assembles as spoken. SFX: quality tick, delivery scan, payment confirmation.'),
 40: ('S9e', 'Callback: a parcel rides the completed route; caption "একটি ছোট অনলাইন দোকান → একটি অর্থনৈতিক নেটওয়ার্ক". SFX: the opening alert motif returns as one connected signal.'),
 41: ('S9f', 'After the last spoken word: Bangladesh on the world map with one route line; the question "আমরা কি শুধু ক্রেতা, নাকি বিশ্ববাজারের বিক্রেতাও?" unfolds word by word; title locks; natural tail; cut to black. Film extended from 750.0 s to 752.0 s for the tail; narration untouched.'),
}
scene2bp = {}
for k, (sc, _) in M.items():
    for s in sc.split(', '): scene2bp.setdefault(s, []).append(k)
p = '../deliverables/shot_list.csv'
r = list(csv.DictReader(open(p, encoding='utf-8')))
fn = [f for f in r[0].keys() if f not in ('blueprint shot', 'blueprint v4 change')] + ['blueprint shot', 'blueprint v4 change']
for x in r:
    ks = scene2bp.get(x['shot'], [])
    x['blueprint shot'] = ' / '.join(f'#{k}' for k in ks)
    x['blueprint v4 change'] = ' | '.join(M[k][1] for k in ks)
    if x['shot'] == 'S9f': x['end'] = '12:32.00'
with open(p, 'w', encoding='utf-8', newline='') as f:
    w = csv.DictWriter(f, fieldnames=fn); w.writeheader(); w.writerows(r)
md = ['# Blueprint coverage (v4)', '',
      'Source: `THE_HIDDEN_ECONOMY_SHOT_BY_SHOT_PREMIUM_EDITING_BLUEPRINT.xlsx` (41 shots), kept in this folder.',
      'The blueprint timecodes are provisional (its Fact QC sheet says so), so each shot is matched to the scene that carries the same voice line. The voice is unchanged.', '',
      '| # | Blueprint beat | Approx TC (blueprint) | Film scene | What v4 applied |', '|---|---|---|---|---|']
for row in rows:
    if not row[0]: continue
    n = int(row[0]); sc, ch = M[n]
    md.append(f'| {n} | {row[2]} | {row[1]} | {sc} | {ch} |')
md += ['', '## Not done, and why', '',
       '- **Real footage** (30 of 41 shots list real, CC or archive footage as their asset type): this session\'s network blocks Pexels, Pixabay, Mixkit, Coverr, Internet Archive and Wikimedia Commons, so no clip could be downloaded or licence-checked. Status stays **TO SOURCE / DOWNLOAD**. The existing AI stills (labelled) and the 6 CC BY 3.0 drone clips remain the photographic layer.',
       '- **Report screenshots** (e-CAB clipping, UNCTAD page, Bangladesh Bank table and circular PDF, World Bank B-READY PDF): the official sites are not reachable from here, and the blueprint forbids fabricated pages, so they stay as source cards with the source named on screen.',
       '- **Archive footage for #36** (CC0 Muradpur clip): not reachable; the 95% claim is shown as a quote card only.',
       '- **Photoreal 3D maps** (#6, #30, #38): the scenes use the existing vector maps with route animation.',
       '- **Logos** (e-CAB, Facebook, Bangladesh Bank): not used; official brand assets were not available.']
open('../deliverables/BLUEPRINT_COVERAGE.md', 'w', encoding='utf-8').write('\n'.join(md) + '\n')
print('ok', len(r))

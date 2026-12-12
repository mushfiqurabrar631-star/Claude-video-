# v5: builds ASSET_LIBRARY/ (copies, never moves), the asset inventory, licence register, asset usage,
# scene-level QC report and PROJECT_NOTES from one asset table, so they cannot disagree.
# usage: python3 scripts/build_reports.py <inbox_dir> <out_root>
import json, os, re, shutil, subprocess, sys
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from PIL import Image

INBOX, ROOT = sys.argv[1], sys.argv[2]
PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = os.path.dirname(PROJ)
LIB, OUT = os.path.join(ROOT, 'ASSET_LIBRARY'), os.path.join(ROOT, 'OUTPUT')
A = json.load(open(os.path.join(PROJ, 'src/data/align.json')))
U = lambda i: A[i]['start']
fmt = lambda s: f'{int(s // 60):02d}:{s % 60:05.2f}'

# ---------- scene timeline, read from the code ----------
def scene_times():
    sc = []
    for f in ['scenes1.tsx', 'scenes2.tsx', 'scenes3.tsx']:
        for m in re.finditer(r"\{at: (?:U\((\d+)\)\s*([+-])\s*([\d.]+)|(0)),[^}]*C: (\w+)\}", open(os.path.join(PROJ, 'src', f)).read()):
            at = 0.0 if m.group(4) else U(int(m.group(1))) + (1 if m.group(2) == '+' else -1) * float(m.group(3))
            sc.append((at, m.group(5)))
    sc.sort()
    return {n: (a, sc[i + 1][0] if i + 1 < len(sc) else 752.0) for i, (a, n) in enumerate(sc)}
ST = scene_times()
def span(names):
    return min(ST[n][0] for n in names), max(ST[n][1] for n in names)
def narration(a, b):
    return ' '.join(u['text'] for u in A if a - 0.05 <= u['start'] < b - 0.05)

PX = 'Pexels License (inferred from the Pexels-style filename only)'
WMC = 'Wikimedia Commons (inferred from the filename); licence and author NOT VERIFIED'
NV = 'NOT VERIFIED'
NC = 'NOT CLEARED'
# filename, type, subject, category folder, source URL, creator, licence, attribution, scene(s), status, reason, rights status
ASSETS = [
 ('15188949_2560_1440_25fps.mp4', 'video', 'Aerial: wide river with many cargo vessels at anchor and an industrial shore. Likely an outer-anchorage scene; the location is NOT verified as Chattogram/Karnaphuli.', 'VIDEO/PORT_AND_SHIPPING', 'unknown (Pexels ID 15188949 inferred: pexels.com/video/15188949)', 'unknown', PX, 'Creator name and page URL must be added before publication', 'S6g', 'SELECTED', '', NV),
 ('15665030_3840_2160_60fps.mp4', 'video', 'Dhaka street under the metro-rail viaduct: Bengali signage, parked motorbikes, roadside vendor.', 'VIDEO/INFRASTRUCTURE', 'unknown (Pexels ID 15665030 inferred)', 'unknown', PX, 'Creator name and page URL must be added before publication', 'S7b', 'SELECTED', '', NV),
 ('17560171_3840_2160_60fps.mp4', 'video', 'Power-loom weaving shed, machines running.', 'VIDEO/GARMENT_AND_TEXTILE', 'unknown (Pexels ID 17560171 inferred)', 'unknown', PX, 'Creator name and page URL must be added before publication', 'H5', 'SELECTED', '', NV),
 ('17648473_3840_2160_60fps.mp4', 'video', 'Weaver working a loom (medium shot).', 'VIDEO/GARMENT_AND_TEXTILE', 'unknown (Pexels ID 17648473 inferred)', 'unknown', PX, 'Creator name and page URL must be added before publication', 'S4e', 'SELECTED', '', NV),
 ('18092455-hd_1920_1080_30fps.mp4', 'video', 'Garment sewing line, women operators in uniform. Country not verified from the frame.', 'VIDEO/GARMENT_AND_TEXTILE', 'unknown (Pexels ID 18092455 inferred)', 'unknown', PX, 'Creator name and page URL must be added before publication', 'S3f', 'SELECTED', '', NV),
 ('Cargo_Ship-ctg.jpg', 'image', 'Container ship alongside a quay; filename says Chittagong (ctg).', 'IMAGES/CHITTAGONG_PORT', 'https://commons.wikimedia.org/wiki/File:Cargo_Ship-ctg.jpg (inferred from filename)', 'unknown', WMC, 'Author + licence from the Commons file page must be credited', 'S5f', 'SELECTED', '', NV),
 ('Chittagong-port.JPG', 'image', 'Container yard with a straddle carrier; filename says Chittagong port.', 'IMAGES/CHITTAGONG_PORT', 'https://commons.wikimedia.org/wiki/File:Chittagong-port.JPG (inferred)', 'unknown', WMC, 'Author + licence from the Commons file page must be credited', 'S5d', 'SELECTED', '', NV),
 ('Container_yard_in_Port_Of_Chittagong.JPG', 'image', 'Rail-side container yard, Maersk boxes; filename says Port of Chittagong.', 'IMAGES/CHITTAGONG_PORT', 'https://commons.wikimedia.org/wiki/File:Container_yard_in_Port_Of_Chittagong.JPG (inferred)', 'unknown', WMC, 'Author + licence from the Commons file page must be credited', 'S5e', 'SELECTED', '', NV),
 ('Working_conditions_of_Garment_workers_in_Bangladesh.jpg', 'image', 'Large garment factory floor, many sewing stations.', 'IMAGES/GARMENTS', 'https://commons.wikimedia.org/wiki/File:Working_conditions_of_Garment_workers_in_Bangladesh.jpg (inferred)', 'unknown', WMC, 'Author + licence from the Commons file page must be credited', 'S9e', 'SELECTED', '', NV),
 ('Nakshi_Kantha_craftswoman.jpg', 'image', 'Woman embroidering a nakshi kantha.', 'IMAGES/JUTE_AND_HANDICRAFTS', 'https://commons.wikimedia.org/wiki/File:Nakshi_Kantha_craftswoman.jpg (inferred)', 'unknown', WMC, 'Author + licence from the Commons file page must be credited', 'S6c', 'SELECTED', '', NV),
 ('Market_in_Bangladesh.jpg', 'image', 'Man carrying a basket of green beans at a market (portrait frame).', 'IMAGES/MARKETS', 'https://commons.wikimedia.org/wiki/File:Market_in_Bangladesh.jpg (inferred)', 'unknown', WMC, 'Author + licence from the Commons file page must be credited', 'S3c', 'SELECTED', '', NV),
 ('Biggest_Floating_Jute_Market.jpg', 'image', 'Floating jute market (250 px thumbnail).', 'IMAGES/JUTE_AND_HANDICRAFTS', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Thumbnail only (250 px wide); unusable at 1080p. Download the original from Commons to use it.', NV),
 ('RMG_Bangladesh.jpg', 'image', 'Garment workers (250 px thumbnail).', 'IMAGES/GARMENTS', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Thumbnail only (250 px); unusable at 1080p.', NV),
 ('Dhaka_New_Market_(05).jpg', 'image', 'Dhaka New Market (250 px thumbnail).', 'IMAGES/MARKETS', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Thumbnail only (250 px); unusable at 1080p.', NV),
 ('A_village_path_through_jute_sticks_in_Bangladesh.jpg', 'image', 'Village path through jute sticks (250 px thumbnail).', 'IMAGES/JUTE_AND_HANDICRAFTS', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Thumbnail only (250 px); unusable at 1080p.', NV),
 ('Delighted_at_fair_price.jpg', 'image', 'Jute farmer smiling (250 px thumbnail).', 'IMAGES/JUTE_AND_HANDICRAFTS', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Thumbnail only (250 px); unusable at 1080p.', NV),
 ('Modern_Naksi_kantha.jpg', 'image', 'Modern nakshi kantha textile (250 px thumbnail).', 'IMAGES/JUTE_AND_HANDICRAFTS', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Thumbnail only (250 px); unusable at 1080p.', NV),
 ('নকশি_কাঁথা_দেখাচ্ছেন_শাহেরা_খাতুন.jpg', 'image', 'A named woman (Shahera Khatun) showing a nakshi kantha (250 px thumbnail).', 'IMAGES/JUTE_AND_HANDICRAFTS', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Thumbnail only (250 px); identifiable private person, no release on record.', NV),
 ('2026_Bangladesh_Garment_Workers_Protest_1.jpg', 'image', 'Garment workers protest (250 px thumbnail).', 'IMAGES/OTHER', 'Wikimedia Commons (inferred)', 'unknown', WMC, '', '-', 'REJECTED', 'Not related to the narration (no protest is narrated); sensitive; thumbnail only.', NV),
 ('8b363f33ae242d17be0218a12d1b3af1.jpg', 'image', 'Bangladesh Bank head-office building with the bank logo.', 'IMAGES/BANKING', 'unknown (hash filename, typical of a news site CDN)', 'unknown', 'Unknown; probably a news-publisher photo', '', '-', 'REJECTED', 'Source unknown, likely a news image; reuse permission not established. Shows an official logo.', NC),
 ('Factory workers in Savar.webp', 'image', 'Factory workers in Savar (820x461).', 'IMAGES/GARMENTS', 'unknown (likely news publisher)', 'unknown', 'Unknown; probably a news-publisher photo', '', '-', 'REJECTED', 'Likely a news-publisher photo; reuse permission not established; also low resolution.', NC),
 ('1671289867.jpg', 'image', 'Women making jute macrame products (900x600).', 'IMAGES/JUTE_AND_HANDICRAFTS', 'unknown (timestamp filename, typical of a news site)', 'unknown', 'Unknown; probably a news-publisher photo', '', '-', 'REJECTED', 'Source unknown, likely a news image; reuse permission not established.', NC),
 ('redx3.jpg.avif', 'image', 'RedX courier marketing banner.', 'IMAGES/OTHER', 'unknown (RedX marketing material)', 'RedX (company)', 'Company marketing material, trademark', '', '-', 'REJECTED', 'Third-party brand marketing with trademark; not cleared; the film avoids naming couriers on screen.', NC),
 ('redx7.jpg.avif', 'image', 'RedX parcel-packing photo with branding.', 'IMAGES/OTHER', 'unknown (RedX marketing material)', 'RedX (company)', 'Company marketing material, trademark', '', '-', 'REJECTED', 'Third-party brand marketing with trademark; not cleared.', NC),
 ('der2024_en.PDF', 'pdf', 'UNCTAD, Digital Economy Report 2024 (288 pp.). Used: cover; Foreword p. v (PDF p.7); Chapter V p. 144 (PDF p.174).', 'REPORTS/UNCTAD', 'https://unctad.org/publication/digital-economy-report-2024 (official publication page; not reachable from this environment)', 'UNCTAD (United Nations)', 'UN publication; quotation of pages for reporting/commentary. UN copyright notice applies.', '© United Nations / UNCTAD, Digital Economy Report 2024', 'S1f board, S1g board', 'SELECTED', '', 'CITED (fair quotation of a public report; confirm channel policy)'),
 ('bangladesh-2025.PDF', 'pdf', 'World Bank, Business Ready (B-READY) 2025, Bangladesh economy profile (63 pp.). Used: PDF p.1 (Topic Scores); pillar values from PDF pp. 31, 35, 37.', 'REPORTS/WORLD_BANK', 'https://www.worldbank.org/en/businessready (official; not reachable from this environment)', 'World Bank Group', 'World Bank publications are usually CC BY 3.0 IGO; licence line not checked inside this PDF', 'World Bank, Business Ready 2025 (B-READY), Bangladesh', 'S7c board', 'SELECTED', '', 'CITED (verify licence statement in the report)'),
 ('financialstabilityreport2025.PDF', 'pdf', 'Expected: Bangladesh Bank Financial Stability Report 2025.', 'REPORTS/BANGLADESH_BANK', '-', '-', '-', '', '-', 'REJECTED', 'File is 0 bytes (empty/corrupt). Nothing could be read. Supply a working copy.', 'UNUSABLE'),
]

USE = {  # filename -> list of (scene label, scene names for timing, how it appears)
 '17560171_3840_2160_60fps.mp4': [('H5 · পণ্যের যাত্রা', ['H5'], 'Background footage at 0.7x under the one-word journey graphics')],
 '18092455-hd_1920_1080_30fps.mp4': [('S3f · পেশার ecosystem', ['S3f'], 'Background footage under the "একটা অর্ডার" network of trades')],
 '17648473_3840_2160_60fps.mp4': [('S4e · জেলা থেকে ক্রেতা', ['S4e'], 'Background footage at 0.66x under the district-to-Dhaka map')],
 '15188949_2560_1440_25fps.mp4': [('S6g · রপ্তানির পথ', ['S6g'], 'Background footage; credit says the location is not verified')],
 '15665030_3840_2160_60fps.mp4': [('S7b · রাষ্ট্র ও অবকাঠামো', ['S7b'], 'Background footage at 0.8x under the infrastructure list')],
 'Market_in_Bangladesh.jpg': [('S3c · পাইকারি বাজার', ['S3c'], 'Still with slow push and punch-in')],
 'Chittagong-port.JPG': [('S5d · কাস্টমস ও জাহাজভাড়া', ['S5d'], 'Still with slow pan')],
 'Container_yard_in_Port_Of_Chittagong.JPG': [('S5e · বাণিজ্য ভারসাম্য', ['S5e'], 'Dimmed still under the export/import bars')],
 'Cargo_Ship-ctg.jpg': [('S5f · ডলার বাইরে যায়', ['S5f'], 'Still with slow pan')],
 'Nakshi_Kantha_craftswoman.jpg': [('S6c · হস্তশিল্প', ['S6c'], 'Seen first through the word "হস্তশিল্প", then full frame')],
 'Working_conditions_of_Garment_workers_in_Bangladesh.jpg': [('S9e · callback', ['S9e'], 'Still under the closing callback graphics')],
 'der2024_en.PDF': [('S1f · UNCTAD evidence board', ['EvUnctad'], 'White board: cover print + Foreword p. v; boxes/markers on "43 countries", "$17 trillion in 2016", "$27 trillion in 2022"'),
                    ('S1g · UNCTAD caveat board', ['EvCross'], 'White board: p. 144; markers on the cross-border sentence and box on "very limited data"; review tag on the 2.5T/2021 figure')],
 'bangladesh-2025.PDF': [('S7c · B-READY evidence board', ['EvBready'], 'White board: profile p. 1; underline on INTERNATIONAL TRADE, red circle on 52; pillar values 40.13/47.37/68.15')],
}

def probe(path, typ):
    if typ == 'video':
        j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate:format=duration', '-of', 'json', path], capture_output=True, text=True).stdout)
        s = j['streams'][0]; n, d = s['r_frame_rate'].split('/')
        return f"{s['width']}x{s['height']} @ {float(n) / float(d):.2f} fps", f"{float(j['format']['duration']):.2f} s"
    if typ == 'image':
        try:
            w, h = Image.open(path).size; return f'{w}x{h}', '-'
        except Exception:
            r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout.strip().split('\n')[0]
            return (r.replace(',', 'x') if r else 'unreadable'), '-'
    if os.path.getsize(path) == 0: return '0 bytes', '-'
    pages = re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', path], capture_output=True, text=True).stdout)
    return f'{pages.group(1)} pages' if pages else 'unreadable', '-'

def sheet(wb, title, head, rows, widths):
    ws = wb.create_sheet(title)
    ws.append(head)
    for c in ws[1]:
        c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='1F2328'); c.alignment = Alignment(wrap_text=True, vertical='top')
    for r in rows: ws.append(list(r))
    for i, w in enumerate(widths): ws.column_dimensions[chr(65 + i) if i < 26 else 'A' + chr(65 + i - 26)].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical='top')
            v = str(c.value or '')
            if v in ('PASS', 'SELECTED', 'VERIFIED'): c.fill = PatternFill('solid', fgColor='D8F0D8')
            elif v.startswith('NEEDS REVIEW') or v == NV: c.fill = PatternFill('solid', fgColor='FFF1C2')
            elif v in (NC, 'REJECTED', 'NOT VERIFIED', 'UNUSABLE', 'FAIL'): c.fill = PatternFill('solid', fgColor='F8D3D3')
    ws.freeze_panes = 'A2'
    return ws

def book():
    wb = Workbook(); wb.remove(wb.active); return wb

# ---------- 1. ASSET_LIBRARY (copies) ----------
for d in ['VIDEO/PORT_AND_SHIPPING', 'VIDEO/GARMENT_AND_TEXTILE', 'VIDEO/COURIER_AND_LOGISTICS', 'VIDEO/ENTREPRENEURS_AND_COMMERCE', 'VIDEO/MARKETS_AND_RETAIL', 'VIDEO/INFRASTRUCTURE', 'VIDEO/OTHER_BROLL',
          'IMAGES/CHITTAGONG_PORT', 'IMAGES/GARMENTS', 'IMAGES/JUTE_AND_HANDICRAFTS', 'IMAGES/ENTREPRENEURS', 'IMAGES/BANKING', 'IMAGES/MARKETS', 'IMAGES/INFRASTRUCTURE', 'IMAGES/OTHER',
          'REPORTS/UNCTAD', 'REPORTS/BANGLADESH_BANK', 'REPORTS/WORLD_BANK', 'REPORTS/GOVERNMENT', 'REPORTS/OTHER', 'GENERATED_GRAPHICS', 'LICENSE_RECORDS']:
    os.makedirs(os.path.join(LIB, d), exist_ok=True)
for a in ASSETS:
    sub = a[3] if a[9] == 'SELECTED' else a[3]
    dst = os.path.join(LIB, sub, a[0])
    if not os.path.exists(dst): shutil.copy2(os.path.join(INBOX, a[0]), dst)
gg = os.path.join(LIB, 'GENERATED_GRAPHICS')
for f in sorted(os.listdir(os.path.join(PROJ, 'public/real/docs'))):
    shutil.copy2(os.path.join(PROJ, 'public/real/docs', f), os.path.join(gg, 'PDFPAGE_' + f))
with open(os.path.join(gg, 'README.txt'), 'w') as f:
    f.write('PDFPAGE_*.png are pdftoppm renders (110-150 dpi) of pages of the two supplied PDFs, used unaltered on the white evidence boards.\n'
            'der_cover = UNCTAD DER 2024 PDF p.1; der_p7 = Foreword p. v; der_p174 = p. 144; der_p176 = p. 146 (figures V.2/V.3, not used on screen);\n'
            'br_p1 = World Bank B-READY 2025 Bangladesh profile PDF p.1; br_p31/35/37 = International Trade pillar pages (values quoted on screen).\n'
            'Highlights are drawn in the film, not burned into these files. 1080p25 transcodes of the footage live in project/public/real/vid/.\n')
with open(os.path.join(LIB, 'LICENSE_RECORDS', 'LICENSE_RECORDS.txt'), 'w') as f:
    f.write('Licence records, one block per asset. The network here blocks pexels.com and commons.wikimedia.org, so no file page could be opened.\n'
            'Nothing below is a verified licence: each line says what the filename suggests and what must be checked before public release.\n\n')
    for a in ASSETS:
        f.write(f'{a[0]}\n  source: {a[4]}\n  creator: {a[5]}\n  licence: {a[6]}\n  attribution needed: {a[7] or "-"}\n  rights status: {a[11]}\n  decision: {a[9]} {a[10]}\n\n')

# ---------- 2. inventory ----------
inv = []
for a in ASSETS:
    res, dur = probe(os.path.join(INBOX, a[0]), a[1])
    inv.append((a[0], a[1], a[2], res, dur, a[4], a[5], a[6], a[7] or '-', a[8], a[9], a[10] or '-', a[3]))
wb = book()
sheet(wb, 'Inventory', ['Original filename', 'Type', 'Subject (from contact sheets / text)', 'Resolution', 'Duration', 'Source URL', 'Creator', 'Licence', 'Attribution', 'Intended scene', 'Selected / rejected', 'Rejection reason', 'ASSET_LIBRARY folder'], inv, [34, 7, 60, 18, 10, 46, 14, 40, 34, 14, 12, 50, 28])
sheet(wb, 'Missing inputs', ['Expected (from the brief)', 'Found?', 'What was used instead'], [
    ('THE_HIDDEN_ECONOMY_ASSETS_INBOX/ (folder)', 'NOT FOUND', 'The uploaded zip "The hidden economy Asset.zip" was treated as the inbox (unzipped to a separate folder; zip untouched).'),
    ('The Hidden Economy - Riyad voiceover.mp3', 'NOT FOUND under that name', 'audio/voiceover_riyad.mp3 in the video repo (746.79 s), the timing authority since v1.'),
    ('Revised Bengali script PDF', 'NOT FOUND', 'Narration text from the repo alignment (src/data/align.json) and the existing subtitles.'),
    ('Reference image for the white evidence-board style', 'NOT FOUND', 'Style B built from the written art direction only.'),
    ('financialstabilityreport2025.PDF', 'FOUND but 0 bytes', 'Nothing; Bangladesh Bank figures stay NEEDS REVIEW.'),
    ('Bangladesh Bank circular (15 Jun 2026) PDF / e-CAB source', 'NOT SUPPLIED', 'Existing summary cards kept, flagged NEEDS REVIEW; no document page was fabricated.'),
], [50, 22, 90])
wb.save(os.path.join(OUT, 'THE_HIDDEN_ECONOMY_ASSET_INVENTORY.xlsx'))

# ---------- 3. licence register + claims ----------
CLAIMS = [
 ('৪৩টি দেশের ব্যবসা-প্রতিষ্ঠান ২০১৬-তে ~১৭ ট্রিলিয়ন ডলার, ২০২২-এ ~২৭ ট্রিলিয়ন ডলার অনলাইন বিক্রি', 'UNCTAD', 'Digital Economy Report 2024', 'Foreword p. v (PDF p.7); also Ch. V p. 144 and Figure V.2 p. 146', 'VERIFIED', 'White board: real page, red box on "43 countries", markers on "$17 trillion in 2016" and "$27 trillion in 2022"'),
 ('এর বড় অংশ প্রতিষ্ঠান-প্রতিষ্ঠান (B2B) কেনাবেচা', 'UNCTAD', 'Digital Economy Report 2024', 'not located as a sentence in the supplied text extract', 'NEEDS REVIEW', 'Dark chart caption, hatch marked "শুধু ধারণা দেখাতে"'),
 ('২০২১ সালে বিদেশ থেকে অনলাইনে আসা অর্ডারে রপ্তানি ~২.৫ ট্রিলিয়ন ডলার (পরীক্ষামূলক)', 'UNCTAD', 'Digital Economy Report 2024', 'p. 144 gives ~$3 trillion for 2022, "based on very limited data"; the 2021/2.5T figure is not in the supplied report text', 'NEEDS REVIEW', 'Board shows p. 144 with the caveat boxed and a dashed review tag stating the discrepancy; narration unchanged'),
 ('বিজনেস রেডি ২০২৫: আন্তর্জাতিক বাণিজ্যে বাংলাদেশের স্কোর ১০০-তে ৫২', 'World Bank', 'Business Ready 2025 – Bangladesh economy profile', 'PDF p.1 Topic Scores (52); pillars PDF p.31 (40.13), p.35 (47.37), p.37 (68.15)', 'VERIFIED', 'White board: real page 1, red circle on 52; topic score, not overall score. The earlier "54 per news report" conflict is resolved in favour of 52.'),
 ('জাতিসংঘের মূল্যায়ন: কাগজবিহীন সীমান্ত-বাণিজ্যে পিছিয়ে', 'UN (ESCAP digital trade facilitation survey, per script)', 'not supplied', '-', 'NEEDS REVIEW', 'Text list item; source line says the document was not supplied'),
 ('১৩ দিনে ডিজিটাল কমার্স খাতের ক্ষতি ~১,৭০০ কোটি টাকা', 'e-CAB (via news)', 'not supplied', '-', 'NEEDS REVIEW', 'Source card labelled e-CAB estimate'),
 ('~৩.৫ লাখ সরাসরি, ~২ লাখ খণ্ডকালীন কর্মসংস্থান; ৯৫% ব্যবসা ফেসবুক-নির্ভর', 'e-CAB (per script)', 'not supplied', '-', 'NEEDS REVIEW', 'Counters with e-CAB tags; "not a national census"'),
 ('কার্ডে ই-কমার্স লেনদেন (মাসিক গড় ~২,১৮৫ কোটি টাকা ইত্যাদি)', 'Bangladesh Bank', 'not supplied (financialstabilityreport2025.PDF is empty)', '-', 'NEEDS REVIEW', '"শুধু কার্ড" caveat on screen'),
 ('FY2025 পণ্য রপ্তানি ~৪৩.৯৭ বি. ডলার, আমদানি ~৬৪.৩৬ বি. ডলার (লেনদেন ভারসাম্য)', 'Bangladesh Bank', 'not supplied', '-', 'NEEDS REVIEW', 'Bars + "পুরো দেশের হিসাব, শুধু ই-কমার্স নয়" + review flag'),
 ('১৫ জুন ২০২৬ সার্কুলার: মার্কেটপ্লেসে B2C রপ্তানি, প্রতি চালানে সর্বোচ্চ $৫,০০০', 'Bangladesh Bank (FEPD)', 'not supplied', '-', 'NEEDS REVIEW', 'Summary card (not a document image) + flag "হুবহু শব্দ ও ব্যতিক্রম মূল PDF-এ যাচাই বাকি"'),
]
wb = book()
lic = [(a[0], a[1], a[4], a[5], a[6], a[7] or '-', a[11], a[9], a[8]) for a in ASSETS]
lic += [('Voice: voiceover_riyad.mp3', 'audio', 'user-supplied (repo)', 'Riyad (user)', 'Owned by the user', '-', 'CLEARED (user-owned)', 'SELECTED', 'whole film'),
        ('Music + SFX (music.py, sfx.py, sfx_blueprint.py)', 'audio', 'synthesised in code', 'this project', 'Original', '-', 'CLEARED (original)', 'SELECTED', 'whole film'),
        ('29 AI stills (public/ai/)', 'image', "generated in the user's Figma account (v3)", 'AI (Figma)', "User's generation", 'On-screen label: AI-জেনারেটেড প্রতীকী ছবি', 'CLEARED (labelled as AI, not as real)', 'SELECTED (fewer used in v5)', 'see usage sheet'),
        ('6 drone clips (public/vid/)', 'video', 'Wikimedia Commons', 'Nishaan Ahmed', 'CC BY 3.0', 'Credited on screen', 'CLEARED per v3 record', 'SELECTED', 'H4, H8, S1e, S7d, S9b, S9d'),
        ('Map geometry', 'data', 'Natural Earth', 'Natural Earth', 'Public domain', '-', 'CLEARED', 'SELECTED', 'maps')]
sheet(wb, 'Assets & licences', ['Asset', 'Type', 'Source', 'Creator', 'Licence', 'Attribution required', 'Rights status', 'Decision', 'Scene'], lic, [40, 7, 50, 16, 46, 40, 30, 14, 20])
sheet(wb, 'Claims & sources', ['Claim (narration, unchanged)', 'Source', 'Document title', 'Page / figure', 'Verification status', 'How it appears on screen'], CLAIMS, [60, 20, 36, 50, 16, 70])
wb.save(os.path.join(OUT, 'THE_HIDDEN_ECONOMY_SOURCE_AND_LICENSE_REGISTER.xlsx'))

# ---------- 4. asset usage ----------
usage = []
for a in ASSETS:
    for lab, names, how in USE.get(a[0], []):
        s, e = span(names)
        usage.append((a[0], lab, fmt(s), fmt(e), f'{e - s:.1f} s', how, a[11]))
for f, sc in [('drone_city_top', 'H4'), ('drone_city_lake', 'H8'), ('drone_road_top', 'S1e'), ('drone_tree_road', 'S7d'), ('drone_river_boats', 'S9b'), ('drone_paddy', 'S9d')]:
    s, e = span([sc]); usage.append((f'public/vid/{f}.mp4 (Nishaan Ahmed, CC BY 3.0)', sc, fmt(s), fmt(e), f'{e - s:.1f} s', 'Background footage, credited', 'CLEARED per v3 record'))
plates = open(os.path.join(PROJ, 'src/plates.tsx')).read()
for m in re.finditer(r"\[SC[12]\.(\w+), ai\('(\w+)'", plates):
    s, e = span([m.group(1)]); usage.append((f'public/ai/{m.group(2)}.jpg (AI, labelled)', m.group(1), fmt(s), fmt(e), f'{e - s:.1f} s', 'AI still, labelled on screen as AI-generated', 'AI (labelled)'))
for m in re.finditer(r"\[SC[12]\.(\w+), \{src: 'plates/(\w+)\.mp4'", plates):
    s, e = span([m.group(1)]); usage.append((f'plates/{m.group(2)}.mp4 (3D reconstruction)', m.group(1), fmt(s), fmt(e), f'{e - s:.1f} s', '3D reconstruction, labelled', 'original'))
usage.sort(key=lambda r: r[2])
wb = book()
sheet(wb, 'Asset usage', ['Asset', 'Scene', 'In', 'Out', 'Length', 'How it is used', 'Rights status'], usage, [52, 30, 10, 10, 9, 70, 26])
wb.save(os.path.join(OUT, 'THE_HIDDEN_ECONOMY_FINAL_ASSET_USAGE.xlsx'))

# ---------- 5. scene QC (41 blueprint scenes) ----------
cov = [[x.strip() for x in l.split('|')[1:-1]] for l in open(os.path.join(REPO, 'deliverables/BLUEPRINT_COVERAGE.md')) if re.match(r'\| \d+ \|', l)]
bp = {}
try:
    import openpyxl
    ws = openpyxl.load_workbook(os.path.join(REPO, 'deliverables/THE_HIDDEN_ECONOMY_SHOT_BY_SHOT_PREMIUM_EDITING_BLUEPRINT.xlsx'))['Shot List']
    for r in ws.iter_rows(min_row=2, values_only=True):
        if r[0]: bp[int(r[0])] = (r[3] or '')[:300]
except Exception as ex:
    print('blueprint read failed', ex)
V5 = {
 5: ('AI still of a garment workshop', 'Real power-loom footage (Pexels file) at 0.7x', 'PASS'),
 9: ('Dark chart only; no document shown', 'White UNCTAD evidence board: genuine cover + Foreword p. v, highlights on 43 / $17T / $27T, then back to the dark chart for the B2B caveat', 'PASS'),
 10: ('2.5T shown as a map legend with no document', 'White board with UNCTAD p. 144: cross-border sentence highlighted, "very limited data" boxed, review tag: report says ~$3T for 2022; 2.5T/2021 not found in it', 'NEEDS REVIEW'),
 15: ('AI still of a wholesale market', 'Real market photo (Wikimedia file)', 'PASS'),
 18: ('Weak point ~04:05: one red label on an empty slate background', 'Real garment sewing-line footage under the network of trades', 'PASS'),
 22: ('AI still of a village loom', 'Real loom-worker footage at 0.66x', 'PASS'),
 24: ('AI still of land-port trucks', 'Real container-yard photo, Chittagong port (per filename)', 'PASS'),
 25: ('Weak point ~06:35: empty dark slate before the bars', 'Real rail container-yard photo (Chittagong, per filename) under the bars; figures still NEEDS REVIEW (no BB document supplied)', 'NEEDS REVIEW'),
 26: ('AI still of handmade goods', 'Real nakshi kantha craftswoman photo, revealed through the word "হস্তশিল্প"', 'PASS'),
 28: ('Weak point ~08:05: ~1 s empty beat before the circular card', 'No document supplied; summary card kept with review flag. Not changed in v5', 'NEEDS REVIEW'),
 29: ('3D port reconstruction', 'Real aerial river/anchorage footage; credit states the location is not verified (not presented as Chittagong)', 'PASS'),
 30: ('AI still of a highway at dawn', 'Real Dhaka metro-rail street footage at 0.8x', 'PASS'),
 31: ('Gauge with "যাচাই প্রয়োজন" flag (52 vs news 54)', 'White B-READY board: genuine profile p. 1, red circle on International Trade 52; pillar values 40.13/47.37/68.15 → 51.88; flag removed (verified)', 'PASS'),
 40: ('AI still of a leather workshop', 'Real garment-factory floor photo', 'PASS'),
 8: ('Weak point ~01:35: about 1 s of empty frame before the first step card', 'Not changed in v5 (the four cards build on the spoken words)', 'NEEDS REVIEW'),
}
FACT = {3: 'e-CAB figure: no source document supplied', 13: 'e-CAB figures: no source document supplied', 21: 'Bangladesh Bank card data: document not supplied', 36: 'e-CAB 95% claim: not re-verified', 19: 'cost lines carry no amounts (no source)', 38: 'Structure/argument scene, no figures', 41: ''}
SCMAP = {9: ['EvUnctad', 'S1f'], 10: ['S1g', 'EvCross'], 31: ['EvBready', 'S7c']}
qc = []
for c in cov:
    n = int(c[0]); names = SCMAP.get(n, [x.strip() for x in c[3].split(',')])
    s, e = span(names)
    cur, corr, st = V5.get(n, ('v4 graphics (see v4 change)', 'Kept: v4 treatment already matches the narration', 'PASS'))
    if n in FACT and FACT[n] and st == 'PASS': st = 'NEEDS REVIEW'
    prob = cur if n in V5 else ('Facts: ' + FACT[n] if FACT.get(n) else 'None found in v5 check')
    qc.append((n, c[1], ', '.join(names), fmt(s), fmt(e), narration(s, e)[:400], c[4][:400], bp.get(n, ''), 'see Asset usage sheet' if n in V5 else 'code-built graphics / existing plates', prob, corr, st))
wb = book()
sheet(wb, 'Scene audit (41)', ['#', 'Beat', 'Film scene(s)', 'Actual start', 'Actual end', 'Narration (from the original MP3 alignment)', 'Visual (v4 state)', 'Blueprint requirement', 'Available assets', 'Problem', 'Correction (v5)', 'Final status'], qc, [5, 26, 16, 10, 10, 60, 50, 50, 22, 44, 60, 14])
UNRES = [
 ('Licences of all 5 Pexels-named clips and 6 Wikimedia-named photos', 'NOT VERIFIED', 'pexels.com and commons.wikimedia.org are blocked here. Open each file page, record creator + licence, and put the attribution in the description/credits before public release.'),
 ('Aerial river clip (S6g) location', 'NOT VERIFIED', 'Not presented as Chittagong. If confirmed as Chattogram anchorage, the credit can say so.'),
 ('UNCTAD "2021 · আড়াই ট্রিলিয়ন" (narration)', 'NEEDS REVIEW', 'Supplied DER 2024 says ~$3T for 2022 (p. 144). Either find the 2021 source or re-record that line (needs your approval).'),
 ('e-CAB figures (1,700 crore; 3.5 lakh/2 lakh; 95%)', 'NEEDS REVIEW', 'No source document supplied.'),
 ('Bangladesh Bank figures (BOP FY2025, card data, 15 June 2026 circular)', 'NEEDS REVIEW', 'financialstabilityreport2025.PDF is empty; no circular PDF supplied.'),
 ('UN paperless-trade assessment (S7c list)', 'NEEDS REVIEW', 'Document not supplied.'),
 ('Forced alignment / Whisper', 'NOT VERIFIED', 'Whisper and model hosts are blocked; timing still comes from the original MP3 by pause-detection alignment (v1-v4), unchanged.'),
 ('Weak beats at ~01:35 and ~08:05', 'NEEDS REVIEW', 'About 1 s of near-empty frame before the first graphic; left as is.'),
 ('Remaining AI stills (labelled) in scenes without matching real footage', 'NEEDS REVIEW', 'Courier, COD, phone, card terminal, parcel scenes still use labelled AI stills: no real courier/banking footage was supplied (RedX and BB images are not cleared).'),
]
sheet(wb, 'Unresolved issues', ['Issue', 'Status', 'Detail / next step'], UNRES, [60, 16, 100])
wb.save(os.path.join(OUT, 'THE_HIDDEN_ECONOMY_FINAL_QC_REPORT.xlsx'))
json.dump({'qc': [(q[0], q[3], q[4], q[11]) for q in qc], 'usage': usage}, open(os.path.join(OUT, '.build_summary.json'), 'w'), ensure_ascii=False)
print('ok', len(inv), 'assets;', len(usage), 'usage rows;', len(qc), 'scenes;', sum(1 for q in qc if q[11] == 'PASS'), 'PASS')

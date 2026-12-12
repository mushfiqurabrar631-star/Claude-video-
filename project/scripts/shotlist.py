import json,csv
A=json.load(open('src/data/align.json'))
# (first unit, scene id, visual action, style ref, camera/movement, on-screen text, source attribution, sound, asset/rights note)
S=[
(0,'H1','Near-black evidence surface; "১৩ দিন" then red "১,৭০০ কোটি টাকা" reveal','Visual Investigation / Caption News','Locked frame, slow 3.5% push-in','১৩ দিন · ১,৭০০ কোটি টাকা','e-CAB (on next shot)','Low boom hits on each number','Code-built typography'),
(2,'H2','Real Bangladesh outline; city network lights then goes dark (blackout metaphor); evidence card with e-CAB loss estimate','3D Map Explainer / Archive Light Table','Slow push-in; card tilts up from table','জুলাই ২০২৪ · ইন্টারনেট আর ফেসবুক বন্ধ · প্রায় ১,৭০০ কোটি টাকা · পুরো খাতের আনুমানিক ক্ষতি','ই-ক্যাব, TBS (Jul 2024)','Power-down sweep as network darkens','Natural Earth outline (public domain)'),
(4,'H3','Showroom struck through; three tools: page, phone, courier numbers','Caption News','Static, staggered draw-on icons','শোরুম ✕ · ফেসবুক পেজ · মোবাইল ফোন · কুরিয়ারের নম্বর','—','Music bed','Original line icons'),
(6,'H4','Question over faint national network','Visual Investigation','Slow push','কোথায় ঘুরছিল?','—','Pulse continues','Code-built'),
(7,'H5','One product journey as a process chain; camera pulls back to world arcs (another continent)','Data Storytelling / Satellite Briefing','Lateral build then pull-back','ছোট কারখানা → ছবি ও ভিডিও → বিজ্ঞাপন → গুগলে খোঁজ → অর্ডার → মোবাইল ব্যাংকিং → দেশের অন্য প্রান্তে','প্রতীকী উদাহরণ label','Bed','Code-built; labelled illustrative'),
(13,'H6','"No shop" → web of product, technology, money, information, people','Data Physicalization','Web grows from centre','পণ্য · প্রযুক্তি · টাকা · তথ্য · মানুষ','—','Bed','Code-built'),
(15,'H7','Blank ledger page: the economy is unrecorded','Archive Light Table','Card rises onto table','অনলাইন শপিং · হিসাব লেখা থাকে না','—','Bed','Code-built'),
(17,'H8','Three questions checklist','Broadcast News Package','Staggered list','তিনটি প্রশ্ন (স্ক্রিপ্টের হুবহু)','—','Bed','Code-built'),
(21,'S1a','Chapter card ১','Broadcast News Package','Slide-in','১. দোকান থেকে ডিজিটাল বাজার','—','Whoosh + low boom','Code-built'),
(22,'S1b','Old commerce: buyer walks to shop/market; capital needed','Isometric People Scene (line)','Lateral tracking walk','একটা জায়গা · নতুন দোকান · বড় পুঁজি','প্রতীকী পুনর্নির্মাণ','Bed','Code-built'),
(25,'S1c','Multi-platform storefront chain (no logos)','Data Storytelling','Chain draws per word','ফেসবুক · ওয়েবসাইট · ইউটিউব · ইনস্টাগ্রাম','Generic; no logos/screens','Bed','Code-built'),
(28,'S1d','Buyer path zig-zags across platforms','Data Storytelling','Path draws node to node','ভিডিও → গুগল → ওয়েবসাইট → অর্ডার','—','Bed','Code-built'),
(31,'S1e','World map lights up','Satellite Briefing','Slow push','সারা পৃথিবীতেই','Natural Earth','Bed','Public-domain geodata'),
(32,'S1f','UNCTAD bar timeline 2016→2022, 17→27 trn; B2B share shown as hatched (illustrative ratio)','Data Storytelling','Bars grow with count-up','৪৩টি দেশ · পণ্য ও সেবা · ~১৭ → ~২৭ ট্রিলিয়ন ডলার','UNCTAD DER 2024','Bed','Code-built'),
(35,'S1g','Cross-border arcs; "experimental estimate" stamp','Visual Investigation','Arcs draw','~২.৫ ট্রিলিয়ন ডলার · ২০২১ · পরীক্ষামূলক হিসাব','UNCTAD (experimental)','Stamp thud','Code-built'),
(38,'S1h','Made-where vs seen/bought/delivered','Caption News','Staggered list','কোথায় দেখা · কে কিনছে · কীভাবে পৌঁছাচ্ছে','—','Bed','Code-built'),
(40,'S2a','Chapter card ২','Broadcast News Package','Slide-in','২. ফেসবুক পেজ থেকে ব্যবসা','—','Whoosh + boom','Code-built'),
(41,'S2b','Generic phone: page, photos, live; no website/app','Glass Product Render (flat)','Phone floats in','ওয়েবসাইট নেই · অ্যাপ নেই · ইনবক্সে অর্ডার','প্রতীকী পুনর্নির্মাণ · কোনো আসল পেজ নয়','Bed','Code-built generic UI'),
(44,'S2c','Comment → inbox → parcel → courier → cash hand to hand','Isometric process','Chat bubbles stagger','দাম কত? · পার্সেল · কুরিয়ার · হাতে হাতে টাকা','প্রতীকী; কোনো আসল কথোপকথন নয়','Bed','Code-built'),
(47,'S2d','COD as dominant method; card/MFS rising','Caption News','Static + icon draw','ক্যাশ অন ডেলিভারি · কার্ড ↑ · মোবাইল ব্যাংকিং ↑','ই-ক্যাব প্রশাসক, Daily Star','Bed','Code-built'),
(49,'S2e','Dot grid: 350 filled (direct) vs 200 hollow (part-time), 1 dot = 1,000','Data Physicalization','Dots fill in sequence','প্রায় সাড়ে ৩ লাখ · আরও প্রায় ২ লাখ','ই-ক্যাব, Financial Express','Bed','Code-built'),
(52,'S2f','Unknown counts; curtain darkens to title','Visual Investigation','Scrim rises','কত পেজ? কত অর্ডার? কত টাকা? · পর্দার আড়ালের অর্থনীতি','—','Bed','Code-built'),
(55,'S3a','Chapter card ৩','Broadcast News Package','Slide-in','৩. একটি অর্ডারের পেছনের অর্থনীতি','—','Whoosh + boom','Code-built'),
(56,'S3b','One order card; long process recedes behind it','Exploded Teardown (2D)','Line recedes left','একটা অর্ডার · শেষ ধাপ','—','Bed','Code-built'),
(58,'S3c','Dhaka entrepreneur sourcing from three supply types','Evidence board','Lines draw per source','স্থানীয় কারখানা · পাইকারি বাজার · বিদেশি সরবরাহকারী','প্রতীকী উদাহরণ','Bed','Code-built'),
(60,'S3d','Pre-order chain','Data Storytelling','Chain per word','মান যাচাই … বিজ্ঞাপন','—','Bed','Code-built'),
(61,'S3e','Post-order chain','Data Storytelling','Chain per word','প্যাকেট … ক্রেতার হাতে','—','Bed','Code-built'),
(63,'S3f','One order branches into 10 occupations; income flows out','Evidence-board branching network','Branches draw as each job is named','১০টি পেশা (স্ক্রিপ্টের হুবহু)','—','Bed','Code-built'),
(66,'S3g','Showroom shrinks → phone','Caption News','Scale transition','বড় সুবিধা · মোবাইলে ব্যবসা','—','Bed','Code-built'),
(68,'S3h','Sales bar with costs dropping out → real profit remainder (illustrative ratios, labelled)','Data Storytelling','Segments fall away per word','বিক্রির টাকা − খরচ = আসল লাভ · হাজার অর্ডার ≠ লাভ','"অনুপাত প্রতীকী" label; no invented profit number','Bed','Code-built'),
(71,'S4a','Chapter card ৪','Broadcast News Package','Slide-in','৪. বাজারটা কত বড়','—','Whoosh + boom','Code-built'),
(72,'S4b','Question → nobody knows','Caption News','Static','ডিজিটাল বাণিজ্য কত বড়? · কেউ নিশ্চিত জানে না','—','Pulse','Code-built'),
(75,'S4c','Two separate source cards, bracket shows ~2x gap; not combined','Archive Light Table','Cards rise; bracket draws','৩–৩.৫ বিলিয়ন (ই-ক্যাব ও স্ট্যাটিস্টা, ২০২৫-২৬) / ~৬ বিলিয়ন আয় (eCommerceDB, ২০২৫)','Dhaka Tribune; eCommerceDB','Pulse','Code-built'),
(79,'S4d','Card-only monthly average with 11-month frame; MFS and COD shown excluded','Data Storytelling','Count-up; exclusion tags','মাসে গড়ে প্রায় ২,১৮৫ কোটি টাকা · আগস্ট ২০২৫–জুন ২০২৬ · MFS ✕ COD ✕','Bangladesh Bank via Financial Express','Pulse','Code-built'),
(82,'S4e','Map: remote district seller ↔ Dhaka buyer; wider reach','3D Map Explainer','Routes draw','দ্রুত টাকার চলাচল · রেকর্ড · নারী উদ্যোক্তা','—','Bed','Code-built'),
(87,'S4f','Balance: product quality vs management','Caption News','Scale sways','টেকসই আয় ও কাজ','—','Bed','Code-built'),
(88,'S5a','Chapter card ৫','Broadcast News Package','Slide-in','৫. আমদানি','—','Whoosh + boom','Code-built'),
(89,'S5b','Imported category cards','Archive Light Table','Cards stagger','ইলেকট্রনিকস · প্রসাধনী · ফ্যাশন অ্যাকসেসরিজ · কাঁচামাল','—','Shimmer begins','Code-built'),
(91,'S5c','Asia map: China, India → Bangladesh dashed supplier routes','Satellite Briefing','Routes draw','চীন · ভারত · বাংলাদেশ','Natural Earth','Shimmer','Public-domain geodata'),
(93,'S5d','Import route gates','Data Storytelling','Chain per word','শুল্ক · কাস্টমস · অনুমতি · ডলারে পেমেন্ট · মান যাচাই · জাহাজভাড়া','—','Shimmer','Code-built'),
(95,'S5e','Whole-country trade bars FY2025; "not e-commerce only" box; verification flag','Data Storytelling','Bars grow + count-up','~৪৩.৯৭ / ~৬৪.৩৬ বিলিয়ন ডলার · পুরো দেশের হিসাব, শুধু ই-কমার্সের নয়','Bangladesh Bank BoP (as stated in script) — VERIFICATION FLAG','Shimmer','Code-built'),
(101,'S5f','Value flows out (import) vs dollars in (export)','3D Map Explainer','Arrows draw','দামের বড় অংশ বাইরে · ডলার ঢোকে দেশে','—','Shimmer','Code-built'),
(104,'S5g','Buyer only vs global seller','Caption News','Staggered','শুধু ক্রেতা? নাকি বিশ্ববাজারে নিজের পণ্য?','—','Shimmer','Code-built'),
(106,'S6a','Chapter card ৬','Broadcast News Package','Slide-in','৬. রপ্তানি','—','Whoosh + boom','Code-built'),
(107,'S6b','World map: Bangladesh → Europe, North America, Middle East','Satellite Briefing','Arcs draw per region name','ইউরোপ · উত্তর আমেরিকা · মধ্যপ্রাচ্য','প্রতীকী রুট · প্রকৃত চালানের তথ্য নয়','Shimmer','Public-domain geodata'),
(111,'S6c','Product category cards','Archive Light Table','Cards stagger per word','হস্তশিল্প · পাট · চামড়া · ঘর সাজানো · বিশেষ খাবার','—','Shimmer','Code-built'),
(113,'S6d','Export readiness checklist','Caption News','Checks draw per word','৭টি প্রয়োজন (স্ক্রিপ্টের হুবহু)','—','Shimmer','Code-built'),
(115,'S6e','Info card of 15 Jun 2026 circular (labelled: not an image of the real circular)','Archive Light Table','Card rises','বাংলাদেশ ব্যাংক · ১৫ জুন ২০২৬ · প্রতি চালানে সর্বোচ্চ ৫,০০০ ডলার','BSS','Thud on ceiling','Code-built info card'),
(119,'S6f','Timeline 2018 → 2026: same cap, simpler paperwork; <$1,000 advance-paid no separate form','Data Storytelling (timeline)','Timeline draws','২০১৮ · ২০২৬ · সীমা নতুন নয় · ফর্ম লাগবে না','TBS (2018 cap); circular summary','Shimmer','Code-built'),
(122,'S6g','End-to-end export chain with weak link alert','Visual Investigation','Chain + alert pop','নিয়ম সহজ হলেই রপ্তানি বাড়ে না','—','Shimmer','Code-built'),
(125,'S7a','Chapter card ৭','Broadcast News Package','Slide-in','৭. রাষ্ট্র ও অবকাঠামো','—','Whoosh + boom','Code-built'),
(126,'S7b','National logistics map: end-to-end route, mesh, ports (Chattogram, Mongla, Benapole), airport','3D Map Explainer / Satellite Briefing','Route + layers per word','রাস্তা · কুরিয়ার · বিদ্যুৎ · ইন্টারনেট · পেমেন্ট · বন্দর · কাস্টমস','Natural Earth; real port locations','Shimmer','Public-domain geodata'),
(130,'S7c','Gauge 52/100 with metric label; UN paperless trade note; verification flag','Data Storytelling','Gauge sweeps','১০০-তে ৫২ · আন্তর্জাতিক বাণিজ্য বিভাগ, সামগ্রিক স্কোর নয়','World Bank B-READY 2025 (as stated) — VERIFICATION FLAG','Bed','Code-built'),
(133,'S7d','One courier vs ring of institutions','Evidence board','Ring draws','নীতিনির্ধারক · ব্যাংক · কাস্টমস · বন্দর · প্রযুক্তি প্রতিষ্ঠান','—','Bed','Code-built'),
(135,'S8a','Chapter card ৮ on black','Broadcast News Package','Slide-in','৮. পর্দার আড়ালের ঝুঁকি','—','Whoosh + boom','Code-built'),
(136,'S8b','Intro line','Caption News','Static','কয়েকটা কঠিন সমস্যা','—','Pulse','Code-built'),
(137,'S8c','Risk 1 TRUST: expected vs received; fraud list; trust bar falls (illustrative)','Visual Investigation','Cards + list','আস্থা','"প্রতীকী সূচক" label','Pulse','Code-built'),
(141,'S8d','Risk 2 MONEY: ad spend, COD cancel, return parcel → seller bears cost','Data Storytelling','Chain per sentence','টাকার ঝুঁকি','—','Pulse','Code-built'),
(145,'S8e','Risk 3 PLATFORM: whole business on one pillar tips over','Visual Investigation','Pillar falls on "থেমে যায়"','প্ল্যাটফর্মের ওপর নির্ভরতা','—','Pulse','Code-built'),
(147,'S8f','Callback: network blackout; ~95% claim with attribution','3D Map Explainer','Network darkens','~৯৫% · ই-ক্যাবের দাবি · নিরীক্ষিত পরিমাপ নয়','e-CAB via Business Post','Near-silence (music ducked to ~6%) + power-down','Code-built'),
(151,'S8g','Resilience chain; easy page vs hard institution','Caption News','Chain per word','একাধিক বিক্রির জায়গা · ওয়েবসাইট · ফোন তালিকা · পেমেন্ট','—','Music returns','Code-built'),
(154,'S9a','Chapter card ৯','Broadcast News Package','Slide-in','৯. সামনে কোন পথে','—','Whoosh + boom','Code-built'),
(155,'S9b','Two-way arcs: reach out / suppliers in','Satellite Briefing','Arcs','সুযোগ বাড়ছে, প্রতিযোগিতাও বাড়ছে','—','Resolving pad','Code-built'),
(158,'S9c','Split road: import-and-sell (left) vs Bangladesh-made export (right)','Two-path comparison','Roads draw per sentence','আমদানি করে বিক্রি · দেশের পণ্য বিদেশে · ৫টি প্রয়োজন','—','Plucks','Code-built'),
(165,'S9d','Three measures beyond sales','Archive Light Table','Cards stagger','দেশে তৈরি · কত মানুষ কাজ · কত ডলার','—','Plucks','Code-built'),
(167,'S9e','Return of opening montage: phone → factory → warehouse → workers → payment → courier → distant buyer','Data Storytelling','Network draws per word','বাজারের ঠিকানা বদলে গেছে। ব্যবসার সীমানাও।','—','Plucks','Code-built'),
(171,'S9f','Final question; closing line; composed end title','Broadcast News Package','Title fade-up after last word','প্রশ্ন · সমাপনী লাইন · THE HIDDEN ECONOMY / পর্দার আড়ালের অর্থনীতি','—','Near-silence before question; final boom','Code-built'),
]
rows=[]
AIr='AI image generated by Claude in the user\'s Figma account (gpt-image-2.5-flare), user-approved; on-screen label "AI-জেনারেটেড প্রতীকী ছবি"'
D3='Original 3D scene built in three.js for this film; on-screen label "3D পুনর্নির্মাণ · প্রতীকী"'
VIDr='CC BY 3.0, Nishaan Ahmed via Wikimedia Commons; credited on screen'
PLATES={
 'H3':('AI still: closed shop shutters on a wet Dhaka street at night','public/ai/ai08_closed_shutters.jpg',AIr),
 'H7':('AI still: an old ledger lying open with empty pages under a desk lamp','public/ai/ai13_blank_ledger.jpg',AIr),
 'S1b':('AI still: traditional neighbourhood shop counter','public/ai/ai09_corner_shop.jpg',AIr),
 'S2d':('AI still: parcel handed over for cash at a doorstep','public/ai/ai10_cod_handover.jpg',AIr),
 'S5d':('AI still: container trucks queued at a land-port customs gate','public/ai/ai11_landport_trucks.jpg',AIr),
 'S6c':('AI still: Bangladeshi handmade goods (jute, nakshi kantha, pottery, leather)','public/ai/ai12_handmade_goods.jpg',AIr),
 'S2b':('AI still: hands filming a saree on a phone at home','public/ai/ai01_home_seller.jpg',AIr),
 'S2c':('AI still: courier rider with parcels in an Old Dhaka lane at dusk','public/ai/ai02_courier_lane.jpg',AIr),
 'S3b':('3D: long conveyor of process stations; camera pulls back from one parcel','public/plates/Conveyor3D.mp4',D3),
 'S3c':('AI still: wholesale textile market corridor','public/ai/ai03_wholesale_market.jpg',AIr),
 'S3e':('AI still: courier parcel sorting hub at night','public/ai/ai04_sorting_hub.jpg',AIr),
 'S5b':('AI still: flat-lay of unbranded imported goods','public/ai/ai05_imported_goods.jpg',AIr),
 'S6g':('3D: container terminal at dusk, three gantry cranes loading a ship; slow crane shot','public/plates/Port3D.mp4',D3),
 'S8c':('AI still: hands opening a parcel that does not match the product photo','public/ai/ai06_parcel_mismatch.jpg',AIr),
 'S8e':('3D: business tower on one pillar; shocks at each spoken risk, topples on "থেমে যায়"','public/plates/Tower3D.mp4',D3),
 'S9e':('AI still: leather goods workshop','public/ai/ai07_leather_workshop.jpg',AIr),
 'H2':('AI still: phone with a no-connection icon in a dark room','public/ai/ai14_no_signal.jpg',AIr),
 'H5':('AI still: small garment workshop with sewing machines','public/ai/ai15_garment_workshop.jpg',AIr),
 'H8':('Real footage: Dhaka lake district from a drone (Nishaan Ahmed, CC BY 3.0)','public/vid/drone_city_lake.mp4',VIDr),
 'H4':('Real footage: Dhaka from above (Nishaan Ahmed, CC BY 3.0)','public/vid/drone_city_top.mp4',VIDr),
 'S1e':('Real footage: road from above (Nishaan Ahmed, CC BY 3.0)','public/vid/drone_road_top.mp4',VIDr),
 'S7d':('Real footage: tree-lined road (Nishaan Ahmed, CC BY 3.0)','public/vid/drone_tree_road.mp4',VIDr),
 'S9d':('Real footage: paddy fields from above (Nishaan Ahmed, CC BY 3.0)','public/vid/drone_paddy.mp4',VIDr),
 'S1c':('AI still: hands browsing an unbranded online clothing shop on a phone','public/ai/ai17_phone_browsing.jpg',AIr),
 'S2e':('AI still: woman entrepreneur packing orders at home','public/ai/ai19_home_packing.jpg',AIr),
 'S2f':('AI still: night apartment windows with people on phones','public/ai/ai20_night_windows.jpg',AIr),
 'S3d':('AI still: home product photo shoot with softbox and phone tripod','public/ai/ai21_photo_shoot.jpg',AIr),
 'S4d':('AI still: unbranded card tapped on a payment terminal','public/ai/ai22_card_terminal.jpg',AIr),
 'S4e':('AI still: village weaver at a handloom with a phone nearby','public/ai/ai23_village_loom.jpg',AIr),
 'S5f':('AI still: container ship arriving at a river port at dusk','public/ai/ai29_port_dusk.jpg',AIr),
 'S6b':('AI still: air-cargo pallets loaded at sunrise','public/ai/ai18_air_cargo.jpg',AIr),
 'S6d':('AI still: quality check and packing of jute and leather goods','public/ai/ai24_export_qc.jpg',AIr),
 'S7b':('AI still: highway at dawn with trucks and power lines','public/ai/ai25_highway_dawn.jpg',AIr),
 'S8d':('AI still: stack of unclaimed parcels in a dim office','public/ai/ai26_unclaimed_parcels.jpg',AIr),
 'S9b':('Real footage: river at sunset with boats, Dhaka (Nishaan Ahmed, CC BY 3.0)','public/vid/drone_river_boats.mp4',VIDr),
 'S9f':('AI still: entrepreneur handing a parcel to a courier rider','public/ai/ai28_courier_handoff.jpg',AIr),
}
MOODS=[(0,'noir-cool (dark)'),(67.0,'daylight (bright warm)'),(147.8,'warm-vivid'),(206.8,'industrial teal'),(283.2,'clean paper (bright)'),(361.5,'navy dusk (dark blue)'),(438.9,'golden (bright)'),(528.9,'steel'),(583.4,'crimson noir (darkest)'),(664.8,'dawn'),(727.2,'sunrise (brightest)')]
def mood(t):
    m=MOODS[0][1]
    for a,n in MOODS:
        if t>=a-0.6: m=n
    return m
for k,(u,sid,vis,sty,cam,txt,src,snd,asset) in enumerate(S):
    nu=S[k+1][0] if k+1<len(S) else len(A)
    st=A[u]['start']; en=A[nu]['start'] if nu<len(A) else 750.0
    vo=' '.join(x['text'] for x in A[u:nu])
    f=lambda x:f"{int(x//60):02d}:{x%60:05.2f}"
    pl = PLATES.get(sid)
    rights = 'Original code-built graphics; no third-party footage/music'
    if pl:
        vis = vis + ' | Background plate: ' + pl[0]
        asset = asset + ' + ' + pl[1]
        rights = pl[2]
    rows.append([sid,f(st),f(en),vo,vis,sty,cam,'Redaction-reveal type synced to spoken words; typewriter kickers; odometer numbers; ghost-type keyword' + ('; image punch-ins on spoken keywords, rack focus, light leak, handheld drift' if pl and (pl[1].startswith('public/ai') or pl[1].startswith('public/vid')) else '') + '; chapter colour mood: ' + mood(st),txt,src,snd,'0.55s blurred cross-dissolve',asset,rights ])
hdr=['shot','start','end','exact voiceover (audio-aligned)','visual action','style reference','camera/movement','animation','on-screen text','source attribution','sound/foley','transition','asset status','rights status']
with open('out/shot_list.csv','w',newline='') as fh:
    w=csv.writer(fh); w.writerow(hdr); w.writerows(rows)
print(len(rows),'rows')

# The Hidden Economy: QC report

## Delivered files
| File | Spec |
|---|---|
| `TheHiddenEconomy_master_clean_1080p25.mp4` | 1920×1080, 25 fps, H.264, AAC 48 kHz stereo, 12:32.0 (v4); no subtitles |
| `TheHiddenEconomy_master_bnsubs_1080p25.mp4` | Same, with burned-in Bengali subtitles (libass complex shaping) |
| `TheHiddenEconomy_proof_of_look_30s.mp4` | First 30 s of the subtitled master (proof-of-look) |
| `TheHiddenEconomy_bn.srt` / `.ass` | 274 Bengali subtitle cues |
| `TheHiddenEconomy_mix_48k.wav` | Final mix, 48 kHz stereo PCM |
| `shot_list.csv` | 67 shots: start/end, exact VO, visual, style, camera, animation, on-screen text, source, sound, transition, asset and rights status |
| `ASSET_CREDITS.md` | Fonts, geodata, music and SFX provenance |
| `HiddenEconomy_project_source.zip` | Editable Remotion project and scripts (alignment, music, subtitles, assembly) |

## Script lock
- The narration was extracted from the PDF into `narration.txt`. All 86 lines were machine-checked against the PDF text: 0 mismatches. "স্ক্রিনে" cues and the "সূত্র ও এডিটিং নোট" are kept out of narration.
- The supplied voice recording was used as-is: not cut, not re-ordered, not time-stretched.
- The subtitles, joined back together, equal the narration text exactly (automated check).
- The voice also reads the section headings ("১. দোকান থেকে ডিজিটাল বাজার" and the others). Audio pause analysis shows them, so they are subtitled too.

## Timing method (limitation)
- No speech-to-text was available. Hugging Face and OpenAI model hosts are blocked here, and the Cartesia STT tool could not read a local file.
- Sentence timing comes from pause detection plus dynamic-programming alignment. There are 174 spoken units, each anchored at a real pause in the waveform.
- Timing inside a sentence (single words in lists, count-ups) is estimated from character weight. Digits are weighted as spoken words. Expect roughly ±0.3–0.6 s drift on single words inside long sentences.
- Voice runtime: 0.00–746.79 s (12:26.8), which confirms the 12:26 runtime. The film runs 750.0 s: a 3.2 s composed end title follows the last spoken word, so the closing line stays readable.

## Measured checks
- Loudness: −14.0 LUFS integrated, true peak −1.4/−1.5 dBTP. The music and SFX bed sits about 10 LU under the voice, with sidechain ducking.
- Intentional near-silence: the July 2024 shutdown recall (about 633–651 s) and the moment before the final question.
- Frozen frames: none of 4 s or longer (freezedetect).
- Black frames: only the intentional ones, the near-black opening (0.24–1.16 s) and the chapter 8 black card (583.3 s).
- Bengali shaping: conjuncts, vowel signs and digits checked visually in rendered frames, for both the Remotion graphics and the libass subtitles. Without `shaping=complex`, libass broke the conjuncts; this is fixed in the delivered file.
- 67 scene stills were rendered and inspected. Overlap, overflow and timing bugs that were found are fixed and re-checked.

## Fact checks: open items (not cleared for publication)
| Claim in narration | Status |
|---|---|
| World Bank Business Ready 2025, international trade **52/100** | **Conflict found.** The Daily Star reports the B-READY 2025 international trade score for Bangladesh as **54**, and the 2024 figure was 53.86. The narration says 52. On screen it is labelled "যাচাই প্রয়োজন". Changing it needs a re-recorded line from the user. |
| FY2025 exports $43.97B / imports $64.36B | Imports $64.36B match news reports. Exports appear as **$43.96B** in one report, a 0.01 difference. Kept as narrated, with the "যাচাই প্রয়োজন" flag. Check against the Bangladesh Bank primary release. |
| Other figures (e-CAB 1,700 crore and 95%; UNCTAD 17→27 trn and ~2.5 trn; 3.5 lakh / 2 lakh; 3–3.5B vs ~6B; 2,185 crore card average; $5,000 cap and $1,000 form exemption) | Shown exactly as in the script, with the source named on screen. **Not independently re-verified in this session.** |

## Not achieved against the blueprint (honest gaps)
- **No real footage and no photorealistic 3D.** This environment has no licensed footage library. Canva image generation returned only a 198 px preview, and the full-size image could not be downloaded. Figma image generation would spend the user's Figma AI credits, so it was not used without permission. The film is built entirely as an evidence-led motion-graphics documentary: real map geography, evidence cards, data graphics and line-art reconstructions. Inserting footage or 3D reconstructions later is the main upgrade path.
- **Foley is minimal.** There is no realistic tape, cardboard or traffic foley, only synthesized booms, whooshes, a power-down sweep and a thud.
- The `onetake` and `claude-animation-base` skills were not available in this session. The `remotion-motion-graphics` and `bangla-history-video` skills were used.

## Final re-render check (v2, phrase-level timing)
- Clean master and subtitled master: H.264 1920x1080, 25 fps, AAC 48 kHz stereo, 750.00 s.
- Proof of look: first 30 s of the subtitled master.
- Loudness of the subtitled master: −14.0 LUFS integrated, true peak −1.4 dBFS, LRA 3.0 LU.
- Black: only the intended cut to black at 583.3–583.8 s, which is the shutdown beat. The opening fades in from black for under 0.2 s.
- Freezes of 4 s or longer: none.
- Spot frames checked at 5, 120, 300, 556.5, 644.5 and 745 s. In each, the subtitle matched the spoken sentence and Bengali shaping was correct. The counters (17→27, gauge →52, ~95%) land on the spoken number.

## v3 QC (12 Dec 2026): colour moods, 29 AI stills, real footage, image animation

| Check | Result |
|---|---|
| Streams | H.264 1920×1080 25 fps + AAC 48 kHz stereo, both masters, 750.0 s |
| Loudness | −14.0 LUFS integrated, true peak −1.4 dBFS, LRA 3.0 LU |
| Black frames (≥0.4 s) | none (the 583 s dip from v2 is gone) |
| Freezes (≥4 s) | none |
| Video plates | spot frames at 58/61/64 s and 672/676 s show the real footage moving under the graphics |
| Subtitles | burned in with libass complex shaping; spot frames read correctly |
| Script | narration audio unchanged; no sentence added, removed or altered |

What changed in v3:
- Per-chapter colour moods (noir hook, warm daylight, vivid warm, industrial teal, clean paper, navy dusk, golden, steel, crimson noir for the risks chapter, dawn, sunrise ending), blended over 1.4 s at each chapter change.
- 32 of 68 shots now have a photographic plate: 23 AI stills (Figma), 6 real drone clips (CC BY 3.0), 3 original 3D scenes.
- Each image animates with the voice: a punch-in on each spoken keyword, handheld drift, rack focus, light leak; 6 shots open inside the keyword's letters and dive through them.
- Text shadow added so type stays readable over bright plates.

Known limits:
- The only real footage is drone footage. Street, market, port and rickshaw clips were found on Wikimedia Commons, but downloading them kept failing with HTTP 429 for about an hour, so they are not in the cut.
- Subtitles still repeat on-screen text in a few shots (for example, the three questions at 56–67 s).

## v4 QC (12 Dec 2026): shot-by-shot editing blueprint applied

Source: `THE_HIDDEN_ECONOMY_SHOT_BY_SHOT_PREMIUM_EDITING_BLUEPRINT.xlsx` (41 shots, Sources, Fact QC and Animation Bible sheets). Shot-by-shot results are in `BLUEPRINT_COVERAGE.md`; `shot_list.csv` has two new columns, `blueprint shot` and `blueprint v4 change`.

| Check | Result |
|---|---|
| Streams | H.264 1920×1080 25 fps (18,800 frames) + AAC 48 kHz stereo, 752.0 s; preview 1280×720, 752.0 s |
| Loudness (subtitled master) | −14.0 LUFS integrated, true peak −1.4 dBFS, LRA 3.3 LU |
| Black (≥0.4 s, pix_th 0.08) | 583.3 s: the intended chapter 8 black card. 622.6–625.6 s: flagged, but it is the existing 3D tower plate opening on a dark stage with the risk 3 title typing on (unchanged from v3), not a black frame |
| Freezes (≥4 s) | none |
| Script | voice audio unchanged; no sentence added, removed or altered; subtitles unchanged |
| Spot frames | 1.25, 2.3, 6.5, 13, 19.5, 39, 46, 83, 102.6, 104, 115, 130, 150, 172, 182, 192, 200, 224, 232, 241, 275, 308, 325, 338, 380, 391, 466, 498, 557, 597, 620, 631, 645, 657, 690, 728, 749 s rendered and checked. One overlap was found and fixed (the e-CAB figure wrapped over the 13-day timeline). Subtitled master checked at 13, 20.5, 241 and 750.5 s: no collisions with the new graphics |

What changed in v4:
- New motion system in `src/blueprint.tsx`: 2-frame flash, order slips, signal bars, no-signal texture, 13-day timeline, marker highlight, travelling parcel, route pulses, blank ledger, shutter freeze, status flip, receipt, word-by-word question, country grid, return loop, ghost channels, scan line.
- Fact treatment tightened to the blueprint's Fact QC sheet: the profit scene no longer uses made-up cost shares (receipt with no amounts, remainder "?"); e-CAB figures carry their own source tags; market estimates keep separate cards with a question mark; route maps and the seller's district are labelled illustrative; the circular shows FEPD-1 No. 12 with a "verify the exact wording in the PDF" flag; the B-READY score shows 51.89 → 52, category only.
- Sound: 213 synthesized Foley/UI cues (`scripts/sfx_blueprint.py`). Music: near-silent cold open, ~1.2 s low-pass muffle at the blackout, dips at "কেউ নিশ্চিত জানে না", under the circular's wording and at the score. New two-pass mix script `scripts/mix.sh`.
- End: 2 s natural tail added (750.0 → 752.0 s) so the closing question and title hold readably, then fade to black.

Still open against the blueprint:
- Real footage for the 30 shots that ask for it, report screenshots and official logos: not reachable from this environment (stock sites, Wikimedia Commons and the e-CAB, UNCTAD, Bangladesh Bank and World Bank sites are blocked). Status stays TO SOURCE / DOWNLOAD.
- The B-READY conflict from v2 is still open: the blueprint gives 51.89 (→52); a news report gives 54. Not checked against the World Bank PDF in this session.
- The circular's exact $5,000 wording ("per shipment" in the narration, "per transaction" in the blueprint) and the under-$1,000 exception have not been checked against the official PDF.

## v5 QC (12 Dec 2026): final revision with real assets and evidence boards

Full spreadsheets (scene audit of all 41 blueprint beats, unresolved issues, asset usage with timestamps, source and licence register, asset inventory) are produced by `project/scripts/build_reports.py` into the delivery `OUTPUT/` folder; they are not committed because they list unverified third-party media.

| Check | Result |
|---|---|
| Narration | Unchanged. Subtitles: 274 cues, text identical to the narration alignment character for character; no overlaps; no cue shorter than 0.8 s |
| UNCTAD 17 → 27 trn, 43 countries | **VERIFIED** in the supplied DER 2024 (Foreword p. v; Ch. V p. 144; Fig. V.2 p. 146). Shown on a white board with the real page |
| UNCTAD cross-border "2021 · ~2.5 trn" | **NEEDS REVIEW.** The supplied DER 2024 gives ~$3 trn for **2022**, "based on very limited data" (p. 144). The 2021/2.5 figure is not in its text. Narration not changed; review tag on screen |
| World Bank B-READY international trade 52 | **VERIFIED** on profile PDF p. 1 (Topic Scores = 52; pillars 40.13 / 47.37 / 68.15, mean 51.88). The earlier "54 in a news report" conflict is resolved in favour of 52; flag removed |
| e-CAB, Bangladesh Bank, UN paperless-trade figures | NEEDS REVIEW (no source document supplied; `financialstabilityreport2025.PDF` was 0 bytes) |
| Third-party licences (5 Pexels-named clips, 6 Wikimedia-named photos) | NOT VERIFIED (pexels.com and commons.wikimedia.org are blocked here). Credits on screen say so |
| Not used (not cleared) | Bangladesh Bank building photo, "Factory workers in Savar", jute macramé photo (likely news images); two RedX marketing images (trademark); 250 px thumbnails (too small) |

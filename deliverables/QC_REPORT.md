# The Hidden Economy: QC report

## Delivered files
| File | Spec |
|---|---|
| `TheHiddenEconomy_master_clean_1080p25.mp4` | 1920×1080, 25 fps, H.264, AAC 48 kHz stereo, 12:30.0; no subtitles |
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

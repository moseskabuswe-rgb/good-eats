# Explainers

A pipeline for short animated explainer videos on Christian theology questions that come up often in African church contexts. The audience is African Christians first and Western viewers second, and the narration is in English.

## Principles
- Warm and respectful: take people's experiences seriously, then bring Scripture.
- Gospel-centered and evangelical. On contested questions, present the main views fairly, then say where we land and why.
- Cite chapter and verse for every claim. On-screen Scripture uses the **Berean Standard Bible** (public domain).
- Every video is original: its own script, structure, illustrations and shot plan. The shared code only does the rendering.

## Stack (all free, all run locally)
| Job | Tool |
|---|---|
| Narration | Kokoro TTS (Apache 2.0), run locally |
| Illustration | Hand-drawn-style SVG, authored per video |
| Animation | Remotion (free licence for individuals) |
| Captions | Word timings from the narration, with Whisper as a backup; burned-in plus `.srt` |
| Music | A track generated in code, or one from the YouTube Audio Library |
| Assembly | ffmpeg |

API keys, if any are ever added, come from environment variables only. None go in code.

## Stages (each one needs approval)
1. Tooling check ✅
2. Script: `videos/<id>/script.md`
3. Storyboard and style frames
4. Voice samples
5. Production (16:9 video plus a 60-second vertical cut)
6. Publish pack

## Videos
| # | Title | Stage |
|---|---|---|
| 001 | Can a curse touch a believer? | Script draft |

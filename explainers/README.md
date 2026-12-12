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

## Setup (once)
```bash
apt-get install -y espeak-ng ffmpeg imagemagick
python3.12 -m venv .venv && .venv/bin/pip install -r requirements.txt
npm i -g playwright   # or use a preinstalled Playwright + Chromium
```

## Making a video
Every video lives in `videos/<id>-<slug>/`: `script.md` (approved script), `storyboard/` (style frames and shot list), and `scenes.mjs` (this video's own drawings and animation).

```bash
V=videos/001-curse-and-the-believer
.venv/bin/python tools/narrate.py $V/script.md --voice am_eric --speed 1.08 --pause 0.3 --out $V/build/narration.wav   # voice + word timings
.venv/bin/python tools/timeline.py $V                      # part gaps, captions.srt, final narration
.venv/bin/python tools/music.py <seconds> $V/build/music.wav --key D --seed 1   # original music bed
.venv/bin/python tools/assemble.py $V mix                 # narration (polished) + ducked music -> build/mix.wav
node tools/animate.mjs $V --stills 10,60,120               # QA stills
node tools/animate.mjs $V --format wide                    # 16:9 render
node tools/animate.mjs $V --format vertical                # 60 s vertical cut
.venv/bin/python tools/assemble.py $V wide
.venv/bin/python tools/assemble.py $V vertical
```
Build outputs (`build/`) aren't committed except `timeline.json` and `captions.srt`.

## Stages (each one needs approval)
1. Tooling check ✅
2. Script: `videos/<id>/script.md` ✅
3. Storyboard and style frames ✅
4. Voice samples ✅ (`am_eric`, speed 1.08, 0.3 s pauses, sharper vocal mix)
5. Production (16:9 video plus a 60-second vertical cut) ✅
6. Publish pack: `videos/<id>/publish/publish.md` ✅

## Research (optional)
Topic benchmarks live in `research/`. To refresh them, install Agent Reach from GitHub (not the PyPI package of the same name):
`uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip && agent-reach setup`
YouTube search works from cloud sessions; transcripts and Reddit thread reading are blocked there.

## Videos
| # | Title | Stage |
|---|---|---|
| 001 | Can a curse touch a believer? | Ready to upload (thumbnail A) |
| 002 | Does God promise to make you rich? (prosperity gospel) | Storyboard (Stage 3) |

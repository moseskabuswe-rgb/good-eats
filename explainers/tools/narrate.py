"""Narrate rows of a video script with Kokoro TTS (Apache 2.0, runs locally, no API key).

Reads the narration column straight from a script.md table, so the audio always
matches the approved script. Writes one WAV plus a JSON file with per-row timings.

Usage:
  python tools/narrate.py videos/001-.../script.md --rows 1-4 --voice af_heart --out out.wav
  python tools/narrate.py <script.md> --list-voices

Setup (Python 3.12; Kokoro's dependencies don't build on 3.13 yet):
  apt-get install -y espeak-ng
  python3.12 -m venv .venv && .venv/bin/pip install -r requirements.txt
"""
import argparse
import json
import re
import sys

import numpy as np
import soundfile as sf

SR = 24000
MARKERS = re.compile(r"⚠️|[¹²³⁴⁵⁶⁷⁸⁹⁰]")
VOICES = {
    "af_heart": "American English, female, warm",
    "af_bella": "American English, female, bright",
    "am_michael": "American English, male, warm baritone",
    "am_fenrir": "American English, male, deeper",
    "bf_emma": "British English, female, calm",
    "bm_george": "British English, male, mature",
    "bm_fable": "British English, male, storyteller",
}


def parse_rows(script_path):
    rows = {}
    for line in open(script_path, encoding="utf-8"):
        m = re.match(r"^\| (\d+) \|", line)
        if m:
            text = MARKERS.sub("", line.split("|")[2]).strip()
            rows[int(m.group(1))] = re.sub(r"\s+", " ", text)
    return rows


def parse_range(spec):
    out = []
    for part in spec.split(","):
        a, _, b = part.partition("-")
        out += list(range(int(a), int(b or a) + 1))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--rows", default="1-999")
    ap.add_argument("--voice", default="af_heart")
    ap.add_argument("--speed", type=float, default=0.95)
    ap.add_argument("--pause", type=float, default=0.45, help="seconds of silence between rows")
    ap.add_argument("--out")
    ap.add_argument("--list-voices", action="store_true")
    a = ap.parse_args()

    if a.list_voices:
        for k, v in VOICES.items():
            print(f"{k:12} {v}")
        return

    from kokoro import KPipeline  # imported late so --list-voices works without the model

    rows = parse_rows(a.script)
    wanted = [r for r in parse_range(a.rows) if r in rows]
    if not wanted:
        sys.exit("no matching rows")
    pipe = KPipeline(lang_code=a.voice[0], repo_id="hexgrad/Kokoro-82M")

    chunks, timings, t = [], [], 0.0
    gap = np.zeros(int(SR * a.pause), dtype=np.float32)
    for r in wanted:
        parts, words, off = [], [], 0.0
        for seg in pipe(rows[r], voice=a.voice, speed=a.speed):
            audio = seg.audio.numpy() if hasattr(seg.audio, "numpy") else seg.audio
            for tok in seg.tokens or []:
                if tok.start_ts is None or not re.search(r"\w", tok.text):
                    if words and tok.text.strip():  # attach punctuation to the previous word
                        words[-1]["w"] += tok.text
                    continue
                words.append({"w": tok.text, "s": round(t + off + tok.start_ts, 3), "e": round(t + off + tok.end_ts, 3)})
            parts.append(audio)
            off += len(audio) / SR
        audio = np.concatenate(parts)
        dur = len(audio) / SR
        timings.append({"row": r, "start": round(t, 3), "end": round(t + dur, 3), "text": rows[r], "words": words})
        chunks += [audio, gap]
        t += dur + a.pause

    sf.write(a.out, np.concatenate(chunks[:-1]), SR)
    with open(a.out.rsplit(".", 1)[0] + ".timings.json", "w", encoding="utf-8") as f:
        json.dump({"voice": a.voice, "speed": a.speed, "rows": timings}, f, indent=2, ensure_ascii=False)
    print(f"{a.out}: {len(wanted)} rows, {t - a.pause:.1f}s")


if __name__ == "__main__":
    main()

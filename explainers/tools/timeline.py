"""Build the video timeline from the narration: adds breathing room between script
parts, groups words into caption lines, and writes the final narration track + SRT.

Usage: python tools/timeline.py videos/<id>   (expects build/narration.wav + .timings.json)
Outputs (in build/): timeline.json, narration_final.wav, captions.srt
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

LEAD, PART_GAP, TAIL = 0.6, 1.6, 3.5
ROW_GAP = 0.3  # pause between rows (matches narrate.py --pause)
MAX_CHARS = 38


def parts_by_row(script):
    part, out = 0, {}
    for line in open(script, encoding="utf-8"):
        if line.startswith("## Part"):
            part += 1
        m = re.match(r"^\| (\d+) \|", line)
        if m:
            out[int(m.group(1))] = part
    return out


def fix_quotes(words, text=""):
    """Kokoro attaches an opening quote to the previous word, or drops it at the start
    of a row; put it back on the right word, then curl the quotes."""
    words = [dict(w) for w in words]
    open_q = False
    if text.startswith('"') and words and not words[0]["w"].startswith('"'):
        words[0]["w"] = '"' + words[0]["w"]
    for i, w in enumerate(words):
        text, out = w["w"], ""
        for ch in text:
            if ch == '"':
                if not open_q and i + 1 < len(words) and out and out[-1] not in " ":
                    # opening quote stuck to the end of this word: push it to the next word
                    words[i + 1]["w"] = "\u201c" + words[i + 1]["w"]
                else:
                    out += "\u201c" if not open_q else "\u201d"
                open_q = not open_q
            else:
                out += ch
        w["w"] = out.replace("'", "\u2019")
    return words


def caption_lines(words):
    lines, cur = [], []
    for w in words:
        text = " ".join(x["w"] for x in cur + [w])
        if cur and len(text) > MAX_CHARS:
            lines.append(cur)
            cur = []
        cur.append(w)
        if re.search(r"[.?!:]\W*$", w["w"]) and len(" ".join(x["w"] for x in cur)) >= 14:
            lines.append(cur)
            cur = []
    if cur:
        lines.append(cur)
    return lines


def srt_time(t):
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{int(h):02}:{int(m):02}:{s:06.3f}".replace(".", ",")


def main(video_dir):
    vd = Path(video_dir)
    build = vd / "build"
    timings = json.load(open(build / "narration.timings.json", encoding="utf-8"))
    audio, sr = sf.read(build / "narration.wav", dtype="float32")
    parts = parts_by_row(vd / "script.md")

    rows, pieces, t, prev_part = [], [], LEAD, None
    for r in timings["rows"]:
        part = parts[r["row"]]
        if prev_part is not None and part != prev_part:
            t += PART_GAP
        shift = t - r["start"]
        seg = audio[int(r["start"] * sr): int(r["end"] * sr)]
        pieces.append((t, seg))
        rows.append({
            "row": r["row"], "part": part, "start": round(t, 3), "end": round(t + len(seg) / sr, 3),
            "text": r["text"],
            "words": fix_quotes([{"w": w["w"], "s": round(w["s"] + shift, 3), "e": round(w["e"] + shift, 3)} for w in r["words"]], r["text"]),
        })
        t += len(seg) / sr + ROW_GAP
        prev_part = part
    duration = round(t - ROW_GAP + TAIL, 3)

    out = np.zeros(int(duration * sr) + 1, dtype=np.float32)
    for start, seg in pieces:
        i = int(start * sr)
        out[i: i + len(seg)] += seg
    sf.write(build / "narration_final.wav", out, sr)

    caps = []
    for r in rows:
        for line in caption_lines(r["words"]):
            caps.append({"start": line[0]["s"], "end": line[-1]["e"], "row": r["row"], "words": line})
    for a, b in zip(caps, caps[1:]):
        a["end"] = round(min(b["start"], a["end"] + 0.6), 3)
    caps[-1]["end"] = round(caps[-1]["end"] + 0.8, 3)

    part_starts = {}
    for r in rows:
        part_starts.setdefault(r["part"], r["start"])
    json.dump({"duration": duration, "rows": rows, "captions": caps,
               "parts": [{"part": k, "start": v} for k, v in sorted(part_starts.items())]},
              open(build / "timeline.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)

    with open(build / "captions.srt", "w", encoding="utf-8") as f:
        for i, c in enumerate(caps, 1):
            text = " ".join(w["w"] for w in c["words"])
            f.write(f"{i}\n{srt_time(c['start'])} --> {srt_time(c['end'])}\n{text}\n\n")
    print(f"duration {duration:.1f}s, {len(rows)} rows, {len(caps)} caption lines")


if __name__ == "__main__":
    main(sys.argv[1])

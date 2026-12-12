"""Final assembly: put the audio under a rendered (silent) video.

  python tools/assemble.py videos/<id> mix        -> build/mix.wav (narration + music bed)
  python tools/assemble.py videos/<id> wide       -> build/<id>-16x9.mp4  (uses build/mix.wav)
  python tools/assemble.py videos/<id> vertical   -> build/<id>-vertical.mp4
     (cuts the narration to the spans the vertical render used, adds a fresh music bed)
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).parent
# Narration polish: clean lows, presence and air for a sharper read, light compression.
VOICE_FX = ("highpass=f=80,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=4000:t=q:w=1.2:g=3.5,"
            "equalizer=f=9000:t=h:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,"
            "loudnorm=I=-16:TP=-1.5:LRA=9")


def run(*args):
    subprocess.run(list(map(str, args)), check=True)


def mix(narration, music, out):
    run("ffmpeg", "-loglevel", "error", "-y", "-i", narration, "-i", music, "-filter_complex",
        "[0:a]aresample=44100,pan=stereo|c0=c0|c1=c0," + VOICE_FX + ",asplit=2[v][vk];"
        "[1:a]loudnorm=I=-35:TP=-9:LRA=11[m0];[m0][vk]sidechaincompress=threshold=0.03:ratio=3:attack=200:release=900[m];"
        "[v][m]amix=inputs=2:duration=longest:normalize=0[out]",
        "-map", "[out]", "-ar", "44100", "-c:a", "pcm_s16le", out)


def mux(video, audio, out):
    run("ffmpeg", "-loglevel", "error", "-y", "-i", video, "-i", audio, "-map", "0:v", "-map", "1:a",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out)


def main(video_dir, fmt):
    vd = Path(video_dir)
    b = vd / "build"
    name = vd.name.split("-")[0]
    if fmt == "mix":
        out = b / "mix.wav"
        mix(b / "narration_final.wav", b / "music.wav", out)
    elif fmt == "wide":
        out = b / f"{name}-16x9.mp4"
        mux(b / "video-wide-silent.mp4", b / "mix.wav", out)
    else:
        spans = json.load(open(b / "vertical-spans.json"))
        audio, sr = sf.read(b / "narration_final.wav", dtype="float32")
        track = np.zeros(int(spans["duration"] * sr) + 1, dtype=np.float32)
        fade = int(0.08 * sr)
        for s in spans["spans"]:
            seg = audio[int(s["a"] * sr): int(s["b"] * sr)].copy()
            seg[:fade] *= np.linspace(0, 1, fade)
            seg[-fade:] *= np.linspace(1, 0, fade)
            i = int(s["v0"] * sr)
            track[i: i + len(seg)] += seg[: len(track) - i]
        sf.write(b / "narration_vertical.wav", track, sr)
        run(sys.executable, HERE / "music.py", spans["duration"], b / "music_vertical.wav", "--key", "D", "--seed", "2")
        mix(b / "narration_vertical.wav", b / "music_vertical.wav", b / "mix_vertical.wav")
        out = b / f"{name}-vertical.mp4"
        mux(b / "video-vertical-silent.mp4", b / "mix_vertical.wav", out)
    print(out)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

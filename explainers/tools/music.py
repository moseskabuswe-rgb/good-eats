"""Generate a quiet, original music bed in code: a warm pad plus soft mbira-like plucks.
Nothing sampled, so there are no rights issues. Each video can pass its own key, tempo and seed.

Usage: python tools/music.py <seconds> <out.wav> [--key D] [--seed 1] [--bpm 76]
"""
import argparse

import numpy as np
import soundfile as sf

SR = 44100
NOTES = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}
# I - vi - IV - V - I - iii - IV - V, as scale degrees (semitones from the key) with a quality
PROG = [(0, "maj"), (9, "min"), (5, "maj"), (7, "maj"), (0, "maj"), (4, "min"), (5, "maj"), (7, "maj")]


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def chord(root, quality):
    third = 4 if quality == "maj" else 3
    return [root - 12, root, root + third, root + 7, root + 12 + third]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("seconds", type=float)
    ap.add_argument("out")
    ap.add_argument("--key", default="D")
    ap.add_argument("--seed", type=int, default=1)
    ap.add_argument("--bpm", type=float, default=76)
    a = ap.parse_args()
    rng = np.random.default_rng(a.seed)
    n = int(a.seconds * SR)
    t = np.arange(n) / SR
    out = np.zeros((n, 2), dtype=np.float64)
    beat = 60 / a.bpm
    bar = beat * 4 * 2  # one chord per two bars
    base = 50 + NOTES[a.key]  # D3 = 50

    # pad: soft additive tones, crossfaded chord to chord
    for i, start in enumerate(np.arange(0, a.seconds, bar)):
        deg, q = PROG[i % len(PROG)]
        s0, s1 = int(max(0, start - 1.5) * SR), int(min(a.seconds, start + bar + 2.0) * SR)
        tt = t[s0:s1] - (start - 1.5)
        L = len(tt)
        env = np.minimum(1, tt / 2.5) * np.minimum(1, np.maximum(0, (L / SR - tt) / 2.5))
        for m in chord(base + deg, q):
            f = hz(m)
            for ch, det in ((0, 0.9985), (1, 1.0015)):
                ph = rng.uniform(0, 2 * np.pi)
                tone = np.sin(2 * np.pi * f * det * tt + ph) + 0.18 * np.sin(4 * np.pi * f * det * tt + ph)
                trem = 1 + 0.08 * np.sin(2 * np.pi * 0.15 * tt + ph)
                out[s0:s1, ch] += 0.05 * env * tone * trem

    # plucks: short, bright, decaying, with an inharmonic overtone like a thumb piano
    step = beat
    for k, start in enumerate(np.arange(bar / 2, a.seconds - 2, step)):
        if rng.random() < 0.45:
            continue
        deg, q = PROG[int(start // bar) % len(PROG)]
        m = rng.choice(chord(base + deg, q)[1:]) + 12
        f = hz(m)
        s0 = int(start * SR)
        L = min(int(1.6 * SR), n - s0)
        tt = np.arange(L) / SR
        env = np.exp(-tt * 3.2) * np.minimum(1, tt / 0.004)
        sig = np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 12)
        pan = rng.uniform(0.3, 0.7)
        out[s0:s0 + L, 0] += 0.07 * env * sig * (1 - pan)
        out[s0:s0 + L, 1] += 0.07 * env * sig * pan

    # simple reverb: convolve with decaying noise
    ir_len = int(2.4 * SR)
    ir = rng.standard_normal((ir_len, 2)) * np.exp(-np.arange(ir_len) / SR * 2.6)[:, None]
    ir[0] = 1
    size = 1 << int(np.ceil(np.log2(n + ir_len)))
    wet = np.stack([np.fft.irfft(np.fft.rfft(out[:, c], size) * np.fft.rfft(ir[:, c], size), size)[:n] for c in range(2)], 1)
    mix = 0.55 * out + 0.45 * wet / np.max(np.abs(wet)) * np.max(np.abs(out))

    fade = np.minimum(1, np.minimum(t / 3.0, (a.seconds - t) / 4.0))[:, None]
    mix *= fade
    mix /= np.max(np.abs(mix)) + 1e-9
    sf.write(a.out, (0.8 * mix).astype(np.float32), SR)
    print(f"{a.out}: {a.seconds:.1f}s in {a.key}")


if __name__ == "__main__":
    main()

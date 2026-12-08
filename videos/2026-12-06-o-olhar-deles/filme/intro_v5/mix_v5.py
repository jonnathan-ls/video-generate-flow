import subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

ROOT = Path("videos/2026-12-06-o-olhar-deles/filme")
OUT = ROOT / "intro_v5"
DUR = 83.14
SR = 48000


def bp(x, lo, hi, order=3):
    b, a = butter(order, [lo / (SR / 2), hi / (SR / 2)], btype="band")
    return filtfilt(b, a, x)


def lp(x, cutoff, order=3):
    b, a = butter(order, cutoff / (SR / 2), btype="low")
    return filtfilt(b, a, x)


def add_sig(buf, t0, sig, gain=1.0):
    i0 = int(t0 * SR)
    i1 = min(len(buf), i0 + len(sig))
    if i1 > i0 and i0 >= 0:
        buf[i0:i1] += sig[: i1 - i0] * gain


def pen_write_burst(rng, dur=0.45):
    """Subtle, crisp fountain-pen writing foley (never loud/scratchy graphite)."""
    L = int(dur * SR)
    tt = np.arange(L) / SR
    noise = rng.standard_normal(L)
    # Crisp paper-pen friction band (1.8kHz - 5.2kHz) modulated by natural syllables/strokes
    mod = 0.5 + 0.5 * np.sin(2 * np.pi * 11.0 * tt) * np.sin(2 * np.pi * 3.5 * tt)
    env = np.minimum(tt / 0.04, 1.0) * np.minimum((dur - tt) / 0.08, 1.0)
    sig = bp(noise, 1800, 5200, order=2) * mod * env
    return sig * 0.16


def brush_accent(rng, dur=0.28):
    """Soft warm ink/brush stroke for key underlines & X slashes."""
    L = int(dur * SR)
    tt = np.arange(L) / SR
    noise = rng.standard_normal(L)
    env = np.sin(np.pi * tt / dur) ** 1.4
    sig = bp(noise, 650, 2200, order=2) * env
    return sig * 0.20


def main():
    N = int(DUR * SR)
    _, voz_i16 = wavfile.read(ROOT / "voz/narration.wav")
    voz = voz_i16.astype(np.float64) / 32768.0
    if voz.ndim > 1:
        voz = voz.mean(axis=1)
    voz = voz[:N]
    if len(voz) < N:
        voz = np.pad(voz, (0, N - len(voz)))

    # Subtle pen writing ONLY on major headline reveals (sparse & refined!)
    rng = np.random.default_rng(101)
    sfx = np.zeros(N, dtype=np.float64)
    write_times = [0.15, 6.35, 15.65, 22.35, 32.05, 42.25, 47.45, 62.05, 71.15, 80.65]
    for wt in write_times:
        add_sig(sfx, wt, pen_write_burst(rng, 0.48), 0.72)
    # Soft brush accents on red X slashes and key circle highlights
    accent_times = [4.15, 13.85, 18.75, 28.45, 35.30, 36.80, 73.85]
    for at in accent_times:
        add_sig(sfx, at, brush_accent(rng, 0.28), 0.78)

    # Warm gentle acoustic music bed cleanly ducked under voice
    music = np.zeros(N, dtype=np.float64)
    chords = [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 392.00],
    ]
    bar = 4.0
    for b_idx in range(int(DUR / bar) + 1):
        t_bar = b_idx * bar
        ch = chords[b_idx % len(chords)]
        L = int(bar * SR)
        tt = np.arange(L) / SR
        env = np.minimum(tt / 0.45, 1.0) * np.minimum((bar - tt) / 0.55, 1.0)
        pad = sum(np.sin(2 * np.pi * f * tt) for f in ch) / len(ch)
        add_sig(music, t_bar, lp(pad * env, 850), 0.12)
        for j, f in enumerate(ch):
            nt = t_bar + j * 1.0
            nL = int(1.6 * SR)
            ntt = np.arange(nL) / SR
            nenv = np.minimum(ntt / 0.03, 1.0) * np.exp(-ntt * 2.4)
            note = np.sin(2 * np.pi * f * 2 * ntt) * 0.7 + np.sin(2 * np.pi * f * 4 * ntt) * 0.2
            add_sig(music, nt, lp(note * nenv, 1400), 0.085)

    win = int(0.18 * SR)
    voz_env = np.convolve(np.abs(voz), np.ones(win) / win, mode="same")
    duck = 1.0 - np.clip(voz_env * 5.5, 0.0, 0.68)
    music = music * duck

    room = lp(rng.standard_normal(N), 340, order=2) * 0.005

    mix_raw = voz * 0.94 + sfx * 0.55 + music * 0.30 + room
    raw_wav = OUT / "audio_raw.wav"
    wavfile.write(raw_wav, SR, np.clip(mix_raw * 32767.0, -32767, 32767).astype(np.int16))

    master_wav = OUT / "audio_master.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-14.2:TP=-1.8:LRA=8,volume=+1.6dB,aresample=192000,alimiter=limit=0.80:level=false:attack=2:release=40,aresample=48000",
            "-ar", "48000", "-ac", "2", str(master_wav),
        ],
        check=True,
        stderr=subprocess.DEVNULL,
    )

    final_mp4 = OUT / "final.mp4"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(OUT / "video_raw.mp4"), "-i", str(master_wav),
            "-map", "0:v:0", "-map", "1:a:0",
            "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
            "-movflags", "+faststart", "-shortest",
            str(final_mp4),
        ],
        check=True,
        stderr=subprocess.DEVNULL,
    )
    print("DONE:", final_mp4)


if __name__ == "__main__":
    main()

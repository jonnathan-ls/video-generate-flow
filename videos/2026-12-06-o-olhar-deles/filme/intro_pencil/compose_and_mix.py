import os
import subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path("videos/2026-12-06-o-olhar-deles/filme")
OUT = ROOT / "intro_pencil"
CLIPS = ROOT / "clips_intra"
DUR = 83.14
SR = 48000

CARDS = [
    {
        "id": "card1",
        "clip": CLIPS / "dog_close.mp4",
        "caption": "CÃO  ·  MÚSCULO LAOM",
        "t0": 0.35,
        "t1": 3.75,
        "ss": 0.4,
        "x": 1030,
        "y": 240,
    },
    {
        "id": "card2",
        "clip": CLIPS / "wolf.mp4",
        "caption": "LOBO  ·  AUSENTE",
        "t0": 3.78,
        "t1": 6.02,
        "ss": 0.5,
        "x": 1030,
        "y": 240,
    },
    {
        "id": "card3",
        "clip": CLIPS / "door_2.mp4",
        "caption": "01  ·  ANTES DE GIRAR A CHAVE",
        "t0": 67.55,
        "t1": 70.95,
        "ss": 0.2,
        "x": 1030,
        "y": 240,
    },
    {
        "id": "card4",
        "clip": CLIPS / "dog_tail.mp4",
        "caption": "MODO LIMPADOR  ·  FESTA PELA SALA",
        "t0": 74.28,
        "t1": 79.15,
        "ss": 0.1,
        "x": 1030,
        "y": 240,
    },
]


def load_font(size: int):
    for p in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def build_polaroid_frame(path: Path, caption: str):
    """Create 840x560 RGBA Polaroid frame with transparent 740x416 video window, drop shadow, and masking tape."""
    W, H = 840, 560
    card_x, card_y, card_w, card_h = 30, 36, 780, 500
    win_x, win_y, win_w, win_h = card_x + 20, card_y + 20, 740, 416

    # 1. Drop shadow layer
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle(
        [card_x + 8, card_y + 12, card_x + card_w + 8, card_y + card_h + 12],
        radius=4,
        fill=(40, 38, 35, 58),
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(12))

    # 2. Paper card with transparent center cutout
    card = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card)
    cd.rectangle([card_x, card_y, card_x + card_w, card_y + card_h], fill=(250, 247, 240, 255), outline=(51, 52, 58, 220), width=3)
    # Cut out the 16:9 video window to pure alpha=0
    cd.rectangle([win_x, win_y, win_x + win_w, win_y + win_h], fill=(0, 0, 0, 0), outline=(51, 52, 58, 190), width=2)

    # Caption + terracotta dot in bottom margin
    font = load_font(23)
    dot_y = win_y + win_h + 30
    cd.ellipse([win_x + 4, dot_y - 6, win_x + 16, dot_y + 6], fill=(200, 86, 60, 255))
    cd.text((win_x + 28, dot_y - 13), caption, font=font, fill=(51, 52, 58, 245))

    # Composite shadow (only outside the transparent video window!)
    base = Image.alpha_composite(shadow, card)
    # Ensure window stays 100% transparent (clear shadow inside window)
    bd = ImageDraw.Draw(base)
    bd.rectangle([win_x + 2, win_y + 2, win_x + win_w - 2, win_y + win_h - 2], fill=(0, 0, 0, 0))

    # 3. Masking tape strips on top-left and top-right corners
    def add_tape(cx, cy, angle_deg):
        t_img = Image.new("RGBA", (180, 56), (0, 0, 0, 0))
        td = ImageDraw.Draw(t_img)
        td.rectangle([8, 8, 172, 48], fill=(230, 218, 192, 210), outline=(170, 158, 134, 150), width=2)
        rot = t_img.rotate(angle_deg, expand=True, resample=Image.BICUBIC)
        base.alpha_composite(rot, (int(cx - rot.width / 2), int(cy - rot.height / 2)))

    add_tape(card_x + 46, card_y + 12, 28)
    add_tape(card_x + card_w - 46, card_y + 12, -26)

    base.save(path)


def composite_video():
    frames_dir = OUT / "frames"
    frames_dir.mkdir(exist_ok=True)
    for c in CARDS:
        c["png"] = frames_dir / f"{c['id']}.png"
        build_polaroid_frame(c["png"], c["caption"])

    base_mp4 = OUT / "pencil_1080p.mp4"
    out_vid = OUT / "video_composited.mp4"

    cmd = ["ffmpeg", "-y", "-i", str(base_mp4)]
    for c in CARDS:
        cmd += ["-ss", str(c["ss"]), "-stream_loop", "-1", "-i", str(c["clip"])]
    for c in CARDS:
        cmd += ["-loop", "1", "-i", str(c["png"])]

    fc = []
    cur = "0:v"
    n = len(CARDS)
    for i, c in enumerate(CARDS):
        vid_idx = 1 + i
        png_idx = 1 + n + i
        dur = c["t1"] - c["t0"]
        t0, t1 = c["t0"], c["t1"]
        vx, vy = c["x"] + 50, c["y"] + 56  # inside Polaroid window
        px, py = c["x"], c["y"]

        # Scale & gently warm-grade the video clip, fade in/out alpha
        fc.append(
            f"[{vid_idx}:v]trim=0:{dur:.3f},setpts=PTS-STARTPTS+{t0:.3f}/TB,"
            f"scale=740:416:force_original_aspect_ratio=increase,crop=740:416,"
            f"eq=saturation=0.88:contrast=1.04:brightness=0.01,"
            f"format=rgba,fade=t=in:st={t0:.3f}:d=0.22:alpha=1,fade=t=out:st={t1-0.22:.3f}:d=0.22:alpha=1[cv{i}]"
        )
        fc.append(
            f"[{png_idx}:v]trim=0:{dur:.3f},setpts=PTS-STARTPTS+{t0:.3f}/TB,"
            f"format=rgba,fade=t=in:st={t0:.3f}:d=0.22:alpha=1,fade=t=out:st={t1-0.22:.3f}:d=0.22:alpha=1[cp{i}]"
        )
        fc.append(f"[{cur}][cv{i}]overlay=x={vx}:y={vy}:enable='between(t,{t0:.3f},{t1:.3f})':eof_action=pass[tmp{i}]")
        fc.append(f"[tmp{i}][cp{i}]overlay=x={px}:y={py}:enable='between(t,{t0:.3f},{t1:.3f})':eof_action=pass[out{i}]")
        cur = f"out{i}"

    cmd += [
        "-filter_complex", ";".join(fc),
        "-map", f"[{cur}]",
        "-t", f"{DUR:.3f}",
        "-r", "30",
        "-c:v", "h264_nvenc", "-preset", "p5", "-cq", "19", "-pix_fmt", "yuv420p",
        str(out_vid),
    ]
    print("Compositing 4 taped real-video cards on GPU...")
    subprocess.run(cmd, check=True)
    return out_vid


def lp(x: np.ndarray, cutoff: float, order: int = 3) -> np.ndarray:
    b, a = butter(order, cutoff / (SR / 2), btype="low")
    return filtfilt(b, a, x)


def add_sig(buf: np.ndarray, t0: float, sig: np.ndarray, gain: float = 1.0) -> None:
    i0 = int(t0 * SR)
    i1 = min(len(buf), i0 + len(sig))
    if i1 > i0 and i0 >= 0:
        buf[i0:i1] += sig[: i1 - i0] * gain


def mix_audio():
    N = int(DUR * SR)
    _, voz_i16 = wavfile.read(ROOT / "voz/narration.wav")
    voz = voz_i16.astype(np.float64) / 32768.0
    if voz.ndim > 1:
        voz = voz.mean(axis=1)
    voz = voz[:N]
    if len(voz) < N:
        voz = np.pad(voz, (0, N - len(voz)))

    _, sfx_i16 = wavfile.read(OUT / "pencil_sfx.wav")
    sfx = sfx_i16.astype(np.float64) / 32768.0
    if sfx.ndim > 1:
        sfx = sfx.mean(axis=1)
    sfx = sfx[:N]
    if len(sfx) < N:
        sfx = np.pad(sfx, (0, N - len(sfx)))

    # Warm gentle acoustic pad + soft arpeggio ducked cleanly under voice
    music = np.zeros(N, dtype=np.float64)
    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [196.00, 246.94, 293.66, 392.00],  # G6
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

    # Voice envelope ducking
    win = int(0.18 * SR)
    voz_env = np.convolve(np.abs(voz), np.ones(win) / win, mode="same")
    duck = 1.0 - np.clip(voz_env * 5.5, 0.0, 0.68)
    music = music * duck

    # Subtle room warmth so pauses never drop to digital zero
    rng = np.random.default_rng(7)
    room = lp(rng.standard_normal(N), 340, order=2) * 0.006

    # Clean faithful mix: voice crisp, authentic Pencil SFX only when drawing, gentle music bed
    mix_raw = voz * 0.94 + sfx * 0.42 + music * 0.30 + room
    raw_wav = OUT / "audio_raw.wav"
    wavfile.write(raw_wav, SR, np.clip(mix_raw * 32767.0, -32767, 32767).astype(np.int16))

    final_wav = OUT / "audio_master.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-14.5:TP=-1.8:LRA=8,aresample=192000,alimiter=limit=0.80:level=false:attack=2:release=40,aresample=48000",
            "-ar", "48000", "-ac", "2", str(final_wav),
        ],
        check=True,
        stderr=subprocess.DEVNULL,
    )
    return final_wav


def main():
    vid = composite_video()
    aud = mix_audio()
    final_mp4 = OUT / "final.mp4"
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(vid), "-i", str(aud),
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

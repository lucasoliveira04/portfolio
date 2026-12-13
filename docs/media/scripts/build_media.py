"""Monta os GIFs e as imagens do README a partir das capturas em out/."""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

SRC = Path(sys.argv[1])
DST = Path(sys.argv[2])
DST.mkdir(parents=True, exist_ok=True)

GIF_WIDTH = 800


def resize(img: Image.Image, width: int) -> Image.Image:
    h = round(img.height * width / img.width)
    return img.resize((width, h), Image.LANCZOS)


def build_gif(name: str, width: int = GIF_WIDTH, max_frames: int | None = None) -> None:
    folder = SRC / name
    meta = json.loads((folder / 'frames.json').read_text())
    frames, durations = [], []
    for f in meta:
        img = resize(Image.open(folder / f['file']).convert('RGB'), width)
        # Mesma paleta adaptativa por frame, sem pontilhado: menos ruído entre frames.
        frames.append(img.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE))
        durations.append(f['ms'])
    # Segura um pouco mais no último frame antes de repetir.
    durations[-1] += 1200
    out = DST / f'{name}.gif'
    frames[0].save(
        out, save_all=True, append_images=frames[1:], duration=durations, loop=0, optimize=True, disposal=1
    )
    print(out.name, f'{out.stat().st_size / 1024:.0f} KB', len(frames), 'frames')


def rounded(img: Image.Image, radius: int) -> Image.Image:
    mask = Image.new('L', img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *img.size), radius, fill=255)
    out = img.convert('RGBA')
    out.putalpha(mask)
    return out


def phone_collage(names: list[str], out_name: str) -> None:
    phone_w, gap, pad = 300, 36, 48
    phones = [rounded(resize(Image.open(SRC / n).convert('RGB'), phone_w), 28) for n in names]
    h = max(p.height for p in phones)
    W = pad * 2 + phone_w * len(phones) + gap * (len(phones) - 1)
    H = pad * 2 + h
    # Fundo em gradiente azul-claro, no tom do site.
    bg = Image.new('RGB', (W, H))
    draw = ImageDraw.Draw(bg)
    for y in range(H):
        t = y / H
        c = (int(239 - 20 * t), int(246 - 14 * t), int(255 - 4 * t))
        draw.line([(0, y), (W, y)], fill=c)
    bg = bg.convert('RGBA')
    x = pad
    for p in phones:
        shadow = Image.new('RGBA', (p.width + 40, p.height + 40), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).rounded_rectangle((20, 24, p.width + 20, p.height + 24), 28, fill=(15, 23, 42, 70))
        shadow = shadow.filter(ImageFilter.GaussianBlur(12))
        bg.alpha_composite(shadow, (x - 20, pad - 20))
        bg.alpha_composite(p, (x, pad))
        x += phone_w + gap
    out = DST / out_name
    bg.convert('RGB').save(out, optimize=True)
    print(out.name, f'{out.stat().st_size / 1024:.0f} KB')


def still(name: str, width: int = 1200) -> None:
    img = resize(Image.open(SRC / f'{name}.png').convert('RGB'), width)
    out = DST / f'{name}.png'
    img.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(out, optimize=True)
    print(out.name, f'{out.stat().st_size / 1024:.0f} KB')


for g in ['theme', 'language', 'experience', 'projects']:
    build_gif(g)
for s in ['hero', 'project-modal-light', 'project-modal-dark']:
    still(s)
phone_collage(['mobile-home.png', 'mobile-projects.png', 'mobile-modal.png', 'mobile-contact-dark.png'], 'mobile.png')

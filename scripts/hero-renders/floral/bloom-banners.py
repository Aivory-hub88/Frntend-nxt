#!/usr/bin/env python3
"""Adds soft, multi-colour blooms to the right half of the two GrainBanner backdrops.

Reads banner-<name>-clean.webp, writes banner-<name>-bloom.webp. The thin glitch
slices and specks are kept by re-adding the source's fine detail on top.
Run from the repo root: python3 scripts/hero-renders/floral/bloom-banners.py
"""
import math
import random
from PIL import Image, ImageChops, ImageDraw, ImageFilter

DIR = 'public/landing/flora'

# (x, y, petal length, colour, strength) in fractions of the width / height
BANNERS = {
    'cervo': (7, ('#f4925a', 0.68), [
        (0.93, 0.10, 0.17, '#eda05a', 0.60),
        (0.78, 0.02, 0.12, '#ffc266', 0.70),
        (0.99, 0.62, 0.15, '#d9673a', 0.65),
        (0.86, 0.96, 0.16, '#ffca72', 0.75),
        (0.66, 0.99, 0.12, '#eb9254', 0.50),
        (0.62, 0.06, 0.09, '#eca066', 0.45),
        (0.96, 0.90, 0.08, '#7cc4b8', 0.60),
    ]),
    'workspace': (19, ('#a476ea', 0.66), [
        (0.93, 0.12, 0.17, '#a98cf2', 0.65),
        (0.77, 0.00, 0.12, '#6f95f6', 0.70),
        (0.99, 0.66, 0.15, '#7a80ee', 0.68),
        (0.85, 0.98, 0.16, '#bda4f6', 0.65),
        (0.65, 0.98, 0.12, '#74c4f2', 0.55),
        (0.62, 0.05, 0.09, '#c093fa', 0.50),
        (0.97, 0.92, 0.09, '#86e0e4', 0.58),
    ]),
}


def lift(base, colour, strength):
    """Lightens the dark right side, easing in from the middle."""
    w, h = base.size
    ramp = Image.new('L', (w, 1))
    for x in range(w):
        t = min(max((x / w - 0.42) / 0.3, 0.0), 1.0)
        ramp.putpixel((x, 0), int(255 * strength * t * t * (3 - 2 * t)))
    return Image.composite(Image.new('RGB', base.size, colour), base, ramp.resize((w, h)))


def bloom(base, x, y, length, colour, strength, rng):
    """One loose flower: a few overlapping oval petals, blurred past recognition."""
    w, h = base.size
    cx, cy, ln = x * w, y * h, length * w
    mask = Image.new('L', base.size, 0)
    start = rng.uniform(0, math.tau)
    for i in range(5):
        angle = start + i * math.tau / 5 + rng.uniform(-0.25, 0.25)
        petal = Image.new('L', base.size, 0)
        reach = ln * rng.uniform(0.75, 1.05)
        ImageDraw.Draw(petal).ellipse(
            [cx, cy - reach * 0.27, cx + reach, cy + reach * 0.27], fill=int(255 * strength))
        petal = petal.rotate(-math.degrees(angle), center=(cx, cy), resample=Image.BICUBIC)
        mask = ImageChops.lighter(mask, petal)
    mask = mask.filter(ImageFilter.GaussianBlur(w * 0.021))
    return Image.composite(Image.new('RGB', base.size, colour), base, mask)


for name, (seed, wash, flowers) in BANNERS.items():
    rng = random.Random(seed)
    src = Image.open(f'{DIR}/banner-{name}-clean.webp').convert('RGB')
    soft = src.filter(ImageFilter.GaussianBlur(4))
    lighter = ImageChops.subtract(src, soft)
    darker = ImageChops.subtract(soft, src)
    out = lift(src, *wash)
    for flower in flowers:
        out = bloom(out, *flower, rng)
    out = ImageChops.subtract(ImageChops.add(out, lighter), darker)
    out.save(f'{DIR}/banner-{name}-bloom.webp', quality=88, method=6)

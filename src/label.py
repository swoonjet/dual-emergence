#!/usr/bin/env python3
"""
Compose a labelled specimen card from a rendered image, an artifact name,
a stage tag, and a one-or-two-sentence description.

Usage:
    python3 label.py <input.png> <output.png> <name> <stage> <kind> <description>
"""

import sys
from PIL import Image, ImageDraw, ImageFont

DARK_BG = (10, 10, 10)
PAPER = (235, 232, 226)
INK = (18, 18, 18)
RULE = (180, 175, 165)
ACCENT = (140, 92, 56)  # warm brown

NAME_FONT = "/System/Library/Fonts/HelveticaNeue.ttc"
MONO_FONT = "/System/Library/Fonts/SFNSMono.ttf"

CARD_WIDTH = 1280
PAD = 64
IMAGE_MARGIN = 32
LABEL_TOP_PAD = 36
LABEL_BOTTOM_PAD = 56


def safe_font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


def wrap(text, font, max_width, draw):
    words = text.split()
    lines = []
    cur = []
    for w in words:
        candidate = " ".join(cur + [w])
        bbox = draw.textbbox((0, 0), candidate, font=font)
        w_px = bbox[2] - bbox[0]
        if w_px > max_width and cur:
            lines.append(" ".join(cur))
            cur = [w]
        else:
            cur.append(w)
    if cur:
        lines.append(" ".join(cur))
    return lines


def main():
    if len(sys.argv) < 7:
        print(__doc__)
        sys.exit(1)
    in_path, out_path, name, stage, kind, description = sys.argv[1:7]

    src = Image.open(in_path).convert("RGB")
    src_w, src_h = src.size
    target_img_w = CARD_WIDTH - 2 * IMAGE_MARGIN
    scale = target_img_w / src_w
    img_w = target_img_w
    img_h = int(src_h * scale)
    src_resized = src.resize((img_w, img_h), Image.LANCZOS)

    # Estimate label area height
    name_font = safe_font(NAME_FONT, 44)
    meta_font = safe_font(MONO_FONT, 18)
    desc_font = safe_font(NAME_FONT, 22)

    tmp = Image.new("RGB", (10, 10))
    tdraw = ImageDraw.Draw(tmp)
    desc_lines = wrap(description, desc_font, target_img_w, tdraw)
    line_h = desc_font.size + 8

    label_block_h = (
        LABEL_TOP_PAD
        + name_font.size + 14  # name
        + meta_font.size + 22  # stage/kind row + spacing
        + 2  # rule
        + 28  # rule margin
        + line_h * len(desc_lines)
        + LABEL_BOTTOM_PAD
    )

    card_h = IMAGE_MARGIN + img_h + label_block_h
    card = Image.new("RGB", (CARD_WIDTH, card_h), PAPER)
    draw = ImageDraw.Draw(card)

    # Image
    card.paste(src_resized, (IMAGE_MARGIN, IMAGE_MARGIN))

    # Label area starts at:
    y = IMAGE_MARGIN + img_h + LABEL_TOP_PAD

    # Name
    draw.text((IMAGE_MARGIN, y), name, fill=INK, font=name_font)
    y += name_font.size + 14

    # Stage / kind row
    meta_text = f"STAGE / {stage.upper()}     KIND / {kind.upper()}"
    draw.text((IMAGE_MARGIN, y), meta_text, fill=ACCENT, font=meta_font)
    y += meta_font.size + 16

    # Rule
    draw.line(
        [(IMAGE_MARGIN, y), (CARD_WIDTH - IMAGE_MARGIN, y)],
        fill=RULE,
        width=1,
    )
    y += 24

    # Description
    for line in desc_lines:
        draw.text((IMAGE_MARGIN, y), line, fill=INK, font=desc_font)
        y += line_h

    card.save(out_path, "PNG")
    print(out_path)


if __name__ == "__main__":
    main()

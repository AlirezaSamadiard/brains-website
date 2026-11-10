#!/usr/bin/env python3
"""
Convert an image to ASCII art.
Usage: python3 image_to_ascii.py <input_image> <output_txt> [--width N] [--mode shaded|blocks|compact]

Modes:
  shaded  — uses the full ramp ' .:-=+*#%@' for smooth gradients (good for portraits/people)
  blocks  — uses denser block chars ' ░▒▓█' for a chunkier look
  compact — uses 10 chars wide ramp for a smaller output
"""
import argparse
import sys
from PIL import Image

# ASCII ramps — dark to light (since dark pixels → high-density chars)
RAMP_SHADED  = " .:-=+*#%@"        # 10 chars — smooth gradient
RAMP_BLOCKS  = " ░▒▓█"             # 5 chars — blocky Unicode
RAMP_COMPACT = " .:-=+*#%@"        # same as shaded, but used with smaller width

def get_ramp(mode: str) -> str:
    return {"shaded": RAMP_SHADED, "blocks": RAMP_BLOCKS, "compact": RAMP_COMPACT}[mode]

def image_to_ascii(input_path: str, output_path: str, width: int = 100, mode: str = "shaded"):
    img = Image.open(input_path).convert("L")  # convert to grayscale

    # maintain aspect ratio — but ASCII chars are usually ~2x taller than wide,
    # so we divide the height by 2 to compensate.
    aspect = img.height / img.width
    new_height = int(width * aspect / 2)

    img = img.resize((width, new_height), Image.LANCZOS)

    ramp = get_ramp(mode)
    ramp_len = len(ramp)

    lines = []
    for y in range(new_height):
        line_chars = []
        for x in range(width):
            pixel = img.getpixel((x, y))
            # darker pixel (0) → highest-density char (last in ramp); lighter (255) → first
            idx = int(pixel / 256 * ramp_len)
            if idx >= ramp_len:
                idx = ramp_len - 1
            line_chars.append(ramp[ramp_len - 1 - idx])
        lines.append("".join(line_chars))

    with open(output_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    print(f"Converted {input_path} → {output_path}")
    print(f"  Original size: {Image.open(input_path).size}")
    print(f"  ASCII size:    {width} × {new_height} chars")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("input", help="Input image path")
    parser.add_argument("output", help="Output text path")
    parser.add_argument("--width", type=int, default=100, help="Output width in chars (default 100)")
    parser.add_argument("--mode", choices=["shaded", "blocks", "compact"], default="shaded",
                        help="Ramp style (default shaded)")
    args = parser.parse_args()
    image_to_ascii(args.input, args.output, args.width, args.mode)

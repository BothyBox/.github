# /// script
# dependencies = ["resvg-py==0.2.1"]
# ///
"""PNG copies of the generated SVGs, for places that take no SVG (org avatar, social preview)."""
from pathlib import Path

import resvg_py

B = Path(__file__).resolve().parent
for src, dst, width, height in [("logo/cube-square.svg", "png/avatar-1024.png", 1024, 1024),
                        ("logo/cube-square.svg", "png/icon-512.png", 512, 512),
                        ("logo/social-preview.svg", "png/social-preview-1280x640.png", 1280, 640)]:
    (B / dst).write_bytes(bytes(resvg_py.svg_to_bytes(svg_string=(B / src).read_text(),
                                                        width=width, height=height,
                                                        sans_serif_family="DejaVu Sans", font_family="DejaVu Sans")))
    print(dst)

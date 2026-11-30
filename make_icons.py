"""Render professional Lucide icons as crisp PNGs in the presentation's teal colour."""
from pathlib import Path
import cairosvg
import urllib.request

OUT = Path("/Users/akbota/Desktop/governance2/icons")
SVG_DIR = OUT / "svg"
SVG_DIR.mkdir(parents=True, exist_ok=True)

# target filename -> Lucide icon name
ICONS = {
    "assessment": "clipboard-check",
    "certification": "award",
    "analysis": "sliders-horizontal",
    "advisor": "message-circle-more",
    "twin": "copy",
    "analytics": "chart-column",
    "shield": "shield-check",
    "selection": "user-round-check",
}

TEAL = "#0B6E79"
STROKE = 2.3           # slightly bolder than Lucide default 2
SIZE = 256             # output pixels

for target, name in ICONS.items():
    svg_path = SVG_DIR / f"{name}.svg"
    if not svg_path.exists():
        url = f"https://unpkg.com/lucide-static@latest/icons/{name}.svg"
        urllib.request.urlretrieve(url, svg_path)

    svg = svg_path.read_text(encoding="utf-8")
    # strip licence comment, set colour and stroke weight
    svg = svg.split("-->", 1)[-1] if svg.startswith("<!--") else svg
    svg = svg.replace('stroke="currentColor"', f'stroke="{TEAL}"')
    svg = svg.replace('stroke-width="2"', f'stroke-width="{STROKE}"')
    svg = svg.replace('width="24"', f'width="{SIZE}"')
    svg = svg.replace('height="24"', f'height="{SIZE}"')

    cairosvg.svg2png(bytestring=svg.encode("utf-8"),
                     write_to=str(OUT / f"{target}.png"),
                     output_width=SIZE, output_height=SIZE)

print("icons written to", OUT)

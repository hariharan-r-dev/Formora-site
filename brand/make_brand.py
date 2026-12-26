"""Writes the logo PNGs and the animated loader SVG into this folder. Run after `npm run build`.

The PNGs are drawn by Edge in the background, with the site's Geist font.
"""
import base64, glob, os, re, subprocess, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
INK, SKY, WHITE = "#142d6f", "#a3bdff", "#ffffff"
F = "111110100"


def dots(colour, faint_colour=None, faint=0.25, first=16.67, step=33.33, r=13):
    out = []
    for i, lit in enumerate(F):
        fill, opacity = colour, 1
        if lit == "0":
            fill, opacity = (faint_colour, 1) if faint_colour else (colour, faint)
        out.append(f'<circle cx="{first + i % 3 * step:.2f}" cy="{first + i // 3 * step:.2f}" r="{r}" fill="{fill}" opacity="{opacity}"/>')
    return "".join(out)


def mark(body, size):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 100 100">{body}</svg>'


def geist():
    """The Latin Geist font file that the last build downloaded."""
    for sheet in glob.glob(os.path.join(ROOT, ".next", "static", "**", "*.css"), recursive=True):
        text = open(sheet, encoding="utf-8").read()
        for block in re.findall(r"@font-face\s*\{[^}]*\}", text):
            if re.search(r"font-family:\s*[\"']?Geist", block) and re.search(r"U\+0000-00FF|U\+\?\?", block, re.I):
                name = re.search(r"url\([\"']?([^)\"']+)", block).group(1).split("/")[-1]
                path = glob.glob(os.path.join(ROOT, ".next", "static", "**", name), recursive=True)[0]
                return base64.b64encode(open(path, "rb").read()).decode()
    raise SystemExit("Geist not found. Run `npm run build` first.")


def png(name, width, height, body):
    page = os.path.join(tempfile.gettempdir(), "formora-brand.html")
    with open(page, "w", encoding="utf-8") as f:
        f.write(f"""<!DOCTYPE html><meta charset="utf-8"><style>
@font-face{{font-family:G;src:url(data:font/woff2;base64,{FONT}) format("woff2");font-weight:100 900}}
html,body{{margin:0;width:{width}px;height:{height}px;overflow:hidden;background:transparent}}
body{{display:flex;align-items:center;justify-content:center;gap:72px;font:600 300px/1 G;letter-spacing:-.02em}}
svg{{display:block;flex:none}}</style><body>{body}</body>""")
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                    "--default-background-color=00000000", f"--window-size={width},{height}",
                    "--virtual-time-budget=4000", f"--screenshot={os.path.join(HERE, name)}",
                    "file:///" + page.replace("\\", "/")], check=True, capture_output=True)


FONT = geist()

# The mark alone, on a clear background and on a white tile (for app icons).
png("formora-mark.png", 1024, 1024, mark(dots(INK), 1024))
tile = f'<rect width="100" height="100" rx="22" fill="{WHITE}"/>' + dots(INK, SKY, first=22, step=28, r=11.5)
png("formora-icon.png", 1024, 1024, mark(tile, 1024))

# The mark with the name, for light and for dark backgrounds.
for name, colour in (("formora-logo.png", INK), ("formora-logo-white.png", WHITE)):
    png(name, 1700, 480, mark(dots(colour), 320) + f'<span style="color:{colour}">Formora</span>')

# The loader as a single animated SVG, for places that don't use React.
frames = ["".join("1" if i == d else "0" for i in range(9)) for d in (4, 2, 6, 1, 8, 3, 5)] + [F] * 3
step = 100 / len(frames)
rules, circles = [], []
for dot in range(9):
    level = lambda frame: 1 if frame[dot] == "1" else 0.18
    stops = "".join(f"{i * step:.2f}%,{(i + 0.55) * step:.2f}%{{opacity:{level(f)}}}" for i, f in enumerate(frames))
    rules.append(f"@keyframes d{dot}{{{stops}100%{{opacity:{level(frames[0])}}}}}#d{dot}{{animation:d{dot} 2.4s infinite}}")
    circles.append(f'<circle id="d{dot}" cx="{16.67 + dot % 3 * 33.33:.2f}" cy="{16.67 + dot // 3 * 33.33:.2f}" r="12.7" fill="{INK}" opacity="{level(F)}"/>')
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="48" height="48" role="img" aria-label="Loading">'
       f'<style>{"".join(rules)}@media (prefers-reduced-motion:reduce){{circle{{animation:none!important}}}}</style>{"".join(circles)}</svg>\n')
open(os.path.join(HERE, "formora-loader.svg"), "w", newline="\n").write(svg)

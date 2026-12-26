"""Builds formora-demo.mp4 from the screenshots. Needs Pillow and imageio-ffmpeg."""

import subprocess
from functools import lru_cache
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "demo-screenshots"
FONT = ROOT / "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"
OUT = ROOT / "public" / "formora-demo.mp4"
# Written here first, so the site never serves a half-made video.
PART = ROOT / "demo" / "rendering.mp4"

SUBTITLE_FONT = "C:/Windows/Fonts/verdana.ttf"
W, H, FPS = 1920, 1080, 30
INK, SKY = "#142d6f", "#a3bdff"
FADE = 0.45

FULL = (0, 0, 1920)
# file, caption, seconds, start view, end view. A view is (left, top, width), always 16:9.
SCENES = [
    ("01-start-a-new-form", "Start a new form", 3.0, FULL, (360, 0, 1200)),
    ("02-pick-a-template-or-start-blank", "Pick a template or start blank", 3.6, (240, 0, 1440), (320, 40, 1280)),
    ("03-add-a-question", "Add a question", 3.4, (240, 68, 1440), (360, 135, 1200)),
    ("04-type-right-on-your-form", "Type right on your form", 3.6, FULL, (360, 210, 1120)),
    ("04b-open-design", "Open the themes", 2.4, (360, 210, 1120), FULL),
    ("05-make-it-yours", "Make it yours", 3.8, (400, 70, 1120), (460, 450, 1000)),
    ("05b-theme-applied", "One click changes the look", 2.8, (240, 135, 1440), FULL),
    ("06-publish-and-share", "Publish and share the link", 3.2, FULL, (0, 0, 1760)),
    ("06b-qr-code", "Or show a QR code", 2.6, (360, 135, 1200), (480, 270, 960)),
    ("06c-embed", "Add it to your website", 3.0, FULL, (0, 45, 1840)),
    ("07-one-question-at-a-time", "People answer one question at a time", 3.6, FULL, (360, 200, 1200)),
    ("08-see-the-answers", "See the answers", 3.4, FULL, (360, 60, 1200)),
    ("08b-answers-chart", "Every question, summed up", 3.2, (240, 135, 1440), (360, 270, 1200)),
]
INTRO, OUTRO = 2.6, 4.2

# Where the pointer goes in each screenshot (x, y in its pixels), and whether it clicks there.
POINTER = {
    "01-start-a-new-form": (1394, 114, True),            # Create form
    "02-pick-a-template-or-start-blank": (960, 596, True),  # Event registration
    "03-add-a-question": (578, 590, True),               # Short text
    "04-type-right-on-your-form": (1036, 478, True),     # the question's title
    "04b-open-design": (508, 80, True),                  # Design
    "05-make-it-yours": (1175, 896, True),               # Harbour theme
    "05b-theme-applied": (1825, 27, True),               # Publish
    "06-publish-and-share": (1530, 102, True),           # QR code
    "06b-qr-code": (960, 697, True),                     # Download PNG
    "06c-embed": (1476, 96, True),                       # Copy embed code
    "07-one-question-at-a-time": (958, 444, True),       # Vegetarian
    "08-see-the-answers": (1396, 313, False),            # completion rate
    "08b-answers-chart": (675, 638, False),              # the food chart
}

# The pointer's outline, with its tip at (0, 0).
ARROW = [(0, 0), (0, 46), (11, 36), (19, 55), (29, 51), (21, 33), (36, 33)]


def pointer(canvas, x, y, click):
    """Draws the arrow at (x, y). `click` runs from 0 to 1 while a click ripple spreads."""
    big = Image.new("RGBA", (400, 400), (0, 0, 0, 0))  # drawn at twice the size, then smoothed
    draw = ImageDraw.Draw(big)
    if click is not None:
        r = 20 + 90 * click
        draw.ellipse((200 - r, 200 - r, 200 + r, 200 + r), outline=(29, 78, 216, round(255 * (1 - click))), width=10)
    size = 2.4 if click is None or click > 0.3 else 2.0  # dips while pressed
    shape = [(200 + px * size, 200 + py * size) for px, py in ARROW]
    draw.polygon(shape, fill="#111111")
    draw.line(shape + shape[:2], fill="#ffffff", width=6, joint="curve")
    small = big.resize((200, 200), Image.LANCZOS)
    canvas.paste(small, (round(x) - 100, round(y) - 100), small)


def font(size):
    return ImageFont.truetype(str(FONT), size)


def centred(draw, y, text, size, colour, weight=0):
    draw.text((W / 2, y), text, font=font(size), fill=colour, anchor="mm",
              stroke_width=weight, stroke_fill=colour)


def card(lines, button=None):
    image = Image.new("RGB", (W, H), SKY)
    draw = ImageDraw.Draw(image)
    for y, text, size, weight in lines:
        centred(draw, y, text, size, INK, weight)
    if button:
        draw.rounded_rectangle((W / 2 - 250, 620, W / 2 + 250, 724), radius=52, fill=INK)
        centred(draw, 670, button, 40, "#ffffff", 1)
    return image


def smooth(t):
    return t * t * (3 - 2 * t)


@lru_cache(maxsize=None)
def load(name):
    return Image.open(SHOTS / f"{name}.png").convert("RGB")


def picture_at(name, progress):
    """The screenshot to show. Choosing Harbour changes it just after the click."""
    if name == "04b-open-design":
        return load("04-type-right-on-your-form")
    if name != "05-make-it-yours":
        return load(name)
    before, after = load("04b-theme-gallery"), load(name)
    changed = min(1, max(0, (progress - 0.7) / 0.08))
    return before if changed == 0 else after if changed == 1 else Image.blend(before, after, changed)


def scene(shot, caption, progress, start, end, target, came_from):
    # Hold still briefly at both ends, so the screen can be read.
    move = smooth(min(1, max(0, (progress - 0.15) / 0.65)))
    left, top, width = (a + (b - a) * move for a, b in zip(start, end))
    box = (left, top, left + width, top + width * 9 / 16)
    canvas = shot.resize((W, H), Image.BICUBIC, box=box)

    # The caption looks like a player's subtitles: white text on a see-through black box.
    subtitle = ImageFont.truetype(SUBTITLE_FONT, 50)
    half = subtitle.getlength(caption) / 2 + 6
    box_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(box_layer).rectangle((W / 2 - half, 984, W / 2 + half, 1048), fill=(0, 0, 0, 215))
    canvas.paste(box_layer, (0, 0), box_layer)
    draw = ImageDraw.Draw(canvas)
    draw.text((W / 2, 1016), caption, font=subtitle, fill="#ffffff", anchor="mm")

    # The pointer glides from where it was to the target, which moves as the view zooms.
    tx, ty, clicks = target
    goal = ((tx - left) * W / width, (ty - top) * W / width)
    glide = smooth(min(1, max(0, (progress - 0.1) / 0.5)))
    x, y = (a + (b - a) * glide for a, b in zip(came_from, goal))
    click = (progress - 0.66) / 0.2 if clicks and 0.66 <= progress <= 0.86 else None
    pointer(canvas, x, y, click)
    return canvas


intro = card([(470, "Making a form is easy", 108, 2), (610, "See it from start to finish", 46, 0)])
outro = card([(360, "Create your first form", 104, 2), (490, "Free plan, no card needed", 46, 0),
              (820, "formorahq.vercel.app", 34, 0)], button="Create a form")

timeline = [(INTRO, lambda p: intro)]
came_from = (W * 0.6, H * 0.75)
for name, caption, seconds, start, end in SCENES:
    target = POINTER[name]
    timeline.append((seconds, lambda p, n=name, c=caption, s=start, e=end, t=target, f=came_from:
                     scene(picture_at(n, p), c, p, s, e, t, f)))
    left, top, width = end
    came_from = ((target[0] - left) * W / width, (target[1] - top) * W / width)
timeline.append((OUTRO, lambda p: outro))

ffmpeg = subprocess.Popen(
    [imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error",
     "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
     "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "21", "-pix_fmt", "yuv420p",
     "-movflags", "+faststart", str(PART)],
    stdin=subprocess.PIPE,
)
previous = None
for seconds, draw_at in timeline:
    frames = round(seconds * FPS)
    for i in range(frames):
        frame = draw_at(i / (frames - 1))
        if previous is not None and i < FADE * FPS:
            frame = Image.blend(previous, frame, (i + 1) / (FADE * FPS + 1))
        ffmpeg.stdin.write(frame.tobytes())
    previous = draw_at(1)
ffmpeg.stdin.close()
if ffmpeg.wait():
    raise SystemExit("ffmpeg failed")
PART.replace(OUT)
print(OUT, round(sum(s for s, _ in timeline), 1), "seconds")

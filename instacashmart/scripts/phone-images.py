"""Cut phone photos out of their background and add them as model images.

Save each photo in phone-images/ named after the model, e.g.
  phone-images/Samsung Galaxy F55.jpg   or   phone-images/samsung-galaxy-f55.png
then run:  python scripts/phone-images.py
Each becomes src/assets/models/<model-slug>.png on a transparent background,
which the app picks up for that model (and its series) automatically.

Needs: python -m pip install "rembg[cpu]"
"""

import re
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter
from rembg import remove

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "phone-images"
OUT = ROOT / "src" / "assets" / "models"
SIZE = 400  # square output, phone centred with a small margin
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}


def slug(name):
    # Same rule as imageSlug() in src/data/sellModels.js: "+" becomes "plus".
    return re.sub(r"[^a-z0-9]+", "-", name.lower().replace("+", " plus")).strip("-")


def has_transparency(img):
    return img.mode == "RGBA" and img.getchannel("A").getextrema()[0] < 250


def on_white(img):
    """True for product shots on a plain white background (all four corners near-white)."""
    rgb = img.convert("RGB")
    w, h = rgb.size
    return all(min(rgb.getpixel(p)) > 235 for p in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)))


def clear_white(img):
    """Make the white background transparent by flood-filling from the edges,
    so white parts inside the phone (screens, white bodies) are kept."""
    rgba = img.convert("RGBA")
    mask = img.convert("RGB")
    w, h = mask.size
    for x, y in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        ImageDraw.floodfill(mask, (x, y), (255, 0, 255), thresh=28)
    # Background pixels are now exactly magenta (R=255, G=0, B=255).
    m = Image.eval(mask.getchannel("R"), lambda v: 255 if v == 255 else 0)
    m = ImageChops.multiply(m, Image.eval(mask.getchannel("G"), lambda v: 255 if v == 0 else 0))
    m = ImageChops.multiply(m, Image.eval(mask.getchannel("B"), lambda v: 255 if v == 255 else 0))
    rgba.putalpha(ImageChops.invert(m).filter(ImageFilter.GaussianBlur(0.6)))
    return rgba


def cut_out(path):
    img = Image.open(path)
    img = img.convert("RGBA") if img.mode in ("RGBA", "LA", "P") else img.convert("RGB")
    # Already a cut-out: keep it. Plain white backdrop: clear it directly. Otherwise use the AI model.
    if has_transparency(img):
        phone = img
    elif on_white(img):
        phone = clear_white(img)
    else:
        phone = remove(img)
    box = phone.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
    if not box:
        raise ValueError("no phone found in the image")
    phone = phone.crop(box)
    inner = int(SIZE * 0.92)
    # Scale up as well as down, so small downloads still fill the frame.
    scale = inner / max(phone.size)
    phone = phone.resize((round(phone.width * scale), round(phone.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    canvas.paste(phone, ((SIZE - phone.width) // 2, (SIZE - phone.height) // 2), phone)
    return canvas


def main():
    files = [p for p in sorted(SRC.glob("*")) if p.suffix.lower() in EXTS]
    if not files:
        sys.exit(f"No images in {SRC}. Save photos there named after the model.")
    for path in files:
        name = slug(path.stem)
        try:
            cut_out(path).save(OUT / f"{name}.png", optimize=True)
            print(f"OK   {path.name} -> src/assets/models/{name}.png")
        except Exception as e:
            print(f"FAIL {path.name}: {e}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Generate the iOS app icon and splash screens from the GreenWorks logo.

NOTE: public/gw-logo.png is only 250x250, so the 1024pt icon this produces is
an upscale. Replace public/icon-master.png with a >=1024x1024 export from the
brand's vector source and re-run this script before submitting to the App
Store -- Apple rejects visibly pixelated icons.

Usage: python3 scripts/generate-ios-assets.py
"""
import pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSETS = ROOT / "ios/App/App/Assets.xcassets"

CREAM = (253, 252, 250)
WHITE = (255, 255, 255)

# Prefer a high-resolution master if one has been dropped in.
master_path = ROOT / "public/icon-master.png"
if not master_path.exists():
    master_path = ROOT / "public/gw-logo.png"
    print(f"warning: using {master_path.name} ({Image.open(master_path).size}) -- "
          "add public/icon-master.png at 1024x1024+ for a crisp icon")

logo = Image.open(master_path).convert("RGBA")


def compose(size: int, bg: tuple, logo_fraction: float) -> Image.Image:
    """Center the logo on an opaque square background."""
    canvas = Image.new("RGB", (size, size), bg)
    target = int(size * logo_fraction)
    w, h = logo.size
    scale = target / max(w, h)
    resized = logo.resize(
        (max(1, int(w * scale)), max(1, int(h * scale))), Image.LANCZOS
    )
    canvas.paste(
        resized,
        ((size - resized.width) // 2, (size - resized.height) // 2),
        resized,
    )
    return canvas


# App icon: 1024x1024, fully opaque, no alpha channel, no rounded corners.
# Apple masks the corners itself and rejects icons containing transparency.
icon = compose(1024, WHITE, 0.80)
icon_dir = ASSETS / "AppIcon.appiconset"
icon_dir.mkdir(parents=True, exist_ok=True)
icon.save(icon_dir / "AppIcon-512@2x.png", "PNG")
assert icon.mode == "RGB", "app icon must not have an alpha channel"
print(f"wrote {icon_dir / 'AppIcon-512@2x.png'} (1024x1024, {icon.mode})")

# Splash: one 2732x2732 image Capacitor scales for every device.
splash = compose(2732, CREAM, 0.28)
splash_dir = ASSETS / "Splash.imageset"
splash_dir.mkdir(parents=True, exist_ok=True)
for name in ("splash-2732x2732.png", "splash-2732x2732-1.png", "splash-2732x2732-2.png"):
    splash.save(splash_dir / name, "PNG")
print(f"wrote 3 splash variants to {splash_dir}")

# Marketing icon for App Store Connect (same 1024 asset, kept out of the bundle).
store_dir = ROOT / "app-store/assets"
store_dir.mkdir(parents=True, exist_ok=True)
icon.save(store_dir / "app-icon-1024.png", "PNG")
print(f"wrote {store_dir / 'app-icon-1024.png'}")

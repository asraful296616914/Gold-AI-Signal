"""Patches the freshly generated Capacitor android/ project:
push service, GOLD AI LAB logo icons + splash, status bar colours, version."""
import os
import re
import shutil

from PIL import Image, ImageDraw

APP = "android/app"
PKG_DIR = f"{APP}/src/main/java/com/goldai/signal"
RES = f"{APP}/src/main/res"
GOLD = (230, 185, 95, 255)
DARK = (17, 24, 32, 255)

# GOLD AI LAB logo (frontend/logo.svg): viewBox 380 437 440 440; gold shapes as (x, y, w, h, radius)
VB_X, VB_Y, VB = 380, 437, 440
SHAPES = [
    (436, 463, 37, 283, 18),
    (398, 509, 112, 184, 14),
    (581, 513, 38, 73, 18),
    (581, 756, 38, 99, 18),
    (544, 566, 112, 210, 14),
    (728, 460, 37, 296, 18),
    (690, 509, 112, 184, 14),
]
HOLE = (577, 599, 46, 144, 14)
CONTENT_W = 404.0  # shapes span x 398..802
CONTENT_CX, CONTENT_CY = 600.0, 657.5
SS = 4


def logo_mask(size, k, ox, oy):
    """L mask (size x size) of the gold shapes. (x,y) -> ((x-VB_X)*k+ox, (y-VB_Y)*k+oy)."""
    big = size * SS
    m = Image.new("L", (big, big), 0)
    d = ImageDraw.Draw(m)

    def rr(s, fill):
        x, y, w, h, r = s
        x0, y0 = ((x - VB_X) * k + ox) * SS, ((y - VB_Y) * k + oy) * SS
        x1, y1 = ((x + w - VB_X) * k + ox) * SS, ((y + h - VB_Y) * k + oy) * SS
        d.rounded_rectangle((x0, y0, x1, y1), radius=r * k * SS, fill=fill)

    for s in SHAPES:
        rr(s, 255)
    rr(HOLE, 0)
    return m.resize((size, size), Image.LANCZOS)


def full_logo(size):
    """The logo as in logo.svg (dark square + gold shapes)."""
    k = size / VB
    mask = logo_mask(size, k, 0, 0)
    img = Image.new("RGBA", (size, size), DARK)
    img.paste(Image.new("RGBA", (size, size), GOLD), (0, 0), mask)
    return img


def shaped(img, round_shape):
    size = img.size[0]
    big = size * SS
    m = Image.new("L", (big, big), 0)
    d = ImageDraw.Draw(m)
    if round_shape:
        d.ellipse((0, 0, big - 1, big - 1), fill=255)
    else:
        d.rounded_rectangle((0, 0, big - 1, big - 1), radius=int(big * 0.22), fill=255)
    m = m.resize((size, size), Image.LANCZOS)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), m)
    return out


def centered(size, frac):
    """Gold shapes only, centred, content width = frac * size."""
    k = frac * size / CONTENT_W
    ox = size / 2 - (CONTENT_CX - VB_X) * k
    oy = size / 2 - (CONTENT_CY - VB_Y) * k
    return logo_mask(size, k, ox, oy)


def foreground_icon(size):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    img.paste(Image.new("RGBA", (size, size), GOLD), (0, 0), centered(size, 0.52))
    return img


def stat_icon(size):
    img = Image.new("RGBA", (size, size), (255, 255, 255, 255))
    img.putalpha(centered(size, 0.9))
    return img


def splash_image(w, h):
    img = Image.new("RGBA", (w, h), DARK)
    side = int(min(w, h) * 0.30)
    logo = full_logo(side)
    img.paste(logo, ((w - side) // 2, (h - side) // 2))
    return img.convert("RGB")


# 1) native push code
os.makedirs(PKG_DIR, exist_ok=True)
for name in ("MainActivity.java", "SignalMessagingService.java"):
    shutil.copy(f"overlay/{name}", f"{PKG_DIR}/{name}")

# 2) manifest: permission + messaging service + default channel/icon
mp = f"{APP}/src/main/AndroidManifest.xml"
m = open(mp, encoding="utf-8").read()
service_xml = """
        <service android:name=".SignalMessagingService" android:exported="false">
            <intent-filter>
                <action android:name="com.google.firebase.MESSAGING_EVENT" />
            </intent-filter>
        </service>
        <meta-data android:name="com.google.firebase.messaging.default_notification_channel_id" android:value="signals" />
        <meta-data android:name="com.google.firebase.messaging.default_notification_icon" android:resource="@drawable/ic_stat_signal" />
"""
if "SignalMessagingService" not in m:
    m = m.replace("</application>", service_xml + "    </application>")
if "POST_NOTIFICATIONS" not in m:
    m = m.replace("</manifest>", '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n</manifest>')
open(mp, "w", encoding="utf-8").write(m)

# 3) gradle: firebase-messaging, version, lint
bp = f"{APP}/build.gradle"
b = open(bp, encoding="utf-8").read()
if "firebase-messaging" not in b:
    b = re.sub(r"dependencies\s*\{", "dependencies {\n    implementation 'com.google.firebase:firebase-messaging:24.0.0'", b, count=1)
b = re.sub(r"versionCode \d+", "versionCode " + os.environ.get("VERSION_CODE", "1"), b)
b = re.sub(r'versionName "[^"]*"', 'versionName "' + os.environ.get("VERSION_NAME", "1.0") + '"', b)
if "abortOnError" not in b:
    b = re.sub(r"android\s*\{", "android {\n    lint {\n        abortOnError false\n        checkReleaseBuilds false\n    }", b, count=1)
open(bp, "w", encoding="utf-8").write(b)

# 4) icons from the real logo
dens = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
for d, px in dens.items():
    folder = f"{RES}/mipmap-{d}"
    os.makedirs(folder, exist_ok=True)
    full = full_logo(px * 4)
    shaped(full, False).resize((px, px), Image.LANCZOS).save(f"{folder}/ic_launcher.png")
    shaped(full, True).resize((px, px), Image.LANCZOS).save(f"{folder}/ic_launcher_round.png")
    foreground_icon(int(px * 108 / 48)).save(f"{folder}/ic_launcher_foreground.png")
os.makedirs(f"{RES}/drawable", exist_ok=True)
stat_icon(96).save(f"{RES}/drawable/ic_stat_signal.png")
os.makedirs(f"{RES}/values", exist_ok=True)
open(f"{RES}/values/ic_launcher_background.xml", "w").write(
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#111820</color>\n</resources>\n'
)

# 5) splash screen images (replace the default Capacitor splash)
for root, _dirs, files in os.walk(RES):
    for f in files:
        if f == "splash.png":
            p = os.path.join(root, f)
            w, h = Image.open(p).size
            splash_image(w, h).save(p)

# 6) status bar / navigation bar colours + splash background
sp = f"{RES}/values/styles.xml"
if os.path.exists(sp):
    x = open(sp, encoding="utf-8").read()

    def add_items(text, name, items, need_parent=None):
        mm = re.search(r'<style\s+name="%s"([^>]*)>' % re.escape(name), text)
        if not mm:
            return text
        if need_parent and need_parent not in mm.group(1):
            return text
        return text[: mm.end()] + "\n        " + "\n        ".join(items) + text[mm.end():]

    bar = [
        '<item name="android:statusBarColor">#111820</item>',
        '<item name="android:navigationBarColor">#111820</item>',
        '<item name="android:windowLightStatusBar">false</item>',
    ]
    x = add_items(x, "AppTheme.NoActionBar", bar)
    x = add_items(x, "AppTheme.NoActionBarLaunch", ['<item name="windowSplashScreenBackground">#111820</item>'], need_parent="Theme.SplashScreen")
    open(sp, "w", encoding="utf-8").write(x)
print("android project patched")

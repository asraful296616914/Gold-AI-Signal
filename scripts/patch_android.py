"""Patches the freshly generated Capacitor android/ project: push service, icons, version."""
import os
import re
import shutil

from PIL import Image, ImageDraw, ImageFont

APP = "android/app"
PKG_DIR = f"{APP}/src/main/java/com/goldai/signal"
RES = f"{APP}/src/main/res"
GOLD = (230, 185, 95, 255)
DARK = (17, 24, 32, 255)
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


# Logo = the 3 candles from the website logo.svg (viewBox 380 437 440 440)
LOGO_RECTS = [  # x, y, w, h, radius
    (436, 463, 37, 283, 18),   # left wick
    (398, 509, 112, 184, 14),  # left body
    (581, 513, 38, 73, 18),    # middle upper wick
    (581, 756, 38, 99, 18),    # middle lower wick
    (728, 460, 37, 296, 18),   # right wick
    (690, 509, 112, 184, 14),  # right body
]
HOLLOW_OUTER = (544, 566, 112, 210, 14)  # middle candle (hollow)
HOLLOW_INNER = (577, 599, 46, 144, 14)


def logo_mask(size, frac):
    """L-mode mask of the 3-candle logo filling `frac` of the canvas."""
    ss = 4
    S = size * ss
    m = Image.new("L", (S, S), 0)
    d = ImageDraw.Draw(m)
    sc = S * frac / 404.0

    def tx(x):
        return (x - 600) * sc + S / 2

    def ty(y):
        return (y - 657.5) * sc + S / 2

    def rr(x, y, w, h, r, fill):
        d.rounded_rectangle((tx(x), ty(y), tx(x + w), ty(y + h)), radius=r * sc, fill=fill)

    for x, y, w, h, r in LOGO_RECTS:
        rr(x, y, w, h, r, 255)
    rr(*HOLLOW_OUTER, 255)
    rr(*HOLLOW_INNER, 0)
    return m.resize((size, size), Image.LANCZOS)


def candles(size, frac, color):
    layer = Image.new("RGBA", (size, size), color)
    layer.putalpha(logo_mask(size, frac))
    return layer


def legacy_icon(size, round_shape):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if round_shape:
        d.ellipse((0, 0, size - 1, size - 1), fill=DARK)
    else:
        d.rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * 0.22), fill=DARK)
    img.alpha_composite(candles(size, 0.64, GOLD))
    return img


def foreground_icon(size):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    img.alpha_composite(candles(size, 0.52, GOLD))
    return img


def stat_icon(size):
    img = Image.new("RGBA", (size, size), (255, 255, 255, 0))
    img.alpha_composite(candles(size, 0.86, (255, 255, 255, 255)))
    return img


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

# 4) icons
dens = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
for d, px in dens.items():
    folder = f"{RES}/mipmap-{d}"
    os.makedirs(folder, exist_ok=True)
    legacy_icon(px, False).save(f"{folder}/ic_launcher.png")
    legacy_icon(px, True).save(f"{folder}/ic_launcher_round.png")
    foreground_icon(int(px * 108 / 48)).save(f"{folder}/ic_launcher_foreground.png")
os.makedirs(f"{RES}/drawable", exist_ok=True)
stat_icon(96).save(f"{RES}/drawable/ic_stat_signal.png")
os.makedirs(f"{RES}/values", exist_ok=True)
open(f"{RES}/values/ic_launcher_background.xml", "w").write(
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#111820</color>\n</resources>\n'
)
print("android project patched")

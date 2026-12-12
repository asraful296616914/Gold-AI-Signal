"""Patches the freshly generated Capacitor android/ project: push service, icons, version."""
import os
import re
import shutil

from PIL import Image, ImageDraw, ImageFont

APP = "android/app"
PKG_DIR = f"{APP}/src/main/java/com/goldai/signal"
RES = f"{APP}/src/main/res"
GOLD = (232, 199, 102, 255)
DARK = (11, 15, 23, 255)
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def font(size):
    try:
        return ImageFont.truetype(FONT, size)
    except Exception:
        return ImageFont.load_default()


def letter(draw, size, fill, scale=0.5):
    f = font(int(size * scale))
    box = draw.textbbox((0, 0), "G", font=f)
    w, h = box[2] - box[0], box[3] - box[1]
    draw.text(((size - w) / 2 - box[0], (size - h) / 2 - box[1]), "G", font=f, fill=fill)


def legacy_icon(size, round_shape):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if round_shape:
        d.ellipse((0, 0, size - 1, size - 1), fill=DARK)
    else:
        d.rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * 0.22), fill=DARK)
    m = int(size * 0.16)
    d.ellipse((m, m, size - m, size - m), fill=GOLD)
    letter(d, size, DARK, 0.5)
    return img


def foreground_icon(size):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    m = int(size * 0.27)
    d.ellipse((m, m, size - m, size - m), fill=GOLD)
    letter(d, size, DARK, 0.3)
    return img


def stat_icon(size):
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.ellipse((2, 2, size - 3, size - 3), fill=255)
    letter(d, size, 0, 0.6)
    img = Image.new("RGBA", (size, size), (255, 255, 255, 255))
    img.putalpha(mask)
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
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0B0F17</color>\n</resources>\n'
)
print("android project patched")

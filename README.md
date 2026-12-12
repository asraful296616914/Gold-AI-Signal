# Gold AI Signal

Android app for **GOLD AI LAB** (https://goldailab.up.railway.app). It opens the live dashboard and sends a
push notification to the phone whenever a new signal (or a TP/SL result) is created.

## Download

Latest APK: https://github.com/asraful296616914/Gold-AI-Signal/releases/latest/download/Gold-AI-Signal.apk

(Phone: allow "Install unknown apps" for your browser, open the APK, install.)

## How it is built

- `capacitor.config.json` - app id `com.goldai.signal`, name `Gold AI Signal`, loads the live site.
- `.github/workflows/build-apk.yml` - builds + signs the APK on GitHub and attaches it to a Release.
  Run it from **Actions -> Build APK -> Run workflow**, or push a tag such as `v1.1.0`.
- `scripts/patch_android.py` + `overlay/` - adds the notification service, icon and version number.

## Push notifications (Firebase)

1. Firebase Console -> create a project -> add an Android app with package `com.goldai.signal`.
2. Download `google-services.json` and save its full text as the GitHub secret `GOOGLE_SERVICES_JSON`
   (Settings -> Secrets and variables -> Actions).
3. Firebase Console -> Project settings -> Service accounts -> Generate new private key, and put the
   whole JSON in the Railway variable `FIREBASE_SERVICE_ACCOUNT_JSON` (GOLD_AI_LAB service).
4. Run the Build APK workflow again, install the new APK. The app subscribes to the topic `signals`.

## App look (mobile UI)

The website itself is not changed. Inside the app, `www/shell.js` is injected into the live pages
(see `overlay/MainActivity.java`): a top bar with the 3-candle logo, a hamburger menu and a side drawer
with all charts (Gold, BTC, Binary) and pages. The launcher icon is the same 3-candle logo
(drawn in `scripts/patch_android.py`).

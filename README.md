# Gold AI Signal

Android app for **GOLD AI LAB** (https://goldailab.up.railway.app).
It opens the mobile app screen `/app`: a side menu (3 lines) with every page (Gold, BTC and Binary charts,
AI Signals, Strategy Lab, News Signal, Live Watch, Dashboard, System) and push notifications for new signals.

## Download

Latest APK: https://github.com/asraful296616914/Gold-AI-Signal/releases/latest/download/Gold-AI-Signal.apk

(Phone: allow "Install unknown apps" for your browser, open the APK, install.)

## How it is built

- `capacitor.config.json` - app id `com.goldai.signal`, name `Gold AI Signal`, opens `/app` on the live site,
  so menu and page changes made on the website show up in the app without a new APK.
- `.github/workflows/build-apk.yml` - builds + signs the APK and attaches it to a Release.
  Run it from **Actions -> Build APK -> Run workflow**, or push a tag such as `v1.1.0`.
- `scripts/patch_android.py` + `overlay/` - adds the notification service, the GOLD AI LAB logo icon,
  splash screen, status bar colours and version number.

## Push notifications (Firebase)

1. Firebase Console -> create a project -> add an Android app with package `com.goldai.signal`.
2. Save the full text of `google-services.json` as the GitHub secret `GOOGLE_SERVICES_JSON`
   (Settings -> Secrets and variables -> Actions).
3. Firebase Console -> Project settings -> Service accounts -> Generate new private key, and put the
   whole JSON in the Railway variable `FIREBASE_SERVICE_ACCOUNT_JSON` (GOLD_AI_LAB service).
4. Run the Build APK workflow again and install the new APK. The app subscribes to the topic `signals`.

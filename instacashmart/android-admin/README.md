# InstaCashMart Admin (Android)

First launch: allow access → admin sign-in → dashboard. While an admin is signed
in, the app keeps a live connection and notifies about new pickups, orders,
vehicle listings, buyer enquiries, feedback and reviews.

## Build

```
npm run build:admin-app          (in the website folder; packs the dashboard)
cd android-admin
gradlew assembleRelease          (JDK 21; or open this folder in Android Studio)
```

The APK is written to `app/build/outputs/apk/release/app-release.apk`.
Raise `versionCode` in `app/build.gradle` for every update.

**Back up `instacashmart-admin.jks` and `signing.properties` privately.** Without
them an installed app cannot be updated. Never commit or share them.

## Notes

- Product photos load from www.instacashmart.in; everything else is in the APK.
- Alerts use a background connection, not Firebase Cloud Messaging. If Android or
  the phone maker stops the app, a check runs about every 15 minutes instead.
  "Force stop" ends alerts until the app is opened again.

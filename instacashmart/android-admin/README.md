# InstaCashMart Admin (Android)

First launch: allow access → admin sign-in → dashboard. While an admin is signed
in, the app keeps a live connection while open and notifies about new pickups, orders,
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
- Enable Live alerts in Menu for background listening with a quiet Android status notification.
- Without Live alerts, while the app is closed, Android schedules background checks at a 15-minute interval.
  Power saving and network conditions may delay checks. Force stop suspends alerts until reopening.

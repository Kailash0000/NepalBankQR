# Nepal Bank QR
step 1:
npm install

step 2:to run in website 
npx expo start --web


in vs code
npx expo start


ask chatgpt to install in mobile . you can install by using expo.dev .


{"accountNumber":"00222687800012","accountName":"KAILASH KUMAR DEVKOTA","bankCode":"HIMANPKA","bankCodeCIPS":"0701"}
you can create using this format in qr generator website using your bank detail . 






React Native CLI + TypeScript. Screens in `src/screens`, QR format and validation in `src/services/qrGenerator.ts`, local storage (AsyncStorage) and PNG export beside it, bank list in `src/data/banks.ts`.

## Set up (Node LTS, Android Studio; a Mac with Xcode for iOS)
    npx @react-native-community/cli@latest init NepalBankQR
    cd NepalBankQR
    npm i @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context react-native-svg react-native-qrcode-svg react-native-view-shot react-native-share @react-native-camera-roll/camera-roll @react-native-async-storage/async-storage
Copy this `App.tsx` and `src/` into that folder, replacing the template's `App.tsx`.

## Permissions
`android/app/src/main/AndroidManifest.xml`, inside `<manifest>`:

    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28"/>

Create `android/app/src/release/AndroidManifest.xml` so release builds have no internet access:

    <manifest xmlns:android="http://schemas.android.com/apk/res/android" xmlns:tools="http://schemas.android.com/tools">
      <uses-permission android:name="android.permission.INTERNET" tools:node="remove"/>
    </manifest>

`ios/NepalBankQR/Info.plist`, inside `<dict>`:

    <key>NSPhotoLibraryAddUsageDescription</key><string>Save your QR image to Photos.</string>
    <key>NSPhotoLibraryUsageDescription</key><string>Save your QR image to Photos.</string>

## Run
    npm run android
    cd ios && bundle install && bundle exec pod install && cd ..
    npm run ios

## Test builds
Android: `cd android && ./gradlew assembleRelease`, then install `app/build/outputs/apk/release/app-release.apk`. The template signs it with the debug key: fine for testing, create your own key before publishing.

iOS: open `ios/NepalBankQR.xcworkspace`, choose your team under Signing & Capabilities, select your iPhone, set the scheme to Release and press Run. TestFlight needs a paid Apple Developer account.

## Check on real phones
Scan the on-screen, saved and printed QR; share to WhatsApp/Viber; save to gallery; edit and delete; repeat in airplane mode and dark mode.

# Expo Push Notifications Demo

A simple React Native + Expo project demonstrating how to configure, register for, receive, and respond to push notifications.

## What This Demo Covers

- Configuring push notifications with Expo
- Configuring Firebase Cloud Messaging (FCM) for Android
- Registering the app for push notifications
- Getting an Expo push token
- Getting the native device push token
- Managing notification state with React Context
- Receiving notifications in the application
- Responding to notification interactions
- Testing notifications on a physical device

## Requirements

Before starting, you will need:

- Node.js and npm
- An Expo account
- EAS CLI
- A Firebase project for Android
- A physical Android device for testing remote push notifications

> Remote push notifications cannot be tested with Expo Go on Android. Use an installable native build.

## Install Dependencies

After cloning the project:

```sh
npm install
```

Install EAS CLI if needed:

```sh
npm install -g eas-cli
```

Sign in to Expo:

```sh
eas login
```

## Firebase Setup

Create a Firebase project and register an Android application.

The Android package name must match the package configured in `app.json`.

Download the Firebase:

```sh
google-services.json
```

Place it in the root of the project.

Your Expo configuration should reference it:

```json
"android": {
  "package": "your.package.name",
  "googleServicesFile": "./google-services.json"
}
```

Do not commit private Firebase service-account credentials to Git.

## Configure EAS

Connect the project to EAS:

```sh
eas init
```

Configure the Android push credentials:

```sh
eas credentials
```

Upload the Firebase FCM V1 service-account key when prompted.

## Notification Registration

The notification registration helper:

1. Creates the Android notification channel.
2. Checks existing notification permissions.
3. Requests permission when necessary.
4. Gets the EAS project ID.
5. Requests an Expo push token.
6. Throws an error if registration cannot be completed.

The `NotificationProvider` then stores:

- Expo push token
- native device token
- most recently received notification
- notification errors

Components can access this state using the `useNotification()` hook.

## Build for Android Testing

Create an installable Android build using EAS.

For example, configure an internal distribution profile in `eas.json`:

```json
{
  "build": {
    "preview": {
      "distribution": "internal"
    }
  }
}
```

Build the APK:

```sh
eas build -p android --profile preview
```

When the build completes, open the supplied EAS build link on your Android device and install the APK.

## Test a Push Notification

1. Open the installed application.
2. Allow notifications when prompted.
3. Copy the Expo push token displayed by the app.
4. Open the Expo Push Notifications Tool.
5. Paste in the Expo push token.
6. Enter a title and message.
7. Send the notification.
8. Observe the notification on the device and the updated notification state in the app.

## Resources and Attribution

Implementation examples in this project were adapted for instructional use from **Code with Beto's Expo Push Notifications Demo App**:

[Beto Expo Push Code Demo](https://github.com/betomoedano/expo-notifications-app)

Additional reference:

- [Expo Push Notifications documentation](https://docs.expo.dev/push-notifications/push-notifications-setup/)

The original Code with Beto project provides a broader demonstration of Expo notification permissions, tokens, receiving notifications, background notification handling, and notification behavior.

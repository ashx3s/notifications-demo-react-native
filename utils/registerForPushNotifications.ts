import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { Platform } from "react-native";

function handleRegistrationError(errorMessage: string): never {
  alert(errorMessage);
  throw new Error(errorMessage);
}

export async function registerForPushNotificationsAsync(): Promise<string> {
  // Configure the Android notification channel
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  // Check notification permissions
  const { status: existingStatus } = await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  // Request permission if it hasn't already been granted
  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();

    finalStatus = status;
  }

  // Stop registration if permission was denied
  if (finalStatus !== "granted") {
    handleRegistrationError(
      "Permission not granted to get push token for push notification!",
    );
  }

  // Get the EAS project ID
  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

  if (!projectId) {
    handleRegistrationError("Project ID not found");
  }

  // Register with Expo and return the push token
  try {
    const pushToken = await Notifications.getExpoPushTokenAsync({
      projectId,
    });

    console.log("Expo Push Token:", pushToken.data);

    return pushToken.data;
  } catch (error: unknown) {
    handleRegistrationError(
      error instanceof Error ? error.message : String(error),
    );
  }
}

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import * as Notifications from "expo-notifications";
import { registerForPushNotificationsAsync } from "../utils/registerForPushNotifications";

interface NotificationContextType {
  expoPushToken: string | null;
  devicePushToken: string | null;
  notification: Notifications.Notification | null;
  error: Error | null;
}

interface NotificationProviderProps {
  children: ReactNode;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined,
);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return context;
};

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
}) => {
  // push token state
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  // device push token state
  const [devicePushToken, setDevicePushToken] = useState<string | null>(null);
  //  notification state
  const [notification, setNotification] =
    useState<Notifications.Notification | null>(null);
  const [error, setError] = useState<Error | null>(null);

  //useEffect to handle async behaviour
  useEffect(() => {
    const setupNotifications = async () => {
      try {
        const token = await registerForPushNotificationsAsync();
        setExpoPushToken(token);
        const deviceToken = await Notifications.getDevicePushTokenAsync();
        setDevicePushToken(String(deviceToken.data));
      } catch (error: unknown) {
        const notificationError =
          error instanceof Error ? error : new Error(String(error));
        setError(notificationError);
      }
    };
    setupNotifications();
    // notification listener
    const notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log("Notification Received: ", notification);
        setNotification(notification);
      },
    );
    // response to notification listener
    const responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("Notification Response: ", response);
      });
    return () => {
      notificationListener.remove();
      responseListener.remove();
    };
  }, []);

  // return context Provider with tokens, notitication, error etc
  return (
    <NotificationContext.Provider
      value={{ expoPushToken, devicePushToken, notification, error }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

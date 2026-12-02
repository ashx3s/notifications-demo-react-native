import { StyleSheet, Text, View } from "react-native";

import { useNotification } from "../context/NotificationContext";

export default function HomeScreen() {
  const { expoPushToken, devicePushToken, notification, error } =
    useNotification();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Push Notification Demo</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Expo Push Token</Text>
        <Text selectable style={styles.value}>
          {expoPushToken ?? "Waiting for token..."}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Device Push Token</Text>
        <Text selectable style={styles.value}>
          {devicePushToken ?? "Waiting for token..."}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Last Notification</Text>

        {notification ? (
          <>
            <Text style={styles.notificationTitle}>
              {notification.request.content.title}
            </Text>

            <Text>{notification.request.content.body}</Text>
          </>
        ) : (
          <Text>No notification received yet.</Text>
        )}
      </View>

      {error && (
        <View style={styles.error}>
          <Text style={styles.errorText}>{error.message}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  section: {
    gap: 6,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
  },

  value: {
    fontSize: 14,
  },

  notificationTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  error: {
    padding: 12,
    backgroundColor: "#fee2e2",
  },

  errorText: {
    color: "#991b1b",
  },
});

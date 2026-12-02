import { Tabs } from "expo-router";
import { NotificationProvider } from "../context/NotificationContext";
export default function TabLayout() {
  return (
    <NotificationProvider>
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
          }}
        />

        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
          }}
        />
      </Tabs>
    </NotificationProvider>
  );
}

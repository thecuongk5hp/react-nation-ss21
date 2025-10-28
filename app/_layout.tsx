import React, { useEffect } from "react";
import { Slot, Stack, useRouter } from "expo-router";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

export default function Layout() {
  const router = useRouter();

  useEffect(() => {
    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("reminders", {
        name: "Nhắc nhở",
        importance: Notifications.AndroidImportance.HIGH,
      });
    }

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data;
        console.log("👉 Data trong thông báo:", data);

        if (data.screen === "Details" && data.itemId) {
          router.push({
            pathname: "/details/[id]",
            params: { id: String(data.itemId) },
          });
        }
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Slot />
    </Stack>
  );
}

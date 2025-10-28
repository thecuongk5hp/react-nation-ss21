import React, { useEffect } from "react";
import { Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";

export default function HomeScreen() {
  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });

    // Xin quyền thông báo
    const requestPermissions = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        alert("Bạn cần cấp quyền để nhận thông báo!");
      }
    };

    requestPermissions();
  }, []);

  const scheduleNotificationHandler = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📢 Bạn có thông báo mới!",
        body: "Đây là nội dung thông báo sau 5 giây.",
        data: { customData: "Dữ liệu tùy chỉnh" },
      },
      trigger: {
        channelId: "default",
      },
    });
  };

  return (
    <SafeAreaView
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      <Button title="Gửi ngay" onPress={scheduleNotificationHandler} />
    </SafeAreaView>
  );
}

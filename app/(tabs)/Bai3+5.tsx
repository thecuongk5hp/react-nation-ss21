import React, { useEffect } from "react";
import { Button, Platform, View } from "react-native";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { SafeAreaView } from "react-native-safe-area-context";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const registerForPushNotificationsAsync = async () => {
  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Không có quyền gửi thông báo!");
      return;
    }

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("reminders", {
        name: "Nhắc nhở",
        importance: Notifications.AndroidImportance.HIGH,
      });

      await Notifications.setNotificationChannelAsync("news", {
        name: "Tin tức",
        importance: Notifications.AndroidImportance.DEFAULT,
      });

      console.log("✅ Đã tạo 2 notification channels cho Android");
    }
  }
};

export default function App() {
  useEffect(() => {
    registerForPushNotificationsAsync();

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log(
          "👉 Dữ liệu trong thông báo:",
          response.notification.request.content.data
        );
      }
    );

    return () => subscription.remove();
  }, []);

  const scheduleNotificationHandler = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📢 Thông báo học tập!",
        body: "Chạm vào để xem chi tiết môn học.",
        data: {
          studentId: "SV001",
          course: "React Native",
        },
      },
      trigger: { seconds: 5, channelId: "reminders" },
    });
  };

  return (
    <SafeAreaView>
      <View style={{ marginTop: 100 }}>
        <Button
          title="Gửi thông báo sau 5s"
          onPress={scheduleNotificationHandler}
        />
      </View>
    </SafeAreaView>
  );
}

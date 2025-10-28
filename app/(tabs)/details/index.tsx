import React from "react";
import { Button, View } from "react-native";
import * as Notifications from "expo-notifications";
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

export default function HomeScreen() {
  const sendNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📢 Thông báo chi tiết",
        body: "Chạm để xem chi tiết Item 123!",
        data: { screen: "Details", itemId: 123 },
      },
      trigger: { seconds: 3, channelId: "reminders" },
    });
  };

  return (
    <SafeAreaView>
      <View style={{ marginTop: 100 }}>
        <Button title="Gửi thông báo sau 3s" onPress={sendNotification} />
      </View>
    </SafeAreaView>
  );
}

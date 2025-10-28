import React, { useEffect, useState } from "react";
import { Button, Text, View, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import AsyncStorage from "@react-native-async-storage/async-storage";

const registerForPushNotificationsAsync = async () => {
  let token;

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Không có quyền nhận thông báo!");
      return;
    }

    const storedToken = await AsyncStorage.getItem("expoPushToken");

    token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log("Token mới:", token);
    console.log("Token cũ:", storedToken);

    if (!storedToken || storedToken !== token) {
      await AsyncStorage.setItem("expoPushToken", token);
      console.log("Token mới đã được lưu vào AsyncStorage!");
    } else {
      console.log("Token vẫn còn hợp lệ, không cần cập nhật.");
    }

    const response = await Notifications.getExpoPushTokenAsync({
      projectId: "ab3e38e5-0f11-4b48-a1e1-583427ede340",
    });

    token = response.data;
  } else {
    alert("Phải chạy trên thiết bị thật!");
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  return token;
};

export default function Bai4() {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);

  useEffect(() => {
    registerForPushNotificationsAsync().then((token) => {
      if (token) {
        setExpoPushToken(token);
        console.log("Expo Push Token:", token);
      }
    });

    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });
  }, []);

  const remindLater = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⏰ Nhắc bạn!",
        body: "Đây là thông báo sau 10 giây.",
      },
      trigger: { seconds: 10, channelId: "default" },
    });
  };

  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <Button title="Nhắc sau 10s" onPress={remindLater} />
      <View style={{ marginTop: 20 }}>
        <Text style={{ textAlign: "center", fontSize: 14 }}>
          Expo Push Token:
        </Text>
        <Text
          selectable
          style={{
            textAlign: "center",
            fontSize: 12,
            color: "#007AFF",
            marginTop: 5,
          }}
        >
          {expoPushToken || "Đang lấy token..."}
        </Text>
      </View>
    </SafeAreaView>
  );
}

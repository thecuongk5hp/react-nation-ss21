import { Stack } from "expo-router";
import React from "react";

export default function DetailLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Trang chủ" }} />
      <Stack.Screen name="[id]" options={{ title: "Chi tiết sản phẩm" }} />
    </Stack>
  );
}

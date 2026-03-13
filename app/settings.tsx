import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Settings() {

  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          marginBottom: 30,
        }}
      >
        Settings
      </Text>

      <Ionicons name="notifications-outline" size={30} color="blue" />
      <Button title="Notifications" onPress={() => router.push("/notifications")} />

      <View style={{ marginTop: 20 }} />

      <Ionicons name="settings-outline" size={30} color="blue" />
      <Button title="Theme Change" onPress={() => alert("Theme changed")} />

      <View style={{ marginTop: 20 }} />

      <Ionicons name="exit-outline" size={30} color="red" />
      <Button title="Logout" onPress={() => alert("Logged out")} />

    </View>
  );
}
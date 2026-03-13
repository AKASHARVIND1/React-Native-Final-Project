import { Alert, Button, Text, View } from "react-native";

export default function NotificationsScreen() {

  const sendNotification = () => {
    Alert.alert(
      "Notification",
      "This is a test notification from the app!"
    );
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Notifications
      </Text>

      <Button title="Send Test Notification" onPress={sendNotification} />
    </View>
  );
}
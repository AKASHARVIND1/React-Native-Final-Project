import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export default function Settings() {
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

      <TouchableOpacity style={styles.button}>
        <Ionicons name="notifications" size={20} color="white" />
        <Text style={styles.text}> Notifications</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Ionicons name="color-palette" size={20} color="white" />
        <Text style={styles.text}> Theme Change</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout}>
        <Ionicons name="log-out" size={20} color="white" />
        <Text style={styles.text}> Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = {
  button: {
    flexDirection: "row",
    backgroundColor: "#2196F3",
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    width: 200,
    justifyContent: "center",
  },

  logout: {
    flexDirection: "row",
    backgroundColor: "#e53935",
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    width: 200,
    justifyContent: "center",
  },

  text: {
    color: "white",
    fontSize: 16,
    marginLeft: 10,
  },
};
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Home() {

  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        padding: 20,
      }}
    >

      <Image
        source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
        style={{ width: 120, height: 120, marginBottom: 20 }}
      />

      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          marginBottom: 40,
        }}
      >
        
Welcome to the React Native Final Project App
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/detail")}
        style={{
          backgroundColor: "#2196F3",
          paddingVertical: 15,
          paddingHorizontal: 40,
          borderRadius: 10,
          marginBottom: 15,
          width: "80%",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
          VIEW DETAILS
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/settings")}
        style={{
          backgroundColor: "#4CAF50",
          paddingVertical: 15,
          paddingHorizontal: 40,
          borderRadius: 10,
          width: "80%",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
          OPEN SETTINGS
        </Text>
      </TouchableOpacity>

    </View>
  );
}
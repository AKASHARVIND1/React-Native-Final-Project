import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert, Button, Text, View } from "react-native";

export default function Detail() {

  const saveData = async () => {
    try {
      await AsyncStorage.setItem("item", "React Native Item");
      Alert.alert("Success", "Item saved to local storage");
    } catch (error) {
      Alert.alert("Error saving data");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
        Item Detail Screen
      </Text>

      <Text style={{ marginBottom: 30 }}>
        This page shows item information.
      </Text>

      <Button title="Save Item" onPress={saveData} />
    </View>
  );
}
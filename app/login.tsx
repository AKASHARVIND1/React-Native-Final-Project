import { Button, Text, TextInput, View } from "react-native";

export default function Login() {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <TextInput
        placeholder="Email"
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <Button title="Login" onPress={() => alert("Login clicked")} />

      <Text style={{ marginTop: 20 }}>
        Don't have an account? Sign Up
      </Text>

    </View>
  );
}
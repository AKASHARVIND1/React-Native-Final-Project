import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function Explore() {

  const [data, setData] = useState("");

  const fetchData = async () => {
    const response = await fetch("https://api.chucknorris.io/jokes/random");
    const json = await response.json();
    setData(json.value);
  };

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center", padding:20 }}>

      <Button title="Fetch API Data" onPress={fetchData} />

      <Text style={{ marginTop:20 }}>{data}</Text>

    </View>
  );
}
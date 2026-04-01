import React from "react";
import { FlatList, Text, View } from "react-native";

const DATA = [
  { id: "1", title: "Apple" },
  { id: "2", title: "Banana" },
  { id: "3", title: "Cherry" },
];

export default function App() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 20, marginVertical: 5 }}>{item.title}</Text>
        )}
      />
    </View>
  );
}

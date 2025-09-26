import React from "react";
import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function ProductList() {
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Lista de Productos</Text>
      <Button title="Ver Detalle Producto 1" onPress={() => router.push("/productos/1")} />
    </View>
  );
}

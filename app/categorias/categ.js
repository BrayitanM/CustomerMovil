import React from "react";
import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function CategoryList() {
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Lista de Categorías</Text>
      <Button title="Ver Detalle Categoría 1" onPress={() => router.push("/categorias/1")} />
    </View>
  );
}

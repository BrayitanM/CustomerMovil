// app/_layout.js
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "clientes") iconName = "people";
          else if (route.name === "productos") iconName = "cart";
          else if (route.name === "categorias") iconName = "list";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tabs.Screen name="clientes" />
      <Tabs.Screen name="productos" />
      <Tabs.Screen name="categorias" />
    </Tabs>
  );
}

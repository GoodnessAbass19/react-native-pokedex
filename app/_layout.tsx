import "../global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          // headerTitle: "Pokedex",
          // headerStyle: { backgroundColor: "#f8f8f8" },
          // headerTitleAlign: "center",
          // headerTitleStyle: {
          //   fontWeight: "bold",
          //   color: "#333",
          // },
        }}
      />
      <Stack.Screen
        name="pokemon/[pokemon]"
        options={({ route }: any) => ({
          headerTitle: route.params?.pokemon
            ? route.params.pokemon.charAt(0).toUpperCase() +
              route.params.pokemon.slice(1)
            : "Pokemon",
          headerStyle: { backgroundColor: "#f8f8f8" },
          headerTitleAlign: "center",
          headerTitleStyle: {
            fontWeight: "bold",
            color: "#333",
          },
          headerBackButtonDisplayMode: "minimal",
          presentation: "modal",
        })}
      />
    </Stack>
  );
}

import PokemonCard from "@/components/PokemonCard";
import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Pokemon {
  name: string;

  url: string;
}

export default function Index() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();

  const getPokemon = async () => {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=200");
    const data = await response.json();
    setPokemon(data.results);
    setLoading(false);
    // console.log(data);
  };

  useEffect(() => {
    getPokemon();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        width: "100%",
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingHorizontal: 16,
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 8,
      }}
    >
      {pokemon.map((poke: Pokemon) => (
        <PokemonCard url={poke.url} key={poke.name} loading={loading} />
      ))}
    </ScrollView>
  );
}

import PokemonCard from "@/components/PokemonCard";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Pokemon {
  name: string;

  url: string;
}

export default function Index() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const insets = useSafeAreaInsets();

  const getPokemon = async () => {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=200");
    const data = await response.json();
    setPokemon(data.results);
    setLoading(false);
    // console.log(data);
  };

  const filteredPokemon = pokemon.filter((poke) =>
    poke.name.toLowerCase().includes(search.toLowerCase()),
  );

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
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          marginVertical: 24,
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
        <View>
          <Text className="text-4xl font-bold mb-4">Pokédex</Text>
          <Text className="text-gray-600 mb-8 text-lg">
            Explore the world of Pokémon! Tap on a card to see details about
            each Pokémon.
          </Text>

          <TextInput
            placeholder="Search Pokémon by name or ID..."
            style={{ color: "#333", width: "100%" }}
            className="border border-gray-300 rounded-xl py-4 px-4 mb-6 placeholder:text-gray-900 focus:border-gray-500 focus:ring-1 focus:ring-gray-500 bg-gray-50"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {filteredPokemon.map((poke: Pokemon) => (
          <PokemonCard url={poke.url} key={poke.name} loading={loading} />
        ))}
      </ScrollView>
    </TouchableWithoutFeedback>
  );
}

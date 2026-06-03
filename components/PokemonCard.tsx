import { Colors } from "@/constants";
import { Pokemon } from "@/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const PokemonCard = ({ url, loading }: { url: string; loading: boolean }) => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const router = useRouter();

  useEffect(() => {
    const getPokemon = async () => {
      const response = await fetch(url);
      const data = await response.json();
      setPokemon(data);
    };
    getPokemon();
  }, [url]);

  const backgroundColor = pokemon
    ? Colors[pokemon.types[0].type.name as keyof typeof Colors]
    : Colors.unknown;

  const pokemonId = pokemon?.id?.toString().padStart(3, "0") || "---";

  if (loading || !pokemon) {
    return (
      <View
        style={[styles.card, { backgroundColor: Colors.unknown + 50 }]}
        className="rounded-2xl items-center justify-center animate-pulse"
      />
    );
  }

  return (
    <TouchableOpacity
      onPress={() => {
        // @ts-ignore
        router.push(`/pokemon/${pokemon?.name}`);
      }}
      style={[styles.card, { backgroundColor: backgroundColor + 90 }]}
      activeOpacity={0.85}
    >
      {/* ID Badge - Top Right */}
      <View style={styles.idBadge}>
        <Text style={styles.idText}>#{pokemonId}</Text>
      </View>

      {/* Image Container */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: pokemon?.sprites?.front_default }}
          style={styles.image}
          className="contrast-125 saturate-150"
        />
      </View>

      {/* Content Container */}
      <View style={styles.contentContainer}>
        {/* Pokemon Name */}
        <Text style={styles.nameText}>{pokemon?.name}</Text>

        {/* Type Badges */}
        <View style={styles.typesContainer}>
          {pokemon.types.map((type) => (
            <View
              key={type.type.name}
              style={[
                styles.typeBadge,
                {
                  backgroundColor:
                    Colors[type.type.name as keyof typeof Colors],
                },
              ]}
            >
              <Text style={styles.typeText}>{type.type.name}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PokemonCard;

const styles = StyleSheet.create({
  card: {
    width: "48%",
    minHeight: 240,
    borderRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 12,
    paddingBottom: 16,
    alignItems: "center",
    justifyContent: "space-between",
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 6 },
    // shadowOpacity: 0.25,
    // shadowRadius: 8,
    // elevation: 10,
  },
  idBadge: {
    alignSelf: "flex-end",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 8,
  },
  idText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#f8f8f8",
  },
  imageContainer: {
    width: "100%",
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 8,
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: "cover",
  },
  contentContainer: {
    width: "100%",
    alignItems: "center",
    gap: 8,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#f8f8f8",
    textTransform: "capitalize",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  typesContainer: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  typeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#fff",
    textTransform: "capitalize",
  },
});

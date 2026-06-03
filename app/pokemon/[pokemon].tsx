import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { Pokemon } from "@/types";
import { Colors } from "@/constants";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PokemonDetail = () => {
  const params = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();

  const backgroundColor = pokemon
    ? Colors[pokemon.types[0].type.name as keyof typeof Colors]
    : Colors.unknown;

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${params.pokemon}`,
        );
        const data = await response.json();
        setPokemon(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Pokemon data:", error);
        setLoading(false);
      }
    };
    fetchPokemon();
  }, [params.pokemon]);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  const pokemonId = pokemon?.id?.toString().padStart(3, "0") || "---";
  const stats = pokemon?.stats || [];
  const abilities = pokemon?.abilities || [];
  const weight = (pokemon?.weight || 0) / 10; // Convert to kg
  const height = (pokemon?.height || 0) / 10; // Convert to m
  const baseExperience = pokemon?.base_experience || 0;
  const moves = pokemon?.moves?.slice(0, 6) || []; // Show first 6 moves

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        width: "100%",
        paddingBottom: insets.bottom + 20,
      }}
    >
      {/* Hero Section - Image Background */}
      <View
        style={[styles.heroSection, { backgroundColor: backgroundColor + 90 }]}
      >
        <View style={styles.heroOverlay} />
        <View
          style={[styles.idBadge, { backgroundColor: backgroundColor + 50 }]}
        >
          <Text style={styles.idText}>#{pokemonId}</Text>
        </View>
        <Image
          source={{
            uri: pokemon?.sprites?.front_default,
          }}
          style={styles.heroImage}
        />
      </View>

      {/* Content Section */}
      <View style={styles.contentSection}>
        {/* Name */}
        {pokemon?.name && <Text style={styles.nameText}>{pokemon.name}</Text>}

        {/* Types */}
        <View style={styles.typesContainer}>
          {pokemon?.types.map((type) => (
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

        {/* Quick Stats Cards */}
        <View style={styles.quickStatsGrid}>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatLabel}>Height</Text>
            <Text style={styles.quickStatValue}>{height} m</Text>
          </View>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatLabel}>Weight</Text>
            <Text style={styles.quickStatValue}>{weight} kg</Text>
          </View>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatLabel}>XP</Text>
            <Text style={styles.quickStatValue}>{baseExperience}</Text>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.aboutGrid}>
            <View style={styles.aboutItem}>
              <Text style={styles.aboutLabel}>Base Experience</Text>
              <Text style={styles.aboutValue}>{baseExperience}</Text>
            </View>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Base Stats</Text>
          {stats.map((stat) => (
            <View key={stat.stat.name} style={styles.statRow}>
              <Text style={styles.statLabel}>{stat.stat.name}</Text>
              <View style={styles.statBarContainer}>
                <View
                  style={[
                    styles.statBar,
                    {
                      width: `${Math.min((stat.base_stat / 150) * 100, 100)}%`,
                      backgroundColor,
                    },
                  ]}
                />
              </View>
              <Text style={styles.statValue}>{stat.base_stat}</Text>
            </View>
          ))}
        </View>

        {/* Abilities Section */}
        {abilities.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Abilities</Text>
            <View style={styles.abilitiesList}>
              {abilities.map((ability) => (
                <View key={ability.ability.name} style={styles.abilityItem}>
                  <View style={styles.abilityContent}>
                    <Text style={styles.abilityName}>
                      {ability.ability.name}
                    </Text>
                    {ability.is_hidden && (
                      <Text style={styles.hiddenBadge}>Hidden Ability</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Moves Section */}
        {moves.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Sample Moves</Text>
            <View style={styles.movesGrid}>
              {moves.map((move, idx) => (
                <View key={idx} style={styles.moveTag}>
                  <Text style={styles.moveTagText}>{move.move.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default PokemonDetail;

const styles = StyleSheet.create({
  heroSection: {
    paddingTop: 40,
    paddingBottom: 50,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 8 },
    // shadowOpacity: 0.15,
    // shadowRadius: 12,
    // elevation: 12,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  idBadge: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  idText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
  },
  heroImage: {
    width: 260,
    height: 260,
    resizeMode: "contain",
  },
  contentSection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 18,
  },
  nameText: {
    fontSize: 36,
    fontWeight: "800",
    color: "#1a1a1a",
    textTransform: "capitalize",
    letterSpacing: 0.5,
  },
  typesContainer: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },
  typeBadge: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  typeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
    textTransform: "capitalize",
  },
  quickStatsGrid: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
  },
  quickStatCard: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  quickStatLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: "#888",
    marginBottom: 6,
  },
  quickStatValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  card: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#f5f5f5",
    gap: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  aboutGrid: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },
  aboutItem: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
    minWidth: 120,
  },
  aboutLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: "#888",
    marginBottom: 6,
  },
  aboutValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    width: 75,
    textTransform: "capitalize",
  },
  statBarContainer: {
    flex: 1,
    height: 10,
    backgroundColor: "#e8e8e8",
    borderRadius: 5,
    overflow: "hidden",
  },
  statBar: {
    height: "100%",
    borderRadius: 5,
  },
  statValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1a1a1a",
    width: 35,
    textAlign: "right",
  },
  abilitiesList: {
    gap: 10,
  },
  abilityItem: {
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#ddd",
  },
  abilityContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  abilityName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    textTransform: "capitalize",
    flex: 1,
  },
  hiddenBadge: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fff",
    backgroundColor: "#ff9800",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: "hidden",
  },
  movesGrid: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  moveTag: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  moveTagText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1a1a1a",
    textTransform: "capitalize",
  },
});

import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface PokemonDto {
  name: string;
  url: string;
  img: string;
  imgBack: string;
  types: PokemonType[];
}

interface PokemonType {
  name: string;
  url: string;
}

export default function Index() {
  const [pokemonList, setPokemonList] = useState<PokemonDto[] | null>(null);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
      );
      const data = await response.json();

      if (data?.results?.length > 0) {
        const detailedPokemons = await Promise.all(
          data?.results?.map(async (item: PokemonDto) => {
            const response = await fetch(item.url);
            const details = await response.json();

            return {
              name: item.name,
              url: item.url,
              img: details.sprites.front_default,
              imgBack: details.sprites.back_default,
              // @ts-ignore
              types: details.types.map((item) => {
                return {
                  name: item?.type?.name,
                  url: item?.type?.url,
                };
              }),
            };
          })
        );

        setPokemonList(detailedPokemons);
      } else {
        setPokemonList([]);
      }
    } catch (e) {
      console.error(e);
      setPokemonList([]);
    }
  }

  useEffect(() => {
    fetchPokemons();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 48,
        paddingHorizontal: 16,
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 12 }}>
        Pokedex
      </Text>

      {pokemonList === null ? (
        <ActivityIndicator />
      ) : (
        <ScrollView
          contentContainerStyle={{
            gap: 16,
          }}
        >
          {pokemonList?.map((item) => {
            return (
              <Link
                key={item.name}
                href={`/details?name=${item.name}`}
                style={{
                  padding: 16,
                  // @ts-ignore
                  backgroundColor: colorsByType[item?.types[0]?.name] + 30,
                  borderRadius: 16,
                }}
              >
                <View>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.type}>{item.types[0]?.name}</Text>
                  <View
                    style={{
                      flexDirection: "row",
                    }}
                  >
                    <Image
                      source={{ uri: item.img }}
                      width={150}
                      height={150}
                    />
                    <Image
                      source={{ uri: item.imgBack }}
                      width={150}
                      height={150}
                    />
                  </View>
                </View>
              </Link>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const colorsByType = {
  fire: "#FFA500",
  grass: "#008000",
  water: "#0000FF",
  bug: "#008000",
  normal: "#A8A878",
};

const styles = StyleSheet.create({
  name: {
    fontWeight: 700,
    fontSize: 20,
    textTransform: "capitalize",
    textAlign: "center",
  },
  type: {
    fontWeight: 700,
    fontSize: 16,
    textTransform: "capitalize",
    color: "gray",
    textAlign: "center",
  },
});

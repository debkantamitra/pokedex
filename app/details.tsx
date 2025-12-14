import { Stack } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function PokemonDetails() {
  const { name } = useLocalSearchParams();

  return (
    <>
      <Stack.Screen options={{ title: name as string }}  />
      <ScrollView>
        <View>
          <Text>{name}</Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({});

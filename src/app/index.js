import { StyleSheet, ScrollView, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import AppBar from "../components/AppBar";
import HeroCard from "../components/HeroCard";
import ActionTile from "../components/ActionTile";
import Button from "../components/Button";
import { useApp } from "../context/AppContext";
import { colors } from "../theme/colors";

export default function WelcomeScreen() {
  const router = useRouter();
  const { logout } = useApp();

  const handleGuestSearch = () => {
    logout();
    router.push("/(buyer)/search");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar showLogo />
      <ScrollView contentContainerStyle={styles.body}>
        <HeroCard
          eyebrow="BookGali"
          title={"Your next book,\nin a local shop."}
          subtitle="Find a title, compare prices and see where to pick it up."
        />

        <ActionTile
          icon="search-outline"
          title="Search as a guest"
          subtitle="Browse local listings without an account."
          onPress={handleGuestSearch}
        />

        <View style={styles.group}>
          <Text style={styles.groupTitle}>Have a BookGali account?</Text>
        </View>

        <Button
          label="Log in"
          variant="ghost"
          onPress={() => router.push("/(auth)/login")}
          style={styles.btnGap}
        />
        <Button
          label="Create an account"
          variant="ghost"
          onPress={() => router.push("/(auth)/role")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  body: {
    padding: 20,
    paddingBottom: 32,
  },
  group: {
    marginTop: 22,
    marginBottom: 12,
  },
  groupTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.ink,
  },
  btnGap: {
    marginBottom: 10,
  },
});

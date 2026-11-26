import { StyleSheet, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import AppBar from "../../components/AppBar";
import ActionTile from "../../components/ActionTile";
import { colors } from "../../theme/colors";
import { fonts } from "../../theme/typography";

export default function RoleScreen() {
  const router = useRouter();

  const pickRole = (selectedRole) => {
    router.push({
      pathname: "/(auth)/signup",
      params: { role: selectedRole },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar title="Choose account" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.eyebrow}>Create an account</Text>
        <Text style={styles.heading}>How will you use BookGali?</Text>

        <ActionTile
          icon="book-outline"
          title="I’m a buyer"
          subtitle="Find books and compare local shops."
          onPress={() => pickRole("buyer")}
        />

        <ActionTile
          icon="storefront-outline"
          title="I’m a seller"
          subtitle="Publish and update my shop’s listings."
          onPress={() => pickRole("seller")}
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
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: colors.terracotta,
    marginBottom: 8,
  },
  heading: {
    fontFamily: fonts.serif,
    fontSize: 32,
    lineHeight: 37,
    color: colors.ink,
    marginBottom: 20,
  },
});

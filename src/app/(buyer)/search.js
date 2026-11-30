import { useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppBar from "../../components/AppBar";
import HeroCard from "../../components/HeroCard";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { QUICK_SEARCHES } from "../../data/mockBooks";
import { colors } from "../../theme/colors";

export default function BuyerSearchScreen() {
  const router = useRouter();
  const { account, logout } = useApp();
  const [query, setQuery] = useState("");

  const handleAuthAction = () => {
    if (account === "buyer") {
      logout();
      router.replace("/");
    } else {
      router.push("/(auth)/login");
    }
  };

  const runSearch = (term) => {
    const clean = (term ?? query).trim();
    if (!clean) return;
    setQuery(clean);
    router.push({
      pathname: "/(buyer)/results",
      params: { q: clean },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar
        showLogo
        rightLabel={account === "buyer" ? "Log out" : "Log in"}
        onRightPress={handleAuthAction}
      />
      <ScrollView
        contentContainerStyle={styles.body}
        keyboardShouldPersistTaps="handled"
      >
        <HeroCard
          eyebrow="Local book search"
          title={"Find your book.\nChoose a shop."}
          subtitle="Compare local stock and prices before you visit the market."
        />

        <Text style={styles.label}>Title or author</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={colors.sub} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="e.g. Calculus or Umera Ahmed"
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            onSubmitEditing={() => runSearch(query)}
            style={styles.searchInput}
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery("")} style={styles.clearBtn}>
              <Ionicons name="close-circle" size={18} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>

        <Button
          label="Search books"
          onPress={() => runSearch(query)}
          style={styles.searchBtn}
        />

        <View style={styles.group}>
          <Text style={styles.groupTitle}>Try a search</Text>
        </View>

        <View style={styles.tags}>
          {QUICK_SEARCHES.map((item) => (
            <Pressable
              key={item}
              style={({ pressed }) => [
                styles.pill,
                pressed && styles.pillPressed,
              ]}
              onPress={() => runSearch(item)}
            >
              <Text style={styles.pillText}>{item}</Text>
            </Pressable>
          ))}
        </View>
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
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.ink,
    marginBottom: 6,
  },
  searchBox: {
    minHeight: 50,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    minHeight: 48,
    fontSize: 16,
    color: colors.ink,
  },
  clearBtn: {
    padding: 4,
  },
  searchBtn: {
    marginTop: 10,
  },
  group: {
    marginTop: 24,
    marginBottom: 10,
  },
  groupTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.ink,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    minHeight: 42,
    paddingHorizontal: 14,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  pillPressed: {
    backgroundColor: colors.terracottaSoft,
    borderColor: colors.terracotta,
  },
  pillText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.navy,
  },
});

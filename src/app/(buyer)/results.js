import { useState, useEffect } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppBar from "../../components/AppBar";
import BookRow from "../../components/BookRow";
import EmptyState from "../../components/EmptyState";
import LoadingState from "../../components/LoadingState";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { searchGroupedBooks, formatPrice } from "../../data/mockBooks";
import { colors } from "../../theme/colors";

export default function BuyerResultsScreen() {
  const router = useRouter();
  const { q } = useLocalSearchParams();
  const { inventory, shop } = useApp();

  const initialQuery = typeof q === "string" ? q : "";
  const [inputText, setInputText] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("relevance");
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  const triggerSearch = (rawQuery, forceOnline = false) => {
    const clean = rawQuery.trim();
    if (!clean) return;
    setActiveQuery(clean);
    setLoading(true);
    setOffline(false);

    setTimeout(() => {
      if (!forceOnline && clean.toLowerCase() === "offline") {
        setOffline(true);
      }
      setLoading(false);
    }, 330);
  };

  useEffect(() => {
    triggerSearch(initialQuery);
  }, [initialQuery]);

  const results = searchGroupedBooks(inventory, shop, activeQuery, sortBy);

  const openBookShops = (bookItem) => {
    router.push({
      pathname: "/(buyer)/shops",
      params: { bookKey: bookItem.key },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar
        title={loading ? "Searching" : "Book results"}
        onBack={() => router.back()}
      />
      <ScrollView
        contentContainerStyle={styles.body}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Title or author</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={colors.sub} />
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="e.g. Calculus or Umera Ahmed"
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            onSubmitEditing={() => triggerSearch(inputText)}
            style={styles.searchInput}
          />
          {inputText.length > 0 ? (
            <Pressable
              onPress={() => setInputText("")}
              style={styles.clearBtn}
            >
              <Ionicons name="close-circle" size={18} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>

        <Button
          label="Search books"
          onPress={() => triggerSearch(inputText)}
          style={styles.searchBtn}
        />

        {loading ? (
          <LoadingState
            title="Checking shop listings"
            subtitle={`Looking for “${activeQuery}”.`}
          />
        ) : offline ? (
          <View>
            <EmptyState
              icon="alert-circle-outline"
              title="Couldn’t connect"
              description="Check your connection and retry your search."
            />
            <Button
              label="Retry search"
              variant="ghost"
              onPress={() => triggerSearch(activeQuery, true)}
            />
          </View>
        ) : results.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No matching books"
            description="Try fewer words, another spelling or the author’s name."
          />
        ) : (
          <View>
            <View style={styles.headerRow}>
              <Text style={styles.countText}>
                {results.length} matching{" "}
                {results.length === 1 ? "book" : "books"}
              </Text>

              <View style={styles.sortRow}>
                <Pressable
                  style={[
                    styles.sortChip,
                    sortBy === "relevance" && styles.sortChipActive,
                  ]}
                  onPress={() => setSortBy("relevance")}
                >
                  <Text
                    style={[
                      styles.sortText,
                      sortBy === "relevance" && styles.sortTextActive,
                    ]}
                  >
                    Relevance
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.sortChip,
                    sortBy === "price" && styles.sortChipActive,
                  ]}
                  onPress={() => setSortBy("price")}
                >
                  <Text
                    style={[
                      styles.sortText,
                      sortBy === "price" && styles.sortTextActive,
                    ]}
                  >
                    Lowest price
                  </Text>
                </Pressable>
              </View>
            </View>

            {results.map((item) => (
              <BookRow
                key={item.key}
                book={item}
                metaText={
                  item.offers.length +
                  (item.offers.length === 1 ? " shop" : " shops") +
                  " · From " +
                  formatPrice(item.minPrice)
                }
                onPress={() => openBookShops(item)}
              />
            ))}
          </View>
        )}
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
  headerRow: {
    marginTop: 22,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  countText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
  },
  sortRow: {
    flexDirection: "row",
    gap: 6,
  },
  sortChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  sortChipActive: {
    backgroundColor: colors.terracottaSoft,
    borderColor: colors.terracotta,
  },
  sortText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.sub,
  },
  sortTextActive: {
    color: colors.navy,
    fontWeight: "700",
  },
});

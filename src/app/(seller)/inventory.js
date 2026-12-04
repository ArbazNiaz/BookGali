import { StyleSheet, ScrollView, View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppBar from "../../components/AppBar";
import StatusBanner from "../../components/StatusBanner";
import BookRow from "../../components/BookRow";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { formatPrice } from "../../data/mockBooks";
import { colors } from "../../theme/colors";
import { fonts } from "../../theme/typography";

export default function SellerInventoryScreen() {
  const router = useRouter();
  const app = useApp();
  const { shop, inventory = [], notice, logout } = app;

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  const dismissNotice = () => {
    if (typeof app.clearNotice === "function") {
      app.clearNotice();
    } else if (typeof app.setNotice === "function") {
      app.setNotice("");
    }
  };

  const openEdit = (item) => {
    dismissNotice();
    router.push({
      pathname: "/(seller)/edit",
      params: { id: String(item.id) },
    });
  };

  const openAdd = () => {
    dismissNotice();
    router.push("/(seller)/add");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar
        showLogo
        rightLabel="Log out"
        onRightPress={handleLogout}
      />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.shopCard}>
          <Text style={styles.eyebrow}>My bookshop</Text>
          <Text style={styles.heading}>{shop.s}</Text>
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={15} color={colors.sub} />
            <Text style={styles.metaText}>{shop.ad}</Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="call-outline" size={15} color={colors.sub} />
            <Text style={styles.metaText}>{shop.ph}</Text>
          </View>
        </View>

        {notice ? (
          <Pressable onPress={dismissNotice}>
            <StatusBanner text={notice} tone="success" />
          </Pressable>
        ) : null}

        <Button
          label="Add a book"
          onPress={openAdd}
          style={styles.addBtn}
        />

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Your listings</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {inventory.length} {inventory.length === 1 ? "book" : "books"}
            </Text>
          </View>
        </View>

        {inventory.length === 0 ? (
          <EmptyState
            icon="book-outline"
            title="No books listed yet"
            description="Add your first title so local buyers can find your shop."
          />
        ) : (
          inventory.map((item) => (
            <BookRow
              key={String(item.id)}
              book={item}
              metaText={
                (item.e ? `${item.e} · ` : "") + formatPrice(item.p)
              }
              onPress={() => openEdit(item)}
            />
          ))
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
  shopCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: colors.terracotta,
    marginBottom: 6,
  },
  heading: {
    fontFamily: fonts.serif,
    fontSize: 28,
    lineHeight: 33,
    color: colors.ink,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 4,
  },
  metaText: {
    flex: 1,
    fontSize: 14,
    color: colors.sub,
  },
  addBtn: {
    marginTop: 2,
  },
  listHeader: {
    marginTop: 24,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  listTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.ink,
  },
  countBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.terracottaSoft,
  },
  countText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.navy,
  },
});

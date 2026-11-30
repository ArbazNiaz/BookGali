import { useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  Pressable,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppBar from "../../components/AppBar";
import BookCover from "../../components/BookCover";
import EmptyState from "../../components/EmptyState";
import StatusBanner from "../../components/StatusBanner";
import { useApp } from "../../context/AppContext";
import { getOffersByKey, formatPrice } from "../../data/mockBooks";
import { colors } from "../../theme/colors";
import { fonts } from "../../theme/typography";

export default function CompareShopsScreen() {
  const router = useRouter();
  const { bookKey } = useLocalSearchParams();
  const { inventory, shop } = useApp();
  const [calledNumber, setCalledNumber] = useState("");

  const cleanKey = typeof bookKey === "string" ? bookKey : "";
  const offers = getOffersByKey(inventory, shop, cleanKey);
  const book = offers[0];

  const handleCall = (phone) => {
    setCalledNumber(phone);
    const dialTarget = "tel:" + phone.replace(/\s+/g, "");
    Linking.openURL(dialTarget).catch(() => {});
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar title="Compare bookshops" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.body}>
        {!book ? (
          <EmptyState
            icon="book-outline"
            title="Listing unavailable"
            description="Return to results to choose another book."
          />
        ) : (
          <View>
            <View style={styles.detailHero}>
              <BookCover letter={book.ref} color={book.c} size="large" />
              <View style={styles.heroInfo}>
                <Text style={styles.eyebrow}>Book details</Text>
                <Text style={styles.bookTitle}>{book.t}</Text>
                <Text style={styles.bookAuthor}>{book.a}</Text>
                {book.e ? (
                  <Text style={styles.bookEdition}>{book.e}</Text>
                ) : null}
              </View>
            </View>

            <View style={styles.group}>
              <Text style={styles.groupTitle}>
                Available at {offers.length}{" "}
                {offers.length === 1 ? "shop" : "shops"}
              </Text>
            </View>

            {offers.map((offer, index) => (
              <View key={offer.s + index} style={styles.shopCard}>
                <View style={styles.shopHead}>
                  <Text style={styles.shopName}>{offer.s}</Text>
                  <Text style={styles.shopPrice}>{formatPrice(offer.p)}</Text>
                </View>

                <Text style={styles.shopAddress}>{offer.ad}</Text>

                <Pressable
                  style={({ pressed }) => [
                    styles.callRow,
                    pressed && styles.callRowPressed,
                  ]}
                  onPress={() => handleCall(offer.ph)}
                >
                  <Ionicons
                    name="call-outline"
                    size={18}
                    color={colors.terracotta}
                  />
                  <Text style={styles.callText}>{offer.ph}</Text>
                </Pressable>
              </View>
            ))}

            <Text style={styles.helperText}>
              Call the shop to confirm stock before visiting.
            </Text>

            {calledNumber ? (
              <StatusBanner
                text={`Dialer preview · ${calledNumber}`}
                tone="note"
              />
            ) : null}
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
  detailHero: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    paddingTop: 4,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  heroInfo: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: colors.terracotta,
    marginBottom: 5,
  },
  bookTitle: {
    fontFamily: fonts.serif,
    fontSize: 25,
    lineHeight: 30,
    color: colors.ink,
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 15,
    color: colors.sub,
  },
  bookEdition: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  group: {
    marginTop: 20,
    marginBottom: 10,
  },
  groupTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.ink,
  },
  shopCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 15,
    marginBottom: 10,
  },
  shopHead: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
  },
  shopName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
  },
  shopPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.terracotta,
  },
  shopAddress: {
    fontSize: 14,
    color: colors.sub,
    marginTop: 5,
    lineHeight: 20,
  },
  callRow: {
    marginTop: 10,
    minHeight: 40,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 9,
    backgroundColor: colors.terracottaSoft,
  },
  callRowPressed: {
    opacity: 0.8,
  },
  callText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.navy,
  },
  helperText: {
    fontSize: 14,
    color: colors.sub,
    marginTop: 6,
  },
});

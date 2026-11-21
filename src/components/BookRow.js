import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import BookCover from "./BookCover";
import { colors } from "../theme/colors";

export default function BookRow({ book, metaText, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={onPress}
    >
      <BookCover letter={book.ref} color={book.c} />
      <View style={styles.main}>
        <Text style={styles.title} numberOfLines={2}>
          {book.t}
        </Text>
        <Text style={styles.sub} numberOfLines={1}>
          {book.a}
        </Text>
        {book.e ? (
          <Text style={styles.sub} numberOfLines={1}>
            {book.e}
          </Text>
        ) : null}
        <Text style={styles.price}>{metaText}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 13,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  pressed: {
    backgroundColor: colors.terracottaSoft,
  },
  main: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
    lineHeight: 21,
  },
  sub: {
    fontSize: 13,
    color: colors.sub,
    marginTop: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.terracotta,
    marginTop: 5,
  },
});

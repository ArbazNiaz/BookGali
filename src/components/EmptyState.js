import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

export default function EmptyState({ icon, title, description }) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Ionicons name={icon} size={22} color={colors.terracotta} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.borderStrong,
    borderRadius: 15,
    paddingVertical: 24,
    paddingHorizontal: 18,
    marginVertical: 14,
  },
  badge: {
    width: 44,
    height: 46,
    borderRadius: 12,
    backgroundColor: colors.terracottaSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    color: colors.ink,
    marginBottom: 6,
  },
  desc: {
    fontSize: 15,
    color: colors.sub,
    lineHeight: 21,
  },
});

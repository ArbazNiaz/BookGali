import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

export default function ActionTile({
  icon,
  title,
  subtitle,
  onPress,
  selected = false,
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.tile,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.badge}>
        <Ionicons name={icon} size={22} color={colors.terracotta} />
      </View>
      <View style={styles.main}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.sub}>{subtitle}</Text>
      </View>
      <Ionicons
        name={selected ? "checkmark-circle" : "chevron-forward"}
        size={20}
        color={selected ? colors.terracotta : colors.muted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  selected: {
    borderWidth: 2,
    borderColor: colors.terracotta,
    backgroundColor: colors.terracottaSoft,
  },
  pressed: {
    opacity: 0.88,
  },
  badge: {
    width: 44,
    height: 46,
    borderRadius: 12,
    backgroundColor: colors.terracottaSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  main: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
  },
  sub: {
    fontSize: 13,
    color: colors.sub,
    marginTop: 2,
    lineHeight: 18,
  },
});

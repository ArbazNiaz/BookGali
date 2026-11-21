import { StyleSheet, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

export default function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  disabled = false,
  style,
}) {
  const isGhost = variant === "ghost";
  const isText = variant === "text";
  const isDangerText = variant === "dangerText";
  const isDanger = variant === "danger";
  const isAccent = variant === "accent";

  const iconColor =
    isGhost || isText
      ? colors.navy
      : isDangerText
      ? colors.danger
      : colors.surface;

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        isAccent && styles.accent,
        isGhost && styles.ghost,
        (isText || isDangerText) && styles.textBtn,
        isDanger && styles.danger,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={20} color={iconColor} /> : null}
      <Text
        style={[
          styles.label,
          (isGhost || isText) && styles.navyLabel,
          isDangerText && styles.dangerLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primary: {
    backgroundColor: colors.navy,
  },
  accent: {
    backgroundColor: colors.terracotta,
  },
  ghost: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  textBtn: {
    backgroundColor: "transparent",
    minHeight: 44,
  },
  danger: {
    backgroundColor: colors.danger,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.surface,
  },
  navyLabel: {
    color: colors.navy,
  },
  dangerLabel: {
    color: colors.danger,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});

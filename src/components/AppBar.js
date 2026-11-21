import { StyleSheet, Text, View, Pressable, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";

export default function AppBar({
  title,
  showLogo = false,
  onBack,
  rightLabel,
  onRightPress,
}) {
  return (
    <View style={styles.bar}>
      {showLogo ? (
        <View style={styles.brandRow}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.wordmark}>
            Book<Text style={styles.wordmarkAccent}>Gali</Text>
          </Text>
        </View>
      ) : (
        <View style={styles.titleRow}>
          {onBack ? (
            <Pressable style={styles.backBtn} onPress={onBack}>
              <Ionicons name="chevron-back" size={22} color={colors.navy} />
            </Pressable>
          ) : null}
          <Text style={styles.barTitle} numberOfLines={1}>
            {title}
          </Text>
        </View>
      )}

      {rightLabel ? (
        <Pressable style={styles.rightBtn} onPress={onRightPress}>
          <Text style={styles.rightText}>{rightLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 60,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logo: {
    width: 34,
    height: 34,
  },
  wordmark: {
    fontFamily: fonts.serif,
    fontSize: 22,
    fontWeight: "bold",
    color: colors.navy,
    letterSpacing: -0.6,
  },
  wordmarkAccent: {
    color: colors.terracotta,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  backBtn: {
    width: 40,
    height: 44,
    marginLeft: -10,
    alignItems: "center",
    justifyContent: "center",
  },
  barTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
  },
  rightBtn: {
    minHeight: 44,
    paddingHorizontal: 8,
    justifyContent: "center",
  },
  rightText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.terracotta,
  },
});

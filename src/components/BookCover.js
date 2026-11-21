import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";

export default function BookCover({ letter = "B", color = "#1D2A4A", size = "small" }) {
  const isLarge = size === "large";

  return (
    <View
      style={[
        styles.cover,
        isLarge && styles.coverLarge,
        { backgroundColor: color },
      ]}
    >
      <View style={styles.spine} />
      <Text style={[styles.initial, isLarge && styles.initialLarge]}>
        {letter}
      </Text>
      <View style={[styles.ring, isLarge && styles.ringLarge]} />
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    width: 48,
    height: 66,
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
    overflow: "hidden",
    position: "relative",
    justifyContent: "flex-start",
    paddingLeft: 9,
    paddingTop: 4,
  },
  coverLarge: {
    width: 68,
    height: 94,
    paddingLeft: 12,
    paddingTop: 6,
  },
  spine: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: "rgba(0, 0, 0, 0.25)",
  },
  initial: {
    fontFamily: fonts.serif,
    fontSize: 22,
    color: "#FFF5DC",
  },
  initialLarge: {
    fontSize: 30,
  },
  ring: {
    position: "absolute",
    bottom: -14,
    right: -14,
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    borderColor: "rgba(255, 245, 220, 0.45)",
  },
  ringLarge: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
});

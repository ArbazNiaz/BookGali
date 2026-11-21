import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

export default function StatusBanner({ text, tone = "note" }) {
  if (!text) return null;

  return (
    <View
      style={[
        styles.banner,
        tone === "note" && styles.noteBg,
        tone === "error" && styles.errorBg,
        tone === "success" && styles.successBg,
        tone === "neutral" && styles.neutralBg,
      ]}
    >
      <Text
        style={[
          styles.text,
          tone === "note" && styles.noteText,
          tone === "error" && styles.errorText,
          tone === "success" && styles.successText,
          tone === "neutral" && styles.neutralText,
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 11,
    marginVertical: 12,
  },
  noteBg: {
    backgroundColor: colors.terracottaSoft,
  },
  errorBg: {
    backgroundColor: colors.dangerBg,
  },
  successBg: {
    backgroundColor: colors.positiveBg,
  },
  neutralBg: {
    backgroundColor: colors.neutralBg,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
  noteText: {
    color: colors.navy,
  },
  errorText: {
    color: colors.danger,
  },
  successText: {
    color: colors.positive,
  },
  neutralText: {
    color: colors.sub,
  },
});

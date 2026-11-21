import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";

const AWNING_STRIPES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export default function HeroCard({ eyebrow, title, subtitle }) {
  return (
    <View style={styles.hero}>
      <View style={styles.stripeRow}>
        {AWNING_STRIPES.map((idx) => (
          <View
            key={idx}
            style={[
              styles.stripeBlock,
              {
                backgroundColor:
                  idx % 2 === 0 ? colors.terracotta : colors.canvas,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.copy}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <View style={styles.shelf}>
        <View style={[styles.spine, styles.spineOne]} />
        <View style={[styles.spine, styles.spineTwo]} />
        <View style={[styles.spine, styles.spineThree]} />
        <View style={[styles.spine, styles.spineFour]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.navy,
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 22,
  },
  stripeRow: {
    height: 12,
    flexDirection: "row",
  },
  stripeBlock: {
    flex: 1,
  },
  copy: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 14,
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    fontWeight: "700",
    color: colors.terracottaLight,
    marginBottom: 8,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 34,
    lineHeight: 39,
    color: colors.surface,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 21,
    color: "#DCE0EC",
  },
  shelf: {
    height: 38,
    paddingHorizontal: 22,
    borderBottomWidth: 5,
    borderBottomColor: colors.terracotta,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
    gap: 4,
  },
  spine: {
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.35)",
  },
  spineOne: {
    width: 24,
    height: 26,
    backgroundColor: colors.navyLight,
  },
  spineTwo: {
    width: 17,
    height: 34,
    backgroundColor: colors.terracotta,
  },
  spineThree: {
    width: 21,
    height: 27,
    backgroundColor: "#3A4B75",
    transform: [{ rotate: "-10deg" }],
    marginRight: 3,
  },
  spineFour: {
    width: 18,
    height: 30,
    backgroundColor: colors.terracottaLight,
  },
});

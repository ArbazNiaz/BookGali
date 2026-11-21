import { StyleSheet, Text, View, ActivityIndicator } from "react-native";
import { colors } from "../theme/colors";

export default function LoadingState({ title, subtitle }) {
  return (
    <View style={styles.box}>
      <ActivityIndicator
        size="large"
        color={colors.terracotta}
        style={styles.spinner}
      />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
  },
  spinner: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.ink,
    marginBottom: 6,
  },
  sub: {
    fontSize: 15,
    color: colors.sub,
    textAlign: "center",
  },
});

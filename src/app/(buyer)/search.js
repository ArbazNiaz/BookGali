import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import AppBar from "../../components/AppBar";
import StatusBanner from "../../components/StatusBanner";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { colors } from "../../theme/colors";

export default function BuyerSearchPlaceholder() {
  const router = useRouter();
  const { account, userEmail, logout } = useApp();

  const handleAuthAction = () => {
    if (account === "buyer") {
      logout();
      router.replace("/");
    } else {
      router.push("/(auth)/login");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar
        showLogo
        rightLabel={account === "buyer" ? "Log out" : "Log in"}
        onRightPress={handleAuthAction}
      />
      <View style={styles.body}>
        <StatusBanner
          text={
            account === "buyer"
              ? `Signed in as Buyer (${userEmail}).`
              : "Browsing as Guest. ."
          }
          tone="success"
        />
        <Button
          label="Back to Welcome"
          variant="ghost"
          onPress={() => router.replace("/")}
        />
      </View>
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
    gap: 12,
  },
});

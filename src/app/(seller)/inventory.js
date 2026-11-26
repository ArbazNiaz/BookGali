import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppBar from "../../components/AppBar";
import Button from "../../components/Button";
import StatusBanner from "../../components/StatusBanner";
import { useApp } from "../../context/AppContext";
import { colors } from "../../theme/colors";

export default function SellerInventoryPlaceholder() {
  const router = useRouter();
  const { shop, notice, logout } = useApp();

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar showLogo rightLabel="Log out" onRightPress={handleLogout} />
      <View style={styles.body}>
        {notice ? <StatusBanner text={notice} tone="success" /> : null}
        <StatusBanner
          text={`Signed in as Seller: ${shop.s} (${shop.ad}).`}
          tone="note"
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

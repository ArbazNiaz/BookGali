import { StyleSheet, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppBar from "../components/AppBar";
import HeroCard from "../components/HeroCard";
import StatusBanner from "../components/StatusBanner";
import BookRow from "../components/BookRow";
import { useApp } from "../context/AppContext";
import { formatPrice } from "../data/mockBooks";
import { colors } from "../theme/colors";

export default function IndexScreen() {
  const { inventory } = useApp();

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar showLogo />
      <ScrollView contentContainerStyle={styles.body}>
        <HeroCard
          eyebrow="BookGali"
          title={"Your next book,\nin a local shop."}
          subtitle="Foundation, theme tokens, static catalog and UI kit ready for navigation."
        />
        <StatusBanner
          text="Commit 1 verified: Navy & Terracotta UI components loaded."
          tone="success"
        />
        <View style={styles.list}>
          {inventory.map((item) => (
            <BookRow
              key={item.id}
              book={item}
              metaText={formatPrice(item.p) + " · In stock"}
              onPress={() => {}}
            />
          ))}
        </View>
      </ScrollView>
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
    paddingBottom: 32,
  },
  list: {
    marginTop: 6,
  },
});

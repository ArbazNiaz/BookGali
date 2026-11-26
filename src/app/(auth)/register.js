import { useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import AppBar from "../../components/AppBar";
import StatusBanner from "../../components/StatusBanner";
import FormField from "../../components/FormField";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { colors } from "../../theme/colors";
import { fonts } from "../../theme/typography";

export default function RegisterShopScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams();
  const { registerSeller } = useApp();

  const [shopName, setShopName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  const handleCreateSeller = () => {
    const nextErrors = {};
    if (!shopName.trim()) {
      nextErrors.shopName = "Please enter your shop name.";
    }
    if (!address.trim()) {
      nextErrors.address = "Please enter your street address.";
    }
    if (!phone.trim()) {
      nextErrors.phone = "Please enter your shop phone number.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    registerSeller(email || "", {
      s: shopName,
      ad: address,
      ph: phone,
    });
    router.replace("/(seller)/inventory");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar title="Shop registration" onBack={() => router.back()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.eyebrow}>Seller · Step 2 of 2</Text>
          <Text style={styles.heading}>Your bookshop</Text>

          <StatusBanner
            text="Buyers will see this shop name, street address and phone number on your listings."
            tone="note"
          />

          <FormField
            label="Shop name"
            value={shopName}
            onChangeText={(val) => {
              setShopName(val);
              if (errors.shopName) setErrors({ ...errors, shopName: "" });
            }}
            placeholder="e.g. Al-Faisal Book Depot"
            error={errors.shopName}
          />

          <FormField
            label="Street address"
            value={address}
            onChangeText={(val) => {
              setAddress(val);
              if (errors.address) setErrors({ ...errors, address: "" });
            }}
            placeholder="Street, market and city"
            error={errors.address}
          />

          <FormField
            label="Shop phone"
            value={phone}
            onChangeText={(val) => {
              setPhone(val);
              if (errors.phone) setErrors({ ...errors, phone: "" });
            }}
            placeholder="03XX XXXXXXX"
            keyboardType="phone-pad"
            error={errors.phone}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Button
            label="Create seller account"
            onPress={handleCreateSeller}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  flex: {
    flex: 1,
  },
  body: {
    padding: 20,
    paddingBottom: 28,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: colors.terracotta,
    marginBottom: 8,
  },
  heading: {
    fontFamily: fonts.serif,
    fontSize: 32,
    lineHeight: 37,
    color: colors.ink,
    marginBottom: 4,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});

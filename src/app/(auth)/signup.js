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
import FormField from "../../components/FormField";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { colors } from "../../theme/colors";
import { fonts } from "../../theme/typography";

export default function SignupScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams();
  const { registerBuyer } = useApp();

  const isSeller = role === "seller";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleContinue = () => {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = "Please enter an email address.";
    }
    if (!password.trim()) {
      nextErrors.password = "Please create a password.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (isSeller) {
      router.push({
        pathname: "/(auth)/register",
        params: { email: email.trim() },
      });
    } else {
      registerBuyer(email.trim());
      router.replace("/(buyer)/search");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar title="Account details" onBack={() => router.back()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.eyebrow}>
            {isSeller ? "Seller · Step 1 of 2" : "Buyer account"}
          </Text>
          <Text style={styles.heading}>Create your account</Text>
          <Text style={styles.desc}>
            Use an email address you can access.
          </Text>

          <FormField
            label="Email"
            value={email}
            onChangeText={(val) => {
              setEmail(val);
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <FormField
            label="Password"
            value={password}
            onChangeText={(val) => {
              setPassword(val);
              if (errors.password) setErrors({ ...errors, password: "" });
            }}
            placeholder="Enter your password"
            secureTextEntry
            autoCapitalize="none"
            error={errors.password}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Button
            label={
              isSeller
                ? "Continue to shop details"
                : "Create buyer account"
            }
            onPress={handleContinue}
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
    marginBottom: 8,
  },
  desc: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.sub,
    marginBottom: 6,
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

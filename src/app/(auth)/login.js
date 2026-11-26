import { useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import AppBar from "../../components/AppBar";
import FormField from "../../components/FormField";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { colors } from "../../theme/colors";
import { fonts } from "../../theme/typography";

export default function LoginScreen() {
  const router = useRouter();
  const { loginAs, logout } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [demoRole, setDemoRole] = useState("seller");
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = "Please enter your email.";
    }
    if (!password.trim()) {
      nextErrors.password = "Please enter your password.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    loginAs(demoRole, email.trim());
    if (demoRole === "seller") {
      router.replace("/(seller)/inventory");
    } else {
      router.replace("/(buyer)/search");
    }
  };

  const handleGuest = () => {
    logout();
    router.replace("/(buyer)/search");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar title="Log in" onBack={() => router.back()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.eyebrow}>Account access</Text>
          <Text style={styles.heading}>Welcome back</Text>
          <Text style={styles.desc}>
            Sign in to search or manage your shop.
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

          <View style={styles.panel}>
            <Text style={styles.panelLabel}>
              Demo role · use fictional credentials
            </Text>
            <View style={styles.roleRow}>
              <Pressable
                style={[
                  styles.roleChip,
                  demoRole === "seller" && styles.roleChipActive,
                ]}
                onPress={() => setDemoRole("seller")}
              >
                <Text
                  style={[
                    styles.roleChipText,
                    demoRole === "seller" && styles.roleChipTextActive,
                  ]}
                >
                  Seller demo
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.roleChip,
                  demoRole === "buyer" && styles.roleChipActive,
                ]}
                onPress={() => setDemoRole("buyer")}
              >
                <Text
                  style={[
                    styles.roleChipText,
                    demoRole === "buyer" && styles.roleChipTextActive,
                  ]}
                >
                  Buyer demo
                </Text>
              </Pressable>
            </View>
          </View>

          <Button
            label="Continue as guest"
            variant="text"
            onPress={handleGuest}
            style={styles.guestBtn}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Button label="Log in" onPress={handleLogin} />
          <Button
            label="Create an account"
            variant="text"
            onPress={() => router.push("/(auth)/role")}
            style={styles.footerSecondary}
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
  panel: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 13,
    padding: 14,
    marginTop: 18,
  },
  panelLabel: {
    fontSize: 13,
    color: colors.sub,
    marginBottom: 10,
  },
  roleRow: {
    flexDirection: "row",
    gap: 10,
  },
  roleChip: {
    flex: 1,
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.canvas,
    alignItems: "center",
    justifyContent: "center",
  },
  roleChipActive: {
    backgroundColor: colors.terracottaSoft,
    borderColor: colors.terracotta,
    borderWidth: 1.5,
  },
  roleChipText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.sub,
  },
  roleChipTextActive: {
    color: colors.navy,
    fontWeight: "700",
  },
  guestBtn: {
    marginTop: 10,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerSecondary: {
    marginTop: 4,
  },
});

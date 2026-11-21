import { Platform } from "react-native";

export const fonts = {
  serif: Platform.OS === "ios" ? "Georgia" : "serif",
  sans: Platform.OS === "ios" ? "System" : "sans-serif",
};

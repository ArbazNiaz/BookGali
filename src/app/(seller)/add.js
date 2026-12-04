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
import BookCover from "../../components/BookCover";
import FormField from "../../components/FormField";
import Button from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { colors } from "../../theme/colors";
import { fonts } from "../../theme/typography";

const COVER_SWATCHES = [
  "#1E3A5F",
  "#B85032",
  "#2E5A44",
  "#5B3758",
  "#8C6239",
];

function buildCoverRef(title) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "BK";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function AddBookScreen() {
  const router = useRouter();
  const app = useApp();
  const { shop } = app;

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [edition, setEdition] = useState("");
  const [price, setPrice] = useState("");
  const [coverColor, setCoverColor] = useState(COVER_SWATCHES[0]);
  const [errors, setErrors] = useState({});

  const handlePublish = () => {
    const nextErrors = {};
    const numericPrice = Number(price.replace(/[^0-9.]/g, ""));

    if (!title.trim()) {
      nextErrors.title = "Please enter the book title.";
    }
    if (!author.trim()) {
      nextErrors.author = "Please enter the author name.";
    }
    if (!price.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
      nextErrors.price = "Please enter a valid price in PKR.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const newBook = {
      id: "book-" + Date.now(),
      t: title.trim(),
      a: author.trim(),
      e: edition.trim(),
      p: Math.round(numericPrice),
      c: coverColor,
      ref: buildCoverRef(title),
    };

    if (typeof app.addBook === "function") {
      app.addBook(newBook);
    } else if (typeof app.addListing === "function") {
      app.addListing(newBook);
    } else if (typeof app.setInventory === "function") {
      app.setInventory((prev) => [newBook, ...prev]);
    }

    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar title="Add book" onBack={() => router.back()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.body}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.eyebrow}>New listing</Text>
          <Text style={styles.heading}>Add to {shop.s}</Text>

          <View style={styles.previewCard}>
            <BookCover
              letter={buildCoverRef(title)}
              color={coverColor}
              size="large"
            />
            <View style={styles.previewInfo}>
              <Text style={styles.previewLabel}>Spine color</Text>
              <View style={styles.swatchRow}>
                {COVER_SWATCHES.map((hex) => (
                  <Pressable
                    key={hex}
                    onPress={() => setCoverColor(hex)}
                    style={[
                      styles.swatch,
                      { backgroundColor: hex },
                      coverColor === hex && styles.swatchSelected,
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>

          <FormField
            label="Book title"
            value={title}
            onChangeText={(val) => {
              setTitle(val);
              if (errors.title) setErrors({ ...errors, title: "" });
            }}
            placeholder="e.g. Calculus: Early Transcendentals"
            error={errors.title}
          />

          <FormField
            label="Author"
            value={author}
            onChangeText={(val) => {
              setAuthor(val);
              if (errors.author) setErrors({ ...errors, author: "" });
            }}
            placeholder="e.g. James Stewart"
            error={errors.author}
          />

          <FormField
            label="Edition (optional)"
            value={edition}
            onChangeText={setEdition}
            placeholder="e.g. 8th Edition"
          />

          <FormField
            label="Price (PKR)"
            value={price}
            onChangeText={(val) => {
              setPrice(val);
              if (errors.price) setErrors({ ...errors, price: "" });
            }}
            placeholder="e.g. 1450"
            keyboardType="numeric"
            error={errors.price}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Button label="Publish listing" onPress={handlePublish} />
          <Button
            label="Cancel"
            variant="text"
            onPress={() => router.back()}
            style={styles.cancelBtn}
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
    fontSize: 30,
    lineHeight: 35,
    color: colors.ink,
    marginBottom: 16,
  },
  previewCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 6,
  },
  previewInfo: {
    flex: 1,
  },
  previewLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.sub,
    marginBottom: 10,
  },
  swatchRow: {
    flexDirection: "row",
    gap: 10,
  },
  swatch: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  swatchSelected: {
    borderWidth: 3,
    borderColor: colors.ink,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelBtn: {
    marginTop: 4,
  },
});

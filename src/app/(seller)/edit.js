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
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppBar from "../../components/AppBar";
import BookCover from "../../components/BookCover";
import EmptyState from "../../components/EmptyState";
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

export default function EditBookScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const app = useApp();
  const { inventory = [], shop } = app;

  const targetId = typeof id === "string" ? id : "";
  const book = inventory.find((item) => String(item.id) === targetId);

  const [title, setTitle] = useState(book ? book.t : "");
  const [author, setAuthor] = useState(book ? book.a : "");
  const [edition, setEdition] = useState(book && book.e ? book.e : "");
  const [price, setPrice] = useState(book ? String(book.p) : "");
  const [coverColor, setCoverColor] = useState(
    book && book.c ? book.c : COVER_SWATCHES[0]
  );
  const [errors, setErrors] = useState({});
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  if (!book) {
    return (
      <SafeAreaView style={styles.safe}>
        <AppBar title="Edit listing" onBack={() => router.back()} />
        <View style={styles.missingWrap}>
          <EmptyState
            icon="book-outline"
            title="Listing not found"
            description="This book may have already been removed from your shop."
          />
          <Button
            label="Back to inventory"
            variant="ghost"
            onPress={() => router.back()}
          />
        </View>
      </SafeAreaView>
    );
  }

  const handleSave = () => {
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

    const updatedFields = {
      t: title.trim(),
      a: author.trim(),
      e: edition.trim(),
      p: Math.round(numericPrice),
      c: coverColor,
      ref: buildCoverRef(title),
    };

    if (typeof app.updateBook === "function") {
      app.updateBook(book.id, updatedFields);
    } else if (typeof app.updateListing === "function") {
      app.updateListing(book.id, updatedFields);
    } else if (typeof app.setInventory === "function") {
      app.setInventory((prev) =>
        prev.map((item) =>
          String(item.id) === String(book.id)
            ? { ...item, ...updatedFields }
            : item
        )
      );
    }

    router.back();
  };

  const handleDelete = () => {
    if (typeof app.deleteBook === "function") {
      app.deleteBook(book.id);
    } else if (typeof app.removeBook === "function") {
      app.removeBook(book.id);
    } else if (typeof app.deleteListing === "function") {
      app.deleteListing(book.id);
    } else if (typeof app.setInventory === "function") {
      app.setInventory((prev) =>
        prev.filter((item) => String(item.id) !== String(book.id))
      );
    }

    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppBar title="Edit listing" onBack={() => router.back()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.body}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.eyebrow}>{shop.s}</Text>
          <Text style={styles.heading}>Update book details</Text>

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
            placeholder="Book title"
            error={errors.title}
          />

          <FormField
            label="Author"
            value={author}
            onChangeText={(val) => {
              setAuthor(val);
              if (errors.author) setErrors({ ...errors, author: "" });
            }}
            placeholder="Author name"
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

          <View style={styles.dangerSection}>
            {!confirmingDelete ? (
              <Pressable
                style={({ pressed }) => [
                  styles.deleteTrigger,
                  pressed && styles.pressed,
                ]}
                onPress={() => setConfirmingDelete(true)}
              >
                <Ionicons name="trash-outline" size={18} color="#B42318" />
                <Text style={styles.deleteTriggerText}>Remove listing</Text>
              </Pressable>
            ) : (
              <View style={styles.confirmCard}>
                <Text style={styles.confirmTitle}>
                  Remove “{book.t}”?
                </Text>
                <Text style={styles.confirmDesc}>
                  Buyers will no longer see this book listed under {shop.s}.
                </Text>
                <View style={styles.confirmActions}>
                  <Pressable
                    style={styles.keepBtn}
                    onPress={() => setConfirmingDelete(false)}
                  >
                    <Text style={styles.keepBtnText}>Keep listing</Text>
                  </Pressable>
                  <Pressable
                    style={styles.confirmDeleteBtn}
                    onPress={handleDelete}
                  >
                    <Text style={styles.confirmDeleteText}>Yes, remove</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button label="Save changes" onPress={handleSave} />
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
  missingWrap: {
    padding: 20,
    gap: 12,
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
  dangerSection: {
    marginTop: 22,
  },
  deleteTrigger: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F3C6C3",
    backgroundColor: "#FDECEC",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  pressed: {
    opacity: 0.85,
  },
  deleteTriggerText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#B42318",
  },
  confirmCard: {
    backgroundColor: "#FDECEC",
    borderWidth: 1,
    borderColor: "#F3C6C3",
    borderRadius: 14,
    padding: 16,
  },
  confirmTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#7A271A",
    marginBottom: 4,
  },
  confirmDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: "#912018",
    marginBottom: 14,
  },
  confirmActions: {
    flexDirection: "row",
    gap: 10,
  },
  keepBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  keepBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.ink,
  },
  confirmDeleteBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 10,
    backgroundColor: "#B42318",
    alignItems: "center",
    justifyContent: "center",
  },
  confirmDeleteText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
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

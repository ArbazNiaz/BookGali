import { createContext, useContext, useState } from "react";
import {
  INITIAL_INVENTORY,
  DEFAULT_SHOP,
  COVER_PALETTE,
} from "../data/mockBooks";

const AppContext = createContext(null);

const createEmptyDraft = () => ({
  id: null,
  t: "",
  a: "",
  e: "",
  p: "",
  stock: true,
  ref: "B",
  c: "#1D2A4A",
  photoUri: "",
  source: "",
});

export function AppProvider({ children }) {
  const [account, setAccount] = useState("guest");
  const [userEmail, setUserEmail] = useState("");
  const [shop, setShop] = useState(DEFAULT_SHOP);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [draft, setDraft] = useState(createEmptyDraft());
  const [notice, setNotice] = useState("");
  const [serial, setSerial] = useState(10);

  const loginAs = (role, email) => {
    setAccount(role);
    setUserEmail(email || "");
    setNotice("");
  };

  const registerBuyer = (email) => {
    setAccount("buyer");
    setUserEmail(email);
    setNotice("");
  };

  const registerSeller = (email, shopDetails) => {
    setAccount("seller");
    setUserEmail(email);
    setShop({
      s: shopDetails.s.trim(),
      ad: shopDetails.ad.trim(),
      ph: shopDetails.ph.trim(),
    });
    setInventory([]);
    setNotice("Shop account created.");
  };

  const logout = () => {
    setAccount("guest");
    setUserEmail("");
    setNotice("");
  };

  const startNewDraft = () => {
    setDraft(createEmptyDraft());
    setNotice("");
  };

  const startEditDraft = (book) => {
    setDraft({
      ...book,
      p: String(book.p),
      photoUri: "",
      source: "",
    });
    setNotice("");
  };

  const saveDraft = (updatedFields) => {
    const cleanTitle = updatedFields.t.trim();
    const cleanAuthor = updatedFields.a.trim();
    const cleanEdition = (updatedFields.e || "").trim();
    const numericPrice = Number(updatedFields.p);
    const inStock = updatedFields.stock !== false;

    const existingIndex = inventory.findIndex((b) => b.id === updatedFields.id);
    if (existingIndex === -1) {
      const nextId = serial + 1;
      setSerial(nextId);
      const color = COVER_PALETTE[nextId % COVER_PALETTE.length];
      const newBook = {
        id: nextId,
        t: cleanTitle,
        a: cleanAuthor,
        e: cleanEdition,
        p: numericPrice,
        stock: inStock,
        ref: cleanTitle.charAt(0).toUpperCase() || "B",
        c: color,
      };
      setInventory([newBook, ...inventory]);
    } else {
      const updatedList = inventory.map((item) =>
        item.id === updatedFields.id
          ? {
              ...item,
              t: cleanTitle,
              a: cleanAuthor,
              e: cleanEdition,
              p: numericPrice,
              stock: inStock,
              ref: cleanTitle.charAt(0).toUpperCase() || item.ref,
            }
          : item
      );
      setInventory(updatedList);
    }

    setNotice(
      inStock
        ? "Listing saved. Buyers can now find this book."
        : "Listing saved. Hidden from buyer search."
    );
  };

  const deleteBook = (id) => {
    setInventory(inventory.filter((item) => item.id !== id));
    setNotice("Listing deleted.");
  };

  return (
    <AppContext.Provider
      value={{
        account,
        userEmail,
        shop,
        inventory,
        draft,
        setDraft,
        notice,
        setNotice,
        loginAs,
        registerBuyer,
        registerSeller,
        logout,
        startNewDraft,
        startEditDraft,
        saveDraft,
        deleteBook,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

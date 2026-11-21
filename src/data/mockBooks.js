export const INITIAL_INVENTORY = [
  {
    id: 1,
    t: "Calculus and Analytic Geometry",
    a: "S. M. Yusuf",
    p: 920,
    e: "Textbook",
    ref: "C",
    c: "#1D2A4A",
    stock: true,
  },
  {
    id: 2,
    t: "Peer-e-Kamil (پیرِ کامل)",
    a: "Umera Ahmed",
    p: 650,
    e: "Urdu edition",
    ref: "P",
    c: "#8C3B2B",
    stock: true,
  },
  {
    id: 3,
    t: "Introduction to Algorithms",
    a: "Thomas H. Cormen et al.",
    p: 1450,
    e: "Fourth edition",
    ref: "A",
    c: "#26544C",
    stock: true,
  },
];

export const EXTERNAL_OFFERS = [
  {
    t: "Calculus and Analytic Geometry",
    a: "S. M. Yusuf",
    p: 850,
    e: "Textbook",
    ref: "C",
    c: "#1D2A4A",
    s: "Kitab Corner",
    ad: "18 Market Lane, Urdu Bazaar",
    ph: "0300 412 0142",
  },
  {
    t: "Thomas’ Calculus",
    a: "Joel Hass et al.",
    e: "14th edition",
    p: 1200,
    ref: "T",
    c: "#C85228",
    s: "Readers’ Shelf",
    ad: "6 College Road, Lahore",
    ph: "0321 884 0163",
  },
];

export const DEFAULT_SHOP = {
  s: "Al-Faisal Book Depot",
  ad: "12 Urdu Bazaar, Lahore",
  ph: "0312 550 0121",
};

export const QUICK_SEARCHES = ["Calculus", "Peer-e-Kamil", "Algorithms"];

export const COVER_PALETTE = [
  "#1D2A4A",
  "#C85228",
  "#26544C",
  "#8C3B2B",
  "#3B496B",
];

export function formatPrice(amount) {
  return "Rs " + Number(amount || 0).toLocaleString("en-PK");
}

export function makeBookKey(book) {
  return [book.t, book.a, book.e].join("|").toLowerCase();
}

export function getAllOffers(inventory, shop) {
  const sellerListings = inventory
    .filter((item) => item.stock)
    .map((item) => ({
      ...item,
      s: shop.s,
      ad: shop.ad,
      ph: shop.ph,
    }));
  return [...sellerListings, ...EXTERNAL_OFFERS];
}

export function searchGroupedBooks(inventory, shop, query, sortBy = "relevance") {
  const cleanQuery = query.trim().toLowerCase();
  const allOffers = getAllOffers(inventory, shop);
  const filtered = allOffers.filter((item) =>
    (item.t + " " + item.a).toLowerCase().includes(cleanQuery)
  );

  const grouped = new Map();
  filtered.forEach((item) => {
    const key = makeBookKey(item);
    if (!grouped.has(key)) {
      grouped.set(key, { ...item, key, offers: [] });
    }
    grouped.get(key).offers.push(item);
  });

  const list = Array.from(grouped.values()).map((entry) => ({
    ...entry,
    minPrice: Math.min(...entry.offers.map((o) => o.p)),
  }));

  if (sortBy === "price") {
    list.sort((a, b) => a.minPrice - b.minPrice);
  }
  return list;
}

export function getOffersByKey(inventory, shop, bookKey) {
  return getAllOffers(inventory, shop)
    .filter((item) => makeBookKey(item) === bookKey)
    .sort((a, b) => a.p - b.p);
}

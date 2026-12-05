export interface Collection {
  id: string;
  name: string;
  image: string;
  alt: string;
  layout: "tall" | "stacked";
}

export interface Product {
  id: string;
  name: string;
  collection: string;
  price: string;
  image: string;
  alt: string;
}

export const collections: Collection[] = [
  {
    id: "classic",
    name: "Classic Collection",
    image: "/watches/collection-classic.jpg",
    alt: "Warm gold dress watch with a cream dial",
    layout: "tall",
  },
  {
    id: "modern",
    name: "Modern Collection",
    image: "/watches/collection-modern.jpg",
    alt: "Dark modern chronograph resting on stone",
    layout: "stacked",
  },
  {
    id: "limited",
    name: "Limited Edition",
    image: "/watches/collection-limited.jpg",
    alt: "Blue-dial watch photographed at sunset",
    layout: "stacked",
  },
  {
    id: "women",
    name: "Women Collection",
    image: "/watches/collection-women.jpg",
    alt: "Minimal rose-gold watch held in a hand",
    layout: "tall",
  },
];

export const products: Product[] = [
  {
    id: "aurora",
    name: "Aurora Chronograph",
    collection: "Heritage Series",
    price: "$500",
    image: "/watches/product-aurora.jpg",
    alt: "Silver chronograph with a dark dial on a leather surface",
  },
  {
    id: "eterna",
    name: "Eterna Classic",
    collection: "Classic Collection",
    price: "$700",
    image: "/watches/product-eterna.jpg",
    alt: "Blue-dial steel chronograph watch",
  },
  {
    id: "celeste",
    name: "Celeste Moonphase",
    collection: "Modern Collection",
    price: "$600",
    image: "/watches/product-celeste.jpg",
    alt: "Gold automatic watch with a dark dial and polished bracelet",
  },
  {
    id: "regal",
    name: "Regal Automatic",
    collection: "Signature Series",
    price: "$550",
    image: "/watches/product-regal.jpg",
    alt: "Rose-gold chronograph with a pale dial against teal fabric",
  },
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Style", href: "#collections" },
  { label: "Store", href: "#timepieces" },
  { label: "Contact", href: "#contact" },
];
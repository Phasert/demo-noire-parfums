export type Family = "Woody" | "Oriental" | "Fresh" | "Leather" | "Aromatic";
export type Intensity = "Subtle" | "Moderate" | "Intense";
export type Occasion = "Day" | "Evening" | "Night" | "Signature";

export type Note = { name: string; kind: IngredientKind };
export type IngredientKind =
  | "citrus"
  | "spice"
  | "floral"
  | "wood"
  | "resin"
  | "leaf"
  | "smoke"
  | "fruit";

export type Variant = { id: string; size: number; price: number };

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  story: string;
  family: Family;
  intensity: Intensity;
  occasions: Occasion[];
  collection: CollectionId;
  concentration: string;
  longevity: string;
  sillage: string;
  season: string;
  notes: { top: Note[]; heart: Note[]; base: Note[] };
  variants: Variant[];
  /** visual palette for imagery and 3D liquid */
  liquid: string;
  glow: string;
  backdrop: string;
  featured: number;
  isNew?: boolean;
};

export type CollectionId = "nocturne" | "heritage" | "lumiere";

export const collections: {
  id: CollectionId;
  name: string;
  line: string;
  description: string;
}[] = [
  {
    id: "nocturne",
    name: "Nocturne",
    line: "For the hours after dark",
    description:
      "Dense, magnetic compositions built for low light, late dinners and long conversations.",
  },
  {
    id: "heritage",
    name: "Heritage",
    line: "Rare materials, slow craft",
    description:
      "Resinous and woody signatures anchored in oud, amber and aged leather accords.",
  },
  {
    id: "lumiere",
    name: "Lumière",
    line: "Polish for the daylight",
    description:
      "Bright, clean and tailored scents with sparkling citrus and aromatic hearts.",
  },
];

const sizes = (base: number): Variant[] => [
  { id: "30", size: 30, price: base },
  { id: "50", size: 50, price: Math.round(base * 1.55) },
  { id: "100", size: 100, price: Math.round(base * 2.4) },
];

const n = (name: string, kind: IngredientKind): Note => ({ name, kind });

export const products: Product[] = [
  {
    slug: "noire-signature",
    name: "NOIRÉ SIGNATURE",
    tagline: "The house in a single gesture.",
    description:
      "A tailored woody aromatic: crisp bergamot and black pepper over a heart of lavender and iris, settling into smooth vetiver and cedar.",
    story:
      "SIGNATURE was imagined as the first jacket you have properly tailored — familiar, but suddenly exact. It is the reference point of the house.",
    family: "Aromatic",
    intensity: "Moderate",
    occasions: ["Signature", "Evening"],
    collection: "nocturne",
    concentration: "Eau de Parfum",
    longevity: "8–10 hours",
    sillage: "Moderate",
    season: "All year",
    notes: {
      top: [n("Bergamot", "citrus"), n("Black Pepper", "spice")],
      heart: [n("Lavender", "floral"), n("Iris", "floral")],
      base: [n("Vetiver", "leaf"), n("Cedarwood", "wood")],
    },
    variants: sizes(780),
    liquid: "#a0521a",
    glow: "#d99a4e",
    backdrop: "#1a1410",
    featured: 1,
  },
  {
    slug: "noire-midnight",
    name: "NOIRÉ MIDNIGHT",
    tagline: "Blue hour, buttoned up.",
    description:
      "A cool, smoky night fragrance. Cardamom and juniper open onto violet leaf, then a base of incense, tonka and ambergris accord.",
    story:
      "MIDNIGHT follows the city as the lights come on: cold air, warm rooms, a trace of smoke on wool.",
    family: "Aromatic",
    intensity: "Intense",
    occasions: ["Night", "Evening"],
    collection: "nocturne",
    concentration: "Parfum",
    longevity: "10–12 hours",
    sillage: "Strong",
    season: "Autumn · Winter",
    notes: {
      top: [n("Cardamom", "spice"), n("Juniper", "fruit")],
      heart: [n("Violet Leaf", "leaf"), n("Incense", "smoke")],
      base: [n("Tonka Bean", "resin"), n("Ambergris Accord", "resin")],
    },
    variants: sizes(920),
    liquid: "#2b3a5e",
    glow: "#7f94c9",
    backdrop: "#0c0f18",
    featured: 2,
    isNew: true,
  },
  {
    slug: "noire-oud",
    name: "NOIRÉ OUD",
    tagline: "Old wood, new authority.",
    description:
      "A rich oud composition warmed with saffron and rose, laid over sandalwood, patchouli and a smoky birch finish.",
    story:
      "OUD is the heaviest volume in the library — a deep, resinous signature for those who prefer to be remembered.",
    family: "Woody",
    intensity: "Intense",
    occasions: ["Night", "Signature"],
    collection: "heritage",
    concentration: "Extrait de Parfum",
    longevity: "12+ hours",
    sillage: "Strong",
    season: "Winter",
    notes: {
      top: [n("Saffron", "spice"), n("Pink Pepper", "spice")],
      heart: [n("Damask Rose", "floral"), n("Oud", "wood")],
      base: [n("Sandalwood", "wood"), n("Birch Smoke", "smoke")],
    },
    variants: sizes(1150),
    liquid: "#4A1824",
    glow: "#a0384f",
    backdrop: "#160a0d",
    featured: 3,
  },
  {
    slug: "noire-amber",
    name: "NOIRÉ AMBER",
    tagline: "Candlelight, distilled.",
    description:
      "A warm oriental with mandarin and cinnamon, a heart of labdanum and benzoin and a soft base of vanilla and amberwood.",
    story:
      "AMBER is the glow at the end of the evening: brass lamps, a last glass, a room that feels warmer with you in it.",
    family: "Oriental",
    intensity: "Moderate",
    occasions: ["Evening"],
    collection: "heritage",
    concentration: "Eau de Parfum",
    longevity: "8–10 hours",
    sillage: "Moderate",
    season: "Autumn · Winter",
    notes: {
      top: [n("Mandarin", "citrus"), n("Cinnamon", "spice")],
      heart: [n("Labdanum", "resin"), n("Benzoin", "resin")],
      base: [n("Vanilla", "floral"), n("Amberwood", "wood")],
    },
    variants: sizes(840),
    liquid: "#c97a2a",
    glow: "#e6a75a",
    backdrop: "#1b110a",
    featured: 4,
  },
  {
    slug: "noire-velvet",
    name: "NOIRÉ VELVET",
    tagline: "Soft leather, sharp lines.",
    description:
      "A suede leather fragrance with plum and clary sage, a heart of leather accord and orris, finished with musk and guaiac wood.",
    story:
      "VELVET is a dinner jacket worn without a tie: refined, relaxed, unmistakably deliberate.",
    family: "Leather",
    intensity: "Moderate",
    occasions: ["Evening", "Day"],
    collection: "nocturne",
    concentration: "Eau de Parfum",
    longevity: "7–9 hours",
    sillage: "Intimate",
    season: "All year",
    notes: {
      top: [n("Plum", "fruit"), n("Clary Sage", "leaf")],
      heart: [n("Suede Accord", "resin"), n("Orris", "floral")],
      base: [n("White Musk", "smoke"), n("Guaiac Wood", "wood")],
    },
    variants: sizes(880),
    liquid: "#6b2a3a",
    glow: "#c98a9a",
    backdrop: "#140b0e",
    featured: 5,
    isNew: true,
  },
  {
    slug: "noire-eclat",
    name: "NOIRÉ ÉCLAT",
    tagline: "Pressed linen, bright morning.",
    description:
      "A sparkling fresh fragrance: grapefruit, lemon and ginger over neroli and geranium, resting on white cedar and clean musk.",
    story:
      "ÉCLAT is the daylight edition — clean lines, open windows and an easy confidence that carries into the afternoon.",
    family: "Fresh",
    intensity: "Subtle",
    occasions: ["Day"],
    collection: "lumiere",
    concentration: "Eau de Toilette",
    longevity: "5–7 hours",
    sillage: "Moderate",
    season: "Spring · Summer",
    notes: {
      top: [n("Grapefruit", "citrus"), n("Ginger", "spice")],
      heart: [n("Neroli", "floral"), n("Geranium", "leaf")],
      base: [n("White Cedar", "wood"), n("Clean Musk", "smoke")],
    },
    variants: sizes(640),
    liquid: "#d9c48a",
    glow: "#f2e3b4",
    backdrop: "#17150f",
    featured: 6,
  },
];

export const families: Family[] = ["Aromatic", "Woody", "Oriental", "Leather", "Fresh"];
export const intensities: Intensity[] = ["Subtle", "Moderate", "Intense"];
export const occasions: Occasion[] = ["Day", "Evening", "Night", "Signature"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function fromPrice(p: Product) {
  return Math.min(...p.variants.map((v) => v.price));
}

export const formatTTD = (value: number) =>
  new Intl.NumberFormat("en-TT", {
    style: "currency",
    currency: "TTD",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(value);

export const VAT_RATE = 0.125;
export const SHIPPING = { standard: 45, express: 95 } as const;
export const FREE_SHIPPING_OVER = 1500;

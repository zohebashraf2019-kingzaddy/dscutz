// Shop catalogue. Change a price here and it updates everywhere, checkout included.
// Prices are in cents: 2500 = $25.00

export type Product = {
  slug: string;
  name: string;
  short: string;
  price: number;
  image: string;
  w: number;
  h: number;
  alt: string;
  kind: "cap" | "oil";
  color?: { label: string; hex: string };
};

const CAP_PRICE = 2500;
const cap = (slug: string, label: string, hex: string, image: string): Product => ({
  slug, name: `D’s Cutz Cap, ${label}`, short: `Embroidered cap in ${label.toLowerCase()} with the shop logo on the front.`,
  price: CAP_PRICE, image, w: 1400, h: 933, kind: "cap", color: { label, hex },
  alt: `${label} cap with the D’s Cutz razor and comb logo embroidered in white`,
});

export const products: Product[] = [
  cap("cap-black", "Black", "#161616", "/img/cap-black.jpg"),
  cap("cap-royal-blue", "Royal blue", "#0a3fb5", "/img/cap-blue.jpg"),
  cap("cap-red", "Red", "#c4061c", "/img/cap-red.jpg"),
  {
    slug: "beard-oil",
    name: "D’s Cutz Beard Oil, 2 oz",
    short: "A blend of nine oils in a 2 oz dropper bottle.",
    price: 1500,
    image: "/img/beard-oil.jpg",
    w: 1024,
    h: 1536,
    kind: "oil",
    alt: "Black dropper bottle of D’s Cutz Beard Oil, 2 fluid ounces",
  },
];

export const oilIngredients = [
  "Sweet almond", "Tea tree", "Argan", "Jojoba", "Avocado", "Grape seed", "Olive", "Rice bran", "Sunflower",
];

export const MAX_QTY = 10;
export const caps = products.filter((p) => p.kind === "cap");
export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

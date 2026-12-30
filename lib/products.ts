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
  kind: "cap" | "oil" | "item";
  sizes?: readonly string[];
  color?: { label: string; hex: string };
};

const CAP_PRICE = 2500;
const CAP_SIZES = ["S/M", "L/XL"] as const;
const cap = (slug: string, label: string, hex: string, image: string): Product => ({
  slug, name: `D’s Cutz Cap, ${label}`, short: `Flex fit cap in ${label.toLowerCase()} with the shop logo on the front.`,
  price: CAP_PRICE, image, w: 1400, h: 933, kind: "cap", sizes: CAP_SIZES, color: { label, hex },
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
  {
    slug: "shave-cream", name: "D’s Cutz Shave Cream", short: "Non-foaming shave cream in a 4 oz jar.",
    price: 600, image: "/img/shave-cream.jpg", w: 280, h: 488, kind: "item",
    alt: "Black jar of D’s Cutz Shave Cream, 4 ounces",
  },
  {
    slug: "suavecito-pomade", name: "Suavecito Pomade", short: "Suavecito’s original pomade.",
    price: 1200, image: "/img/pomade.jpg", w: 450, h: 500, kind: "item",
    alt: "White jar of Suavecito Pomade with an orange and black label",
  },
  {
    slug: "face-mask", name: "D’s Cutz Face Mask, Black", short: "Black cloth face mask with the shop logo.",
    price: 1000, image: "/img/face-mask.jpg", w: 474, h: 500, kind: "item",
    alt: "Black cloth face mask with the D’s Cutz logo, next to a filter insert",
  },
];

export const oilIngredients = [
  "Sweet almond", "Tea tree", "Argan", "Jojoba", "Avocado", "Grape seed", "Olive", "Rice bran", "Sunflower",
];

export const MAX_QTY = 10;
export const caps = products.filter((p) => p.kind === "cap");
export const items = products.filter((p) => p.kind === "item");
export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

// A cart line is "slug", or "slug|size" for products that come in sizes.
export const lineKey = (slug: string, size?: string) => (size ? `${slug}|${size}` : slug);
export function findLine(key: string) {
  const [slug, size, extra] = key.split("|");
  const product = findProduct(slug);
  if (!product || extra !== undefined) return null;
  // Sized products need a real size; everything else must not have one.
  if (product.sizes ? !size || !product.sizes.includes(size) : size !== undefined) return null;
  return { key, product, size, label: size ? `${product.name}, size ${size}` : product.name };
}

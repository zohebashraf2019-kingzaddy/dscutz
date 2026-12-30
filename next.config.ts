import type { NextConfig } from "next";

const oldProducts = {
  "d-s-cutz-beard-oil-soon-will-be-available": "/beard-oil",
  "d-s-cutz-hats": "/cap-black",
  "straight-up-non-foaming-shave-cream": "/shave-cream",
  "suavecito-pomade": "/suavecito-pomade",
  "dscutz-facemask-black": "/face-mask",
};

const config: NextConfig = {
  // Old Shopify addresses, so existing links keep working once dscutz.com moves over.
  async redirects() {
    return [
      ...Object.entries(oldProducts).flatMap(([from, to]) =>
        ["/products/", "/collections/:c/products/"].map((base) => ({ source: base + from, destination: `/shop${to}`, permanent: true })),
      ),
      { source: "/collections/:path*", destination: "/shop", permanent: true },
      { source: "/products/:path*", destination: "/shop", permanent: true },
      { source: "/cart", destination: "/shop", permanent: false },
    ];
  },
};

export default config;

import type { NextConfig } from "next";

const config: NextConfig = {
  // Old Shopify addresses, so existing links keep working once dscutz.com moves over.
  async redirects() {
    return [
      { source: "/collections/:path*", destination: "/shop", permanent: true },
      { source: "/products/d-s-cutz-beard-oil-soon-will-be-available", destination: "/shop/beard-oil", permanent: true },
      { source: "/products/:path*", destination: "/shop", permanent: true },
      { source: "/cart", destination: "/shop", permanent: false },
    ];
  },
};

export default config;

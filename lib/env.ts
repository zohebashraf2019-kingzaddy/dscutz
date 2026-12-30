import "server-only";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const isLiveDomain = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
export const paymentsLive = () => Boolean(process.env.STRIPE_SECRET_KEY);
export const shippingCents = () => {
  const n = Number(process.env.SHIPPING_FLAT_RATE_CENTS);
  return process.env.SHIPPING_FLAT_RATE_CENTS && Number.isInteger(n) && n >= 0 ? n : null;
};

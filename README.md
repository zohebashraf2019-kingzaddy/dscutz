# D's Cutz Barbershop website

Built by Nexora Digital with Next.js, TypeScript, Tailwind CSS and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where to edit things

| What | File |
| --- | --- |
| Phone, hours, booking link, services, prices, barbers, reviews, gallery | `lib/site.ts` |
| All shop items, sizes and prices (in cents) | `lib/products.ts` |
| Photos, logo, video | `public/img`, `public/video` |
| Colors and fonts | `app/globals.css` |

## Deploy on Vercel

Import the repo and deploy. It works with no settings: checkout and the contact form run in
clearly labelled demo mode. Add the variables from `.env.example` in Vercel, then redeploy.

### Turn on real payments
1. In the client's Stripe account, copy the secret key into `STRIPE_SECRET_KEY` (try the `sk_test_` key first).
2. Orders are shop pickup only until `SHIPPING_FLAT_RATE_CENTS` is set (`600` = $6.00).
3. Sales tax: set up Stripe Tax in the dashboard, then set `STRIPE_AUTOMATIC_TAX=true`.
4. In Stripe, turn on "Successful payments" emails for the customer (receipt) and for the shop (order alert).

Orders, addresses and refunds are handled in the Stripe dashboard. The payment description says
PICKUP or ship, and lists the items.

### Contact form
Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (from a domain verified in Resend).

### Going live on dscutz.com
Set `NEXT_PUBLIC_SITE_URL=https://dscutz.com` only when the domain is connected. Until then the site
asks search engines not to index it. The current site runs on Shopify; its product and collection
links already redirect to the new shop. Copy existing DNS records (especially MX, SPF, DKIM, DMARC) first.

## Confirm with the owner before launch
- Walk-ins: Google says "walk-ins welcome", the project brief says appointment only
- Services, prices, hours and the short service descriptions
- "Best barbershop in Reno, 2018" wording
- Permission for the customer photos
- Real product photos, cap price, shipping price and return policy
- Portraits and bios for Derrick and Jace

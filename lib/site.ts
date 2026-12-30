// Everything about the shop lives here. Edit this file to update the website.

export const site = {
  name: "D’s Cutz Barbershop",
  founder: "Derrick Smith",
  street: "438 S Rock Blvd",
  city: "Sparks",
  state: "NV",
  zip: "89431",
  phone: "(775) 297-6886",
  phoneHref: "tel:+17752976886",
  booking: "https://booksy.com/en-us/94317_ds-cutz-barbershop_barber-shop_29331_sparks#ba_s=seo",
  tiktok: "https://www.tiktok.com/@_dscutz",
  googleMaps: "https://www.google.com/maps?cid=6705196334283348978",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=D%27s%20Cutz%2C%20438%20S%20Rock%20Blvd%2C%20Sparks%2C%20NV%2089431",
  mapEmbed: "https://www.google.com/maps?q=438+S+Rock+Blvd,+Sparks,+NV+89431&z=15&output=embed",
  // Change this one line once Derrick confirms his walk-in policy.
  bookingNote: "Book ahead on Booksy to lock in your chair.",
  tagline:
    "Haircuts, fades, beard work and shaves at 438 S Rock Blvd in Sparks. It’s so much more than a precise haircut.",
};

export const facts = [
  { value: "2018", label: "Opened that May by Derrick Smith" },
  { value: "5.0", label: "Average rating on Booksy" },
  { value: "900+", label: "Reviews left on Booksy" },
  { value: "Best in Reno", label: "Named best barbershop, 2018" },
];

// 0 = Sunday
export const hours = [
  { day: "Sunday", open: null, close: null },
  { day: "Monday", open: "06:30", close: "17:00" },
  { day: "Tuesday", open: "05:30", close: "17:00" },
  { day: "Wednesday", open: "05:30", close: "17:00" },
  { day: "Thursday", open: "05:30", close: "17:00" },
  { day: "Friday", open: "05:30", close: "17:00" },
  { day: "Saturday", open: "05:30", close: "15:30" },
] as const;

export function clock(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export type Service = { name: string; about: string; price: number; minutes: number };

export const services: { group: string; items: Service[] }[] = [
  {
    group: "Haircuts",
    items: [
      { name: "Regular haircut", about: "Clipper guard on the sides, trimmed and shaped on top.", price: 45, minutes: 30 },
      { name: "Bald fade or bald taper", about: "Blended down to the skin.", price: 50, minutes: 40 },
      { name: "Bald fade mohawk", about: "Skin-tight sides with the length left through the middle.", price: 65, minutes: 45 },
      { name: "High-top bald fade", about: "Height on top, squared up, faded to the skin.", price: 65, minutes: 60 },
      { name: "Afro bald taper", about: "Afro picked out and shaped, tapered at the edges.", price: 65, minutes: 60 },
    ],
  },
  {
    group: "Haircut and beard",
    items: [
      { name: "Bald fade and beard trim", about: "Skin fade blended into a shaped beard.", price: 90, minutes: 60 },
      { name: "Regular haircut and beard trim", about: "Everyday cut with the beard cleaned up to match.", price: 80, minutes: 45 },
      { name: "Shaved head and beard trim", about: "Head taken down smooth, beard lined up.", price: 75, minutes: 50 },
    ],
  },
  {
    group: "Beard and shave",
    items: [
      { name: "Beard trim and straight razor", about: "Shaped with clippers, edged with a straight razor.", price: 40, minutes: 35 },
      { name: "Shave", about: "A full shave in the chair.", price: 40, minutes: 45 },
      { name: "Hair wash", about: "Wash on its own, no cut.", price: 30, minutes: 40 },
    ],
  },
  {
    group: "Kids, 5 and up",
    items: [
      { name: "Kids’ bald fade", about: "The same fade, sized down.", price: 45, minutes: 40 },
      { name: "Kids’ regular haircut", about: "Clipper guard on the sides, trimmed on top.", price: 40, minutes: 35 },
    ],
  },
  {
    group: "After hours",
    items: [
      { name: "After-hours haircut", about: "Outside normal hours, when there’s room. Text the shop to arrange it.", price: 120, minutes: 60 },
    ],
  },
];

export const signature: Service = {
  name: "Haircut, beard trim, hot towel and head massage",
  about: "The full hour. Your cut and beard done together, then a hot towel and a head massage before you get up.",
  price: 105,
  minutes: 60,
};

export const barbers = [
  {
    name: "Derrick Smith",
    role: "Founder and barber",
    bio: "Derrick turned a lifelong passion for barbering into his own shop in May 2018, and he’s still behind the chair.",
    booking: site.booking,
  },
  {
    name: "Jace",
    role: "Barber",
    bio: "Jace cuts alongside Derrick. Pick his name when you choose a time on Booksy.",
    booking: site.booking,
  },
];

// Real Google reviews, quoted as written.
export const reviews = [
  { quote: "Clean professional barber shop family friendly best fade in town if you ask me.", author: "Josh Wilkins" },
  { quote: "Great service, cool atmosphere, and the barbers have skill!", author: "N Spades" },
  { quote: "This place makes you feel at home.", author: "Luis Acuna" },
];

export const gallery = [
  { src: "/img/cut-curls.jpg", alt: "Curly top with a sharp line-up and faded sides, in front of the D’s Cutz wall mural", caption: "Curls, line-up and fade" },
  { src: "/img/cut-waves.jpg", alt: "Side profile of brushed waves with a crisp temple line", caption: "Waves and temple line" },
  { src: "/img/cut-sidepart.jpg", alt: "Combed-over top with a skin fade and a trimmed mustache", caption: "Comb-over, skin fade, mustache" },
  { src: "/img/cut-locs.jpg", alt: "Short locs with a straight front line-up", caption: "Locs and line-up" },
  { src: "/img/interior.jpg", alt: "Waiting area at D’s Cutz with the logo mural bursting through a grey wall", caption: "The front of the shop" },
];

export const nav = [
  ["Services", "/#services"],
  ["Our story", "/#story"],
  ["Barbers", "/#barbers"],
  ["Gallery", "/#gallery"],
  ["Reviews", "/#reviews"],
  ["Shop", "/shop"],
  ["Contact", "/#contact"],
] as const;

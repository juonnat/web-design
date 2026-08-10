export const BUSINESS = {
  name: "Paradise Kafe",
  tagline: "A calm retreat in the heart of Bethlehem",
  address: {
    street: "552 N New St",
    city: "Bethlehem",
    state: "PA",
    zip: "18018",
  },
  phone: {
    display: "(610) 419-0578",
    href: "tel:+16104190578",
  },
  rating: 4.8,
  reviewCount: 160,
  hours: [
    { days: "Monday", open: "8:00 AM", close: "5:00 PM" },
    { days: "Tuesday", open: "8:00 AM", close: "5:00 PM" },
    { days: "Wednesday", open: "8:00 AM", close: "5:00 PM" },
    { days: "Thursday", open: "8:00 AM", close: "5:00 PM" },
    { days: "Friday", open: "8:00 AM", close: "8:00 PM" },
    { days: "Saturday", open: "9:00 AM", close: "5:00 PM" },
    { days: "Sunday", open: "9:00 AM", close: "5:00 PM" },
  ],
  hoursShort: "Mon–Thu 8AM–5PM · Fri 8AM–8PM · Sat–Sun 9AM–5PM",
  owners: [
    {
      name: "Mohamed “Mo” Abdelaziz",
      heritage: "Egyptian",
    },
    {
      name: "Wajahat “Waj” Siddique",
      heritage: "Pakistani",
    },
  ],
  founded: "September 2025",
  instagramHandle: "@paradisekafee",
  instagramUrl: "https://instagram.com/paradisekafee",
} as const;

export const FULL_ADDRESS = `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.state} ${BUSINESS.address.zip}`;

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&output=embed`;

export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(FULL_ADDRESS)}`;

export type MenuItem = {
  name: string;
  description: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  description: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "coffee-espresso",
    name: "Coffee & Espresso",
    description: "The classics, made the way you'd expect from people who care about the pour.",
    items: [
      { name: "Drip Coffee", description: "Fresh-brewed, always on." },
      { name: "Espresso", description: "Single or double, pulled to order." },
      { name: "Cappuccino", description: "Espresso, steamed milk, deep foam." },
      { name: "Latte", description: "Espresso and steamed milk, your choice of flavor." },
      { name: "Cortado", description: "Equal parts espresso and warm milk." },
      { name: "Americano", description: "Espresso lengthened with hot water." },
    ],
  },
  {
    id: "arabic-tea",
    name: "Arabic Coffee & Tea",
    description: "Brewed tableside in hot sand — the ritual is part of the drink.",
    items: [
      {
        name: "Arabic Coffee",
        description: "Brewed tableside in a traditional hot sand setup, finished with cardamom.",
      },
      { name: "Karak Tea", description: "Strong, spiced, milky tea in the South Asian tradition." },
    ],
  },
  {
    id: "matcha",
    name: "Specialty Matcha",
    description: "House-blended matcha, whisked fresh, in flavors you won't find at the chains.",
    items: [
      { name: "Mango Matcha", description: "Ceremonial-grade matcha with fresh mango." },
      { name: "Strawberry Matcha", description: "Matcha layered over strawberry." },
      {
        name: "Pistachio-Chocolate Matcha",
        description: "Matcha with pistachio and chocolate — Paradise's signature flavor pairing.",
      },
    ],
  },
  {
    id: "bites",
    name: "Bites & Pastries",
    description: "Something to go with the drink — sweet, savory, or somewhere in between.",
    items: [
      { name: "Baklava", description: "Layered, syrup-soaked, flaky." },
      { name: "Dubai Croissant", description: "Chocolate-pistachio croissant, the viral favorite done in-house." },
      { name: "Blueberry Muffin", description: "Baked fresh, classic and simple." },
      { name: "Breakfast Sandwich", description: "A real breakfast, not an afterthought." },
    ],
  },
];

export const MENU_HIGHLIGHTS = [
  MENU_CATEGORIES[1].items[0], // Arabic Coffee
  MENU_CATEGORIES[2].items[2], // Pistachio-Chocolate Matcha
  MENU_CATEGORIES[3].items[1], // Dubai Croissant
  MENU_CATEGORIES[1].items[1], // Karak Tea
  MENU_CATEGORIES[3].items[0], // Baklava
  MENU_CATEGORIES[2].items[0], // Mango Matcha
];

export type ReviewQuote = {
  quote: string;
  attribution: string;
};

/**
 * Paraphrased from real review themes (matcha quality, cozy study
 * atmosphere, friendly owners, unique flavors) — not verbatim quotes, since
 * we don't have permission to reproduce actual reviewer text or names.
 */
export const REVIEW_QUOTES: ReviewQuote[] = [
  {
    quote:
      "The pistachio-chocolate matcha is unlike anything else in the Lehigh Valley. This place actually has its own flavor.",
    attribution: "Google Review",
  },
  {
    quote:
      "I came for coffee and stayed for three hours to study. Nobody rushed me out — the plants and the quiet made it easy to focus.",
    attribution: "Google Review",
  },
  {
    quote: "Mo and Waj remember your order and ask how your week is going. It feels like a neighborhood spot already.",
    attribution: "Google Review",
  },
  {
    quote: "Watching the Arabic coffee get brewed tableside in the hot sand was half the reason I came back with friends.",
    attribution: "Google Review",
  },
];

export type StoryBeat = {
  title: string;
  description: string;
};

export const WHY_PARADISE: StoryBeat[] = [
  {
    title: "Two Cultures, One Cup",
    description:
      "Egyptian and Pakistani coffee traditions meet on the same menu — Arabic coffee brewed in hot sand alongside karak tea, matcha, and classic espresso.",
  },
  {
    title: "Built to Slow Down In",
    description:
      "Greenery draped from the ceiling, a live-edge wood counter, and lounge seating for about 20 — designed for lingering, not rushing.",
  },
  {
    title: "A Place to Actually Work",
    description:
      "Free WiFi and laptop-friendly seating mean it doubles as a study spot and a hangout, not just a coffee stop.",
  },
];

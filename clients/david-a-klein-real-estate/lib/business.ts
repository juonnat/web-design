export const BUSINESS = {
  name: "David A. Klein Real Estate, Ltd.",
  shortName: "David A. Klein Real Estate",
  address: {
    street: "3400 Bath Pike #208",
    line2: "Park Plaza Professional Center, Floor 1",
    city: "Bethlehem",
    state: "PA",
    zip: "18017",
  },
  phone: {
    display: "(610) 820-9888",
    href: "tel:+16108209888",
  },
  rating: 4.4,
  reviewCount: 48,
  // Confirmed from listing: "Open · Closes 5 PM." Opening time and weekend
  // hours were not confirmed — verify before publishing to the client.
  hours: [
    { days: "Monday", open: "9:00 AM", close: "5:00 PM" },
    { days: "Tuesday", open: "9:00 AM", close: "5:00 PM" },
    { days: "Wednesday", open: "9:00 AM", close: "5:00 PM" },
    { days: "Thursday", open: "9:00 AM", close: "5:00 PM" },
    { days: "Friday", open: "9:00 AM", close: "5:00 PM" },
    { days: "Saturday", open: null, close: null },
    { days: "Sunday", open: null, close: null },
  ],
  hoursShort: "Mon–Fri, 9:00 AM–5:00 PM",
  hoursNote: "Weekend showings available by appointment.",
} as const;

export const FULL_ADDRESS = `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.state} ${BUSINESS.address.zip}`;

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&output=embed`;

export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(FULL_ADDRESS)}`;

export type Specialty = {
  id: string;
  name: string;
  description: string;
};

export const SPECIALTIES: Specialty[] = [
  {
    id: "buying",
    name: "Home Buying",
    description:
      "One-on-one guidance from the first showing to closing day, with a team that explains every step in plain language.",
  },
  {
    id: "first-time",
    name: "First-Time Homebuyers",
    description:
      "Patient, honest advice for buyers navigating financing, inspections, and offers for the very first time.",
  },
  {
    id: "listing",
    name: "Listing & Selling",
    description:
      "Pricing, staging, and marketing strategy from listing realtors who know what moves homes in the Lehigh Valley.",
  },
  {
    id: "townhomes",
    name: "Townhomes & Condos",
    description:
      "Deep familiarity with the area's townhome-style communities and condo associations, inside and out.",
  },
] as const;

export type TrustBlock = {
  title: string;
  description: string;
};

export const TRUST_BLOCKS: TrustBlock[] = [
  {
    title: "A Team That Works for You",
    description:
      "Hard-working, loyal, and honest — the kind of agents clients recommend to their own family.",
  },
  {
    title: "Local, Independent Brokerage",
    description:
      "Based in Bethlehem's Park Plaza Professional Center, not a national franchise — decisions get made by people who know this market.",
  },
  {
    title: "Patient With First-Timers",
    description:
      "No jargon, no rushing. Buyers new to the process get the same care as a fifth-time seller.",
  },
  {
    title: "Safe, Well-Vetted Properties",
    description:
      "Clients consistently point to feeling confident and secure in the homes we help them find.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  note?: string;
};

// Only Dave Klein and Betty are attested (broker/owner from the business
// name; Betty named directly in a client review as a listing agent).
// Titles/bios beyond that are not confirmed — verify before publishing.
export const TEAM: TeamMember[] = [
  {
    name: "David Klein",
    role: "Broker / Owner",
    initials: "DK",
    note: "Leads the firm and its team of agents across the Lehigh Valley.",
  },
  {
    name: "Betty",
    role: "Listing Realtor",
    initials: "B",
    note: "A favorite with first-time buyers for her patience and follow-through.",
  },
];

export type ReviewQuote = {
  quote: string;
  attribution: string;
};

// Paraphrased from real review themes on the firm's Google listing — not
// verbatim reproductions, since we don't have permission to republish
// exact reviewer text. Attribution stays generic for the same reason.
export const REVIEW_QUOTES: ReviewQuote[] = [
  {
    quote:
      "Dave's team is hard-working, loyal, honest, and just outstanding to deal with from start to finish.",
    attribution: "Google Review",
  },
  {
    quote:
      "We were first-time home buyers and Betty was such a pleasure to work with — patient with every question we had.",
    attribution: "Google Review",
  },
];

export type Neighborhood = {
  name: string;
  description: string;
};

export const NEIGHBORHOODS: Neighborhood[] = [
  { name: "Bethlehem", description: "Historic streets and steady, established demand." },
  { name: "Allentown", description: "Lehigh Valley's largest market, from starter homes to estates." },
  { name: "Easton", description: "Riverside character with some of the area's best value." },
  { name: "Nazareth & Northampton County", description: "Quieter townships within easy reach of Route 22." },
];

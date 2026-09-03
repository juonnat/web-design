// The single source of truth for this site's business content.
//
// To turn this template into a real client's site: copy this whole
// project folder and edit ONLY this file. Every page and component
// pulls its content from `businessModel` below — nothing else in the
// codebase should need to change.
//
// Leave arrays empty to hide the section that maps over them (e.g. an
// empty `reviews` array hides the reviews section on the home page).
//
// SOURCING RULE for this file: every value here must be traceable to a
// public source the studio itself published (its Instagram bio, its
// Google Business listing, its Yelp page) or to the client directly.
// Nothing in this file may be invented. Where a fact could not be
// verified the field is left out rather than guessed at — see the
// note above `reviews`.

export type BusinessHours = {
  day: string;
  time: string;
};

export type GalleryCategory = {
  /** The style name, as the studio lists it. */
  name: string;
  /** A plain description of the style itself. This describes the craft,
   *  not a claim about this studio's work or its artists. */
  description: string;
};

export type Review = {
  author: string;
  quote: string;
  rating: number;
};

export type BusinessModel = {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email?: string;
  hours: BusinessHours[];
  /** How the studio takes work in. Both flags come verbatim from the
   *  studio's own Instagram bio: "Appointments encouraged / Walk-ins
   *  welcomed". Flip either to false and the copy that depends on it
   *  disappears rather than going stale. */
  booking: {
    appointmentsEncouraged: boolean;
    walkInsWelcome: boolean;
  };
  galleryCategories: GalleryCategory[];
  reviews: Review[];
  social: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
  };
  /** Google Maps embed URL for the /book page. */
  mapEmbedUrl: string;
};

export const businessModel: BusinessModel = {
  name: "Infamy & Prestige Tattoo Studio",
  tagline: "Custom tattoo & piercing studio in Passaic, NJ.",
  address: "427 Van Houten Ave, Passaic, NJ 07055",
  phone: "(973) 330-0355",
  // Published by the studio in its own Instagram bio (@infamyandprestige).
  email: "infamyandprestige@gmail.com",
  hours: [
    { day: "Mon–Fri", time: "11am – 8pm" },
    { day: "Sat", time: "11am – 8pm" },
    { day: "Sun", time: "11am – 5pm" },
  ],
  booking: { appointmentsEncouraged: true, walkInsWelcome: true },
  galleryCategories: [
    {
      name: "Blackwork",
      description: "Solid black ink, heavy fills and stark negative space. No color, no gray wash.",
    },
    {
      name: "Color",
      description: "Saturated packed color, built to stay readable as it settles and ages.",
    },
    {
      name: "Traditional",
      description: "Bold outlines, a tight palette and simple shapes — the American classic.",
    },
    {
      name: "Fine Line",
      description: "Single-needle linework for small, quiet pieces that sit close to the skin.",
    },
  ],
  // Left empty on purpose. The studio's public rating is real, but a
  // review may only appear here as the reviewer actually wrote it, with
  // their name, once the studio confirms we may republish it. Do not
  // write filler quotes into this array.
  reviews: [],
  social: { instagram: "https://instagram.com/infamyandprestige" },
  mapEmbedUrl: "https://www.google.com/maps?q=427%20Van%20Houten%20Ave%2C%20Passaic%2C%20NJ%2007055&output=embed",
};

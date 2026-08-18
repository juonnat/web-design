// The single source of truth for this site's business content.
//
// To turn this template into a real client's site: copy this whole
// project folder and edit ONLY this file. Every page and component
// pulls its content from `businessModel` below — nothing else in the
// codebase should need to change.
//
// Leave arrays empty to hide the section that maps over them (e.g. an
// empty `reviews` array hides the reviews section on the home page).

export type BusinessHours = {
  day: string;
  time: string;
};

export type Artist = {
  name: string;
  specialty: string;
  /** Optional short bio for the artist's card. */
  bio?: string;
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
  trustBadges: string[];
  owner: {
    name: string;
    bio: string;
  };
  artists: Artist[];
  galleryCategories: string[];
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
  name: "[SHOP NAME]",
  tagline: "[ONE-LINE POSITIONING]",
  address: "[STREET, CITY, STATE ZIP]",
  phone: "[PHONE NUMBER]",
  email: "[EMAIL ADDRESS]",
  hours: [
    { day: "[DAYS]", time: "[TIME RANGE]" },
    { day: "[DAYS]", time: "[TIME RANGE]" },
  ],
  trustBadges: ["[e.g. 90+ Reviews]", "[e.g. 20 Years Experience]", "[e.g. Licensed & Insured]"],
  owner: {
    name: "[OWNER NAME]",
    bio: "[OWNER BIO — background, years in the craft, specialty]",
  },
  artists: [
    { name: "[ARTIST NAME]", specialty: "[SPECIALTY]", bio: "[SHORT ARTIST BIO]" },
    { name: "[ARTIST NAME]", specialty: "[SPECIALTY]", bio: "[SHORT ARTIST BIO]" },
  ],
  galleryCategories: ["[CATEGORY 1]", "[CATEGORY 2]", "[CATEGORY 3]"],
  reviews: [],
  social: {
    facebook: "[URL]",
    instagram: "[URL]",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=%5BSTREET%2C+CITY%2C+STATE+ZIP%5D&output=embed",
};

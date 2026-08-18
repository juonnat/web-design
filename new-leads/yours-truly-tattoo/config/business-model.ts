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
  name: "Yours Truly Tattoo, LLC",
  tagline: "Custom tattoo & piercing studio in Hagerstown, MD.",
  address: "13338 Pennsylvania Ave, Hagerstown, MD 21742",
  phone: "(240) 347-4881",
  email: undefined,
  hours: [
    { day: "Mon–Sat", time: "12pm – 8pm" },
    { day: "Sun", time: "Closed" },
  ],
  trustBadges: [],
  owner: { name: "", bio: "" },
  artists: [],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    facebook: "https://www.facebook.com/yourstrulytattoo/",
    instagram: "https://www.instagram.com/yourstrulytattoo/",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=13338%20Pennsylvania%20Ave%2C%20Hagerstown%2C%20MD%2021742&output=embed",
};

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
  name: "Rewind Tattoo Co",
  tagline: "Custom tattoo & piercing studio in Glen Burnie, MD.",
  address: "7310 Ritchie Hwy, Suite 242, Glen Burnie, MD 21061",
  phone: "(443) 251-9866",
  email: undefined,
  hours: [{ day: "Hours", time: "Call to confirm" }],
  trustBadges: [],
  owner: { name: "Mike Corn", bio: "Owner at Rewind Tattoo Co." },
  artists: [{ name: "Mike Corn", specialty: "Owner" }],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    instagram: "https://instagram.com/rewindtattooco",
    facebook: "https://www.facebook.com/p/Rewind-Tattoo-Co-61576217405700/",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=7310%20Ritchie%20Hwy%2C%20Suite%20242%2C%20Glen%20Burnie%2C%20MD%2021061&output=embed",
};

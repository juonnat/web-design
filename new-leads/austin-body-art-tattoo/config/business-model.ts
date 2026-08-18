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
  name: "Austin Body Art Tattoo",
  tagline: "Custom tattoo & piercing studio in Lynchburg, VA.",
  address: "2415 Wards Rd, Lynchburg, VA 24502",
  phone: "(434) 215-3987",
  email: undefined,
  hours: [{ day: "Daily", time: "12pm – 7pm" }],
  trustBadges: [],
  owner: {
    name: "Nicholas Ryan Austin",
    bio: "Owner at Austin Body Art Tattoo.",
  },
  artists: [
    { name: "Nicholas Ryan Austin", specialty: "Owner" },
  ],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: { instagram: "https://instagram.com/austinbodyarttattoo/" },
  mapEmbedUrl: "https://www.google.com/maps?q=2415%20Wards%20Rd%2C%20Lynchburg%2C%20VA%2024502&output=embed",
};

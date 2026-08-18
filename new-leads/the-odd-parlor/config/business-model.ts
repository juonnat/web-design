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
  name: "The Odd Parlor",
  tagline: "Custom tattoo & piercing studio in Steelton, PA.",
  address: "379 S Front St, Steelton, PA 17113",
  phone: "(717) 612-8791",
  email: undefined,
  hours: [
    { day: "Mon", time: "Closed" },
    { day: "Tue–Sat", time: "1pm – 7pm" },
    { day: "Sun", time: "1pm – 5pm" },
  ],
  trustBadges: [],
  owner: { name: "", bio: "" },
  artists: [],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    instagram: "https://instagram.com/the.odd.parlor",
    facebook: "https://facebook.com/theoddparlor",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=379%20S%20Front%20St%2C%20Steelton%2C%20PA%2017113&output=embed",
};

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
  name: "Captain Morgan's Tattooz",
  tagline: "Custom tattoo & piercing studio in Lewiston, ME.",
  address: "805 Main St, Lewiston, ME 04240",
  phone: "(207) 777-7735",
  email: undefined,
  hours: [
    { day: "Mon–Tue", time: "Closed" },
    { day: "Wed–Sat", time: "10am – 7pm" },
    { day: "Sun", time: "Closed" },
  ],
  trustBadges: [],
  owner: {
    name: "\"Captain Morgan\"",
    bio: "Owner at Captain Morgan's Tattooz, with 40 years of experience.",
  },
  artists: [
    { name: "\"Captain Morgan\"", specialty: "Owner" },
  ],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    facebook: "https://www.facebook.com/p/Captain-Morgans-Tattooz-100049946179210/",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=805+Main+St%2C+Lewiston%2C+ME+04240&output=embed",
};

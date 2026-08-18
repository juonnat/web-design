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
  name: "K Nos Looking Glass Ink Tattoo",
  tagline: "Custom tattoo & piercing studio in Martinsville, VA.",
  address: "6669 Al Philpott Hwy, Martinsville, VA 24112",
  phone: "(276) 638-7099",
  email: undefined,
  hours: [
    { day: "Mon–Tue", time: "2pm – 6pm" },
    { day: "Wed", time: "Closed" },
    { day: "Thu–Sat", time: "2pm – 6pm" },
    { day: "Sun", time: "Closed" },
  ],
  trustBadges: [],
  owner: {
    name: "",
    bio: "",
  },
  artists: [],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: { facebook: "https://www.facebook.com/LookingGlassINK/" },
  mapEmbedUrl: "https://www.google.com/maps?q=6669%20Al%20Philpott%20Hwy%2C%20Martinsville%2C%20VA%2024112&output=embed",
};

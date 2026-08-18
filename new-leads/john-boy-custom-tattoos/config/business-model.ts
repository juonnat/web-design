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
  name: "John-Boy Custom Tattoos",
  tagline: "Custom tattoo & piercing studio in New Castle, PA.",
  address: "413 N Jefferson St, New Castle, PA 16101",
  phone: "(724) 510-7553",
  email: undefined,
  hours: [
    { day: "Mon", time: "12pm – 6pm" },
    { day: "Tue–Wed", time: "Closed" },
    { day: "Thu–Sun", time: "12pm – 6pm" },
  ],
  trustBadges: [],
  owner: { name: "John Mattie", bio: "Owner at John-Boy Custom Tattoos." },
  artists: [{ name: "John Mattie", specialty: "Owner" }],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: { facebook: "https://facebook.com/JohnboyCustomTattooing/" },
  mapEmbedUrl: "https://www.google.com/maps?q=413%20N%20Jefferson%20St%2C%20New%20Castle%2C%20PA%2016101&output=embed",
};

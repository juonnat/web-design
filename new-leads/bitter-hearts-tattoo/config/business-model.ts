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
  name: "Bitter Hearts Tattoo",
  tagline: "Custom tattoo & piercing studio in Youngstown, OH.",
  address: "2209 Mahoning Ave, Youngstown, OH 44509",
  phone: "(234) 855-0892",
  email: undefined,
  hours: [
    { day: "Mon", time: "Closed" },
    { day: "Tue–Thu", time: "12pm – 8pm" },
    { day: "Fri–Sat", time: "12pm – 10pm" },
    { day: "Sun", time: "12pm – 6pm" },
  ],
  trustBadges: [],
  owner: { name: "Ian Simon", bio: "Owner at Bitter Hearts Tattoo." },
  artists: [{ name: "Ian Simon", specialty: "Owner" }],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    facebook: "https://www.facebook.com/bitterheartstattoos/",
    instagram: "https://www.instagram.com/bitterheartstattoo/",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=2209+Mahoning+Ave%2C+Youngstown%2C+OH+44509&output=embed",
};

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
  name: "Infamy & Prestige Tattoo Studio",
  tagline: "Custom tattoo & piercing studio in Passaic, NJ.",
  address: "427 Van Houten Ave, Passaic, NJ 07055",
  phone: "(973) 330-0355",
  email: undefined,
  hours: [
    { day: "Mon–Fri", time: "11am – 8pm" },
    { day: "Sat", time: "11am – 8pm" },
    { day: "Sun", time: "11am – 5pm" },
  ],
  trustBadges: [],
  owner: { name: "", bio: "" },
  artists: [],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: { instagram: "https://instagram.com/infamyandprestige" },
  mapEmbedUrl: "https://www.google.com/maps?q=427%20Van%20Houten%20Ave%2C%20Passaic%2C%20NJ%2007055&output=embed",
};

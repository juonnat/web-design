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
  name: "Bourntattoo's",
  tagline: "Custom tattoo & piercing studio in Rutland, VT.",
  address: "97 State St, Rutland, VT 05701",
  phone: "(802) 779-1261",
  email: undefined,
  hours: [
    { day: "Mon–Thu", time: "10am – 8pm" },
    { day: "Fri", time: "10am – 9pm" },
    { day: "Sat", time: "11am – 9pm" },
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
  social: {
    facebook: "https://www.facebook.com/p/BournTattoos-100063462281648/",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=97+State+St%2C+Rutland%2C+VT+05701&output=embed",
};

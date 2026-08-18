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
  name: "Beautiful Sin Tattoos & Body Piercing",
  tagline: "Custom tattoo & piercing studio in Lancaster, PA.",
  address: "245 N Queen St, Lancaster, PA 17603",
  phone: "(717) 371-6422",
  email: undefined,
  hours: [
    { day: "Sun", time: "10am – 5pm" },
    { day: "Mon–Thu", time: "10am – 7pm" },
    { day: "Fri–Sat", time: "10am – 8pm" },
  ],
  trustBadges: [],
  owner: { name: "", bio: "" },
  artists: [],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    facebook: "https://facebook.com/BeautifulSinTattoos",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=245%20N%20Queen%20St%2C%20Lancaster%2C%20PA%2017603&output=embed",
};

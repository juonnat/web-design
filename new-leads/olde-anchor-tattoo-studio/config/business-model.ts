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
  name: "Olde Anchor Tattoo Studio",
  tagline: "Custom tattoo & piercing studio in Oswego, NY.",
  address: "171 West 1st St, Oswego, NY 13126",
  phone: "(315) 312-0284",
  email: undefined,
  hours: [
    { day: "Mon", time: "10am – 4pm" },
    { day: "Tue–Sat", time: "10am – 6pm" },
    { day: "Sun", time: "Closed" },
  ],
  trustBadges: [],
  owner: { name: "Nic T.", bio: "Owner at Olde Anchor Tattoo Studio." },
  artists: [{ name: "Nic T.", specialty: "Owner" }],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    instagram: "https://www.instagram.com/oldeanchortattoony/",
    facebook: "https://www.facebook.com/oldeanchortattoostudio/",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=171+West+1st+St%2C+Oswego%2C+NY+13126&output=embed",
};

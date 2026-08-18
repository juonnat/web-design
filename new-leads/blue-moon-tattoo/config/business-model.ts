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
  name: "Blue Moon Tattoo & Body Piercing",
  tagline: "Custom tattoo & piercing studio in Danville, VA.",
  address: "401 Bridge St Ste.200, Danville, VA 24541",
  phone: "(434) 822-8686",
  email: undefined,
  hours: [
    { day: "Mon, Wed, Sun", time: "Closed" },
    { day: "Tue, Thu, Fri", time: "12pm – 7pm" },
    { day: "Sat", time: "10am – 5pm" },
  ],
  trustBadges: [],
  owner: {
    name: "",
    bio: "",
  },
  artists: [],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: { facebook: "https://www.facebook.com/bluemoontattoo/" },
  mapEmbedUrl: "https://www.google.com/maps?q=401%20Bridge%20St%20Ste.200%2C%20Danville%2C%20VA%2024541&output=embed",
};

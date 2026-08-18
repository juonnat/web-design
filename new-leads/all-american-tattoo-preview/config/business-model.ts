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

// PILOT MOCKUP — real public info for All American Tattoo Co. (York, PA),
// pulled from their public Facebook page for template-review purposes only.
// Not yet confirmed with the owner; do not deploy live without their sign-off.
export const businessModel: BusinessModel = {
  name: "All American Tattoo Co.",
  tagline: "Custom tattoo & piercing studio on East Market Street.",
  address: "3755 East Market St., York, PA",
  phone: "(717) 747-1890",
  email: undefined,
  // Not confirmed via research — call to verify before publishing.
  hours: [{ day: "Hours", time: "Call to confirm" }],
  trustBadges: ["3,100+ Facebook Followers", "100% Recommend", "Walk-Ins Welcome"],
  owner: {
    name: "Mike Bortner",
    bio: "Owner and lead artist at All American Tattoo Co., running a relaxed, walk-in-friendly shop on East Market Street.",
  },
  artists: [
    { name: "Mike Bortner", specialty: "Owner / Custom Work" },
    { name: "Jorge", specialty: "Multiple Styles" },
    { name: "Brent Coleman", specialty: "Dead Inside Ink" },
  ],
  galleryCategories: ["Blackwork", "Color", "Traditional", "Fine Line"],
  reviews: [],
  social: {
    facebook: "https://www.facebook.com/allamericantattooco/",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=3755+East+Market+St%2C+York%2C+PA&output=embed",
};

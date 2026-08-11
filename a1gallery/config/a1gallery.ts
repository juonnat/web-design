// Single source of truth for A1 Gallery's shared business info — the bits
// that appear on every page (nav, footer, mobile CTA bar, contact details).
// Page-specific copy (headings, testimonials, section body text) lives
// directly in each app/**/page.tsx file since it's bespoke, verbatim client
// content rather than generic template fill-in.

export const business = {
  name: "A1 Gallery",
  tagline: "Allentown's private tattoo studio.",
  address: "1101 Hamilton St, Allentown, PA 18101",
  phone: "(484) 460-6931",
  phoneHref: "+14844606931",
  contactEmail: "titotat2brooklyn@gmail.com",
  instagramUrl: "https://instagram.com/a1gallerytattoostudio",
  instagramHandle: "@a1gallerytattoostudio",
  rating: "5.0",
  hoursNote: "Open daily. Evening hours available.",
  mapEmbedUrl:
    "https://www.google.com/maps?q=1101+Hamilton+St,+Allentown,+PA+18101&output=embed",
  owner: {
    name: "tbrookz",
    instagramHandle: "@tbrookz",
    specialty: "Black & Grey Realism, Custom Lettering",
  },
  secondArtist: {
    name: "Jay",
    instagramHandle: "@hsk_jay",
    specialty: "Neo-Traditional, Fine Line, Illustrative",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

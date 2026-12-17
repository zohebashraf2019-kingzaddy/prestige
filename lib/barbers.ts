/**
 * Barber profiles. Each barber gets a page at /barbers/<slug>.
 *
 * - Portraits and portfolio frames are real Prestige content (team photo shoot + studio reels).
 * - `bio`, `specialties` and `likes` are intentionally empty until each barber supplies them.
 *   When filled in, they appear automatically on the profile page.
 * - `bookingUrl`: individual SQUIRE links aren't available yet, so all use the studio page.
 * - CONFIRM: Aron = @king_kutzzz and Jaime = @pablurrs were matched from the list order supplied.
 */

import { site } from "./site";

export type PortfolioItem = { src: string; alt: string; w: number; h: number };

export type Barber = {
  slug: string;
  name: string;
  displayName: string;
  role: string;
  photo: string;
  photoAlt: string;
  instagram?: { handle: string; url: string };
  bookingUrl: string;
  bio?: string;
  specialties?: string[];
  likes?: string[];
  portfolio: PortfolioItem[];
};

export const barbers: Barber[] = [
  {
    slug: "mikey",
    name: "Mikey",
    displayName: "Cutz Mikey",
    role: "Barber",
    photo: "/images/team/mikey.webp",
    photoAlt: "Mikey, barber at Prestige Hair Studio in Reno, in front of the Prestige logo wall",
    instagram: { handle: "@cutz.mikey", url: "https://www.instagram.com/cutz.mikey/" },
    bookingUrl: site.links.booking,
    portfolio: [
      { src: "/images/gallery/mikey-beard-shape.webp", alt: "Mikey shaping a full beard at Prestige Hair Studio", w: 720, h: 900 },
      { src: "/images/gallery/mikey-beard-detail.webp", alt: "Mikey detailing a beard and haircut", w: 720, h: 900 },
    ],
  },
  {
    slug: "aron",
    name: "Aron M.",
    displayName: "Aron",
    role: "Barber",
    photo: "/images/team/aron.webp",
    photoAlt: "Aron, barber at Prestige Hair Studio in Reno, arms crossed in front of the logo wall",
    instagram: { handle: "@king_kutzzz", url: "https://www.instagram.com/king_kutzzz/" },
    bookingUrl: site.links.booking,
    portfolio: [
      { src: "/images/gallery/aron-curls.webp", alt: "Aron cutting a curly haircut at Prestige Hair Studio", w: 720, h: 900 },
      { src: "/images/gallery/aron-burst-detail.webp", alt: "Clipper detail on a curly fade", w: 720, h: 900 },
    ],
  },
  {
    slug: "daniel",
    name: "Daniel V.",
    displayName: "Daniel Vega",
    role: "Barber",
    photo: "/images/team/daniel.webp",
    photoAlt: "Daniel Vega, barber at Prestige Hair Studio in Reno, smiling in front of the logo wall",
    instagram: { handle: "@vegaa_indacut", url: "https://www.instagram.com/vegaa_indacut/" },
    bookingUrl: site.links.booking,
    portfolio: [
      { src: "/images/gallery/daniel-classic-cut.webp", alt: "Daniel styling a classic cut with a mustache", w: 720, h: 900 },
      { src: "/images/gallery/daniel-texture.webp", alt: "Daniel refining a textured classic cut", w: 720, h: 900 },
    ],
  },
  {
    slug: "jaime",
    name: "Jaime M.",
    displayName: "Jaime",
    role: "Barber",
    photo: "/images/team/jaime.webp",
    photoAlt: "Jaime, barber at Prestige Hair Studio in Reno, in front of the logo wall",
    instagram: { handle: "@pablurrs", url: "https://www.instagram.com/pablurrs/" },
    bookingUrl: site.links.booking,
    portfolio: [
      { src: "/images/gallery/jaime-taper.webp", alt: "Jaime lining up a taper and beard", w: 720, h: 900 },
      { src: "/images/gallery/jaime-beard-fade.webp", alt: "Jaime finishing a skin fade with beard", w: 720, h: 900 },
    ],
  },
];

export const getBarber = (slug: string) => barbers.find((b) => b.slug === slug);

/**
 * Gallery, reels and community media. All images are real Prestige Hair Studio content
 * (photos and frames from the studio's own reels). Add new work by dropping a file into
 * /public/images/gallery and adding a line below.
 */

export type GalleryCategory = "fades" | "classic" | "modern" | "beard" | "studio" | "community";

export const galleryFilters: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All Looks" },
  { id: "fades", label: "Fades" },
  { id: "classic", label: "Classic Cuts" },
  { id: "modern", label: "Modern Styles" },
  { id: "beard", label: "Beard Grooming" },
  { id: "studio", label: "Studio" },
  { id: "community", label: "Community" },
];

export type GalleryItem = {
  src: string;
  alt: string;
  w: number;
  h: number;
  category: GalleryCategory[];
  caption: string;
};

export const gallery: GalleryItem[] = [
  { src: "/images/gallery/textured-taper.webp", alt: "Textured flow haircut with a low taper", w: 950, h: 1166, category: ["modern", "fades"], caption: "Textured flow · low taper" },
  { src: "/images/gallery/jaime-beard-fade.webp", alt: "Skin fade with a sculpted beard", w: 720, h: 900, category: ["fades", "beard"], caption: "Skin fade & beard · Jaime" },
  { src: "/images/gallery/studio-hex-lights.webp", alt: "Prestige Hair Studio floor under hexagon lighting", w: 720, h: 1280, category: ["studio"], caption: "The floor" },
  { src: "/images/gallery/daniel-classic-cut.webp", alt: "Classic gentleman's cut with mustache", w: 720, h: 900, category: ["classic"], caption: "Classic cut · Daniel" },
  { src: "/images/gallery/burst-fade-clippers.webp", alt: "Burst fade detail on curly hair", w: 720, h: 900, category: ["fades", "modern"], caption: "Burst fade detail" },
  { src: "/images/gallery/mikey-beard-shape.webp", alt: "Full beard shaping and lineup", w: 720, h: 900, category: ["beard"], caption: "Beard sculpt · Mikey" },
  { src: "/images/community/event-fade.webp", alt: "Barber cutting a fade during the back-to-school event", w: 1200, h: 1200, category: ["community", "fades"], caption: "Back-to-school event" },
  { src: "/images/gallery/aron-curls.webp", alt: "Curly top with a fade", w: 720, h: 900, category: ["modern"], caption: "Curls & fade · Aron" },
  { src: "/images/gallery/studio-interior.webp", alt: "Prestige Hair Studio interior with mirrors and chairs", w: 720, h: 1280, category: ["studio"], caption: "Inside the studio" },
  { src: "/images/gallery/daniel-texture.webp", alt: "Textured classic haircut", w: 720, h: 900, category: ["classic", "modern"], caption: "Textured classic · Daniel" },
  { src: "/images/gallery/jaime-taper.webp", alt: "Taper and beard lineup", w: 720, h: 900, category: ["fades", "beard"], caption: "Taper & lineup · Jaime" },
  { src: "/images/community/event-kid-cut.webp", alt: "Kids haircut at the community event", w: 1400, h: 1400, category: ["community"], caption: "Fresh for the school year" },
  { src: "/images/gallery/mikey-beard-detail.webp", alt: "Beard detail work with clippers", w: 720, h: 900, category: ["beard", "classic"], caption: "Detail work · Mikey" },
  { src: "/images/gallery/aron-burst-detail.webp", alt: "Clipper work on a curly cut", w: 720, h: 900, category: ["fades"], caption: "Clipper work · Aron" },
  { src: "/images/gallery/studio-floor.webp", alt: "Barber stations and marble floor at Prestige", w: 720, h: 1280, category: ["studio"], caption: "Stations" },
  { src: "/images/team/team-group.webp", alt: "The Prestige Hair Studio team in front of the logo wall", w: 1322, h: 928, category: ["studio"], caption: "The team" },
];

export type Reel = { id: string; src: string; poster: string; title: string };

export const reels: Reel[] = [
  { id: "precision", src: "/video/reel-precision.mp4", poster: "/video/reel-precision.jpg", title: "Precision in every detail" },
  { id: "welcome", src: "/video/reel-welcome.mp4", poster: "/video/reel-welcome.jpg", title: "Welcome to the studio" },
  { id: "clipper-sounds", src: "/video/reel-clipper-sounds.mp4", poster: "/video/reel-clipper-sounds.jpg", title: "What sound does a clipper make?" },
  { id: "hours", src: "/video/reel-hours.mp4", poster: "/video/reel-hours.jpg", title: "Walk-ins welcome" },
  { id: "valentines", src: "/video/reel-valentines.mp4", poster: "/video/reel-valentines.jpg", title: "A fresh cut for Valentine's" },
];

export const communityPhotos = [
  { src: "/images/community/event-chairs.webp", alt: "Two Prestige barbers cutting kids' hair during the back-to-school event", w: 1600, h: 1600 },
  { src: "/images/community/event-storefront.webp", alt: "The Compound Coffee trailer parked outside Prestige Hair Studio on Locust St", w: 1320, h: 1328 },
  { src: "/images/community/event-kid-cut.webp", alt: "A Prestige barber giving a student a fresh cut", w: 1400, h: 1400 },
  { src: "/images/community/compound-mocha.webp", alt: "The Compound Coffee pouring an iced mocha", w: 1000, h: 999 },
  { src: "/images/community/event-clipper.webp", alt: "Barber at work during the back-to-school event", w: 1200, h: 1200 },
  { src: "/images/community/compound-matcha.webp", alt: "The Compound Coffee iced matcha", w: 1000, h: 1000 },
  { src: "/images/community/event-fade.webp", alt: "Fade haircut for a student during the event", w: 1200, h: 1200 },
  { src: "/images/community/compound-pour.webp", alt: "Fresh coffee being poured at the event", w: 1000, h: 1000 },
];

/** Social grid — manually managed. Swap for the latest Instagram posts any time. */
export const socialGrid = [
  "/images/gallery/textured-taper.webp",
  "/images/community/event-chairs.webp",
  "/images/gallery/jaime-beard-fade.webp",
  "/images/gallery/studio-hex-lights.webp",
  "/images/gallery/daniel-classic-cut.webp",
  "/images/community/compound-mocha.webp",
];

/** Authentic reviews only. Paste real Google reviews here (with permission) to enable the carousel. */
export const reviews: { name: string; text: string; rating: number }[] = [];

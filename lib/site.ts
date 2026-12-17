/**
 * PRESTIGE HAIR STUDIO — central business configuration.
 * Edit this file to update business details across the whole site.
 * Anything marked CONFIRM should be verified with the owner before launch.
 */

export const site = {
  name: "Prestige Hair Studio",
  shortName: "Prestige",
  legalName: "Prestige Hair Studio",
  established: 2022,
  tagline: "It's not just a cut, it's the experience of having you look good & feel good!",
  description:
    "Experience precision haircuts, premium beard grooming, and personalized barber services at Prestige Hair Studio in Reno, Nevada. Reserve your appointment online today.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://prestige-hair-studio.vercel.app",

  address: {
    street: "1717 Locust St",
    city: "Reno",
    region: "NV",
    postalCode: "89502",
    country: "US",
    district: "Wells Avenue District",
    full: "1717 Locust St, Reno, NV 89502",
  },
  // Approximate coordinates for 1717 Locust St (map pin + structured data). CONFIRM.
  geo: { lat: 39.5139, lng: -119.7974 },

  /**
   * Hours as shown on the studio's own Instagram reel ("Tuesday – Saturday, 09:00am – 06:00pm").
   * CONFIRM with the owner. Set `show: false` to hide hours everywhere.
   */
  hours: {
    show: true,
    summary: "Tue – Sat · 9:00 AM – 6:00 PM",
    rows: [
      { day: "Monday", time: "Closed" },
      { day: "Tuesday", time: "9:00 AM – 6:00 PM" },
      { day: "Wednesday", time: "9:00 AM – 6:00 PM" },
      { day: "Thursday", time: "9:00 AM – 6:00 PM" },
      { day: "Friday", time: "9:00 AM – 6:00 PM" },
      { day: "Saturday", time: "9:00 AM – 6:00 PM" },
      { day: "Sunday", time: "Closed" },
    ],
    schema: ["Tu-Sa 09:00-18:00"],
  },

  /** Google rating — update these two numbers when the profile changes. */
  rating: { value: 5.0, count: 33, source: "Google" },

  links: {
    booking: "https://getsquire.com/booking/book/prestige-hair-studio-reno",
    instagram: "https://www.instagram.com/prestige.hairstudio/",
    instagramHandle: "@prestige.hairstudio",
    instagramDM: "https://ig.me/m/prestige.hairstudio",
    facebook: "https://www.facebook.com/p/Prestige-Hair-Studio-100063661866441/",
    google: "https://share.google/7TdiZqT1a6Xoy6BcF",
    googleReview: "https://share.google/7TdiZqT1a6Xoy6BcF",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=1717+Locust+St+Reno+NV+89502",
    mapEmbed:
      "https://www.google.com/maps?q=Prestige+Hair+Studio,+1717+Locust+St,+Reno,+NV+89502&output=embed",
  },

  amenities: [
    "Wheelchair-accessible entrance",
    "Wheelchair-accessible parking lot",
    "Wheelchair-accessible restroom",
  ],

  partners: [
    {
      name: "The Compound Coffee",
      handle: "@_thecompoundcoffee",
      url: "https://www.instagram.com/_thecompoundcoffee/",
      contribution:
        "Brought the best coffee in town and handed out free backpacks loaded with school supplies for the kids.",
    },
    {
      name: "The Barber Rigz",
      handle: "@thebarberrigz",
      url: "https://www.instagram.com/thebarberrigz/",
      contribution: "Pulled up with extra school supplies so local students started the year fully set up.",
    },
  ],

  credit: { name: "Nexora Digital LLC", url: "https://www.nexoradigital.live" },
} as const;

export const nav = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Our Barbers", href: "/#barbers" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Community", href: "/#community" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
] as const;

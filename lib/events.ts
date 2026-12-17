/**
 * Upcoming events. An event shows in the announcement bar and the "Happening at Prestige"
 * section until `endsAt`, then hides itself automatically. Add the next one below.
 */

export type StudioEvent = {
  id: string;
  title: string;
  kicker: string;
  dateLabel: string;
  timeLabel: string;
  startsAt: string; // ISO with Reno offset
  endsAt: string;
  location: string;
  price?: string;
  flyer: string;
  flyerAlt: string;
  summary: string;
  details: string[];
  partners: { name: string; url?: string }[];
};

export const events: StudioEvent[] = [
  {
    id: "popup-dec-19",
    title: "Pop-Up Shop",
    kicker: "First ever pop-up · Limited drop",
    dateLabel: "Sat, Dec 19",
    timeLabel: "9 AM – 1 PM",
    startsAt: "2026-12-19T09:00:00-08:00",
    endsAt: "2026-12-19T13:00:00-08:00",
    location: "1717 Locust St, Reno NV",
    price: "$45",
    flyer: "/images/events/popup-dec19.webp",
    flyerAlt:
      "Pop-up shop flyer: Unlikely Company collaboration long sleeve, $45, Saturday December 19th, 9AM to 1PM at 1717 Locust St, Reno NV",
    summary:
      "The Unlikely Company collaboration long sleeve drops at the studio — fewer than 24 shirts made, featuring Prestige and The Compound.",
    details: [
      "Collaboration long sleeve — $45",
      "Fewer than 24 shirts made · first come, first serve",
      "Includes a limited 1-of-24 sticker + $10 off your next online order",
      "Previous drops also available",
      "Sizes M – 2XL",
    ],
    partners: [
      { name: "Prestige Hair Studio" },
      { name: "The Compound Coffee", url: "https://www.instagram.com/_thecompoundcoffee/" },
    ],
  },
];

export function upcomingEvents(now = new Date()) {
  return events.filter((e) => new Date(e.endsAt).getTime() > now.getTime());
}

/**
 * Services shown on the site. Only the six services supplied by the owner are listed;
 * the full menu lives on SQUIRE ("View All Services").
 */

export type ServiceCategory = "haircuts" | "beard" | "kids" | "father-son" | "exclusive";

export type Service = {
  id: string;
  name: string;
  category: ServiceCategory[];
  price: string;
  priceMin: number;
  priceMax: number;
  duration: string;
  description: string;
  note?: string;
  /** Exclusive services are arranged directly with the studio, not through the planner. */
  contactOnly?: boolean;
};

export const serviceFilters: { id: "all" | ServiceCategory; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "haircuts", label: "Haircuts" },
  { id: "beard", label: "Beard Grooming" },
  { id: "kids", label: "Kids" },
  { id: "father-son", label: "Father & Son" },
  { id: "exclusive", label: "Exclusive Appointments" },
];

export const services: Service[] = [
  {
    id: "traditional-haircut",
    name: "Traditional Haircut",
    category: ["haircuts"],
    price: "$40–$60",
    priceMin: 40,
    priceMax: 60,
    duration: "75–90 min",
    description: "A personalized haircut focused on precision, styling, and attention to detail.",
  },
  {
    id: "haircut-and-beard",
    name: "Traditional Haircut & Beard",
    category: ["haircuts", "beard"],
    price: "$50–$70",
    priceMin: 50,
    priceMax: 70,
    duration: "75–105 min",
    description:
      "A complete grooming experience combining a personalized haircut with detailed beard shaping and refinement.",
  },
  {
    id: "beard-trim",
    name: "Traditional Beard Trim",
    category: ["beard"],
    price: "$30",
    priceMin: 30,
    priceMax: 30,
    duration: "45 min",
    description: "Professional beard grooming, precise lineup, and hot towel face massage.",
  },
  {
    id: "kids-cut",
    name: "Traditional Kids Cut",
    category: ["kids", "haircuts"],
    price: "$40–$50",
    priceMin: 40,
    priceMax: 50,
    duration: "60–75 min",
    description: "A personalized haircut designed to help younger clients look and feel confident.",
    note: "Ages 8–12",
  },
  {
    id: "father-son-duo",
    name: "Traditional Father & Son Duo",
    category: ["father-son"],
    price: "$80–$100",
    priceMin: 80,
    priceMax: 100,
    duration: "120–150 min",
    description: "A shared grooming experience for fathers and sons.",
  },
  {
    id: "squeeze-me-in",
    name: "Squeeze Me In",
    category: ["exclusive"],
    price: "$80",
    priceMin: 80,
    priceMax: 80,
    duration: "60–90 min",
    description:
      "Special appointment requests for before-hours or after-hours availability. Contact the studio directly to coordinate.",
    note: "By direct message / text",
    contactOnly: true,
  },
];

export const pricingNotice =
  "Pricing and appointment duration may vary depending on the selected barber. Please visit our booking platform for current availability and final pricing.";

import { site } from "@/lib/site";
import { barbers } from "@/lib/barbers";

/** LocalBusiness / BarberShop structured data. No self-serving review markup (per Google guidelines). */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["BarberShop", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/team/team-group.webp`,
    logo: `${site.url}/brand/logo.webp`,
    description: site.description,
    foundingDate: String(site.established),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    ...(site.hours.show ? { openingHours: site.hours.schema } : {}),
    areaServed: ["Reno, NV", "Sparks, NV"],
    sameAs: [site.links.instagram, site.links.facebook],
    potentialAction: {
      "@type": "ReserveAction",
      target: { "@type": "EntryPoint", urlTemplate: site.links.booking },
      result: { "@type": "Reservation", name: "Barber appointment" },
    },
    employee: barbers.map((b) => ({
      "@type": "Person",
      name: b.name,
      jobTitle: "Barber",
      ...(b.instagram ? { sameAs: [b.instagram.url] } : {}),
    })),
    amenityFeature: site.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

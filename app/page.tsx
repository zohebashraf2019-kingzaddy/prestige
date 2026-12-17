import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Intro from "@/components/Intro";
import EventFeature from "@/components/EventFeature";
import Services from "@/components/Services";
import Barbers from "@/components/Barbers";
import BookingPlanner from "@/components/BookingPlanner";
import Experience from "@/components/Experience";
import Reels from "@/components/Reels";
import Gallery from "@/components/Gallery";
import Community from "@/components/Community";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Social from "@/components/Social";
import Contact from "@/components/Contact";
import FinalCTA from "@/components/FinalCTA";

// Re-render hourly so time-limited events drop off automatically.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <EventFeature />
      <Services />
      <Barbers />
      <BookingPlanner />
      <Experience />
      <Reels />
      <Gallery />
      <Community />
      <Reviews />
      <FAQ />
      <Social />
      <Contact />
      <FinalCTA />
    </>
  );
}

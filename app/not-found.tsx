import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="facets relative grid min-h-[100svh] place-items-center px-5 pt-24 text-center">
      <div>
        <Image src="/brand/monogram-white.png" alt="" width={474} height={460} className="mx-auto h-24 w-auto opacity-80" />
        <p className="eyebrow mt-10">Error 404</p>
        <h1 className="h-display mt-4 text-[clamp(3rem,10vw,8rem)]">Wrong chair.</h1>
        <p className="mx-auto mt-4 max-w-md text-white/60">The page you&apos;re looking for doesn&apos;t exist — but your next great cut does.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-ghost">Back to Home</Link>
          <a href={site.links.booking} target="_blank" rel="noopener noreferrer" className="btn-light">Book Now</a>
        </div>
      </div>
    </section>
  );
}

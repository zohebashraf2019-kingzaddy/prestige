import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/oswald";
import "@fontsource-variable/inter";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/500-italic.css";
import "./globals.css";
import { site } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileBookBar from "@/components/MobileBookBar";
import JsonLd from "@/components/JsonLd";
import { RouteLoaderProvider } from "@/components/RouteLoader";
import IntroLoader from "@/components/IntroLoader";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Prestige Hair Studio | Premium Barbershop in Reno, NV",
    template: "%s | Prestige Hair Studio Reno",
  },
  description: site.description,
  keywords: [
    "Barbershop in Reno NV",
    "Prestige Hair Studio Reno",
    "Men's haircuts Reno",
    "Professional barber Reno Nevada",
    "Beard grooming Reno",
    "Luxury barbershop Reno",
    "Kids haircuts Reno",
    "Father and son haircuts Reno",
    "Wells Avenue District barbershop",
    "Barber near Sparks Nevada",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Prestige Hair Studio | Premium Barbershop in Reno, NV",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Prestige Hair Studio | Premium Barbershop in Reno, NV",
    description: site.description,
  },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Returning in the same session: hide the welcome screen before first paint (no flash) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("prestige-intro-seen")==="1")document.documentElement.classList.add("intro-seen")}catch(e){}`,
          }}
        />
      </head>
      <body className="grain">
        <IntroLoader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <JsonLd />
        <RouteLoaderProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <MobileBookBar />
        </RouteLoaderProvider>
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

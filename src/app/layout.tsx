/**
 * Root Layout - Foundry Frame
 * ============================
 * The root layout component that wraps all pages. Includes global fonts,
 * metadata, navigation header, and footer.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConversionTracking from "@/components/ConversionTracking";
import SiteChat from "@/components/SiteChat";
import HideOnAdPages from "@/components/HideOnAdPages";
import HideOnAdmin from "@/components/HideOnAdmin";
import LeadSourceCapture from "@/components/LeadSourceCapture";
import VercelAnalytics from "@/components/VercelAnalytics";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  GEO_COORDINATES,
  GOOGLE_MAPS_URL,
  OPENING_HOURS_SPECIFICATION,
  POSTAL_ADDRESS,
  SAME_AS_PROFILES,
} from "@/lib/site-facts";
import JsonLd from "@/components/seo/JsonLd";
import { AREA_SERVED, SITE_URL } from "@/lib/seo/schema";
import {
  GA_MEASUREMENT_ID,
  GOOGLE_ADS_ID,
  GTM_CONTAINER_ID,
  META_PIXEL_ID,
} from "@/lib/analytics";

/* --- Font Configuration --- */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/* Headings and the oversized display type. Archivo is variable on width,
   so the same family gives the semi-condensed section headings and the
   fully condensed uppercase display lines (see .font-display). */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

/* Serif for the lighter second half of a statement (see .serif-accent) */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

/* Small uppercase labels, numbers and the clock */
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = SITE_URL;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      /* One business entity for the whole site. ProfessionalService is a
         LocalBusiness subtype; every page's schema points back to this @id
         instead of declaring its own business at the same address. */
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${siteUrl}/#organization`,
      name: "Foundry Frame",
      legalName: "Foundry Frame LLC",
      url: siteUrl,
      logo: `${siteUrl}/FF_Mark_Tile_Digital.png`,
      image: `${siteUrl}/james-latten.jpg`,
      foundingDate: "2026",
      description:
        "Foundry Frame is a web design studio in Lorain, Ohio, building custom, hand-coded websites for small businesses, with branding, print design, and digital marketing alongside.",
      telephone: BUSINESS_PHONE,
      email: BUSINESS_EMAIL,
      priceRange: "$$",
      founder: {
        "@type": "Person",
        name: "James Latten",
        jobTitle: "Founder & Lead Designer",
        url: `${siteUrl}/about`,
      },
      knowsAbout: [
        "Web Design",
        "Web Development",
        "Brand Identity",
        "Search Engine Optimization",
        "Conversion Rate Optimization",
        "Digital Strategy",
        "Graphic Design",
        "Print Design",
        "Business Card Design",
        "Brochure Design",
      ],
      areaServed: AREA_SERVED,
      address: POSTAL_ADDRESS,
      geo: GEO_COORDINATES,
      openingHoursSpecification: OPENING_HOURS_SPECIFICATION,
      hasMap: GOOGLE_MAPS_URL,
      sameAs: SAME_AS_PROFILES,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Foundry Frame",
      inLanguage: "en-US",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

/* --- Global Metadata --- */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: {
    index: true,
    follow: true,
  },
  category: "Creative Agency",
  applicationName: "Foundry Frame",
  title: {
    default: "Foundry Frame | Ohio Web Design & Branding Agency",
    template: "%s | Foundry Frame",
  },
  description:
    "Ohio web design agency in Lorain building custom websites for small business owners. Buy online in about 10 minutes, pay in full or monthly. No meetings.",
  keywords: [
    "Ohio web design agency",
    "Lorain web design",
    "custom website design",
    "web development agency",
    "branding agency Ohio",
    "small business website design",
    "conversion-focused web design",
    "Next.js web development",
    "SEO web design",
    "digital strategy agency",
  ],
  authors: [{ name: "James Latten" }],
  creator: "Foundry Frame",
  publisher: "Foundry Frame",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Foundry Frame | Ohio Web Design & Branding Agency",
    description:
      "Custom websites for busy small business owners. Pick a package, send your details once, and check out online in about 10 minutes. Pay in full or monthly.",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "Foundry Frame",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Foundry Frame | Ohio Web Design & Branding Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Foundry Frame | Ohio Web Design & Branding Agency",
    description:
      "Custom websites for busy small business owners. Buy online in about 10 minutes, pay in full or monthly, no meetings.",
    images: ["/twitter-image"],
  },
  /* Set via `other` rather than twitter.site: pages define their own
     `twitter` object, which replaces the root one instead of merging. */
  other: {
    "twitter:site": "@FoundryFrame",
  },
};

/* --- Global Viewport --- */
export const viewport: Viewport = {
  themeColor: "#F4F1EC",
  colorScheme: "light",
};

/* --- Root Layout Component --- */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivo.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <VercelAnalytics />

        {/* The ~190 KB gtag.js library loads at idle so it doesn't compete
            with hydration on mobile; the tiny stub below defines gtag() early,
            so page views and trackEvent() calls queue in dataLayer until then. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            if (/^\\/admin(\\/|$)/.test(location.pathname)) window[${JSON.stringify(`ga-disable-${GA_MEASUREMENT_ID}`)}] = true;
            gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});
            ${GOOGLE_ADS_ID ? `gtag('config', ${JSON.stringify(GOOGLE_ADS_ID)});` : ""}
          `}
        </Script>
        {/* Google Tag Manager: shares the dataLayer stub above and also loads
            at idle. Production deployment only, like the ad tags. */}
        {GTM_CONTAINER_ID ? (
          <Script
            src={`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`}
            strategy="lazyOnload"
          />
        ) : null}
        {/* Meta Pixel: production deployment only (see AD_TRACKING_ENABLED in next.config.ts). */}
        {META_PIXEL_ID ? (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
              document,'script','https://connect.facebook.net/en_US/fbevents.js');
              if (!/^\\/admin(\\/|$)/.test(location.pathname)) {
                fbq('init', ${JSON.stringify(META_PIXEL_ID)});
                fbq('track', 'PageView');
              }
            `}
          </Script>
        ) : null}
        {META_PIXEL_ID ? (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              alt=""
              src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            />
          </noscript>
        ) : null}
        <JsonLd data={structuredData} />

        {/* Faint column lines behind the public pages */}
        <HideOnAdmin>
          <div aria-hidden="true" className="site-grid">
            <span />
            <span />
            <span />
            <span />
          </div>
        </HideOnAdmin>

        {/* Site-wide navigation header (left off ad landing pages) */}
        <HideOnAdPages>
          <Header />
        </HideOnAdPages>

        {/* Main content area - pages render here */}
        <main className="flex-1">{children}</main>

        {/* Site-wide footer (left off ad landing pages and the admin area) */}
        <HideOnAdPages>
          <HideOnAdmin>
            <Footer />
          </HideOnAdmin>
        </HideOnAdPages>

        {/* Floating AI chat that answers visitor questions */}
        <SiteChat />

        {/* Reports lead-intent clicks (booking, phone, email, CTAs) to GA4, Google Ads and Meta */}
        <ConversionTracking />

        {/* Remembers the UTM tags, ad click ID and referrer a visitor arrived with, for lead forms */}
        <LeadSourceCapture />
      </body>
    </html>
  );
}

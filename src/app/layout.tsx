import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";


const face = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-face",
  display: "swap",
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jehanzaib007.com"),
  title: "Jehan Zaib | Get more from your website",
  description:
    "Marketing, automation, AI and care for small businesses that already have a website. New websites too. 5.0 from 2,400+ Fiverr reviews and 3,300+ projects delivered.",
  keywords: ["small business marketing", "local SEO", "Google Ads management", "website maintenance plan", "AI agents for small business", "small business website design", "WordPress designer", "Elementor designer", "Shopify store design", "website repair"],
  authors: [{ name: "Jehan Zaib" }],
  creator: "Jehan Zaib",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jehanzaib007.com",
    title: "Jehan Zaib | Get more from your website",
    description:
      "Marketing, automation, AI and care for small businesses that already have a website. New websites too. 5.0 from 2,400+ Fiverr reviews and 3,300+ projects delivered.",
    siteName: "Jehan Zaib Portfolio",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Jehan Zaib | Get more from your website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jehan Zaib | Get more from your website",
    description:
      "Marketing, automation, AI and care for small businesses that already have a website. New websites too. 5.0 from 2,400+ Fiverr reviews and 3,300+ projects delivered.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://jehanzaib007.com/#person",
        name: "Jehan Zaib",
        jobTitle: "Website designer and digital marketer",
        description:
          "Fiverr Pro and Top Rated website designer with a 5.0 rating from more than 2,400 reviews.",
        url: "https://jehanzaib007.com",
        sameAs: ["https://www.fiverr.com/jehanzaib_007"],
        knowsAbout: ["Local SEO", "Google Ads", "Email marketing", "Marketing automation", "AI agents", "Website design", "Website redesign", "WordPress", "Elementor", "Shopify", "WooCommerce", "Website maintenance"],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://jehanzaib007.com/#service",
        name: "Jehan Zaib, websites, marketing and care",
        url: "https://jehanzaib007.com",
        provider: { "@id": "https://jehanzaib007.com/#person" },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Website services",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "One-page website" }, price: "250", priceCurrency: "USD" },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business website, up to five pages" }, price: "500", priceCurrency: "USD" },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bigger website, up to eight pages" }, price: "650", priceCurrency: "USD" },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Large website, nine to twelve pages" }, price: "900", priceCurrency: "USD" },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Online store" }, price: "650", priceCurrency: "USD" },
          ],
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "2433",
          bestRating: "5",
        },
      },
    ],
  };

  return (
    <html lang="en" className={face.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <LenisProvider>
          <main id="main">{children}</main>
        </LenisProvider>
        {/* Vercel Web Analytics: visitor numbers without cookies. It has to be switched on in the Vercel project. */}
        {process.env.NODE_ENV === "production" && <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}

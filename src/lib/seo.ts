import type { Metadata } from "next";
import { SITE_CONFIG } from "./siteConfig";

interface PageSEOProps {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: PageSEOProps): Metadata {
  const normalizedPath = path === "/" ? "" : path.endsWith("/") ? path : `${path}/`;
  const canonicalUrl = `${SITE_CONFIG.domain}${normalizedPath}`;
  const fullTitle = path === "/" ? title : `${title} | ${SITE_CONFIG.name}`;

  const defaultKeywords = [
    "CCTV installation in Bangalore",
    "CCTV camera dealers in Bangalore",
    "Security camera installation Bangalore",
    "Home automation Bangalore",
    "Access control systems Bangalore",
    "Fire alarm installation Bangalore",
    "Smart door locks Bangalore",
    "Automatic gate motors Bangalore",
    "AZ SOLUTIONS Bangalore",
  ];

  return {
    title: fullTitle,
    description,
    keywords: [...keywords, ...defaultKeywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.domain}/images/hero-cctv.svg`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_CONFIG.domain}/images/hero-cctv.svg`],
    },
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    description:
      "CCTV surveillance, security systems, home automation, access control, fire alarm systems, smart door locks, and automatic gate motors in Bangalore, Karnataka.",
    url: SITE_CONFIG.domain,
    telephone: [SITE_CONFIG.phone.primary, SITE_CONFIG.phone.secondary],
    email: SITE_CONFIG.email,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
      jobTitle: SITE_CONFIG.founder.title,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "137 Varu Complex, 1st Cross, Kodigehalli",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      postalCode: "560092",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Bangalore",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:30",
      },
    ],
  };
}

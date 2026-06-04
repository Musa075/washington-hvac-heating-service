import type { Metadata } from "next";
import { BUSINESS_INFO } from "./schema";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function generateMetadata({ title, description, path, noIndex = false }: SeoProps): Metadata {
  const fullTitle = `${title} | ${BUSINESS_INFO.name}`;
  const canonicalUrl = `${BUSINESS_INFO.url}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_INFO.name,
      images: [
        {
          url: `${BUSINESS_INFO.url}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${BUSINESS_INFO.name} - Professional HVAC Services`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}

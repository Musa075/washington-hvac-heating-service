export const BUSINESS_INFO = {
  name: "Washington HVAC Heating Service",
  legalName: "Washington HVAC Heating Service LLC",
  phone: "(360) 323-1444",
  phoneFormatted: "tel:+13603231444",
  address: "134 Washington Ave SE",
  city: "Orting",
  state: "WA",
  zipCode: "98360",
  addressFormatted: "134 Washington Ave SE, Orting, WA 98360",
  googleMapsUrl: "https://www.google.com/maps/place/Washington+HVAC+Heating+Service/@47.0972952,-122.2029093,17z/data=!3m1!4b1!4m6!3m5!1s0x5490e3004c08a285:0x34645fba802676d5!8m2!3d47.0972952!4d-122.2029093!16s%2Fg%2F11w5967gqf",
  ratingValue: "5.0",
  reviewCount: "48",
  url: "https://washingtonhvacservice.com", // Placeholder URL for SEO metadata
  hours: [
    "Mo-Fr 07:00-19:00",
    "Sa 08:00-16:00",
    "Su Emergency Service"
  ],
  priceRange: "$$"
};

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HVACBusiness",
        "@id": `${BUSINESS_INFO.url}/#organization`,
        "name": BUSINESS_INFO.name,
        "url": BUSINESS_INFO.url,
        "telephone": BUSINESS_INFO.phoneFormatted,
        "priceRange": BUSINESS_INFO.priceRange,
        "image": `${BUSINESS_INFO.url}/images/hero-bg.jpg`,
        "logo": `${BUSINESS_INFO.url}/images/logo.png`,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": BUSINESS_INFO.address,
          "addressLocality": BUSINESS_INFO.city,
          "addressRegion": BUSINESS_INFO.state,
          "postalCode": BUSINESS_INFO.zipCode,
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 47.0984,
          "longitude": -122.2032
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": BUSINESS_INFO.ratingValue,
          "reviewCount": BUSINESS_INFO.reviewCount,
          "bestRating": "5",
          "worstRating": "1"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "07:00",
            "closes": "19:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday"],
            "opens": "08:00",
            "closes": "16:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Sunday"],
            "opens": "00:00",
            "closes": "23:59",
            "description": "Emergency Service Only"
          }
        ],
        "sameAs": [
          "https://www.facebook.com/washingtonhvac",
          BUSINESS_INFO.googleMapsUrl
        ]
      }
    ]
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function getReviewSchema(reviews: { author: string; reviewRating: number; reviewBody: string; datePublished?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": BUSINESS_INFO.name,
    "image": `${BUSINESS_INFO.url}/images/hero-bg.jpg`,
    "@id": BUSINESS_INFO.url,
    "review": reviews.map(rev => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": rev.author
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": rev.reviewRating.toString(),
        "bestRating": "5"
      },
      "reviewBody": rev.reviewBody,
      "datePublished": rev.datePublished || "2026-05-15"
    }))
  };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((itm, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": itm.name,
      "item": `${BUSINESS_INFO.url}${itm.item}`
    }))
  };
}

import React from 'react';

export function LocalBusinessJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    name: "Gabriel's Aquarium",
    slogan: 'Your Space Deserves a Living Masterpiece',
    description:
      "Ghana's premier aquarium specialist with 12+ years experience and 1000+ projects delivered. Custom-crafted aquariums and living reefs designed to transform your space with fast turnaround times.",
    url: 'https://gabrielsaquarium.com',
    image: 'https://gabrielsaquarium.com/images/og-image.jpg',
    logo: 'https://gabrielsaquarium.com/logo.png',
    telephone: '+233249384800',
    priceRange: 'GHS 85 - GHS 15,000',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Accra',
      addressRegion: 'Greater Accra',
      addressCountry: 'GH',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Greater Accra',
      },
      {
        '@type': 'Country',
        name: 'Ghana',
      },
    ],
    knowsAbout: [
      'Custom Aquarium Engineering',
      'Curved Glass Panoramic Aquariums',
      'Living Coral Reefs',
      'Live Fish Health & Acclimation',
      'Aquarium Setup and Maintenance',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    sameAs: [
      'https://instagram.com/gabrielsaquarium',
      'https://facebook.com/gabrielsaquarium',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

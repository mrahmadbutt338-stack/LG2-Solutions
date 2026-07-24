import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://logitrixsolutions.com';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article';
}

export function generateSEO({
  title,
  description,
  keywords = [],
  image = '/og-image.jpg',
  url = '',
  type = 'website',
}: SEOProps): Metadata {
  const fullTitle = title.includes('Logitrix') ? title : `${title} | Logitrix Solutions`;
  const canonicalUrl = `${siteUrl}${url}`;
  const ogImage = image.startsWith('http') ? image : `${siteUrl}${image}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      'digital agency Pakistan',
      'web development agency',
      'app development Lahore',
      'AI automation agency',
      'SAAS development Pakistan',
      'Logitrix Solutions',
      ...keywords,
    ].join(', '),
    authors: [{ name: 'Logitrix Solutions', url: siteUrl }],
    creator: 'Logitrix Solutions',
    publisher: 'Logitrix Solutions',
    robots: { index: true, follow: true },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: 'Logitrix Solutions',
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
      locale: 'en_US',
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
      creator: '@logitrixsolutions',
    },
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Logitrix Solutions',
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: 'Premium SAAS-based digital agency — We Build. We Automate. We Scale.',
    founder: {
      '@type': 'Person',
      name: 'Madha Arif',
    },
    ceo: {
      '@type': 'Person',
      name: 'Madha Arif',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+92-371-474-4978',
      contactType: 'customer service',
      availableLanguage: ['English', 'Urdu'],
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PK',
      addressRegion: 'Punjab',
      addressLocality: 'Pakistan',
    },
    sameAs: [
      'https://wa.me/923714744978',
      'https://instagram.com/logitrixsolutions',
      'https://linkedin.com/company/logitrixsolutions',
    ],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Logitrix Solutions',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function serviceSchema(name: string, description: string, price?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: 'Logitrix Solutions',
      url: siteUrl,
    },
    areaServed: 'PK',
    offers: price
      ? { '@type': 'Offer', price, priceCurrency: 'USD' }
      : undefined,
  };
}

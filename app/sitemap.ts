import { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://logitrixsolutions.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: siteUrl, priority: 1.0 },
    { url: `${siteUrl}/about-us`, priority: 0.9 },
    { url: `${siteUrl}/services`, priority: 0.9 },
    { url: `${siteUrl}/portfolio`, priority: 0.8 },
    { url: `${siteUrl}/blog`, priority: 0.8 },
    { url: `${siteUrl}/contact`, priority: 0.9 },
    { url: `${siteUrl}/careers`, priority: 0.7 },
    { url: `${siteUrl}/case-studies`, priority: 0.7 },
    { url: `${siteUrl}/faq`, priority: 0.6 },
    { url: `${siteUrl}/testimonials`, priority: 0.6 },
    { url: `${siteUrl}/privacy-policy`, priority: 0.3 },
    { url: `${siteUrl}/terms-of-service`, priority: 0.3 },
    // Service detail pages
    { url: `${siteUrl}/services/web-development`, priority: 0.8 },
    { url: `${siteUrl}/services/app-development`, priority: 0.8 },
    { url: `${siteUrl}/services/ai-automation`, priority: 0.8 },
    { url: `${siteUrl}/services/social-media`, priority: 0.7 },
    { url: `${siteUrl}/services/saas-development`, priority: 0.8 },
    { url: `${siteUrl}/services/digital-strategy`, priority: 0.7 },
  ];

  return staticPages.map(page => ({
    url: page.url,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: page.priority,
  }));
}

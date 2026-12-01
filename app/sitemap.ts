import { MetadataRoute } from 'next';
import { communities, featuredListings } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  // Always use canonical www HTTPS URL
  const baseUrl = 'https://www.justcallgene.com';
  const cleanUrl = baseUrl.replace(/\/$/, '');

  // Main static pages
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: cleanUrl,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${cleanUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/probate`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/communities`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/sellers/valuation`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/faq`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${cleanUrl}/glossary`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${cleanUrl}/blog`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/media/videos`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${cleanUrl}/media`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/media/market-updates`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${cleanUrl}/media/probate-guides`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${cleanUrl}/media/market-insights`,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    // Note: /login, /register, /forgot-password are excluded - they have noindex
    {
      url: `${cleanUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${cleanUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Community pages
  const communityPages: MetadataRoute.Sitemap = communities.map((community) => ({
    url: `${cleanUrl}/communities/${community.slug}`,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  // Community service pages
  const communityServicePages: MetadataRoute.Sitemap = communities.map((community) => ({
    url: `${cleanUrl}/services/${community.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Blog posts (IDs 1-6)
      const blogPosts: MetadataRoute.Sitemap = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => ({
        url: `${cleanUrl}/blog/${id}`,
        changeFrequency: 'monthly',
        priority: 0.8,
      }));

  // Listing pages
  const listingPages: MetadataRoute.Sitemap = featuredListings.map((listing) => ({
    url: `${cleanUrl}/listings/${listing.id}`,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  // Market update pages (IDs 1-9)
  const marketUpdatePages: MetadataRoute.Sitemap = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((id) => ({
    url: `${cleanUrl}/media/market-updates/${id}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Probate guide pages
  const probateGuidePages: MetadataRoute.Sitemap = [
    {
      url: `${cleanUrl}/media/probate-guides/coastal-probate-properties`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${cleanUrl}/media/probate-guides/probate-process-timeline`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${cleanUrl}/media/probate-guides/luxury-probate-properties`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${cleanUrl}/media/probate-guides/master-planned-community-probate`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  // Video pages (IDs 1-4)
  const videoPages: MetadataRoute.Sitemap = [1, 2, 3, 4].map((id) => ({
    url: `${cleanUrl}/media/videos/${id}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    ...mainPages,
    ...communityPages,
    ...communityServicePages,
    ...blogPosts,
    ...listingPages,
    ...marketUpdatePages,
    ...videoPages,
    ...probateGuidePages,
  ];
}


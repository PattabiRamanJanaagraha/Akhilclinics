import { MetadataRoute } from 'next';
import { ALL_EXPERTISE_ITEMS, BLOG_CARDS, CLINIC } from '@/data/site-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/our-expertise',
    '/faq',
    '/book-now',
    '/gallery',
    '/blog',
    '/privacy',
    '/terms',
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${CLINIC.domain}${route}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/book-now' ? 0.9 : 0.8,
  }));

  for (const item of ALL_EXPERTISE_ITEMS) {
    entries.push({
      url: `${CLINIC.domain}/our-expertise/${item.conditionSlug}`,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
    entries.push({
      url: `${CLINIC.domain}/our-expertise/${item.conditionSlug}/${item.procedureSlug}`,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  }

  for (const post of BLOG_CARDS) {
    entries.push({
      url: `${CLINIC.domain}/blog/${post.slug}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  return entries;
}

import { MetadataRoute } from 'next';
import { CLINIC } from '@/data/site-content';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/api-docs'],
    },
    sitemap: `${CLINIC.domain}/sitemap.xml`,
    host: 'akhilclinics.com',
  };
}

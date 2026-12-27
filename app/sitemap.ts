import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pihealth.online';

  const routes = ['', '/what-we-measure', '/privacy', '/terms', '/contact', '/data-deletion'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : route === '/what-we-measure' ? 0.9 : 0.8,
    })
  );

  return routes;
}

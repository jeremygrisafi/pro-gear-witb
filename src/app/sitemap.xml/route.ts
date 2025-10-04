import { db } from '@/lib/db';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://progeargolf.com';

  // Get all players for dynamic routes
  const players = await db.player.findMany({
    select: { slug: true, lastUpdated: true },
    orderBy: { lastUpdated: 'desc' },
  });

  // Static routes
  const staticRoutes = [
    {
      url: '',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: '/players',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: '/search',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: '/compare',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  // Dynamic player routes
  const playerRoutes = players.map((player) => ({
    url: `/players/${player.slug}`,
    lastModified: player.lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const allRoutes = [...staticRoutes, ...playerRoutes];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${route.lastModified.toISOString()}</lastmod>
    <changefreq>${route.changeFrequency}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}

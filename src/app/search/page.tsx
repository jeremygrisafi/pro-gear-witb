import Link from 'next/link';
import { Metadata } from 'next';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import { db } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Search - Pro Golfer Gear',
  description:
    "Search for professional golfers, equipment, brands, and gear. Find what you're looking for in our comprehensive golf database.",
  openGraph: {
    title: 'Search - Pro Golfer Gear',
    description:
      "Search for professional golfers, equipment, brands, and gear. Find what you're looking for in our comprehensive golf database.",
    type: 'website',
    siteName: 'Pro Golfer Gear',
  },
};

async function getSearchResults(query: string) {
  if (!query || query.trim().length < 2) {
    return { players: [], gear: [], totalResults: 0, query: '' };
  }

  try {
    const [players, gear] = await Promise.all([
      db.player.findMany({
        where: {
          OR: [
            { name: { contains: query } },
            { nationality: { contains: query } },
            { bio: { contains: query } },
          ],
        },
        select: {
          id: true,
          name: true,
          slug: true,
          imageUrl: true,
          nationality: true,
          lastUpdated: true,
          _count: {
            select: {
              bagSlots: true,
            },
          },
        },
        take: 10,
      }),
      db.gearItem.findMany({
        where: {
          OR: [
            { brand: { contains: query } },
            { model: { contains: query } },
            { category: { contains: query } },
          ],
        },
        include: {
          bagSlots: {
            select: {
              id: true,
              slotName: true,
              player: {
                select: {
                  name: true,
                  slug: true,
                  nationality: true,
                },
              },
            },
            take: 3,
          },
          affiliateLinks: {
            where: { active: true },
            select: {
              id: true,
              merchant: true,
              url: true,
            },
            take: 1,
          },
        },
        take: 20,
      }),
    ]);

    const totalResults = players.length + gear.length;

    return { players, gear, totalResults, query };
  } catch (error) {
    console.error('Search error:', error);
    return { players: [], gear: [], totalResults: 0, query };
  }
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || '';
  const { players, gear, totalResults } = await getSearchResults(query);

  return (
    <div className="space-y-8">
      <Card>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Search Results
        </h1>

        {/* Search Form */}
        <form method="GET" className="mb-8">
          <div className="flex gap-4">
            <input
              type="text"
              name="q"
              placeholder="Search players, gear, brands..."
              defaultValue={query}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
            <Button type="submit">Search</Button>
          </div>
        </form>

        {!query && (
          <EmptyState
            icon="🔍"
            title="Search for players and gear"
            description="Enter a search term above to find players, equipment, brands, or gear categories."
          />
        )}

        {query && totalResults === 0 && (
          <EmptyState
            icon="😕"
            title="No results found"
            description={`We couldn't find any results for "${query}". Try different keywords.`}
            action={
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <p>Try searching for:</p>
                <ul className="mt-2 space-y-1">
                  <li>• Player names (e.g., &quot;Sample Pro&quot;)</li>
                  <li>
                    • Equipment brands (e.g., &quot;TaylorMade&quot;,
                    &quot;Titleist&quot;)
                  </li>
                  <li>
                    • Equipment models (e.g., &quot;Stealth&quot;, &quot;Pro
                    V1&quot;)
                  </li>
                  <li>
                    • Categories (e.g., &quot;driver&quot;, &quot;iron&quot;,
                    &quot;putter&quot;)
                  </li>
                </ul>
              </div>
            }
          />
        )}

        {query && totalResults > 0 && (
          <>
            {/* Results Summary */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300">
                Found <span className="font-semibold">{totalResults}</span>{' '}
                results for &quot;<span className="font-semibold">{query}</span>
                &quot;
              </p>
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                <span>{players.length} players</span>
                <span className="mx-2">•</span>
                <span>{gear.length} gear items</span>
              </div>
            </div>

            {/* Players Results */}
            {players.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Players ({players.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {players.map((player: any) => (
                    <Link
                      key={player.id}
                      href={`/players/${player.slug}`}
                      className="group block bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        {player.imageUrl && (
                          <img
                            src={player.imageUrl}
                            alt={player.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                            {player.name}
                          </h3>
                          {player.nationality && (
                            <p className="text-sm text-gray-600">
                              {player.nationality}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        View complete WITB setup →
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Gear Results */}
            {gear.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Gear Items ({gear.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gear.map((item: any) => (
                    <div
                      key={item.id}
                      className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors"
                    >
                      <div className="mb-4">
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {item.brand} {item.model}
                        </h3>
                        <p className="text-sm text-gray-600 capitalize">
                          {item.category}
                        </p>
                      </div>

                      {/* Specifications Preview */}
                      {item.specs && typeof item.specs === 'object' && (
                        <div className="text-sm text-gray-600 mb-4">
                          {Object.entries(item.specs as Record<string, any>)
                            .slice(0, 2)
                            .map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <span className="capitalize">{key}:</span>
                                <span className="font-medium">
                                  {String(value)}
                                </span>
                              </div>
                            ))}
                        </div>
                      )}

                      {/* Used By Players */}
                      {item.bagSlots.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">
                            Used by ({item.bagSlots.length}):
                          </h4>
                          <div className="space-y-1">
                            {item.bagSlots.slice(0, 3).map((slot: any) => (
                              <Link
                                key={slot.id}
                                href={`/players/${slot.player.slug}#${slot.slotName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                                className="block text-sm text-green-600 hover:text-green-700"
                              >
                                {slot.player.name} ({slot.slotName})
                              </Link>
                            ))}
                            {item.bagSlots.length > 3 && (
                              <p className="text-xs text-gray-500">
                                +{item.bagSlots.length - 3} more players
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}

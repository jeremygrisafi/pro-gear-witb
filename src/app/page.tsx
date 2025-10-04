import Link from 'next/link';
import { db } from '@/lib/db';
import { Metadata } from 'next';
import SearchInput from '@/components/SearchInput';

export const metadata: Metadata = {
  title: 'Pro Golfer Gear - Professional Golf Equipment Database',
  description:
    "Discover what's in the bag of professional golfers worldwide. Browse equipment, compare setups, and find the gear used by your favorite players.",
  openGraph: {
    title: 'Pro Golfer Gear - Professional Golf Equipment Database',
    description:
      "Discover what's in the bag of professional golfers worldwide. Browse equipment, compare setups, and find the gear used by your favorite players.",
    type: 'website',
    siteName: 'Pro Golfer Gear',
  },
};

async function getStats() {
  const [playerCount, gearCount, totalBagSlots] = await Promise.all([
    db.player.count(),
    db.gearItem.count(),
    db.bagSlot.count(),
  ]);

  return { playerCount, gearCount, totalBagSlots };
}

async function getTrendingPlayers() {
  return db.player.findMany({
    take: 6,
    orderBy: { lastUpdated: 'desc' },
    include: {
      bagSlots: {
        include: {
          gearItem: true,
        },
      },
      _count: {
        select: {
          bagSlots: true,
        },
      },
    },
  });
}

export default async function Home() {
  const [stats, trendingPlayers] = await Promise.all([
    getStats(),
    getTrendingPlayers(),
  ]);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl shadow-lg p-12">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Discover What's In The Bag
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            Explore the equipment used by professional golfers worldwide.
            Compare setups, find gear, and get inspired by the pros.
          </p>

          {/* Search Input */}
          <div className="max-w-2xl mx-auto mb-12">
            <SearchInput />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {stats.playerCount}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Professional Players
              </h3>
              <p className="text-gray-600 text-sm">
                Track equipment from top golfers
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {stats.gearCount}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Gear Items
              </h3>
              <p className="text-gray-600 text-sm">
                Comprehensive equipment database
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {stats.totalBagSlots}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Bag Setups
              </h3>
              <p className="text-gray-600 text-sm">
                Complete WITB configurations
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Players */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Trending Players</h2>
          <Link
            href="/players"
            className="text-green-600 hover:text-green-700 font-semibold flex items-center"
          >
            View All Players
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingPlayers.map((player) => (
            <Link
              key={player.id}
              href={`/players/${player.slug}`}
              className="group block bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-all duration-200 hover:shadow-md"
            >
              <div className="flex items-center space-x-4 mb-4">
                {player.imageUrl ? (
                  <img
                    src={player.imageUrl}
                    alt={player.name}
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏌️</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors text-lg">
                    {player.name}
                  </h3>
                  {player.nationality && (
                    <p className="text-sm text-gray-600">
                      {player.nationality}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                <span className="flex items-center">
                  <span className="mr-1">🏌️</span>
                  {player._count.bagSlots} clubs in bag
                </span>
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                  Updated {new Date(player.lastUpdated).toLocaleDateString()}
                </span>
              </div>

              {/* Recent Gear Preview */}
              <div className="border-t pt-3">
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Recent Gear
                </h4>
                <div className="space-y-1">
                  {player.bagSlots.slice(0, 2).map((slot) => (
                    <div
                      key={slot.id}
                      className="flex justify-between text-xs text-gray-600"
                    >
                      <span className="font-medium">{slot.slotName}:</span>
                      <span className="truncate ml-2">
                        {slot.gearItem.brand} {slot.gearItem.model}
                      </span>
                    </div>
                  ))}
                  {player.bagSlots.length > 2 && (
                    <div className="text-xs text-gray-500">
                      +{player.bagSlots.length - 2} more items
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Why Choose Pro Golfer Gear?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-green-600 text-5xl mb-4">🏌️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Professional Equipment
            </h3>
            <p className="text-gray-600">
              Access the exact clubs, balls, and accessories used by
              professional golfers on tour
            </p>
          </div>

          <div className="text-center">
            <div className="text-blue-600 text-5xl mb-4">⚖️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Compare Setups
            </h3>
            <p className="text-gray-600">
              Side-by-side comparisons of different players' equipment choices
              and configurations
            </p>
          </div>

          <div className="text-center">
            <div className="text-purple-600 text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Smart Search
            </h3>
            <p className="text-gray-600">
              Find players, equipment, and brands with our comprehensive search
              functionality
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

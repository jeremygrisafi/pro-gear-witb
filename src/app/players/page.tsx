import Link from 'next/link';
import { db } from '@/lib/db';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Professional Golfers - Pro Golfer Gear',
  description:
    "Browse professional golfers and their equipment setups. Discover what's in the bag of your favorite players.",
  openGraph: {
    title: 'Professional Golfers - Pro Golfer Gear',
    description:
      "Browse professional golfers and their equipment setups. Discover what's in the bag of your favorite players.",
    type: 'website',
    siteName: 'Pro Golfer Gear',
  },
};

const PLAYERS_PER_PAGE = 12;

async function getPlayers(page: number = 1) {
  const skip = (page - 1) * PLAYERS_PER_PAGE;

  const [players, totalCount] = await Promise.all([
    db.player.findMany({
      skip,
      take: PLAYERS_PER_PAGE,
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
            sources: true,
            updates: true,
          },
        },
      },
    }),
    db.player.count(),
  ]);

  const totalPages = Math.ceil(totalCount / PLAYERS_PER_PAGE);

  return {
    players,
    totalCount,
    totalPages,
    currentPage: page,
  };
}

function Pagination({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxVisiblePages = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center space-x-2 mt-8">
      {currentPage > 1 && (
        <Link
          href={`/players?page=${currentPage - 1}`}
          className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700"
        >
          Previous
        </Link>
      )}

      {startPage > 1 && (
        <>
          <Link
            href="/players?page=1"
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700"
          >
            1
          </Link>
          {startPage > 2 && <span className="px-2 text-gray-500">...</span>}
        </>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={`/players?page=${page}`}
          className={`px-3 py-2 text-sm font-medium rounded-md ${
            page === currentPage
              ? 'text-white bg-green-600 border border-green-600'
              : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50 hover:text-gray-700'
          }`}
        >
          {page}
        </Link>
      ))}

      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="px-2 text-gray-500">...</span>
          )}
          <Link
            href={`/players?page=${totalPages}`}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700"
          >
            {totalPages}
          </Link>
        </>
      )}

      {currentPage < totalPages && (
        <Link
          href={`/players?page=${currentPage + 1}`}
          className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700"
        >
          Next
        </Link>
      )}
    </div>
  );
}

export default async function PlayersPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const page = parseInt(searchParams.page || '1', 10);
  const { players, totalCount, totalPages, currentPage } =
    await getPlayers(page);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Professional Golfers
            </h1>
            <p className="text-gray-600">
              Browse {totalCount} professional golfers and their equipment
              setups
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search players..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
            <option value="">All Nationalities</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="Australia">Australia</option>
            <option value="Japan">Japan</option>
            <option value="South Korea">South Korea</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
            <option value="">Sort by</option>
            <option value="recent">Recently Updated</option>
            <option value="name">Name A-Z</option>
            <option value="nationality">Nationality</option>
          </select>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <Link
              key={player.id}
              href={`/players/${player.slug}`}
              className="group block bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start space-x-4 mb-4">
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
                    <p className="text-sm text-gray-600 mb-1">
                      {player.nationality}
                    </p>
                  )}
                  <div className="text-xs text-gray-500">
                    Updated {new Date(player.lastUpdated).toLocaleDateString()}
                  </div>
                </div>
              </div>

              {player.bio && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {player.bio}
                </p>
              )}

              {/* Stats */}
              <div className="flex justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <span>🏌️</span>
                  <span>{player._count.bagSlots} clubs</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span>📰</span>
                  <span>{player._count.sources} sources</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span>🔄</span>
                  <span>{player._count.updates} updates</span>
                </div>
              </div>

              {/* Recent Gear Preview */}
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Recent Gear
                </h4>
                <div className="space-y-1">
                  {player.bagSlots.slice(0, 3).map((slot) => (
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
                  {player.bagSlots.length > 3 && (
                    <div className="text-xs text-gray-500">
                      +{player.bagSlots.length - 3} more items
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {players.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🏌️</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No players found
            </h3>
            <p className="text-gray-600">
              Check back later for new professional golfer profiles.
            </p>
          </div>
        )}

        <Pagination currentPage={currentPage} totalPages={totalPages} />
      </div>
    </div>
  );
}

import { db } from '@/lib/db';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compare Players - Pro Golfer Gear',
  description:
    'Compare equipment setups between professional golfers. See side-by-side comparisons of clubs, balls, and accessories.',
  openGraph: {
    title: 'Compare Players - Pro Golfer Gear',
    description:
      'Compare equipment setups between professional golfers. See side-by-side comparisons of clubs, balls, and accessories.',
    type: 'website',
    siteName: 'Pro Golfer Gear',
  },
};

async function getPlayers() {
  return db.player.findMany({
    orderBy: { name: 'asc' },
    select: {
      id: true,
      name: true,
      slug: true,
      nationality: true,
      imageUrl: true,
    },
  });
}

async function getPlayerWithBag(slug: string) {
  return db.player.findUnique({
    where: { slug },
    include: {
      bagSlots: {
        include: {
          gearItem: true,
        },
        orderBy: {
          slotName: 'asc',
        },
      },
    },
  });
}

export default async function ComparePage({
  searchParams,
}: {
  searchParams: { player1?: string; player2?: string };
}) {
  const players = await getPlayers();

  const player1Slug = searchParams.player1;
  const player2Slug = searchParams.player2;

  const [player1, player2] = await Promise.all([
    player1Slug ? getPlayerWithBag(player1Slug) : null,
    player2Slug ? getPlayerWithBag(player2Slug) : null,
  ]);

  // Group bag slots by category for comparison
  const groupBagSlotsByCategory = (bagSlots: any[]) => {
    const grouped = bagSlots.reduce(
      (acc, slot) => {
        const category = slot.gearItem.category;
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(slot);
        return acc;
      },
      {} as Record<string, any[]>
    );

    // Sort each category by slotName
    Object.keys(grouped).forEach((category) => {
      grouped[category].sort((a: any, b: any) =>
        a.slotName.localeCompare(b.slotName)
      );
    });

    return grouped;
  };

  const player1Bag = player1 ? groupBagSlotsByCategory(player1.bagSlots) : {};
  const player2Bag = player2 ? groupBagSlotsByCategory(player2.bagSlots) : {};

  const allCategories = new Set([
    ...Object.keys(player1Bag),
    ...Object.keys(player2Bag),
  ]);

  const categoryOrder = [
    'driver',
    'fairway',
    'hybrid',
    'iron',
    'wedge',
    'putter',
    'ball',
    'shoes',
    'glove',
    'apparel',
    'accessory',
  ];

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      driver: '🏌️',
      fairway: '🌳',
      hybrid: '🔄',
      iron: '⚡',
      wedge: '🎯',
      putter: '🏆',
      ball: '⚪',
      shoes: '👟',
      glove: '🧤',
      apparel: '👕',
      accessory: '⌚',
    };
    return icons[category] || '🏌️';
  };

  const getCategoryName = (category: string) => {
    const names: Record<string, string> = {
      driver: 'Driver',
      fairway: 'Fairway Woods',
      hybrid: 'Hybrids',
      iron: 'Irons',
      wedge: 'Wedges',
      putter: 'Putter',
      ball: 'Golf Ball',
      shoes: 'Shoes',
      glove: 'Glove',
      apparel: 'Apparel',
      accessory: 'Accessories',
    };
    return names[category] || category;
  };

  const findMatchingSlot = (
    player1Slots: any[],
    player2Slots: any[],
    slotName: string
  ) => {
    const slot1 = player1Slots.find((s) => s.slotName === slotName);
    const slot2 = player2Slots.find((s) => s.slotName === slotName);
    return { slot1, slot2 };
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Compare Players
        </h1>

        {/* Player Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Player 1
            </label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              defaultValue={player1Slug || ''}
              onChange={(e) => {
                const url = new URL(window.location.href);
                url.searchParams.set('player1', e.target.value);
                window.location.href = url.toString();
              }}
            >
              <option value="">Select a player...</option>
              {players.map((player) => (
                <option key={player.id} value={player.slug}>
                  {player.name}{' '}
                  {player.nationality && `(${player.nationality})`}
                </option>
              ))}
            </select>
            {player1 && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {player1.imageUrl && (
                    <img
                      src={player1.imageUrl}
                      alt={player1.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {player1.name}
                    </h3>
                    {player1.nationality && (
                      <p className="text-sm text-gray-600">
                        {player1.nationality}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Player 2
            </label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              defaultValue={player2Slug || ''}
              onChange={(e) => {
                const url = new URL(window.location.href);
                url.searchParams.set('player2', e.target.value);
                window.location.href = url.toString();
              }}
            >
              <option value="">Select a player...</option>
              {players.map((player) => (
                <option key={player.id} value={player.slug}>
                  {player.name}{' '}
                  {player.nationality && `(${player.nationality})`}
                </option>
              ))}
            </select>
            {player2 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {player2.imageUrl && (
                    <img
                      src={player2.imageUrl}
                      alt={player2.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {player2.name}
                    </h3>
                    {player2.nationality && (
                      <p className="text-sm text-gray-600">
                        {player2.nationality}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {!player1 && !player2 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">⚖️</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Select two players to compare
            </h3>
            <p className="text-gray-600">
              Choose players from the dropdowns above to see a side-by-side
              comparison of their equipment.
            </p>
          </div>
        )}

        {player1 && player2 && (
          <div className="space-y-8">
            {/* Comparison Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gray-50 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {player1.bagSlots.length}
                </div>
                <div className="text-sm text-gray-600">
                  Items in {player1.name}'s bag
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {player2.bagSlots.length}
                </div>
                <div className="text-sm text-gray-600">
                  Items in {player2.name}'s bag
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {allCategories.size}
                </div>
                <div className="text-sm text-gray-600">Categories covered</div>
              </div>
            </div>

            {/* Equipment Comparison */}
            <div className="space-y-8">
              {categoryOrder
                .filter((category) => allCategories.has(category))
                .map((category) => {
                  const player1Slots = player1Bag[category] || [];
                  const player2Slots = player2Bag[category] || [];
                  const allSlotNames = new Set([
                    ...player1Slots.map((s: any) => s.slotName),
                    ...player2Slots.map((s: any) => s.slotName),
                  ]);

                  return (
                    <div
                      key={category}
                      className="border border-gray-200 rounded-lg p-6"
                    >
                      <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                        <span className="mr-2">
                          {getCategoryIcon(category)}
                        </span>
                        {getCategoryName(category)}
                      </h3>

                      <div className="space-y-4">
                        {Array.from(allSlotNames).map((slotName) => {
                          const { slot1, slot2 } = findMatchingSlot(
                            player1Slots,
                            player2Slots,
                            slotName
                          );

                          return (
                            <div
                              key={slotName}
                              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                            >
                              <div
                                className={`p-4 rounded-lg ${slot1 ? 'bg-green-50' : 'bg-gray-100'}`}
                              >
                                <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                                  <span className="mr-2">{player1.name}</span>
                                  <span className="text-sm text-gray-500">
                                    ({slotName})
                                  </span>
                                </h4>
                                {slot1 ? (
                                  <div>
                                    <p className="font-semibold text-gray-800 mb-2">
                                      {slot1.gearItem.brand}{' '}
                                      {slot1.gearItem.model}
                                    </p>
                                    {slot1.gearItem.specs &&
                                      typeof slot1.gearItem.specs ===
                                        'object' && (
                                        <div className="text-sm text-gray-600 space-y-1">
                                          {Object.entries(
                                            slot1.gearItem.specs as Record<
                                              string,
                                              any
                                            >
                                          )
                                            .slice(0, 3)
                                            .map(([key, value]) => (
                                              <div
                                                key={key}
                                                className="flex justify-between"
                                              >
                                                <span className="capitalize">
                                                  {key}:
                                                </span>
                                                <span className="font-medium">
                                                  {String(value)}
                                                </span>
                                              </div>
                                            ))}
                                        </div>
                                      )}
                                  </div>
                                ) : (
                                  <p className="text-gray-500 italic">
                                    No equipment in this slot
                                  </p>
                                )}
                              </div>

                              <div
                                className={`p-4 rounded-lg ${slot2 ? 'bg-blue-50' : 'bg-gray-100'}`}
                              >
                                <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                                  <span className="mr-2">{player2.name}</span>
                                  <span className="text-sm text-gray-500">
                                    ({slotName})
                                  </span>
                                </h4>
                                {slot2 ? (
                                  <div>
                                    <p className="font-semibold text-gray-800 mb-2">
                                      {slot2.gearItem.brand}{' '}
                                      {slot2.gearItem.model}
                                    </p>
                                    {slot2.gearItem.specs &&
                                      typeof slot2.gearItem.specs ===
                                        'object' && (
                                        <div className="text-sm text-gray-600 space-y-1">
                                          {Object.entries(
                                            slot2.gearItem.specs as Record<
                                              string,
                                              any
                                            >
                                          )
                                            .slice(0, 3)
                                            .map(([key, value]) => (
                                              <div
                                                key={key}
                                                className="flex justify-between"
                                              >
                                                <span className="capitalize">
                                                  {key}:
                                                </span>
                                                <span className="font-medium">
                                                  {String(value)}
                                                </span>
                                              </div>
                                            ))}
                                        </div>
                                      )}
                                  </div>
                                ) : (
                                  <p className="text-gray-500 italic">
                                    No equipment in this slot
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

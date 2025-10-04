import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { Metadata } from 'next';
import PlayerHeader from '@/components/PlayerHeader';
import Card from '@/components/ui/Card';
import {
  Table,
  TableHeader,
  TableBody,
  TableHeaderCell,
} from '@/components/ui/Table';
import SlotRow from '@/components/SlotRow';
import JsonLdSchema from '@/components/JsonLdSchema';

async function getPlayer(slug: string) {
  return db.player.findUnique({
    where: { slug },
    include: {
      bagSlots: {
        include: {
          gearItem: {
            include: {
              affiliateLinks: {
                where: { active: true },
                orderBy: { createdAt: 'asc' }, // First created = primary
              },
            },
          },
        },
        orderBy: {
          slotName: 'asc',
        },
      },
      sources: {
        orderBy: {
          dateChecked: 'desc',
        },
      },
      updates: {
        orderBy: {
          changedAt: 'desc',
        },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const player = await getPlayer(slug);

  if (!player) {
    return {
      title: 'Player Not Found - Pro Golfer Gear',
      description: 'The requested player could not be found.',
    };
  }

  const title = `${player.name} - What's In The Bag | Pro Golfer Gear`;
  const description = `Discover what's in the bag of ${player.name}${player.nationality ? ` (${player.nationality})` : ''}. View complete equipment setup, specifications, and recent updates.`;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://progeargolf.com';

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/players/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      siteName: 'Pro Golfer Gear',
      url: `${baseUrl}/players/${slug}`,
      images: player.imageUrl
        ? [{ url: player.imageUrl, alt: player.name }]
        : undefined,
    },
  };
}

export async function generateStaticParams() {
  const players = await db.player.findMany({
    select: { slug: true },
  });

  return players.map((player) => ({
    slug: player.slug,
  }));
}

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const player = await getPlayer(slug);

  if (!player) {
    notFound();
  }

  // Define the exact order for bag slots
  const slotOrder = [
    'Driver',
    'Fairway',
    'Hybrid/Utility',
    'Irons',
    'Wedges',
    'Putter',
    'Ball',
    'Shoes',
    'Apparel',
    'Accessories',
  ];

  // Sort bag slots by the specified order
  const getSlotOrder = (slotName: string) => {
    const index = slotOrder.indexOf(slotName);
    return index !== -1 ? index : 999;
  };

  const sortedBagSlots = [...player.bagSlots].sort((a, b) => {
    return getSlotOrder(a.slotName) - getSlotOrder(b.slotName);
  });

  return (
    <>
      <JsonLdSchema player={player} />
      <div className="space-y-8">
        {/* Player Header */}
        <PlayerHeader
          name={player.name}
          imageUrl={player.imageUrl}
          nationality={player.nationality}
          bio={player.bio}
          lastUpdated={player.lastUpdated}
          bagSlotsCount={player.bagSlots.length}
          sourcesCount={player.sources.length}
          updatesCount={player.updates.length}
          slug={player.slug}
        />

        {/* What's In The Bag Table */}
        <Card padding="none">
          <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              What's In The Bag
            </h2>
          </div>

          <Table>
            <TableHeader>
              <tr>
                <TableHeaderCell className="px-8">Club</TableHeaderCell>
                <TableHeaderCell>Brand & Model</TableHeaderCell>
                <TableHeaderCell>Key Specs</TableHeaderCell>
                <TableHeaderCell align="right" className="px-8">
                  Shop
                </TableHeaderCell>
              </tr>
            </TableHeader>
            <TableBody>
              {sortedBagSlots.map((slot) => (
                <SlotRow key={slot.id} slot={slot} />
              ))}
            </TableBody>
          </Table>
        </Card>

        {/* Sources Section */}
        {player.sources.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Sources</h2>
            <div className="mb-4 text-sm text-gray-600">
              Last updated:{' '}
              {new Date(player.sources[0].dateChecked).toLocaleDateString()}
            </div>
            <div className="space-y-3">
              {player.sources.map((source) => (
                <div
                  key={source.id}
                  className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0"
                >
                  <div>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 font-medium text-sm"
                    >
                      {source.title}
                    </a>
                    <p className="text-xs text-gray-500 mt-1">
                      Checked{' '}
                      {new Date(source.dateChecked).toLocaleDateString()}
                    </p>
                  </div>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-gray-600 text-sm"
                  >
                    ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Changelog Section */}
        {player.updates.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Changelog</h2>
            <div className="space-y-4">
              {player.updates.map((update) => (
                <div key={update.id} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 text-sm">{update.note}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(update.changedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

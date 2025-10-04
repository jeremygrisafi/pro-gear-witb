import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query || query.trim().length < 2) {
    return NextResponse.json({
      players: [],
      gear: [],
      totalResults: 0,
    });
  }

  const searchTerm = query.trim();

  try {
    // Search players by name
    const players = await db.player.findMany({
      where: {
        name: {
          contains: searchTerm,
        },
      },
      select: {
        id: true,
        name: true,
        slug: true,
        imageUrl: true,
        nationality: true,
      },
      take: 10,
    });

    // Search gear items by brand and model
    const gearItems = await db.gearItem.findMany({
      where: {
        OR: [
          {
            brand: {
              contains: searchTerm,
            },
          },
          {
            model: {
              contains: searchTerm,
            },
          },
          {
            AND: [
              {
                brand: {
                  contains: searchTerm.split(' ')[0] || '',
                },
              },
              {
                model: {
                  contains: searchTerm.split(' ')[1] || '',
                },
              },
            ],
          },
        ],
      },
      include: {
        bagSlots: {
          include: {
            player: {
              select: {
                id: true,
                name: true,
                slug: true,
                imageUrl: true,
                nationality: true,
              },
            },
          },
        },
      },
      take: 20,
    });

    // Filter gear items to only show those with associated players
    const gearWithPlayers = gearItems.filter(
      (gear) => gear.bagSlots.length > 0
    );

    const totalResults = players.length + gearWithPlayers.length;

    return NextResponse.json({
      players,
      gear: gearWithPlayers,
      totalResults,
      query: searchTerm,
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}

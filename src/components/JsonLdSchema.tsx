interface Player {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
  nationality?: string | null;
  bio?: string | null;
  lastUpdated: Date;
  bagSlots: Array<{
    slotName: string;
    gearItem: {
      brand: string;
      model: string;
      category: string;
    };
  }>;
}

interface JsonLdSchemaProps {
  player: Player;
}

export default function JsonLdSchema({ player }: JsonLdSchemaProps) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://progeargolf.com';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/players/${player.slug}#person`,
    name: player.name,
    url: `${baseUrl}/players/${player.slug}`,
    ...(player.imageUrl && { image: player.imageUrl }),
    ...(player.nationality && { nationality: player.nationality }),
    ...(player.bio && { description: player.bio }),
    jobTitle: 'Professional Golfer',
    sport: 'Golf',
    knowsAbout: [
      'Golf',
      'Professional Golf',
      'Golf Equipment',
      ...player.bagSlots.map(
        (slot) => `${slot.gearItem.brand} ${slot.gearItem.model}`
      ),
    ],
    memberOf: {
      '@type': 'SportsTeam',
      name: 'Professional Golf Tour',
    },
    sameAs: player.bagSlots
      .filter(
        (slot) =>
          slot.gearItem.category === 'apparel' ||
          slot.gearItem.category === 'accessory'
      )
      .map((slot) => `${baseUrl}/search?q=${slot.gearItem.brand}`),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Players',
        item: `${baseUrl}/players`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: player.name,
        item: `${baseUrl}/players/${player.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </>
  );
}

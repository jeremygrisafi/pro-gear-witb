import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create a sample player
  const player = await prisma.player.create({
    data: {
      name: 'Sample Pro',
      slug: 'sample-pro',
      imageUrl:
        'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=400&h=400&fit=crop&crop=face',
      nationality: 'USA',
      bio: 'Professional golfer with over 10 years of experience on tour. Known for precision iron play and consistent putting.',
      lastUpdated: new Date(),
    },
  });

  console.log(`✅ Created player: ${player.name}`);

  // Create gear items
  const gearItems = await Promise.all([
    // Driver
    prisma.gearItem.create({
      data: {
        brand: 'TaylorMade',
        model: 'Stealth 2 Plus',
        category: 'driver',
        specs: {
          loft: '9°',
          shaft: 'Fujikura Ventus Black 6X',
          length: '45.5"',
          weight: '305g',
          adjustability: '16g sliding weight, 3° loft sleeve',
        },
        notes: 'Tour issue head with custom CG positioning',
      },
    }),

    // Fairway Wood
    prisma.gearItem.create({
      data: {
        brand: 'Callaway',
        model: 'Paradym Triple Diamond',
        category: 'fairway',
        specs: {
          loft: '15°',
          shaft: 'Mitsubishi Tensei AV Raw White 85TX',
          length: '43"',
          volume: '175cc',
        },
        notes: 'Tour-only head with open face angle',
      },
    }),

    // Hybrid
    prisma.gearItem.create({
      data: {
        brand: 'Titleist',
        model: 'TSR3',
        category: 'hybrid',
        specs: {
          loft: '19°',
          shaft: 'Aldila Rogue Silver 110MSI 95TX',
          length: '40.5"',
        },
        notes: 'Adjustable hosel for fine-tuning',
      },
    }),

    // Irons (4-PW)
    prisma.gearItem.create({
      data: {
        brand: 'Mizuno',
        model: 'Pro 241',
        category: 'iron',
        specs: {
          set: '4-PW (7 clubs)',
          shaft: 'Nippon N.S. Pro Modus3 Tour 120 X',
          length: 'Standard',
          lie: 'Standard',
          grip: 'Golf Pride MCC Plus4',
        },
        notes: 'Tour issue heads with custom stamping',
      },
    }),

    // Wedges
    prisma.gearItem.create({
      data: {
        brand: 'Vokey',
        model: 'SM10',
        category: 'wedge',
        specs: {
          loft: '50°',
          bounce: '12°',
          grind: 'F Grind',
          shaft: 'True Temper Dynamic Gold Tour Issue S400',
          grip: 'Golf Pride Tour Velvet',
        },
        notes: 'Custom stamping and finish',
      },
    }),

    prisma.gearItem.create({
      data: {
        brand: 'Vokey',
        model: 'SM10',
        category: 'wedge',
        specs: {
          loft: '54°',
          bounce: '14°',
          grind: 'S Grind',
          shaft: 'True Temper Dynamic Gold Tour Issue S400',
          grip: 'Golf Pride Tour Velvet',
        },
        notes: 'Custom stamping and finish',
      },
    }),

    prisma.gearItem.create({
      data: {
        brand: 'Vokey',
        model: 'SM10',
        category: 'wedge',
        specs: {
          loft: '58°',
          bounce: '12°',
          grind: 'M Grind',
          shaft: 'True Temper Dynamic Gold Tour Issue S400',
          grip: 'Golf Pride Tour Velvet',
        },
        notes: 'Custom stamping and finish',
      },
    }),

    // Putter
    prisma.gearItem.create({
      data: {
        brand: 'Scotty Cameron',
        model: 'Special Select Newport 2',
        category: 'putter',
        specs: {
          length: '34"',
          lie: '71°',
          loft: '3.5°',
          weight: '350g',
          finish: 'Tour Black',
          grip: 'Scotty Cameron Matador',
        },
        notes: 'Tour issue with custom alignment line',
      },
    }),

    // Ball
    prisma.gearItem.create({
      data: {
        brand: 'Titleist',
        model: 'Pro V1x',
        category: 'ball',
        specs: {
          compression: '105',
          spin: 'High',
          feel: 'Firm',
          cover: 'Urethane',
          dimples: '388',
        },
        notes: 'Tour issue with custom number stamping',
      },
    }),

    // Shoes
    prisma.gearItem.create({
      data: {
        brand: 'FootJoy',
        model: 'Premier Series',
        category: 'shoes',
        specs: {
          size: '10.5',
          width: 'D',
          color: 'White/Black',
          waterproof: true,
          spikes: 'Soft spikes',
        },
        notes: 'Tour issue with custom fit',
      },
    }),

    // Glove
    prisma.gearItem.create({
      data: {
        brand: 'Titleist',
        model: 'Players',
        category: 'glove',
        specs: {
          size: 'Medium',
          material: 'Premium Cabretta Leather',
          color: 'White',
          closure: 'Velcro',
        },
        notes: 'Tour issue with custom logo',
      },
    }),

    // Apparel
    prisma.gearItem.create({
      data: {
        brand: 'Nike',
        model: 'Dri-FIT Tour',
        category: 'apparel',
        specs: {
          type: 'Polo Shirt',
          size: 'Large',
          material: 'Dri-FIT Performance',
          color: 'Navy Blue',
          fit: 'Athletic',
        },
        notes: 'Tour issue with custom embroidery',
      },
    }),

    // Accessory
    prisma.gearItem.create({
      data: {
        brand: 'Garmin',
        model: 'Approach S70',
        category: 'accessory',
        specs: {
          type: 'GPS Watch',
          display: '1.4" AMOLED',
          battery: 'Up to 20 days',
          features: 'GPS, Heart Rate, Sleep Tracking',
          waterproof: '5ATM',
        },
        notes: 'Tour issue with custom settings',
      },
    }),
  ]);

  console.log(`✅ Created ${gearItems.length} gear items`);

  // Create bag slots
  const bagSlots = await Promise.all([
    // Driver
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: 'Driver',
        gearItemId: gearItems[0].id,
        notes: 'Primary driver setup',
      },
    }),

    // Fairway Wood
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: '3W',
        gearItemId: gearItems[1].id,
        notes: 'Off the tee and fairway',
      },
    }),

    // Hybrid
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: '3H',
        gearItemId: gearItems[2].id,
        notes: 'Long approach shots',
      },
    }),

    // Irons
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: '4-PW',
        gearItemId: gearItems[3].id,
        notes: 'Complete iron set',
      },
    }),

    // Wedges
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: '50°',
        gearItemId: gearItems[4].id,
        notes: 'Gap wedge',
      },
    }),

    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: '54°',
        gearItemId: gearItems[5].id,
        notes: 'Sand wedge',
      },
    }),

    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: '58°',
        gearItemId: gearItems[6].id,
        notes: 'Lob wedge',
      },
    }),

    // Putter
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: 'Putter',
        gearItemId: gearItems[7].id,
        notes: 'Primary putter',
      },
    }),

    // Ball
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: 'Ball',
        gearItemId: gearItems[8].id,
        notes: 'Tournament ball',
      },
    }),

    // Shoes
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: 'Shoes',
        gearItemId: gearItems[9].id,
        notes: 'Tournament shoes',
      },
    }),

    // Glove
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: 'Glove',
        gearItemId: gearItems[10].id,
        notes: 'Primary glove',
      },
    }),

    // Apparel
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: 'Apparel',
        gearItemId: gearItems[11].id,
        notes: 'Tournament attire',
      },
    }),

    // Accessory
    prisma.bagSlot.create({
      data: {
        playerId: player.id,
        slotName: 'GPS Watch',
        gearItemId: gearItems[12].id,
        notes: 'Distance and scoring',
      },
    }),
  ]);

  console.log(`✅ Created ${bagSlots.length} bag slots`);

  // Create sources
  const sources = await Promise.all([
    prisma.source.create({
      data: {
        playerId: player.id,
        url: 'https://www.pgatour.com/players/player-name',
        title: 'PGA Tour Official Profile',
        dateChecked: new Date(),
      },
    }),
    prisma.source.create({
      data: {
        playerId: player.id,
        url: 'https://www.golfdigest.com/story/player-name-witb',
        title: 'Golf Digest WITB Feature',
        dateChecked: new Date(),
      },
    }),
  ]);

  console.log(`✅ Created ${sources.length} sources`);

  // Create affiliate links for some gear items
  const affiliateLinks = await Promise.all([
    prisma.affiliateLink.create({
      data: {
        gearItemId: gearItems[0].id, // Driver
        merchant: 'Golf Galaxy',
        url: 'https://www.golfgalaxy.com/taylormade-stealth-2-plus-driver',
        active: true,
      },
    }),
    prisma.affiliateLink.create({
      data: {
        gearItemId: gearItems[0].id, // Driver
        merchant: 'PGA Tour Superstore',
        url: 'https://www.pgatoursuperstore.com/taylormade-stealth-2-plus-driver',
        active: true,
      },
    }),
    prisma.affiliateLink.create({
      data: {
        gearItemId: gearItems[8].id, // Ball
        merchant: 'Amazon',
        url: 'https://www.amazon.com/titleist-pro-v1x-golf-balls',
        active: true,
      },
    }),
  ]);

  console.log(`✅ Created ${affiliateLinks.length} affiliate links`);

  // Create updates
  const updates = await Promise.all([
    prisma.update.create({
      data: {
        playerId: player.id,
        note: 'Added new TaylorMade Stealth 2 Plus driver to bag',
        changedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      },
    }),
    prisma.update.create({
      data: {
        playerId: player.id,
        note: 'Switched to Titleist Pro V1x golf ball',
        changedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
      },
    }),
    prisma.update.create({
      data: {
        playerId: player.id,
        note: 'Updated wedge setup with new Vokey SM10 wedges',
        changedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000), // 21 days ago
      },
    }),
  ]);

  console.log(`✅ Created ${updates.length} updates`);

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

/* eslint-disable no-console */
/**
 * Isi database dengan data contoh (20 cocktail + 30 ingredient).
 *
 *   npm run seed            -> upsert data contoh (data lain tidak dihapus)
 *   npm run seed -- --reset -> hapus SEMUA cocktail & ingredient dulu
 *
 * Demi keamanan, script menolak jalan di database selain localhost
 * kecuali ditambah --force.
 */
const mongoose = require('mongoose');

const config = require('../src/core/config');
const Cocktail = require('../src/models/cocktailModel');
const Ingredient = require('../src/models/ingredientModel');

const args = process.argv.slice(2);
const RESET = args.includes('--reset');
const FORCE = args.includes('--force');

const STAMP = new Date().toISOString().slice(0, 19).replace('T', ' ');

// [IngredientId, Name, Type, Alcohol, ABV, Description]
const INGREDIENTS = [
  [
    1,
    'Tequila',
    'Spirit',
    true,
    40,
    'Spirit suling dari agave biru, khas Meksiko.',
  ],
  [
    2,
    'Triple sec',
    'Liqueur',
    true,
    30,
    'Likuer rasa kulit jeruk, manis dan harum.',
  ],
  [3, 'Lime juice', 'Juice', false, null, 'Perasan jeruk nipis segar.'],
  [
    4,
    'White rum',
    'Spirit',
    true,
    40,
    'Rum bening dengan rasa ringan dan manis.',
  ],
  [5, 'Mint', 'Herb', false, null, 'Daun mint segar untuk aroma dan hiasan.'],
  [6, 'Sugar', 'Sweetener', false, null, 'Gula pasir, pemanis dasar koktail.'],
  [7, 'Soda water', 'Mixer', false, null, 'Air berkarbonasi tanpa rasa.'],
  [
    8,
    'Bourbon',
    'Spirit',
    true,
    45,
    'Whiskey Amerika dari jagung, diperam di tong ek.',
  ],
  [
    9,
    'Angostura bitters',
    'Bitters',
    true,
    44.7,
    'Bitters beraroma rempah dari Trinidad.',
  ],
  [10, 'Gin', 'Spirit', true, 40, 'Spirit beraroma juniper.'],
  [
    11,
    'Campari',
    'Liqueur',
    true,
    25,
    'Likuer pahit berwarna merah dari Italia.',
  ],
  [
    12,
    'Sweet vermouth',
    'Fortified wine',
    true,
    16,
    'Anggur fortifikasi manis beraroma herbal.',
  ],
  [
    13,
    'Dry vermouth',
    'Fortified wine',
    true,
    18,
    'Anggur fortifikasi kering beraroma herbal.',
  ],
  [
    14,
    'Vodka',
    'Spirit',
    true,
    40,
    'Spirit netral dari biji-bijian atau kentang.',
  ],
  [
    15,
    'Cranberry juice',
    'Juice',
    false,
    null,
    'Jus cranberry, asam dan sedikit manis.',
  ],
  [16, 'Lemon juice', 'Juice', false, null, 'Perasan lemon segar.'],
  [17, 'Coconut cream', 'Mixer', false, null, 'Krim kelapa kental dan manis.'],
  [18, 'Pineapple juice', 'Juice', false, null, 'Jus nanas segar.'],
  [
    19,
    'Ginger beer',
    'Mixer',
    false,
    null,
    'Minuman jahe berkarbonasi, pedas hangat.',
  ],
  [20, 'Cachaca', 'Spirit', true, 40, 'Spirit tebu khas Brasil.'],
  [21, 'Orange juice', 'Juice', false, null, 'Jus jeruk manis.'],
  [22, 'Grenadine', 'Syrup', false, null, 'Sirup delima manis berwarna merah.'],
  [
    23,
    'Tonic water',
    'Mixer',
    false,
    null,
    'Air tonik berkarbonasi dengan rasa pahit kina.',
  ],
  [24, 'Coffee liqueur', 'Liqueur', true, 20, 'Likuer rasa kopi, manis.'],
  [25, 'Espresso', 'Coffee', false, null, 'Kopi espresso yang baru diseduh.'],
  [
    26,
    'Aperol',
    'Liqueur',
    true,
    11,
    'Aperitif pahit-manis rasa jeruk oranye.',
  ],
  [27, 'Prosecco', 'Wine', true, 11, 'Anggur putih berbuih dari Italia.'],
  [
    28,
    'Whiskey',
    'Spirit',
    true,
    40,
    'Spirit suling dari biji-bijian yang diperam.',
  ],
  [29, 'Simple syrup', 'Sweetener', false, null, 'Larutan gula dan air.'],
  [30, 'Lemonade', 'Mixer', false, null, 'Minuman lemon manis dan segar.'],
];

const THUMB = (slug) => `https://example.com/images/${slug}.jpg`;

// Satu cocktail = [id, name, category, iba, alcoholic, glass, flavour,
//                  country, popular, instructions, [[ingredient, measure]...]]
const COCKTAILS = [
  [
    10001,
    'Margarita',
    'Ordinary Drink',
    'Contemporary Classics',
    true,
    'Cocktail glass',
    'Sour',
    'Mexico',
    true,
    'Kocok semua bahan dengan es, saring ke gelas cocktail berbibir garam.',
    [
      ['Tequila', '50 ml'],
      ['Triple sec', '25 ml'],
      ['Lime juice', '25 ml'],
    ],
  ],
  [
    10002,
    'Mojito',
    'Cocktail',
    'Contemporary Classics',
    true,
    'Highball glass',
    'Refreshing',
    'Cuba',
    true,
    'Tumbuk mint dengan gula dan jeruk nipis, tambah rum dan es, isi dengan soda.',
    [
      ['White rum', '45 ml'],
      ['Lime juice', '25 ml'],
      ['Sugar', '2 tsp'],
      ['Mint', '6 leaves'],
      ['Soda water', 'Top'],
    ],
  ],
  [
    10003,
    'Old Fashioned',
    'Ordinary Drink',
    'Unforgettables',
    true,
    'Old-fashioned glass',
    'Bitter',
    'USA',
    true,
    'Larutkan gula dengan bitters, tambah bourbon dan es batu, aduk perlahan.',
    [
      ['Bourbon', '45 ml'],
      ['Sugar', '1 cube'],
      ['Angostura bitters', '2 dashes'],
    ],
  ],
  [
    10004,
    'Negroni',
    'Ordinary Drink',
    'Unforgettables',
    true,
    'Old-fashioned glass',
    'Bitter',
    'Italy',
    true,
    'Aduk semua bahan dengan es di gelas, hias dengan irisan jeruk.',
    [
      ['Gin', '30 ml'],
      ['Campari', '30 ml'],
      ['Sweet vermouth', '30 ml'],
    ],
  ],
  [
    10005,
    'Daiquiri',
    'Ordinary Drink',
    'Unforgettables',
    true,
    'Cocktail glass',
    'Sour',
    'Cuba',
    false,
    'Kocok semua bahan dengan es, saring ke gelas cocktail dingin.',
    [
      ['White rum', '50 ml'],
      ['Lime juice', '25 ml'],
      ['Simple syrup', '15 ml'],
    ],
  ],
  [
    10006,
    'Cosmopolitan',
    'Cocktail',
    'Contemporary Classics',
    true,
    'Cocktail glass',
    'Sour',
    'USA',
    true,
    'Kocok semua bahan dengan es, saring ke gelas cocktail.',
    [
      ['Vodka', '40 ml'],
      ['Triple sec', '15 ml'],
      ['Cranberry juice', '30 ml'],
      ['Lime juice', '15 ml'],
    ],
  ],
  [
    10007,
    'Martini',
    'Cocktail',
    'Unforgettables',
    true,
    'Cocktail glass',
    'Dry',
    'USA',
    false,
    'Aduk gin dan vermouth dengan es, saring ke gelas cocktail.',
    [
      ['Gin', '60 ml'],
      ['Dry vermouth', '10 ml'],
    ],
  ],
  [
    10008,
    'Whiskey Sour',
    'Ordinary Drink',
    'Unforgettables',
    true,
    'Whiskey Sour glass',
    'Sour',
    'USA',
    false,
    'Kocok semua bahan dengan es, saring ke gelas berisi es.',
    [
      ['Whiskey', '45 ml'],
      ['Lemon juice', '25 ml'],
      ['Simple syrup', '15 ml'],
    ],
  ],
  [
    10009,
    'Pina Colada',
    'Cocktail',
    'Contemporary Classics',
    true,
    'Hurricane glass',
    'Sweet',
    'Puerto Rico',
    true,
    'Blender semua bahan dengan es hingga halus.',
    [
      ['White rum', '50 ml'],
      ['Coconut cream', '30 ml'],
      ['Pineapple juice', '50 ml'],
    ],
  ],
  [
    10010,
    'Moscow Mule',
    'Cocktail',
    'Contemporary Classics',
    true,
    'Copper mug',
    'Spicy',
    'USA',
    false,
    'Tuang vodka dan jeruk nipis ke mug berisi es, isi dengan ginger beer.',
    [
      ['Vodka', '45 ml'],
      ['Lime juice', '15 ml'],
      ['Ginger beer', '120 ml'],
    ],
  ],
  [
    10011,
    'Caipirinha',
    'Ordinary Drink',
    'Contemporary Classics',
    true,
    'Old-fashioned glass',
    'Sour',
    'Brazil',
    false,
    'Tumbuk jeruk nipis dengan gula, tambah cachaca dan es.',
    [
      ['Cachaca', '50 ml'],
      ['Lime juice', '25 ml'],
      ['Sugar', '2 tsp'],
    ],
  ],
  [
    10012,
    'Manhattan',
    'Cocktail',
    'Unforgettables',
    true,
    'Cocktail glass',
    'Sweet',
    'USA',
    false,
    'Aduk semua bahan dengan es, saring ke gelas cocktail.',
    [
      ['Whiskey', '50 ml'],
      ['Sweet vermouth', '20 ml'],
      ['Angostura bitters', '2 dashes'],
    ],
  ],
  [
    10013,
    'Gin Tonic',
    'Ordinary Drink',
    null,
    true,
    'Highball glass',
    'Bitter',
    'United Kingdom',
    false,
    'Tuang gin ke gelas berisi es, isi dengan tonic water.',
    [
      ['Gin', '50 ml'],
      ['Tonic water', '150 ml'],
    ],
  ],
  [
    10014,
    'Tequila Sunrise',
    'Cocktail',
    'Contemporary Classics',
    true,
    'Highball glass',
    'Sweet',
    'Mexico',
    false,
    'Tuang tequila dan jus jeruk ke gelas berisi es, teteskan grenadine.',
    [
      ['Tequila', '45 ml'],
      ['Orange juice', '90 ml'],
      ['Grenadine', '15 ml'],
    ],
  ],
  [
    10015,
    'Espresso Martini',
    'Cocktail',
    'Contemporary Classics',
    true,
    'Cocktail glass',
    'Bitter',
    'United Kingdom',
    true,
    'Kocok kuat semua bahan dengan es, saring ke gelas cocktail.',
    [
      ['Vodka', '50 ml'],
      ['Coffee liqueur', '20 ml'],
      ['Espresso', '30 ml'],
    ],
  ],
  [
    10016,
    'Aperol Spritz',
    'Ordinary Drink',
    'Contemporary Classics',
    true,
    'Wine glass',
    'Bitter',
    'Italy',
    true,
    'Tuang prosecco, Aperol, dan soda ke gelas anggur berisi es.',
    [
      ['Prosecco', '90 ml'],
      ['Aperol', '60 ml'],
      ['Soda water', '30 ml'],
    ],
  ],
  [
    10017,
    'Virgin Mojito',
    'Soft Drink',
    null,
    false,
    'Highball glass',
    'Refreshing',
    'Cuba',
    false,
    'Tumbuk mint dengan gula dan jeruk nipis, tambah es, isi dengan soda.',
    [
      ['Lime juice', '25 ml'],
      ['Sugar', '2 tsp'],
      ['Mint', '6 leaves'],
      ['Soda water', 'Top'],
    ],
  ],
  [
    10018,
    'Shirley Temple',
    'Soft Drink',
    null,
    false,
    'Highball glass',
    'Sweet',
    'USA',
    false,
    'Tuang grenadine dan jus jeruk ke gelas berisi es, aduk.',
    [
      ['Grenadine', '15 ml'],
      ['Orange juice', '60 ml'],
      ['Soda water', '120 ml'],
    ],
  ],
  [
    10019,
    'Virgin Colada',
    'Soft Drink',
    null,
    false,
    'Hurricane glass',
    'Sweet',
    'Puerto Rico',
    false,
    'Blender krim kelapa dan jus nanas dengan es hingga halus.',
    [
      ['Coconut cream', '30 ml'],
      ['Pineapple juice', '90 ml'],
    ],
  ],
  [
    10020,
    'Fresh Lemonade',
    'Soft Drink',
    null,
    false,
    'Highball glass',
    'Sour',
    'USA',
    false,
    'Campur jus lemon, sirup gula, dan soda di gelas berisi es.',
    [
      ['Lemon juice', '50 ml'],
      ['Simple syrup', '30 ml'],
      ['Soda water', '150 ml'],
    ],
  ],
];

function buildIngredient([id, name, type, alcohol, abv, description]) {
  const doc = {
    IngredientId: id,
    Name: name,
    Description: description,
    Type: type,
    Alcohol: alcohol,
    dateModified: STAMP,
  };
  if (abv !== null) doc.AlcoholByVolume = abv;
  return doc;
}

function buildCocktail(row, index) {
  const [
    id,
    name,
    category,
    iba,
    alcoholic,
    glass,
    flavour,
    country,
    popular,
    instructions,
    parts,
  ] = row;
  const doc = {
    CocktailId: id,
    Name: name,
    Category: category,
    Alcoholic: alcoholic,
    Glass: glass,
    Flavour: flavour,
    Country: country,
    Popular: popular,
    Intstructions: instructions,
    DrinkThumb: THUMB(name.toLowerCase().replace(/\s+/g, '-')),
    // dibuat berbeda-beda supaya endpoint /latest ada urutannya
    dateModified: new Date(Date.now() - (COCKTAILS.length - index) * 60000)
      .toISOString()
      .slice(0, 19)
      .replace('T', ' '),
  };
  if (iba) doc.IBA = iba;
  parts.forEach(([ingredient, measure], i) => {
    doc[`Ingredient${i + 1}`] = ingredient;
    doc[`Measure${i + 1}`] = measure;
  });
  return doc;
}

function assertSafeTarget() {
  const { hostname } = new URL(config.database.connection);
  const isLocal = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(hostname);
  console.log(`Target database: ${hostname}/${config.database.name}`);
  if (!isLocal && !FORCE) {
    console.error(
      'Ditolak: database ini bukan localhost. Jalankan ulang dengan --force jika memang sengaja.'
    );
    process.exit(1);
  }
}

async function main() {
  assertSafeTarget();

  const url = new URL(config.database.connection);
  url.pathname = `/${config.database.name}`;
  await mongoose.connect(url.toString());

  if (RESET) {
    await Promise.all([Cocktail.deleteMany({}), Ingredient.deleteMany({})]);
    console.log('Data lama dihapus (--reset).');
  }

  const upsert = (Model, key) => (doc) => ({
    replaceOne: { filter: { [key]: doc[key] }, replacement: doc, upsert: true },
  });

  const ing = await Ingredient.bulkWrite(
    INGREDIENTS.map(buildIngredient).map(upsert(Ingredient, 'IngredientId'))
  );
  const cock = await Cocktail.bulkWrite(
    COCKTAILS.map(buildCocktail).map(upsert(Cocktail, 'CocktailId'))
  );

  console.log(
    `Ingredient: ${ing.upsertedCount} baru, ${ing.modifiedCount} diperbarui`
  );
  console.log(
    `Cocktail  : ${cock.upsertedCount} baru, ${cock.modifiedCount} diperbarui`
  );
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});

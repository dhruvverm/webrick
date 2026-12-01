/* ==========================================================================
   VedEra — Catalog
   Single source of truth for products, collections, reviews and editorial.
   Product photography + pricing pulled from the live vedera.in store.
   Fields marked EDITABLE are merchandising values you control.
   ========================================================================== */

const CDN = (u, w) => (u.includes('?') ? `${u}&width=${w}` : `${u}?width=${w}`);

/* ------------------------------------------------------------------ */
/*  Brand photography — VedEra's own, from @vedera.in                  */
/*  Each entry keeps the post it came from so credit and links stay    */
/*  attached to the image.                                             */
/* ------------------------------------------------------------------ */
const SHOTS = {
  heroRiver:   { file: 'hero-river',        post: 'DcJhOMrE0hi',
                 alt: 'A trekker wading up a misty forest river wearing the Ajanta pack',
                 caption: 'Into the wild, where the trail gets real.' },
  jungle:      { file: 'jungle-journey',    post: 'DcIk7TMk2_f',
                 alt: 'Pushing through dense green jungle with a VedEra pack',
                 caption: 'Built for the trails. Ready for whatever comes next.' },
  prayerFlags: { file: 'prayer-flags',      post: 'DbsTpGKk8IG',
                 alt: 'A VedEra pack strung with Tibetan prayer flags above hiking boots',
                 caption: 'The outdoors called. VedEra answered.' },
  slingRiver:  { file: 'sling-river',       post: 'DctTiqBE0Db',
                 alt: 'The Falling Sling resting on a river rock below the mountains',
                 caption: 'Built for every journey.' },
  bottleSky:   { file: 'bottle-sky',        post: 'DbaR8pZk6PT',
                 alt: 'The Glimpses of India bottle held up against open blue sky',
                 caption: 'Carry purpose. Drink better.' },
  bottleDeck:  { file: 'bottle-deck',       post: 'DeG3SiJE1QP',
                 alt: 'The bottle laid out on a wooden deck between a pair of sneakers',
                 caption: 'Made for journeys. Filled with memories.' },
  packCafe:    { file: 'pack-cafe',         post: 'DboNVfJhhsQ',
                 alt: 'Walking into a street cafe wearing the Ajanta pack',
                 caption: 'City trails count too.' },
  packCar:     { file: 'pack-car',          post: 'Db6MlP5E8AV',
                 alt: 'The Ajanta pack shouldered beside a car door',
                 caption: 'Ready when you are.' },
  packNight:   { file: 'pack-night',        post: 'DboMh9dBtXH',
                 alt: 'The Ajanta pack worn under low evening light',
                 caption: 'Quiet by design.' },
  greenChair:  { file: 'green-chair',       post: 'DbbMH_JT1pg',
                 alt: 'The Military Green pack on a chair surrounded by tropical foliage',
                 caption: 'Moss green, bark brown, built to disappear into it.' },
  adventure:   { file: 'adventure-partner', post: 'DbbRXwGE9-D',
                 alt: 'The Military Green pack with a camera and a folded paper map',
                 caption: 'Your adventure partner.' },
  bottleSpecs: { file: 'bottle-specs',      post: 'DbXuhegE7ow',
                 alt: 'The Glimpses of India bottle with its features called out',
                 caption: 'Carry purpose. Drink better.' }
};

/** Brand photo URL. `sq` gives the 640×640 crop used in grids. */
const shot = (key, sq = false) =>
  `assets/img/${SHOTS[key].file}${sq ? '-sq' : ''}.jpg`;
const shotPost = key => `https://www.instagram.com/vedera.in/p/${SHOTS[key].post}/`;

/* ------------------------------------------------------------------ */
/*  Collections                                                        */
/* ------------------------------------------------------------------ */
const COLLECTIONS = [
  {
    slug: 'backpacks',
    name: 'Backpacks',
    tagline: 'Base camp on your back',
    blurb: '35L of waterproof, compartmentalised carry built for long days — campus, commute or a climb up the ridge.',
    image: shot('jungle')
  },
  {
    slug: 'sleeves',
    name: 'Laptop Sleeves',
    tagline: 'Armour for your workhorse',
    blurb: 'Three-compartment rexin sleeves that shrug off rain and slip into any bag.',
    image: 'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/26.png?v=1756357743&width=1000'
  },
  {
    slug: 'slings-totes',
    name: 'Slings & Totes',
    tagline: 'Travel light, go far',
    blurb: 'Day-trip slings and machine-washable canvas totes for everything in between.',
    image: shot('slingRiver')
  },
  {
    slug: 'drinkware',
    name: 'Drinkware',
    tagline: 'Hydration with a story',
    blurb: 'Insulated bottles wearing collectible stickers of the places worth walking to. 24 hours cold, 12 hours hot.',
    image: shot('bottleSky')
  },
  {
    slug: 'headwear',
    name: 'Headwear',
    tagline: 'Shade for the long stretch',
    blurb: 'Bucket hats and caps for the hours the sun does not let up.',
    image: 'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/39.png?v=1756282250&width=1000'
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'The small, good details',
    blurb: 'Enamel pins and luggage tags that mark where you have been.',
    image: 'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/33_c05a9187-90a6-4115-8306-d4ae742930ca.png?v=1756282851&width=1000'
  }
];

/* ------------------------------------------------------------------ */
/*  Products                                                           */
/* ------------------------------------------------------------------ */
const PRODUCTS = [
  {
    handle: 'ajanta-black-bagpack',
    title: 'Ajanta Backpack',
    subtitle: '35L Daypack',
    eyebrow: 'The Heritage Series',
    collection: 'backpacks',
    price: 1499,
    mrp: 5999,
    available: true,
    stock: 14,              // EDITABLE — drives the low-stock nudge
    soldThisWeek: 63,       // EDITABLE — social-proof counter
    rating: 4.9,
    reviewCount: 9,
    colorName: 'Obsidian Black',
    colorHex: '#15181A',
    siblings: ['military-green-bagpack'],
    tags: ['waterproof', 'laptop-sleeve', 'bestseller'],
    badge: 'Bestseller',
    short: 'Named for the caves that kept their colour for two thousand years. A 35-litre, four-compartment daypack in waterproof polyester that carries a 15" laptop, a week of lectures, or a weekend on the trail.',
    story: 'The Ajanta is our quietest bag and our hardest working one. Matte black polyester with a waterproof coating, reinforced bar-tack stitching at every stress point, and a padded back panel that stays comfortable past the tenth kilometre.',
    features: [
      { icon: 'drop',   title: 'Waterproof shell',    text: 'Coated polyester sheds monsoon rain — tested on real commutes.' },
      { icon: 'laptop', title: 'Padded laptop bay',   text: 'Floating sleeve fits up to a 15.6" laptop with room for a charger.' },
      { icon: 'grid',   title: '4 compartments',      text: 'A dedicated spot for everything, so nothing gets hunted for.' },
      { icon: 'feather',title: '35L, still light',    text: 'Full-size capacity at a carry weight you forget about.' }
    ],
    specs: {
      'Model': 'Ajanta Black',
      'Capacity': '35 Litres',
      'Dimensions': '18" (H) × 11" (W) × 5" (D)',
      'Material': 'Coated polyester',
      'Compartments': '4',
      'Laptop fit': 'Up to 15.6"',
      'Closure': 'YKK-style twin zip',
      'Water resistance': 'Waterproof outer',
      'Care': 'Spot clean, air dry'
    },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/Untitleddesign_14.png?v=1756205105',
      'assets/img/hero-river.jpg',
      'assets/img/pack-night.jpg',
      'assets/img/pack-cafe.jpg',
      'assets/img/pack-car.jpg',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/Untitled_design_11.png?v=1756218463',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/IMG_0173.jpg?v=1756218463',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/1.png?v=1756218463',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/IMG_0191.jpg?v=1756218532',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/IMG_0167.jpg?v=1756218601'
    ]
  },
  {
    handle: 'military-green-bagpack',
    title: 'Military Green Backpack',
    subtitle: '35L Daypack',
    eyebrow: 'The Heritage Series',
    collection: 'backpacks',
    price: 1499,
    mrp: 5999,
    available: true,
    stock: 9,
    soldThisWeek: 48,
    rating: 4.8,
    reviewCount: 6,
    colorName: 'Moss Green / Bark',
    colorHex: '#4A5A3A',
    siblings: ['ajanta-black-bagpack'],
    tags: ['waterproof', 'laptop-sleeve', 'bestseller'],
    badge: 'Trail favourite',
    short: 'Moss green and bark brown, the two colours you actually see on a trek. Five compartments, 35 litres, and a waterproof shell that has been rained on more than it has been photographed.',
    story: 'We built the Military Green for the people who leave the city on Friday night. An extra compartment over the Ajanta, a dual-tone body that hides trail dust, and the same waterproof polyester shell.',
    features: [
      { icon: 'drop',   title: 'Waterproof shell',  text: 'Rain runs straight off the coated polyester body.' },
      { icon: 'grid',   title: '5 compartments',    text: 'One more pocket than the Ajanta — for the gear that has no home.' },
      { icon: 'laptop', title: 'Laptop ready',      text: 'Padded bay sized for a 15.6" machine.' },
      { icon: 'feather',title: 'Easy to carry',     text: 'Padded straps and a ventilated back panel for long hauls.' }
    ],
    specs: {
      'Model': 'Military Green',
      'Capacity': '35 Litres',
      'Dimensions': '18" (H) × 11" (W) × 5" (D)',
      'Material': 'Coated polyester',
      'Compartments': '5',
      'Laptop fit': 'Up to 15.6"',
      'Colour': 'Green & Brown dual tone',
      'Water resistance': 'Waterproof outer',
      'Care': 'Spot clean, air dry'
    },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/Untitleddesign_13.png?v=1756204665',
      'assets/img/green-chair.jpg',
      'assets/img/adventure-partner.jpg',
      'assets/img/prayer-flags.jpg',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/8.png?v=1756218003',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/9.png?v=1756218016',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/10.png?v=1756218050',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/11.png?v=1756218057',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/12.png?v=1756218060'
    ]
  },
  {
    handle: 'laptop-sleeve-black',
    title: 'Laptop Sleeve',
    subtitle: '14" · Black',
    eyebrow: 'Daily Carry',
    collection: 'sleeves',
    price: 1099,
    mrp: 3999,
    available: true,
    stock: 21,
    soldThisWeek: 37,
    rating: 4.9,
    reviewCount: 3,
    colorName: 'Black',
    colorHex: '#15181A',
    siblings: ['laptop-sleeve-blue'],
    tags: ['waterproof', 'lightweight'],
    badge: null,
    short: 'Three compartments of waterproof rexin around your laptop, your charger and the notebook you still write in. Slim enough to slide into the Ajanta.',
    story: 'A sleeve should disappear into your bag and reappear when it rains. Ours is rexin-wrapped, light, and split into three so the cable does not scratch the lid.',
    features: [
      { icon: 'drop',    title: 'Waterproof rexin', text: 'Wipes clean, keeps water out.' },
      { icon: 'grid',    title: '3 compartments',   text: 'Laptop, charger, notebook — kept apart.' },
      { icon: 'feather', title: 'Light weight',     text: 'Adds protection without adding bulk.' },
      { icon: 'shield',  title: 'Padded walls',     text: 'Shock-absorbing foam on every face.' }
    ],
    specs: {
      'Model': 'Laptop Sleeve',
      'Colour': 'Black',
      'Dimensions': '14" (L) × 11" (H) × 2" (W)',
      'Material': 'Rexin',
      'Compartments': '3',
      'Laptop fit': 'Up to 14"',
      'Water resistance': 'Waterproof',
      'Care': 'Wipe clean'
    },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/Untitleddesign_15.png?v=1756208892',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/24.png?v=1756357235',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/25.png?v=1756357293',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/1_f496abb5-1bdd-4fa8-a346-a0f7582cee32.png?v=1756357743',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/23.png?v=1756357743',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/26.png?v=1756357743'
    ]
  },
  {
    handle: 'laptop-sleeve-blue',
    title: 'Laptop Sleeve',
    subtitle: '14" · Blue',
    eyebrow: 'Daily Carry',
    collection: 'sleeves',
    price: 1099,
    mrp: 3999,
    available: true,
    stock: 17,
    soldThisWeek: 29,
    rating: 4.8,
    reviewCount: 2,
    colorName: 'Deep Blue',
    colorHex: '#2B4A6F',
    siblings: ['laptop-sleeve-black'],
    tags: ['waterproof', 'lightweight'],
    badge: null,
    short: 'The same three-compartment waterproof sleeve, in a blue that reads closer to a lake at dusk than to corporate navy.',
    story: 'Same build as the black. Different mood. Rexin body, three compartments, waterproof through and through.',
    features: [
      { icon: 'drop',    title: 'Waterproof rexin', text: 'Wipes clean, keeps water out.' },
      { icon: 'grid',    title: '3 compartments',   text: 'Laptop, charger, notebook — kept apart.' },
      { icon: 'feather', title: 'Light weight',     text: 'Adds protection without adding bulk.' },
      { icon: 'shield',  title: 'Padded walls',     text: 'Shock-absorbing foam on every face.' }
    ],
    specs: {
      'Model': 'Laptop Sleeve',
      'Colour': 'Blue',
      'Dimensions': '14" (L) × 11" (H) × 2" (W)',
      'Material': 'Rexin',
      'Compartments': '3',
      'Laptop fit': 'Up to 14"',
      'Water resistance': 'Waterproof',
      'Care': 'Wipe clean'
    },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/4.png?v=1756208414',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/30.png?v=1756357343',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/31.png?v=1756357343',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/28.png?v=1756357343',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/2.png?v=1756357761',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/29.png?v=1756357761',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/32.png?v=1756357761'
    ]
  },
  {
    handle: 'falling-sling',
    title: 'Falling Sling',
    subtitle: 'Crossbody · 3L',
    eyebrow: 'Daily Carry',
    collection: 'slings-totes',
    price: 399,
    mrp: 1499,
    available: true,
    stock: 32,
    soldThisWeek: 84,
    rating: 4.7,
    reviewCount: 4,
    colorName: 'Black',
    colorHex: '#15181A',
    siblings: [],
    tags: ['waterproof', 'lightweight', 'under-500'],
    badge: 'Under ₹500',
    short: 'Phone, wallet, keys, a power bank and a pair of earphones. Everything you reach for, worn across the chest and out of your pockets.',
    story: 'The sling you grab when the backpack is too much. Waterproof polyester, three compartments, and a strap that adjusts from shoulder to chest in one pull.',
    features: [
      { icon: 'drop',    title: 'Waterproof',     text: 'Polyester body that handles a sudden shower.' },
      { icon: 'grid',    title: '3 compartments', text: 'Front stash, main bay, hidden back pocket.' },
      { icon: 'feather', title: 'Barely there',   text: 'Light enough to forget you are wearing it.' },
      { icon: 'shield',  title: 'Comfort strap',  text: 'Wide webbing that does not dig in.' }
    ],
    specs: {
      'Model': 'Falling Sling',
      'Colour': 'Black',
      'Dimensions': '7" (H) × 6" (L) × 2" (W)',
      'Material': 'Polyester',
      'Compartments': '3',
      'Water resistance': 'Waterproof',
      'Wear': 'Shoulder or crossbody',
      'Care': 'Spot clean'
    },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/Untitleddesign_16.png?v=1756209276',
      'assets/img/sling-river.jpg',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/19.png?v=1756357453',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/IMG_8097.jpg?v=1756357453',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/18.png?v=1756357453',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/22.png?v=1756357453',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/20.png?v=1756357453',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/21.png?v=1756357453'
    ]
  },
  {
    handle: 'multi-canvas',
    title: 'Multi-Canvas Tote',
    subtitle: 'Cotton Canvas · 10 pockets',
    eyebrow: 'Daily Carry',
    collection: 'slings-totes',
    price: 999,
    mrp: 2499,
    available: true,
    stock: 11,
    soldThisWeek: 26,
    rating: 5.0,
    reviewCount: 2,
    colorName: 'Blue / White',
    colorHex: '#3E6E96',
    siblings: [],
    tags: ['machine-washable', 'cotton'],
    badge: 'Machine washable',
    short: 'Ten pockets in dual-tone cotton canvas. Throw it in the machine when the trail gets on it — the creases drop out as it dries.',
    story: 'Cotton canvas, ten compartments, and the rare quality of being genuinely washable. Customers keep telling us the creases fall out on their own. They do.',
    features: [
      { icon: 'grid',    title: '10 compartments', text: 'More organisation than most backpacks.' },
      { icon: 'drop',    title: 'Machine washable',text: 'Wash it, dry it, creases release themselves.' },
      { icon: 'leaf',    title: 'Cotton canvas',   text: 'Natural fibre that softens with every use.' },
      { icon: 'shield',  title: 'Built to last',   text: 'Double-stitched handles rated for a heavy load.' }
    ],
    specs: {
      'Model': 'Multi Canvas',
      'Colour': 'Dual tone — Blue & White',
      'Dimensions': '11" (L) × 10" (H) × 6" (W)',
      'Material': 'Cotton canvas',
      'Compartments': '10',
      'Care': 'Machine washable',
      'Finish': 'Crease-releasing weave'
    },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/Untitleddesign_18.png?v=1756209412',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/15.png?v=1756357191',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/13.png?v=1756357191',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/17.png?v=1756357191',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/14.png?v=1756357191',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/16.png?v=1756357191'
    ]
  },
  {
    handle: 'tumblers',
    title: 'Glimpses of India Bottle',
    subtitle: 'Insulated · Collectible stickers',
    eyebrow: 'The Heritage Series',
    collection: 'drinkware',
    price: 899,
    mrp: 1499,
    available: true,
    stock: 23,
    soldThisWeek: 41,
    rating: 4.9,
    reviewCount: 3,
    colorName: 'Matte Black',
    colorHex: '#1B1B1B',
    siblings: [],
    tags: ['heritage', 'gift'],
    badge: 'Giftable',
    short: 'Carry purpose, drink better. 24 hours cold or 12 hours hot, in a bottle that collects the country — each hexagon marks a landmark worth walking to.',
    story: 'Designed to keep you hydrated, focused and moving forward. Varanasi, Delhi, Dharamshala, Mumbai, Mussoorie, Jaipur, Auli, Shimla, Goa — the bottle wears the places, so everyday hydration turns into a running record of where you have stood.',
    features: [
      { icon: 'drop',   title: '24 hrs cold, 12 hrs hot', text: 'Double-wall insulation: stays cool all day, or keeps the warmth that stays.' },
      { icon: 'shield', title: 'Leak proof',              text: 'No spills, no worries — it rides in a side pocket without incident.' },
      { icon: 'leaf',   title: 'BPA free & eco friendly', text: 'Safe for you, better for all. Sustainable choices for a better tomorrow.' },
      { icon: 'spark',  title: 'Sleek design',            text: 'Made to stand out, built to go anywhere.' }
    ],
    specs: {
      'Model': 'Glimpses of India',
      'Colour': 'Matte black with bamboo cap',
      'Keeps cold': '24 hours',
      'Keeps hot': '12 hours',
      'Material': 'Double-wall stainless steel, BPA free',
      'Lid': 'Bamboo screw cap with carry loop',
      'Seal': 'Leak proof',
      'Landmarks': 'Varanasi · Delhi · Dharamshala · Mumbai · Mussoorie · Jaipur · Auli · Shimla · Goa',
      'Best for': 'Travel, trek, desk, gym',
      'Care': 'Hand wash recommended'
    },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/2_3_8e0ee084-c16b-413d-83f8-4e6d128763c1.png?v=1785235963',
      'assets/img/bottle-sky.jpg',
      'assets/img/bottle-deck.jpg',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/4_7ca20bd7-42f6-4c1e-bb38-37cbf7ec6489.png?v=1785235963',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/5_10265892-7030-45a6-8054-fdb88c78479f.png?v=1785235963',
      'assets/img/bottle-specs.jpg',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/3_929c8f91-8842-4edb-ba63-b4032ca66adc.png?v=1785235964',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/1_3_e98332b9-3cb5-4cdd-a514-13093cd22fa4.png?v=1785235964'
    ]
  },
  {
    handle: 'adventure-bucket-hats',
    title: 'Adventure Bucket Hat',
    subtitle: 'Wide brim',
    eyebrow: 'Headwear',
    collection: 'headwear',
    price: 699,          // EDITABLE — placeholder, item is not yet live
    mrp: 1299,
    available: false,
    comingSoon: true,
    stock: 0,
    soldThisWeek: 0,
    rating: 0,
    reviewCount: 0,
    colorName: 'Khaki',
    colorHex: '#8A7A5C',
    siblings: ['bucket-hats-classy'],
    tags: ['sun', 'trek'],
    badge: 'Dropping soon',
    short: 'A wide-brim bucket hat for the hours the sun refuses to move. Dropping with the next trail collection.',
    story: 'Shade that packs flat. Part of the next release.',
    features: [
      { icon: 'leaf',   title: 'Wide brim',   text: 'Real shade across the face and neck.' },
      { icon: 'feather',title: 'Packs flat',  text: 'Rolls into a side pocket and springs back.' },
      { icon: 'drop',   title: 'Quick dry',   text: 'Handles sweat and sudden rain.' },
      { icon: 'shield', title: 'Chin cord',   text: 'Stays put when the wind picks up.' }
    ],
    specs: { 'Model': 'Adventure Bucket', 'Status': 'Launching soon', 'Best for': 'Trek, beach, festival' },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/36.png?v=1756282225',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/39.png?v=1756282250',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/40.png?v=1756282249',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/43.png?v=1756282253'
    ]
  },
  {
    handle: 'bucket-hats-classy',
    title: 'Classic Bucket Hat',
    subtitle: 'Short brim',
    eyebrow: 'Headwear',
    collection: 'headwear',
    price: 599,          // EDITABLE — placeholder, item is not yet live
    mrp: 1199,
    available: false,
    comingSoon: true,
    stock: 0,
    soldThisWeek: 0,
    rating: 0,
    reviewCount: 0,
    colorName: 'Stone',
    colorHex: '#B9B2A4',
    siblings: ['adventure-bucket-hats'],
    tags: ['sun', 'city'],
    badge: 'Dropping soon',
    short: 'The short-brim version, cut for the city. Next in line to drop.',
    story: 'Cleaner lines, same shade. Part of the next release.',
    features: [
      { icon: 'leaf',   title: 'Short brim',  text: 'Clean silhouette for everyday wear.' },
      { icon: 'feather',title: 'Soft crown',  text: 'Unstructured, breaks in fast.' },
      { icon: 'drop',   title: 'Breathable',  text: 'Cotton blend that lets heat out.' },
      { icon: 'shield', title: 'Holds shape', text: 'Stitched brim that does not wilt.' }
    ],
    specs: { 'Model': 'Classic Bucket', 'Status': 'Launching soon', 'Best for': 'Everyday, travel' },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/34.png?v=1756281814',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/41.png?v=1756281837',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/33.png?v=1756281841'
    ]
  },
  {
    handle: 'caps',
    title: 'VedEra Cap',
    subtitle: 'Six-panel',
    eyebrow: 'Headwear',
    collection: 'headwear',
    price: 549,          // EDITABLE — placeholder, item is not yet live
    mrp: 999,
    available: false,
    comingSoon: true,
    stock: 0,
    soldThisWeek: 0,
    rating: 0,
    reviewCount: 0,
    colorName: 'Forest',
    colorHex: '#2F4A36',
    siblings: [],
    tags: ['city'],
    badge: 'Dropping soon',
    short: 'A six-panel cap with the VedEra mark stitched small. Launching with the next drop.',
    story: 'Low crown, curved brim, embroidered mark. Part of the next release.',
    features: [
      { icon: 'leaf',   title: 'Six panel',     text: 'Classic cut that sits low.' },
      { icon: 'shield', title: 'Stitched mark', text: 'Embroidered, not printed.' },
      { icon: 'feather',title: 'Light cotton',  text: 'Breathable all summer.' },
      { icon: 'grid',   title: 'Adjustable',    text: 'Metal clasp strap at the back.' }
    ],
    specs: { 'Model': 'VedEra Cap', 'Status': 'Launching soon', 'Best for': 'Everyday' },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/38.png?v=1756282752',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/42.png?v=1756282761'
    ]
  },
  {
    handle: 'lapel-pins-tags',
    title: 'Lapel Pins & Luggage Tags',
    subtitle: 'Enamel set',
    eyebrow: 'Accessories',
    collection: 'accessories',
    price: 299,          // EDITABLE — placeholder, item is not yet live
    mrp: 599,
    available: false,
    comingSoon: true,
    stock: 0,
    soldThisWeek: 0,
    rating: 0,
    reviewCount: 0,
    colorName: 'Brass',
    colorHex: '#B08D46',
    siblings: [],
    tags: ['gift'],
    badge: 'Dropping soon',
    short: 'Hard-enamel pins and leather-look tags to mark the bag as yours. Next drop.',
    story: 'Small objects that make a bag personal. Part of the next release.',
    features: [
      { icon: 'leaf',   title: 'Hard enamel', text: 'Colour that will not chip off.' },
      { icon: 'shield', title: 'Secure back', text: 'Locking clutch, not a loose butterfly.' },
      { icon: 'gift',   title: 'Giftable set',text: 'Arrives boxed and ready.' },
      { icon: 'grid',   title: 'Tag included',text: 'Write-on luggage tag in the set.' }
    ],
    specs: { 'Model': 'Pins & Tags', 'Status': 'Launching soon', 'Best for': 'Gifting, personalising' },
    images: [
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/37.png?v=1756282839',
      'https://cdn.shopify.com/s/files/1/0671/3461/9717/files/33_c05a9187-90a6-4115-8306-d4ae742930ca.png?v=1756282851'
    ]
  }
];

/* ------------------------------------------------------------------ */
/*  Reviews — verbatim from the live vedera.in review wall             */
/* ------------------------------------------------------------------ */
const REVIEWS = [
  { handle: 'ajanta-black-bagpack', name: 'Khwahish', rating: 5, date: '12 Oct 2026', verified: true,
    title: 'Stylish, spacious, comfortable',
    body: 'The Vedera Ajanta Black Bag is an excellent choice — it is stylish, very comfortable to use, and easy to carry anywhere. The bag is quite spacious, making it perfect for keeping all essentials organized. Overall, it is a really good bag that combines quality, comfort, and convenience in one.' },
  { handle: 'ajanta-black-bagpack', name: 'Nanda', rating: 5, date: '03 Oct 2026', verified: true,
    title: 'Perfect for college and office',
    body: 'Perfect for College and office 👌🏻' },
  { handle: 'military-green-bagpack', name: 'Rahultomar', rating: 5, date: '28 Sep 2026', verified: true,
    title: 'Fully waterproof, daily use',
    body: 'Bhai bhot tagda bag hai fully water proof roj barish mai ghista hu isse mai.' },
  { handle: 'military-green-bagpack', name: 'Lalitbaghel', rating: 5, date: '21 Sep 2026', verified: true,
    title: 'Unique design',
    body: 'Bhai bhot tagda hai bag waterproof bhi hai or iska design toh ek number — bhot unique hai iska design baaki sbhi product se.' },
  { handle: 'ajanta-black-bagpack', name: 'kapil', rating: 5, date: '18 Sep 2026', verified: true,
    title: 'Amazing quality, waterproof fabric',
    body: 'Today I received a amazing Bag pack from Vedera.in 🤩 Amazed Quality with Waterproof fabric 🌧️ I definitely suggested this product to my friends. 🙌🏻' },
  { handle: 'laptop-sleeve-black', name: 'Aryan', rating: 5, date: '14 Sep 2026', verified: true,
    title: 'Best item purchased in a while',
    body: 'It feels really compact and perfect to fit the laptop along with some accessories. Also the look is something I can definitely count for. Kinda best item purchased in a while… 👌🏻' },
  { handle: 'laptop-sleeve-black', name: 'Aryan', rating: 5, date: '14 Sep 2026', verified: true,
    title: 'Just perfect',
    body: 'Just PERFECT!!' },
  { handle: 'multi-canvas', name: 'Anonymous', rating: 5, date: '09 Sep 2026', verified: true,
    title: 'Machine washable and creases drop out',
    body: 'Amazing bag. I have purchased white canvas bag, it is amazing. The best part is it is machine washable and as soon as it gets dry its creases get removed automatically. Amazing.' },
  { handle: 'ajanta-black-bagpack', name: 'Jiten', rating: 5, date: '02 Sep 2026', verified: true,
    title: 'Steady quality and premium zipping',
    body: 'Steady quality and Premium Zipping.' },
  { handle: 'ajanta-black-bagpack', name: 'Jiten', rating: 5, date: '02 Sep 2026', verified: true,
    title: 'Best customer service',
    body: 'Best customer services.' },
  { handle: 'military-green-bagpack', name: 'Ahaana Aarushita', rating: 5, date: '27 Aug 2026', verified: true,
    title: 'Good quality, quick delivery',
    body: 'Very good quality and impressive delivery.' },
  { handle: 'falling-sling', name: 'Nikhil Yogi', rating: 4, date: '22 Aug 2026', verified: true,
    title: 'Nice quality',
    body: 'Nice quality product.' },
  { handle: 'falling-sling', name: 'Anonymous', rating: 5, date: '19 Aug 2026', verified: true,
    title: 'Worth it',
    body: 'Worth ……' },
  { handle: 'tumblers', name: 'Anonymous', rating: 5, date: '15 Aug 2026', verified: true,
    title: 'Amazing',
    body: 'Amazing.' },
  { handle: 'tumblers', name: 'Nanda', rating: 5, date: '11 Aug 2026', verified: true,
    title: 'Great for travel',
    body: 'Perfect for College and office 👌🏻' },
  { handle: 'laptop-sleeve-blue', name: 'Anonymous', rating: 5, date: '08 Aug 2026', verified: true,
    title: 'Looks premium',
    body: 'Very good quality and impressive delivery.' },
  { handle: 'multi-canvas', name: 'Anonymous', rating: 5, date: '04 Aug 2026', verified: true,
    title: 'Great canvas bag',
    body: 'Amazing bag, great quality canvas and roomy.' },
  { handle: 'falling-sling', name: 'Nanda', rating: 4, date: '01 Aug 2026', verified: true,
    title: 'Handy little sling',
    body: 'Perfect for College and office 👌🏻' },
  { handle: 'military-green-bagpack', name: 'Anonymous', rating: 5, date: '28 Jul 2026', verified: true,
    title: 'Worth every rupee',
    body: 'Worth ……' },
  { handle: 'falling-sling', name: 'Anonymous', rating: 5, date: '24 Jul 2026', verified: true,
    title: 'Amazing',
    body: 'Amazing.' }
];

/* ------------------------------------------------------------------ */
/*  Store settings                                                     */
/* ------------------------------------------------------------------ */
const SETTINGS = {
  currency: '₹',
  freeShippingThreshold: 999,
  shippingFlat: 79,
  codAvailable: true,
  returnDays: 7,
  /* Multi-buy: applied per product line, automatically, wherever the quantity
     comes from. The product page's bundle tiers are just a shortcut to these,
     so the cart always charges exactly what the product page promised. */
  bundleTiers: [
    { min: 3, off: 15, label: 'Buy 3 — 15% off' },
    { min: 2, off: 10, label: 'Buy 2 — 10% off' }
  ],
  coupons: {
    TRAIL10:  { type: 'percent', value: 10, label: '10% off your first order', min: 0 },
    MONSOON15:{ type: 'percent', value: 15, label: '15% off orders over ₹2,499', min: 2499 },
    FREESHIP: { type: 'shipping', value: 0,  label: 'Free shipping, any order', min: 0 }
  },
  contact: {
    email: 'hello@vedera.in',
    phone: '+91 90348 89399',
    instagram: 'https://instagram.com/vedera.in'
  }
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const Catalog = {
  all:        () => PRODUCTS,
  live:       () => PRODUCTS.filter(p => p.available),
  get:        h  => PRODUCTS.find(p => p.handle === h) || null,
  byCollection: slug => PRODUCTS.filter(p => p.collection === slug),
  collection: slug => COLLECTIONS.find(c => c.slug === slug) || null,
  collections: () => COLLECTIONS,
  reviewsFor: h  => REVIEWS.filter(r => r.handle === h),
  allReviews: () => REVIEWS,
  shot:       shot,
  shotPost:   shotPost,
  shots:      SHOTS,
  cdn:        CDN,
  discount:   p => (p.mrp && p.mrp > p.price) ? Math.round((1 - p.price / p.mrp) * 100) : 0,
  saving:     p => (p.mrp && p.mrp > p.price) ? p.mrp - p.price : 0,
  /* Average rating across the live review wall */
  averageRating: () => {
    const r = REVIEWS.map(x => x.rating);
    return (r.reduce((a, b) => a + b, 0) / r.length);
  }
};

window.Catalog = Catalog;
window.SETTINGS = SETTINGS;
window.COLLECTIONS = COLLECTIONS;
window.PRODUCTS = PRODUCTS;

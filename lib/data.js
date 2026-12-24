// Distances are approximate road km from Bodh Gaya
// Admin tip: edit values here to change prices — everything is computed from these numbers.

export const BUSINESS = {
  name: 'Beyond India Routes',
  tagline: 'Pickup · Sacred sites · Stay · Departure — one seamless journey',
  phone: '+91 9504690083',
  altPhone: '+91 7857094656',
  altPhone2: '+91 9504805761',
  phones: ['+91 9504690083', '+91 7857094656', '+91 9504805761'],
  whatsapp: '+91 9504690083',
  email: 'beyodindiaroutes@gmail.com',
  address: 'Near Mahabodhi Temple, Bodh Gaya, Bihar 824231',
  stayName: 'Hotel Orchid, Bodh Gaya',
};


export const PICKUPS = [
  { id: 'hotel', name: 'Bodh Gaya (hotel pickup)', km: 0 },
  { id: 'gaya-air', name: 'Gaya Airport', km: 7 },
  { id: 'gaya-jn', name: 'Gaya Junction', km: 16 },
  { id: 'patna-air', name: 'Patna Airport', km: 120 },
  { id: 'patna-jn', name: 'Patna Junction', km: 125 },
];

export const VEHICLES = [
  { id: 'sedan', name: 'Premium Sedan', seats: 4, rate: 18, icon: '🚗' },
  { id: 'suv', name: 'Innova / SUV', seats: 6, rate: 22, icon: '🚙' },
  { id: 'tempo', name: 'Tempo Traveller', seats: 15, rate: 40, icon: '🚐' },
  { id: 'Mini Bus', name: 'Mini Bus', seats: 25, rate: 50, icon: '🚐' },
  { id: 'Bus', name: 'Bus', seats: 39, rate: 65, icon: '🚌' },
];

// Fixed one-way transfer pricing from Gaya Airport & Gaya Junction to Bodh Gaya
export const TRANSFER_RATES = {
  'gaya-air': {
    sedan: 1000,
    suv: 1200,
    tempo: 3000,
    'Mini Bus': 4500,
    Bus: 7000,
  },
  'gaya-jn': {
    sedan: 1000,
    suv: 1200,
    tempo: 3000,
    'Mini Bus': 4500,
    Bus: 7000,
  },
};

export const DRIVER_PER_DAY = 800;
export const MEAL_PER_PERSON_DAY = 600;
export const GUIDE_PER_DAY = 1500;
  
// Corridor = direction from Bodh Gaya; pos = position on the interactive map (%)
export const CORRIDORS = {
  local: 'In & around Bodh Gaya',
  gaya: 'Gaya direction',
  rajgir: 'Rajgir · Nalanda route',
};

export const HUB = { x: 34, y: 66 };

export const SITES = [
  {
    id: 'mahabodhi',
    name: 'Mahabodhi Temple',
    km: 1.2,
    corridor: 'local',
    pos: { x: 30, y: 58 },
    desc: 'UNESCO site where the Buddha attained enlightenment under the Bodhi Tree.',
    g: 'from-amber-500/60 to-orange-900/60',
  },
  {
    id: 'buddha80',
    name: '80 ft Great Buddha',
    km: 1,
    corridor: 'local',
    pos: { x: 70, y: 60 },
    desc: 'The towering Great Buddha Statue, a calm landmark of Bodh Gaya.',
    g: 'from-stone-400/50 to-stone-800/60',
  },
  {
    id: 'thai',
    name: 'Thai Temple',
    km: 1.5,
    corridor: 'local',
    pos: { x: 10, y: 70 },
    desc: 'Golden-roofed Thai monastery with a gracefully curved design.',
    g: 'from-yellow-400/50 to-red-900/50',
  },
  {
    id: 'bhutan',
    name: 'Royal Bhutanese Monastery',
    km: 1.5,
    corridor: 'local',
    pos: { x: 42, y: 74 },
    desc: 'Colourful Bhutanese monastery with intricate murals.',
    g: 'from-rose-400/50 to-purple-900/60',
  },
  {
    id: 'sujata',
    name: 'Sujata Stupa',
    km: 3.5,
    corridor: 'local',
    pos: { x: 60, y: 66 },
    desc: 'Across the Niranjana river, where Sujata offered kheer to the Buddha.',
    g: 'from-emerald-400/50 to-emerald-900/60',
  },
  {
    id: 'dungeshwari',
    name: 'Dungeshwari Cave',
    km: 22,
    corridor: 'gaya',
    pos: { x: 16, y: 42 },
    desc: 'Cave temples where the Buddha practised austerities before enlightenment.',
    g: 'from-slate-400/50 to-slate-900/60',
  },
  {
    id: 'vishnupad',
    name: 'Vishnupad Temple, Gaya',
    km: 15,
    corridor: 'gaya',
    pos: { x: 12, y: 28 },
    desc: 'Ancient temple on the Falgu river, famed for the Vishnu footprint.',
    g: 'from-orange-400/50 to-red-900/60',
  },
  {
    id: 'barabar',
    name: 'Barabar Caves',
    km: 42,
    corridor: 'gaya',
    pos: { x: 20, y: 10 },
    desc: 'India’s oldest surviving rock-cut caves, from the Mauryan era.',
    g: 'from-zinc-400/50 to-zinc-900/60',
  },
  {
    id: 'rajgir',
    name: 'Rajgir · Vulture’s Peak & Shanti Stupa',
    km: 71,
    corridor: 'rajgir',
    pos: { x: 66, y: 40 },
    desc: 'Five sacred hills, Venuvan, hot springs and the ropeway to Vishwa Shanti Stupa.',
    g: 'from-teal-400/50 to-teal-900/60',
  },
  {
    id: 'nalanda',
    name: 'Nalanda University Ruins',
    km: 84,
    corridor: 'rajgir',
    pos: { x: 80, y: 22 },
    desc: 'Red-brick ruins of the world’s first residential university.',
    g: 'from-red-400/50 to-red-900/60',
  },
  {
    id: 'xuanzang',
    name: 'Xuanzang Memorial Hall',
    km: 86,
    corridor: 'rajgir',
    pos: { x: 90, y: 40 },
    desc: 'Memorial to the Chinese pilgrim-scholar beside Surajpur lake.',
    g: 'from-sky-400/50 to-indigo-900/60',
  },
  {
    id: 'pawapuri',
    name: 'Pawapuri · Jal Mandir',
    km: 95,
    corridor: 'rajgir',
    pos: { x: 86, y: 8 },
    desc: 'Sacred Jain lotus-pond temple where Mahavira attained nirvana.',
    g: 'from-pink-400/50 to-fuchsia-900/60',
  },
    // --- New Local (Bodh Gaya) additions ---
  {
    id: 'japanese',
    name: 'Meta Buddha Temple',
    km: 1.5,
    corridor: 'local',
    pos: { x: 22, y: 84 },
    desc: 'Serene temple built in 2002 showcasing traditional Meta Buddha Temple Buddhist architecture.',
    g: 'from-rose-400/50 to-stone-900/60',
  },
  {
    id: 'muchalinda',
    name: 'Muchalinda Lake',
    km: 1.2,
    corridor: 'local',
    pos: { x: 48, y: 88 },
    desc: 'Sacred lotus pond beside Mahabodhi Temple where the serpent king shielded the Buddha.',
    g: 'from-cyan-400/50 to-teal-900/60',
  },
  {
    id: 'vietnamese',
    name: 'Vietnamese Temple',
    km: 1.5,
    corridor: 'local',
    pos: { x: 72, y: 84 },
    desc: 'Peaceful modern monastery featuring a calm, smiling statue of the Buddha.',
    g: 'from-amber-400/50 to-yellow-900/60',
  },
  {
    id: 'archaeological',
    name: 'Bodh Gaya Archaeological Museum',
    km: 1.3,
    corridor: 'local',
    pos: { x: 52, y: 54 },
    desc: 'Museum near the temple complex displaying ancient relics and sculptures of the region.',
    g: 'from-stone-400/50 to-amber-900/60',
  },

  // --- New Gaya direction additions ---
  {
    id: 'manglagauri',
    name: 'Mangla Gauri Temple',
    km: 14,
    corridor: 'gaya',
    pos: { x: 34, y: 38 },
    desc: 'Hilltop shrine and one of the 18 Shakti Peethas, located near Vishnupad Temple.',
    g: 'from-orange-500/50 to-rose-900/60',
  },
  
  {
    id: 'pretshila',
    name: 'Pretshila Hill',
    km: 26,
    corridor: 'gaya',
    pos: { x: 38, y: 12 },
    desc: 'Scenic hilltop shrine in Gaya renowned for ancestral Pind Daan rituals.',
    g: 'from-indigo-400/50 to-slate-900/60',
  },
  // {
  //   id: 'brahmayoni',
  //   name: 'Brahmayoni Hill',
  //   km: 13,
  //   corridor: 'gaya',
  //   pos: { x: 44, y: 26 },
  //   desc: 'Hilltop temple reached via 424 stone steps, linked to the Buddha’s Fire Sermon.',
  //   g: 'from-amber-500/50 to-stone-900/60',
  // },

  // --- New Rajgir · Nalanda route additions ---
  {
    id: 'nature-safari',
    name: 'Rajgir Nature Safari & Glass Bridge',
    km: 76,
    corridor: 'rajgir',
    pos: { x: 56, y: 24 },
    desc: 'Popular eco-park with the glass skywalk and nearby Ghora Katora Lake (closed Mondays).',
    g: 'from-emerald-400/50 to-teal-900/60',
  },
  {
    id: 'venuvan',
    name: 'Venuvan & Brahmakund',
    km: 72,
    corridor: 'rajgir',
    pos: { x: 74, y: 52 },
    desc: 'The Buddha’s first bamboo-grove monastery and the sacred hot springs at Rajgir.',
    g: 'from-lime-400/50 to-emerald-900/60',
  },
  // {
  //   id: 'kakolat',
  //   name: 'Kakolat Waterfall',
  //   km: 98,
  //   corridor: 'rajgir',
  //   pos: { x: 88, y: 66 },
  //   desc: 'Scenic waterfall in Nawada district, a refreshing nature day trip from Bodh Gaya.',
  //   g: 'from-sky-400/50 to-cyan-900/60',
  // },

];

// Primary Stay Rooms (used by RoomsDetail & Trip Planner calculator)
export const ROOMS = [
  {
    id: 'dd',
    name: 'Deluxe Double (A/C)',
    guests: 2,
    ep: 2000,
    cp: 2200,
    tag: 'Popular choice',
    slot: 'room-dd',
    perks: ['Air conditioning', 'Free Wi-Fi', 'LED TV', 'Room service'],
    g: 'from-emerald-500/40 to-teal-900/60',
  },
  {
    id: 'dt',
    name: 'Deluxe Triple (A/C)',
    guests: 3,
    ep: 2500,
    cp: 2700,
    tag: 'Family room',
    slot: 'room-dt',
    perks: ['Air conditioning', 'Free Wi-Fi', 'Spacious layout', 'Room service'],
    g: 'from-amber-500/40 to-amber-900/60',
  },
  {
    id: 'st',
    name: 'Standard (Non A/C)',
    guests: 2,
    ep: 1500,
    cp: 1700,
    tag: 'Budget friendly',
    slot: 'room-st',
    perks: ['Ceiling fan', 'Free Wi-Fi', 'LED TV', 'Daily housekeeping'],
    g: 'from-slate-500/40 to-slate-900/60',
  },
];

// Partner Hotels & Room Categories (slots map to /public/images/<slot>.jpg)
export const PARTNER_HOTELS = [
  {
    id: 'hotel-orchid',
    name: 'Hotel Orchid Bodhgaya',
    tagline: 'Peaceful boutique stay within walking distance of the Mahabodhi Temple and international monasteries.',
    distanceFromTemple: '850 m from Mahabodhi Temple',
    rating: 'Featured Stay',
    address: 'Near Thai Monastery, Bodh Gaya, Bihar 824231',
    slot: 'hotel-orchid-hero',
    g: 'from-emerald-500/40 to-teal-900/60',
    highlights: [
      'Walking distance to Mahabodhi Temple',
      'Pure vegetarian dining',
      'Calm pilgrim atmosphere',
      '24/7 Gaya airport transfer desk',
    ],
    rooms: [
      {
        id: 'orchid-dd',
        name: 'Orchid Deluxe Double (A/C)',
        guests: 2,
        ac: true,
        ep: 2000,
        cp: 2200,
        bedType: '1 Queen Bed',
        size: '230 sq. ft.',
        slot: 'room-orchid-dd',
        g: 'from-emerald-500/40 to-teal-900/60',
        perks: ['Air conditioning', 'Free Wi-Fi', 'LED TV', 'Attached bath with geyser', 'Room service'],
      },
      {
        id: 'orchid-dt',
        name: 'Orchid Deluxe Triple (A/C)',
        guests: 3,
        ac: true,
        ep: 2500,
        cp: 2700,
        bedType: '1 Double + 1 Single Bed',
        size: '275 sq. ft.',
        slot: 'room-orchid-dt',
        g: 'from-amber-500/40 to-amber-900/60',
        perks: ['Air conditioning', 'Spacious family layout', 'Free Wi-Fi', 'LED TV', 'Tea/Coffee kettle'],
      },
      {
        id: 'orchid-st',
        name: 'Orchid Standard (Non A/C)',
        guests: 2,
        ac: false,
        ep: 1500,
        cp: 1700,
        bedType: '1 Double Bed',
        size: '195 sq. ft.',
        slot: 'room-orchid-st',
        g: 'from-slate-500/40 to-slate-900/60',
        perks: ['High-speed ceiling fan', 'Free Wi-Fi', 'LED TV', 'Daily housekeeping'],
      },
    ],
  },
  {
    id: 'hotel-regency',
    name: 'Hotel Regency Bodh Gaya',
    tagline: 'Modern 3-star comfort with spacious suites, elevator access, and multi-cuisine dining near the monastic zone.',
    distanceFromTemple: '1.2 km from Mahabodhi Temple',
    rating: '3-Star Comfort',
    address: 'Domuhan–Bodhgaya Road, Bodh Gaya, Bihar 824231',
    slot: 'hotel-regency-hero',
    g: 'from-amber-500/40 to-orange-900/60',
    highlights: [
      'In-house multi-cuisine restaurant',
      'Lift & full power backup',
      'Private gated parking',
      'Ideal for groups & families',
    ],
    rooms: [
      {
        id: 'regency-deluxe',
        name: 'Regency Deluxe A/C',
        guests: 2,
        ac: true,
        ep: 3000,
        cp: 3200,
        bedType: '1 King or Twin Beds',
        size: '245 sq. ft.',
        slot: 'room-regency-deluxe',
        g: 'from-amber-500/40 to-orange-900/60',
        perks: ['Air conditioning', 'Free Wi-Fi', '32" LED TV', 'Tea/Coffee maker', '24/7 hot water'],
      },
      {
        id: 'regency-super-deluxe',
        name: 'Regency Super Deluxe',
        guests: 3,
        ac: true,
        ep: 4000,
        cp: 4500,
        bedType: '1 King Bed + Sofa',
        size: '295 sq. ft.',
        slot: 'room-regency-super',
        g: 'from-rose-500/40 to-purple-900/60',
        perks: ['Air conditioning', 'Mini-fridge', 'Sit-out area', 'Free Wi-Fi', 'Room service'],
      },
      {
        id: 'regency-suite',
        name: 'Regency Family Suite',
        guests: 4,
        ac: true,
        ep: 5000,
        cp: 5500,
        bedType: '2 Queen Beds',
        size: '410 sq. ft.',
        slot: 'room-regency-suite',
        g: 'from-teal-500/40 to-emerald-900/60',
        perks: ['Air conditioning', 'Separate living space', 'Free Wi-Fi', 'Premium bath', 'Priority check-in'],
      },
    ],
  },
  {
    id: 'regency-villa',
    name: 'Regency Villa',
    tagline: 'Listed along the Bhagalpur–Belsar stretch in Bodh Gaya with quiet stay options and front-desk support.',
    distanceFromTemple: 'Approx. 2.5 km from Mahabodhi Temple',
    rating: 'Partner Stay',
    address: 'Bhagalpur, Belsar, Bodh Gaya, Bihar 824231',
    slot: 'hotel-regency-villa-hero',
    g: 'from-amber-500/40 to-stone-900/60',
    highlights: [
      'Located on Bhagalpur–Belsar stretch, Bodh Gaya',
      '2:00 PM check-in / 12:00 PM check-out reference',
      'Suitable for quiet family stays',
      'Confirm exact room categories directly with property',
    ],
    rooms: [
      {
        id: 'regency-villa-deluxe',
        name: 'Regency Villa Deluxe Double / Twin',
        guests: 2,
        ac: true,
        ep: 3556,
        cp: 3956,
        bedType: '1 Double or 2 Twin Beds',
        size: 'Standard room (verify exact sq. ft.)',
        slot: 'room-regency-villa-deluxe',
        g: 'from-amber-500/40 to-stone-900/60',
        perks: ['Air conditioning', 'Attached bathroom', 'Front-desk assistance', 'Verify inclusions before booking'],
      },
    ],
  },
  {
    id: 'amki-guest-house',
    name: 'Amki Guest House',
    tagline: 'Comfortable, peaceful guest house located near Karmappa on Sujata Bypass Road in Bodh Gaya.',
    distanceFromTemple: 'Approx. 2.5 km from Mahabodhi Temple',
    rating: 'Partner Stay',
    address: 'Karmappa, Sujata Bypass, Bodh Gaya, Bihar 824231',
    slot: 'hotel-amki-hero',
    g: 'from-teal-500/40 to-cyan-900/60',
    highlights: [
      'Peaceful location near Karmappa, Sujata Bypass',
      'Choice of Non A/C, Double A/C & Triple A/C rooms',
      'Ideal for families and small groups',
      '24-hour front desk & local travel assistance',
    ],
    rooms: [
      {
        id: 'amki-non-ac',
        name: 'Amki Standard (Non A/C)',
        guests: 2,
        ac: false,
        ep: 1800,
        cp: 2050,
        bedType: '1 Double Bed',
        size: '200 sq. ft.',
        slot: 'room-amki-non-ac',
        g: 'from-slate-500/40 to-slate-900/60',
        perks: ['Ceiling fan', 'Free Wi-Fi', 'Attached washroom', 'Daily housekeeping'],
      },
      {
        id: 'amki-double-ac',
        name: 'Amki Double Bed (A/C)',
        guests: 2,
        ac: true,
        ep: 2500,
        cp: 2800,
        bedType: '1 Double Bed',
        size: '240 sq. ft.',
        slot: 'room-amki-double',
        g: 'from-teal-500/40 to-cyan-900/60',
        perks: ['Air conditioning', 'Free Wi-Fi', 'LED TV', 'Geyser', 'Room service'],
      },
      {
        id: 'amki-triple-ac',
        name: 'Amki Triple Bed (A/C)',
        guests: 3,
        ac: true,
        ep: 3200,
        cp: 3600,
        bedType: '1 Double + 1 Single Bed',
        size: '285 sq. ft.',
        slot: 'room-amki-triple',
        g: 'from-amber-500/40 to-amber-900/60',
        perks: ['Air conditioning', 'Spacious 3-guest layout', 'Free Wi-Fi', 'LED TV', 'Room service'],
      },
    ],
  },
  /*
  {
    id: 'hotel-jyoti-international',
    name: 'Hotel Jyoti International',
    tagline: 'Convenient stay on Sujata Bypass Road with spacious twin rooms, welcome drink, and late check-out subject to availability.',
    distanceFromTemple: 'Approx. 3–4 km via Sujata Bypass Road',
    rating: 'Partner Stay',
    address: 'Sujata Bypass Road, Belsar, Bodh Gaya, Bihar 824231',
    slot: 'hotel-jyoti-hero',
    g: 'from-teal-500/40 to-cyan-900/60',
    highlights: [
      'Sujata Bypass Road location',
      'Spacious ~320 sq. ft. room layout',
      'Complimentary welcome drink on arrival',
      'Breakfast add-on around ₹378–₹400',
    ],
    rooms: [
      {
        id: 'jyoti-premium-twin',
        name: 'Jyoti Premium Twin / Double',
        guests: 2,
        ac: true,
        ep: 2263,
        cp: 2641,
        bedType: '2 Single Beds / Double Option',
        size: '320 sq. ft.',
        slot: 'room-jyoti-twin',
        g: 'from-teal-500/40 to-cyan-900/60',
        perks: ['Air conditioning', '320 sq. ft. room', 'Complimentary welcome drink', 'Late check-out up to 2 hrs (subject to availability)'],
      },
    ],
  },
  */
  {
    id: 'hotel-manokamana',
    name: 'Hotel Manokamana',
    tagline: 'Clean, value-driven A/C and non-A/C accommodation with warm local hospitality and home-style meals.',
    distanceFromTemple: '1.0 km from Mahabodhi Temple',
    rating: 'Value & Family Stay',
    address: 'Kalchakra Maidan Road, Bodh Gaya, Bihar 824231',
    slot: 'hotel-manokamana-hero',
    g: 'from-sky-500/40 to-indigo-900/60',
    highlights: [
      'Budget-friendly tariffs',
      'Both A/C & Non-A/C rooms',
      'Home-style vegetarian food',
      '24-hour front desk support',
    ],
    rooms: [
      {
        id: 'manokamana-non-ac',
        name: 'Manokamana Standard (Non A/C)',
        guests: 2,
        ac: false,
        ep: 1500,
        cp: 1800,
        bedType: '1 Double Bed',
        size: '190 sq. ft.',
        slot: 'room-manokamana-std',
        g: 'from-slate-500/40 to-slate-900/60',
        perks: ['Ceiling fan', 'Free Wi-Fi', 'LED TV', 'Clean attached washroom', 'Daily housekeeping'],
      },
      {
        id: 'manokamana-deluxe',
        name: 'Manokamana Deluxe A/C',
        guests: 2,
        ac: true,
        ep: 2000,
        cp: 2350,
        bedType: '1 Double Bed',
        size: '220 sq. ft.',
        slot: 'room-manokamana-deluxe',
        g: 'from-sky-500/40 to-indigo-900/60',
        perks: ['Air conditioning', 'Free Wi-Fi', 'LED TV', 'Geyser', 'Room service'],
      },
      {
        id: 'manokamana-triple',
        name: 'Manokamana Triple Family (A/C)',
        guests: 3,
        ac: true,
        ep: 2500,
        cp: 2950,
        bedType: '1 Double + 1 Single Bed',
        size: '260 sq. ft.',
        slot: 'room-manokamana-triple',
        g: 'from-emerald-500/40 to-teal-900/60',
        perks: ['Air conditioning', '3-person occupancy', 'Free Wi-Fi', 'LED TV', '24/7 support'],
      },
    ],
  },
];

export const CATEGORIES = [
  { id: 'pickup', icon: '🛬', title: 'Pickup', text: 'Airport, station or hotel — on time, every time.' },
  { id: 'sites', icon: '🛕', title: 'Sacred sites', text: 'Bodh Gaya, Rajgir, Nalanda, Pawapuri & more.' },
  { id: 'stay', icon: '🛏️', title: 'Lodging', text: 'Clean, peaceful rooms near the Mahabodhi Temple.' },
  { id: 'food', icon: '🍛', title: 'Food', text: 'Fresh vegetarian meals & wholesome breakfast.' },
  { id: 'guide', icon: '🧭', title: 'Guide', text: 'Knowledgeable local guides who tell the stories.' },
  { id: 'drop', icon: '🛫', title: 'Departure', text: 'Relaxed drop to airport, station or next city.' },
];

export const SLIDES = [
  {
    img: 'hero-mahabodhi',
    title: 'Mahabodhi Temple',
    caption: 'Sit where the Buddha found enlightenment.',
    g: 'from-amber-400/70 via-orange-700/50 to-midnight',
  },
  {
    img: 'hero-rajgir',
    title: 'Rajgir Hills',
    caption: 'Ride the ropeway to the Vishwa Shanti Stupa.',
    g: 'from-teal-300/60 via-forest/70 to-midnight',
  },
  {
    img: 'hero-nalanda',
    title: 'Nalanda Ruins',
    caption: 'Walk the halls of the world’s first university.',
    g: 'from-red-400/60 via-red-900/50 to-midnight',
  },
  {
    img: 'hero-buddha',
    title: 'Great Buddha, Bodh Gaya',
    caption: 'An 80-foot calm in stone.',
    g: 'from-stone-300/50 via-stone-700/50 to-midnight',
  },
  {
    img: 'hero-pawapuri',
    title: 'Pawapuri Jal Mandir',
    caption: 'A lotus-pond temple glowing at dusk.',
    g: 'from-pink-300/50 via-fuchsia-900/40 to-midnight',
  },
];

export const GALLERY = [
  { file: 'mahabodhi.jpg', cap: 'Mahabodhi Temple at sunrise', cat: 'Bodh Gaya' },
  { file: 'bodhi-tree.jpg', cap: 'The sacred Bodhi Tree', cat: 'Bodh Gaya' },
  { file: 'great-buddha.jpg', cap: '80 ft Great Buddha', cat: 'Bodh Gaya' },
  { file: 'thai-temple.jpg', cap: 'Thai Temple', cat: 'Bodh Gaya' },
  { file: 'rajgir-ropeway.jpg', cap: 'Rajgir ropeway', cat: 'Rajgir' },
  { file: 'shanti-stupa.jpg', cap: 'Vishwa Shanti Stupa', cat: 'Rajgir' },
  { file: 'nalanda-ruins.jpg', cap: 'Nalanda University ruins', cat: 'Nalanda' },
  { file: 'xuanzang.jpg', cap: 'Xuanzang Memorial', cat: 'Nalanda' },
  { file: 'jal-mandir.jpg', cap: 'Pawapuri Jal Mandir', cat: 'Nalanda' },
  { file: 'room-deluxe.jpg', cap: 'Deluxe room', cat: 'Stay' },
  { file: 'dining.jpg', cap: 'Vegetarian dining', cat: 'Stay' },
  { file: 'our-car.jpg', cap: 'Our travel fleet', cat: 'Travel' },
];

// Sample testimonials — replace with real guest reviews before launch.
export const TESTIMONIALS = [
  {
    name: 'Rohit S.',
    from: 'Delhi, India',
    text: 'Pickup from Gaya airport was spot on and the Rajgir–Nalanda day was perfectly paced. The price matched the estimate exactly.',
  },
  {
    name: 'Priya M.',
    from: 'Mumbai, India',
    text: 'Loved picking the sites on the map and watching the price update. Clean rooms, lovely food, zero stress.',
  },
  {
    name: 'David L.',
    from: 'Singapore',
    text: 'A peaceful, well-organised pilgrimage. Our guide made Nalanda come alive. Drop-off was smooth too.',
  },
];

// Cloudinary (image storage, no backend).
// Tourist-spot hover images -> bihar-tour/sites/<site-id>
// Gallery photos -> uploaded from /upload (tagged "bihar-gallery")
export const CLOUDINARY = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
  uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || '',
  siteFolder: 'bihar-tour/sites',
  gallery: [],
};

// Image path helpers for /public/images/<slot>.jpg and Cloudinary
export function getRoomImagePath(roomOrSlot) {
  const slot = typeof roomOrSlot === 'string' ? roomOrSlot : roomOrSlot?.slot;
  return slot ? `/images/${slot}.jpg` : '/images/rooms-hero.jpg';
}

export function getSlotImageUrl(slot) {
  const safeSlot = slot || 'rooms-hero';
  if (CLOUDINARY.cloudName) {
    return `https://res.cloudinary.com/${CLOUDINARY.cloudName}/image/upload/f_auto,q_auto/bihar-tour/images/${safeSlot}`;
  }
  return `/images/${safeSlot}.jpg`;
}

export const FAQS = [
  {
    q: 'How do I get from Gaya Airport to Bodh Gaya?',
    a: 'Gaya Airport is roughly 7 km from Bodh Gaya. Choose Gaya Airport as your pickup point in the trip planner and our driver will meet you on arrival and take you straight to your hotel. Gaya Junction (about 16 km) and Patna Airport (about 120 km) pickups are also available.',
  },
  {
    q: 'Can I visit Rajgir and Nalanda from Bodh Gaya in one day?',
    a: 'Yes. Rajgir is about 71 km and Nalanda about 84 km from Bodh Gaya, and the two are usually combined into one long day trip along the same route. Add both in the planner to see the distance and price instantly.',
  },
  {
    q: 'How is the trip price calculated?',
    a: 'The estimate is distance based: kilometres driven multiplied by your vehicle rate, plus the driver allowance per day, hotel nights, optional vegetarian meals and an optional local guide. It updates live as you tap sites on the map and is confirmed by our team before your booking.',
  },
  {
    q: 'Do you arrange hotel rooms and vegetarian food?',
    a: 'Yes. Peaceful A/C and non A/C rooms are available across Hotel Orchid Bodhgaya, Hotel Regency, Regency Villa, Amki Guest House, and Hotel Manokamana near the Mahabodhi Temple, with optional breakfast and vegetarian meal plans. See the Rooms page for tariffs and details.',
  },
  {
    q: 'Do I have to pay online to book?',
    a: 'No payment is taken on this website. Send your request, and our team will call or message you on WhatsApp to confirm availability, the final price and the payment method.',
  },
  {
    q: 'Which sacred sites can I include?',
    a: 'Mahabodhi Temple, the 80 ft Great Buddha, Thai Temple, Royal Bhutanese Monastery and Sujata Stupa in Bodh Gaya; Dungeshwari Cave, Vishnupad Temple and the Barabar Caves near Gaya; and Rajgir, Nalanda, Xuanzang Memorial and Pawapuri on the Rajgir route.',
  },
];

export const ROOM_FAQS = [
  {
    q: 'Which hotels can I book through Beyond India Routes in Bodh Gaya?',
    a: 'We arrange rooms across Hotel Orchid Bodhgaya (our primary boutique stay 850 m from the temple), Hotel Regency Bodh Gaya (3-star comfort with suites), Regency Villa, Amki Guest House near Karmappa on Sujata Bypass, and Hotel Manokamana.',
  },
  {
    q: 'What is the room tariff in Bodh Gaya?',
    a: 'Standard (non A/C) rooms start at ₹1,500 per night, Deluxe Double (A/C) at ₹2,000–₹2,500, and larger/partner stays up to ₹4,200 for room only before taxes. Adding breakfast adds around ₹200–₹700 depending on the property. Taxes extra.',
  },
  {
    q: 'Is breakfast included?',
    a: 'Breakfast is optional. Choose between Room Only (EP) and With Breakfast (CP) when selecting your room or requesting a quote.',
  },
  {
    q: 'What is the check-out time and the extra-person charge?',
    a: 'Check-out time is 12:00 noon. An extra person is charged ₹500 per night. Early check-in or late check-out can be requested and is subject to availability.',
  },
  {
    q: 'Can you arrange airport pickup and sightseeing with the stay?',
    a: 'Yes. Pick your pickup point, vehicle and sacred sites in the trip planner and send one combined request for the stay and the travel.',
  },
];
import { Place, TravelTip } from '../types/place';

export const HERO_MOUNTAINS_BEACH = '/src/assets/images/hero_mountains_beach_1797923519243.jpg';

export const PLACES: Place[] = [
  {
    id: 'kanyakumari',
    name: 'Kanyakumari',
    regionLabel: 'Tamil Nadu Coast',
    shortDescription:
      'Watch glowing sunrises where three blue seas meet beneath quiet rocky islets and coastal forts.',
    fullDescription:
      'Sitting at the very southern tip of India, Kanyakumari rewards early risers with golden skies over the Bay of Bengal, Arabian Sea, and Indian Ocean. Take the ferry to Vivekananda Rock Memorial, stroll the quiet sea-facing ramparts of Vattakottai Fort, and enjoy fresh coastal seafood and hot cardamom tea by the waves.',
    bestTimeToVisit: 'October – March',
    idealDuration: '1 – 2 days',
    bestTimeOfDay: '5:45 AM – 8:30 AM & 5:00 PM – 6:30 PM',
    budgetRangeLabel: '₹2,500 – ₹4,500',
    budget: {
      stayAndEntry: 1200,
      food: 650,
      teaAndSnacks: 200,
      localTransport: 450,
      totalPerPerson: 2500,
    },
    hiddenGems: [
      'Vattakottai Fort — breezy 18th-century granite fort framed by ocean and hills',
      'Sanguthurai Beach — calm, wide stretch of clean white sand away from town crowds',
      'Mathoor Aqueduct — scenic elevated valley walkway surrounded by lush palms',
    ],
    localFood: [
      'Nagercoil spiced coastal fish curry served with steaming rice',
      'Fresh golden banana chips fried in pure coconut oil',
      'Soft breakfast appam paired with warm coconut stew',
    ],
    teaSpots: [
      {
        name: 'Sunrise Point Tea Stall',
        specialty: 'Cardamom milk tea & crisp vazhakkai bajji',
        timing: '5:15 AM – 10:30 AM',
        priceInr: 35,
      },
      {
        name: 'Vattakottai Corner Chai Shop',
        specialty: 'Strong ginger tea & nendran banana chips',
        timing: '8:30 AM – 6:00 PM',
        priceInr: 45,
      },
    ],
    images: [
      {
        id: 'kanyakumari-main',
        url: '/src/assets/images/place_kanyakumari_1797923520375.jpg',
        caption: 'Morning waves breaking near the rocky island memorial in Kanyakumari.',
      },
    ],
  },
  {
    id: 'ooty',
    name: 'Ooty',
    regionLabel: 'Nilgiri Hills, Tamil Nadu',
    shortDescription:
      'Misty emerald tea gardens curving around mirror-still blue lakes and classic mountain rail routes.',
    fullDescription:
      'High in the Nilgiris, Ooty feels crisp and calm when you explore beyond the main market. Head toward Emerald Lake at dawn to catch quiet silver mist floating over terraced tea estates, ride the heritage mountain train down toward Coonoor, and pick up warm oven-fresh varkey biscuits and dark handmade chocolates.',
    bestTimeToVisit: 'October – May',
    idealDuration: '2 – 3 days',
    bestTimeOfDay: '6:30 AM – 10:30 AM',
    budgetRangeLabel: '₹4,500 – ₹7,500',
    budget: {
      stayAndEntry: 2400,
      food: 950,
      teaAndSnacks: 350,
      localTransport: 800,
      totalPerPerson: 4500,
    },
    hiddenGems: [
      'Emerald Lake — quiet blue reservoir framed by rolling green tea estates',
      'Cairn Hill Pine Walk — peaceful shaded forest trail right outside town',
      'Lamb’s Rock (Coonoor) — dramatic valley outlook along the toy-train route',
    ],
    localFood: [
      'Warm flaky Ooty varkey biscuits from heritage bakeries',
      'Handmade dark hazelnut and spiced orange chocolates',
      'Steaming pepper rasam rice and Nilgiri vegetable stew on chilly evenings',
    ],
    teaSpots: [
      {
        name: 'Emerald Ridge Estate Tea Stall',
        specialty: 'First-flush Nilgiri leaf tea & bun butter jam',
        timing: '6:30 AM – 6:00 PM',
        priceInr: 45,
      },
      {
        name: 'Charring Cross Heritage Tea Bar',
        specialty: 'Spiced masala chai & crispy varkey',
        timing: '7:30 AM – 8:00 PM',
        priceInr: 65,
      },
    ],
    images: [
      {
        id: 'ooty-main',
        url: '/src/assets/images/place_ooty_1797923520969.jpg',
        caption: 'Dewy green tea gardens overlooking a calm blue lake in Ooty.',
      },
    ],
  },
  {
    id: 'goa',
    name: 'Goa',
    regionLabel: 'Arabian Sea Coast',
    shortDescription:
      'Sunlit golden coves lined with leaning palms, turquoise water, and vibrant coastal heritage lanes.',
    fullDescription:
      'Beyond the busy nightlife strips, Goa offers quiet golden beaches in the south, colorful Portuguese lanes in Fontainhas, and warm village bakeries. Spend slow mornings swimming at Agonda or Palolem, watch golden sunsets from rocky headlands, and sit down for classic Goan fish curry thalis.',
    bestTimeToVisit: 'November – February',
    idealDuration: '3 – 4 days',
    bestTimeOfDay: '7:00 AM – 10:00 AM & 4:30 PM – 6:45 PM',
    budgetRangeLabel: '₹6,000 – ₹10,500',
    budget: {
      stayAndEntry: 3200,
      food: 1300,
      teaAndSnacks: 400,
      localTransport: 1100,
      totalPerPerson: 6000,
    },
    hiddenGems: [
      'Butterfly Beach — quiet palm-backed cove best reached early morning',
      'Fontainhas Latin Quarter — colorful painted lanes and century-old bakeries',
      'Cabo de Rama Cliff — sweeping coastal sunset point above dark boulders',
    ],
    localFood: [
      'Traditional Goan fish curry thali with crisp rava-fried fish',
      'Warm wood-baked poi bread with spiced fillings',
      'Layered coconut-jaggery bebinca dessert',
    ],
    teaSpots: [
      {
        name: 'Fontainhas Bakery & Chai',
        specialty: 'Cardamom chai & warm coconut puff',
        timing: '7:30 AM – 7:00 PM',
        priceInr: 90,
      },
      {
        name: 'Agonda Beach Sunset Tea Shack',
        specialty: 'Lemongrass ginger tea & banana fritters',
        timing: '4:00 PM – 7:30 PM',
        priceInr: 120,
      },
    ],
    images: [
      {
        id: 'goa-main',
        url: '/src/assets/images/place_goa_1797923521550.jpg',
        caption: 'Palm-fringed golden sand meeting bright turquoise Arabian Sea waters in Goa.',
      },
    ],
  },
  {
    id: 'manali',
    name: 'Manali',
    regionLabel: 'Himachal Pradesh',
    shortDescription:
      'Crisp snow-capped Himalayan peaks soaring over rushing glacial rivers and quiet cedar forests.',
    fullDescription:
      'Set in the upper Kullu Valley, Manali blends soaring alpine drama with laid-back riverside cafés in Old Manali. Wake early for clear blue skies over snow-dusted peaks, wander pine-scented trails toward Jogini Waterfall, and warm up beside wooden stoves with steaming ginger-honey tea and local Himalayan dishes.',
    bestTimeToVisit: 'March – June & Oct – Dec',
    idealDuration: '3 – 4 days',
    bestTimeOfDay: '7:00 AM – 11:30 AM',
    budgetRangeLabel: '₹6,500 – ₹12,000',
    budget: {
      stayAndEntry: 3400,
      food: 1400,
      teaAndSnacks: 450,
      localTransport: 1250,
      totalPerPerson: 6500,
    },
    hiddenGems: [
      'Sethang & Sethan Valley — peaceful snow-dusted hamlet above the crowds',
      'Jogini Waterfall Trail — quiet cedar forest walk starting from Vashisht',
      'Naggar Castle — historic wood-and-stone mountain mansion overlooking the river',
    ],
    localFood: [
      'Steaming Himachali siddu served with warm ghee and walnut chutney',
      'Freshly cooked vegetable momos with spicy mountain tomato chili dip',
      'Hot local trout curry paired with steamed rice in Old Manali',
    ],
    teaSpots: [
      {
        name: 'Old Manali Riverside Café & Tea',
        specialty: 'Honey-ginger-lemon mountain tea & apple crumble',
        timing: '8:00 AM – 8:00 PM',
        priceInr: 120,
      },
      {
        name: 'Vashisht Trailhead Chai Hut',
        specialty: 'Strong spiced milk chai & hot maggi',
        timing: '7:00 AM – 6:30 PM',
        priceInr: 50,
      },
    ],
    images: [
      {
        id: 'manali-main',
        url: '/src/assets/images/place_manali_1797923522506.jpg',
        caption: 'Snow-capped Himalayan peaks and glacial river valley in Manali.',
      },
    ],
  },
  {
    id: 'pondicherry',
    name: 'Pondicherry',
    regionLabel: 'Puducherry Coast',
    shortDescription:
      'Sunlit yellow colonial streets draped in pink bougainvillea, sea breezes, and French-Tamil cafés.',
    fullDescription:
      'Pondicherry moves at an unhurried coastal pace. Walk quiet White Town lanes before traffic wakes up, watch fishermen cast nets off Serenity Beach, browse charming bookshops along Mission Street, and balance flaky warm croissants with strong brass-tumbler South Indian filter coffee.',
    bestTimeToVisit: 'October – March',
    idealDuration: '2 days',
    bestTimeOfDay: '6:30 AM – 10:00 AM & 4:30 PM – 7:30 PM',
    budgetRangeLabel: '₹3,500 – ₹6,500',
    budget: {
      stayAndEntry: 1800,
      food: 950,
      teaAndSnacks: 300,
      localTransport: 450,
      totalPerPerson: 3500,
    },
    hiddenGems: [
      'Serenity Beach pier — peaceful sunrise surf just north of White Town',
      'Mission Street bookshops — quiet independent stores tucked between heritage homes',
      'Eden Beach — clean palm-shaded blue-flag coastal stretch',
    ],
    localFood: [
      'Flaky butter croissants and warm almond pastries in White Town',
      'Spicy Tamil-Creole prawn curry with steamed rice',
      'Crispy ghee podi idli and fresh morning dosai',
    ],
    teaSpots: [
      {
        name: 'Mission Street Degree Coffee Bar',
        specialty: 'Strong brass-davara filter coffee & hot vadai',
        timing: '6:30 AM – 8:30 PM',
        priceInr: 45,
      },
      {
        name: 'White Town Courtyard Tea Room',
        specialty: 'Fresh pot Darjeeling tea & lemon tart',
        timing: '8:00 AM – 7:00 PM',
        priceInr: 130,
      },
    ],
    images: [
      {
        id: 'pondicherry-main',
        url: '/src/assets/images/place_pondicherry_1797923523960.jpg',
        caption: 'Bright morning bougainvillea above pastel colonial arches in Pondicherry.',
      },
    ],
  },
];

export const TRAVEL_TIPS: TravelTip[] = [
  {
    id: 'tip-1',
    number: '01',
    title: 'Start Early for Quiet Views',
    summary: 'Visit beaches, temples, and viewpoints between 6:00 AM and 8:30 AM.',
    detail:
      'Morning light is softer for photos, temperatures stay cool, and you enjoy popular spots in Kanyakumari, Ooty, and Goa before day-trip buses arrive.',
  },
  {
    id: 'tip-2',
    number: '02',
    title: 'Travel Shoulder Season to Save',
    summary: 'Pick October, November, or early March for lower stays and pleasant weather.',
    detail:
      'Booking stays slightly outside peak holiday weekends can easily trim 25–35% off your hotel and local cab budget without giving up clear skies.',
  },
  {
    id: 'tip-3',
    number: '03',
    title: 'Eat Where Locals Line Up',
    summary: 'Small morning tiffin stalls and family messes serve the freshest food.',
    detail:
      'Skip overpriced tourist strips. A piping-hot banana leaf meal, local fish thali, or ₹40 brass-tumbler filter coffee usually tastes better and stretches your budget.',
  },
  {
    id: 'tip-4',
    number: '04',
    title: 'Pack Light Layers & Good Shoes',
    summary: 'Coastal heat turns chilly quickly once you climb into Ooty or Manali.',
    detail:
      'Carry one breathable cotton base, a packable windbreaker, and comfortable walking shoes with grip for mountain trails, cobbled streets, and fort steps.',
  },
  {
    id: 'tip-5',
    number: '05',
    title: 'Keep Small Cash & Offline Maps',
    summary: 'Hill tea stalls, ferries, and remote beaches often have patchy signal.',
    detail:
      'Download offline maps before entering mountain valleys and keep ₹20–₹100 notes handy for small tea shops, parking tickets, and local bus rides.',
  },
];

export const IMAGES = {
  // Real user-supplied official photos & logo of the Imperial Citadel of Thăng Long
  officialLogo: '/assets/aistudio/Logo_Ho_ng_th_nh_Th_ng_Long_952d3c8f.jpg',
  doanMonDay: '/assets/aistudio/hoang-thanh-thang-long-1_de447c12.webp',
  doanMonNight:
    '/assets/aistudio/hoang-thanh-thang-long-1-16619216699911690997700-17334694186691736370018_56c3283e.png',
  doanMonSpring: '/assets/aistudio/thoi-diem-du-lich-hoang-thanh_fc79edd5.jpg',
  doanMonCourtyard: '/assets/aistudio/Doan-Mon-02_1a8312d3.jpg',
  dragonSteps: '/assets/aistudio/dien-kinh-thien-banner_4e9d82f0.jpg',
  dragonStepsArchive: '/assets/aistudio/dienkinhthien_cd6f0fb9.jpg',
  excavation: '/assets/aistudio/di-tich-khao-co-poster1_9b729e88.jpg',
  // Supporting landmark plates inside the Central Sector
  bacMon: '/src/assets/images/bac_mon_north_gate_1797845783441.jpg',
  flagTower: '/src/assets/images/hanoi_flag_tower_1797845242297.jpg',
} as const;

export const UI_COPY = {
  brand: 'Thăng Long',
  nav: {
    intro: 'About',
    monuments: 'Places',
    timeline: 'Timeline',
    visit: 'Visit',
  },
  hero: {
    kicker: 'UNESCO World Heritage Site · 2010 · Hanoi',
    title: 'Imperial Citadel of Thăng Long',
    subtitle:
      'More than 1,000 years of Vietnamese history resting under quiet green trees in central Hanoi.',
    cta: 'Explore Places',
    dayMode: 'Day',
    twilightMode: 'Evening',
    captionDay: 'Đoan Môn — The main south gate during the day',
    captionNight: 'Đoan Môn — Lit with warm lanterns in the evening',
  },
  intro: {
    kicker: '01 · Welcome',
    heading: 'Walk Through Many Old Kingdoms',
    copyBtn: 'Copy Text',
    copiedBtn: 'Copied',
    wordLabel: 'words',
    readLabel: 'sec read',
    logoAlt: 'Official logo of the Imperial Citadel of Thăng Long',
    paragraphs: [
      'When you walk through the gates in central Hanoi, the busy street sounds grow quiet and you hear birds in the trees. Under these cool green trees stands the Central Sector of the Imperial Citadel of Thăng Long. It is not just an old place behind glass. It holds more than 1,000 years of Vietnamese history right under your feet.',
      'At 18 Hoàng Diệu, you can see many old layers of brick and stone stacked on top of each other. There are water pipes from the Đại La period, round stone bases shaped like lotus flowers from the Lý Dynasty, patterned bricks from the Trần Dynasty, and bowls made for Lê kings. Each old building still feels calm and strong—the five brick arches of Đoan Môn Gate in the morning sun, the carved stone dragons on Kính Thiên’s steps, old cannon marks on Cửa Bắc Gate, and the tall Hanoi Flag Tower.',
      'We made this website for visitors who want to enjoy history in a simple, unhurried way. Walk slowly along the old paths, look closely at the brick walls, and feel how a royal city from long ago is still part of Hanoi today.',
    ],
    stats: [
      { value: '18.395 ha', label: 'Main site area' },
      { value: '13', label: 'Centuries of history' },
      { value: '2010', label: 'UNESCO year' },
      { value: '1010', label: 'Year capital started' },
    ],
  },
  compare: {
    kicker: 'Photo Comparison',
    heading: 'See How the Citadel Changes',
    lead: 'Move the slider to compare Đoan Môn from day to night, or see Kính Thiên Palace in the past and today.',
    tabDoanMon: 'Đoan Môn · Day / Night',
    tabKinhThien: 'Kính Thiên · Old / New',
    beforeLabel: 'Day',
    afterLabel: 'Evening',
    archiveLabel: 'Old Photo',
    modernLabel: 'Today',
    ariaSlider: 'Slider to compare two photos of the citadel',
  },
  monumentsSection: {
    kicker: '02 · Main Places to See',
    heading: 'Key Buildings Inside the Citadel',
    zoomHint: 'Open Photo',
    closeLightbox: 'Close',
    prevPhoto: 'Previous',
    nextPhoto: 'Next',
    labels: {
      period: 'Built',
      material: 'Made of',
      role: 'Used for',
      note: 'Tip',
    },
  },
  timelineSection: {
    kicker: '03 · History Underground',
    heading: '1,300 Years Layer by Layer',
    lead: 'Click each time period to see how new kings built their palaces right on top of older ones.',
    artifactsLabel: 'Found here',
    siteLabel: 'Where to see it',
  },
  visitSection: {
    kicker: '04 · Plan Your Visit',
    heading: 'Visit Us at 19C Hoàng Diệu',
    lead: 'Open all year in Ba Đình District, just a short walk from Ba Đình Square and the Old Quarter.',
    details: [
      {
        label: 'Address',
        value: '19C Hoàng Diệu Street, Ba Đình, Hanoi',
      },
      {
        label: 'Opening Hours',
        value: 'Tuesday – Sunday · 08:00 – 17:00',
      },
      {
        label: 'Adult Ticket',
        value: '100,000 VND (about $4)',
      },
      {
        label: 'Recommended Time',
        value: '90 – 120 minutes',
      },
    ],
    footerNote: 'Group Imperial Citadel of Thăng Long – Hanoi · English Guide',
  },
} as const;

export interface MonumentItem {
  id: string;
  image: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  figure: string;
  caption: string;
  period: string;
  material: string;
  role: string;
  description: string;
  visitorNote: string;
}

export const MONUMENTS: MonumentItem[] = [
  {
    id: 'doan-mon',
    image: IMAGES.doanMonDay,
    tabLabel: 'Đoan Môn',
    title: 'Đoan Môn (Main South Gate)',
    subtitle: 'Main entrance to the royal palace area',
    figure: '01',
    caption: 'Five wide brick arches under an old wooden roof.',
    period: '15th century, repaired in the 19th century',
    material: 'Red brick, grey stone, wood, clay roof tiles',
    role: 'Main south gate leading to Kính Thiên Palace',
    description:
      'Đoan Môn has five strong arches that lead straight toward the main palace area. In the past, only the king could walk through the big middle door, while officers used the smaller doors on the sides.',
    visitorNote: 'Stand on the front lawn for a clear photo of all five arches.',
  },
  {
    id: 'doan-mon-courtyard',
    image: IMAGES.doanMonCourtyard,
    tabLabel: 'Courtyard',
    title: 'Upper Floor & Inner Yard',
    subtitle: 'View from above behind the main gate',
    figure: '02',
    caption: 'Yellow walls, patterned windows, and the stone yard behind Đoan Môn.',
    period: '15th – 19th century',
    material: 'Stone, old brick, patterned clay screens',
    role: 'Open space connecting Đoan Môn Gate to Kính Thiên Palace',
    description:
      'When you walk up the steps behind Đoan Môn, you can see the yellow upper building with neat patterned windows, curved roofs, and the quiet green yard down below.',
    visitorNote: 'Go upstairs in the morning for soft light and a wide view of the trees.',
  },
  {
    id: 'doan-mon-spring',
    image: IMAGES.doanMonSpring,
    tabLabel: 'Spring Festival',
    title: 'The Citadel in Spring',
    subtitle: 'New Year flowers and local culture',
    figure: '03',
    caption: 'Flags, pink and yellow flowers, and visitors in áo dài at Đoan Môn.',
    period: 'Every Lunar New Year season',
    material: 'Spring flowers and flags in front of the old brick wall',
    role: 'Popular place for New Year visits and traditional events',
    description:
      'Every Lunar New Year, Đoan Môn is decorated with bright flowers and colorful flags. People come in traditional áo dài to take photos and celebrate, keeping this old landmark full of life.',
    visitorNote: 'January and February are the most colorful months to visit.',
  },
  {
    id: 'kinh-thien',
    image: IMAGES.dragonSteps,
    tabLabel: 'Kính Thiên',
    title: 'Kính Thiên Dragon Steps',
    subtitle: 'The most important royal place',
    figure: '04',
    caption: 'Four stone dragons carved in 1467.',
    period: '1467 (Early Lê Dynasty)',
    material: 'Large carved grey stone from Thanh Hóa',
    role: 'Main steps up to the king’s meeting hall',
    description:
      'The wooden building at the top is gone since 1886, but the stone steps and four dragons are still here after almost 600 years. You can still clearly see the clouds and scales carved on their bodies.',
    visitorNote: 'Look closely at the two middle dragons to see the fine stone details.',
  },
  {
    id: 'hoang-dieu',
    image: IMAGES.excavation,
    tabLabel: '18 Hoàng Diệu',
    title: '18 Hoàng Diệu Dig Site',
    subtitle: 'Real proof of many old dynasties',
    figure: '05',
    caption: 'Open dig area showing old brick lines, water drains, and stone bases.',
    period: '7th – 19th century',
    material: 'Old bricks, small stones, and layered earth',
    role: 'Outdoor site showing how the old city was built',
    description:
      'Found in 2002, this open area shows old walls, water wells, and brick paths built on top of each other over hundreds of years. It helps us imagine how big the royal city really was.',
    visitorNote: 'Walk along the raised path for the best view of each layer.',
  },
  {
    id: 'bac-mon',
    image: IMAGES.bacMon,
    tabLabel: 'Cửa Bắc',
    title: 'Cửa Bắc (North Gate)',
    subtitle: 'The only old north gate left in Hanoi',
    figure: '06',
    caption: 'The 1805 brick gate with old cannon marks still visible on the wall.',
    period: '1805 (Nguyễn Dynasty)',
    material: 'Stone base, thick brick wall, wooden top house',
    role: 'North entrance protecting the old Hanoi citadel',
    description:
      'Located on tree-lined Phan Đình Phùng Street, Cửa Bắc has a thick brick wall and a small wooden building on top. Two round cannon marks from 1882 are still kept on the wall as part of history.',
    visitorNote: 'The top room honors two brave leaders who protected Hanoi.',
  },
];

export interface TimelineStratum {
  id: string;
  era: string;
  years: string;
  depth: string;
  swatch: string;
  headline: string;
  narrative: string;
  artifacts: string;
  location: string;
}

export const STRATIGRAPHY: TimelineStratum[] = [
  {
    id: 'modern',
    era: 'Modern Time',
    years: '1954–1975',
    depth: '0.0–0.6 m',
    swatch: '#5B6259',
    headline: 'D67 House and Underground Shelter',
    narrative:
      'Right on top of the old palace yard, meeting rooms and a strong shelter were built during the war. This shows the land stayed important into modern times.',
    artifacts: 'Concrete shelter, old wall maps, classic desk phones',
    location: 'D67 House & Shelter',
  },
  {
    id: 'nguyen',
    era: 'Nguyễn Dynasty',
    years: '1802–1945',
    depth: '0.6–1.2 m',
    swatch: '#7A543E',
    headline: 'New Brick Walls, Cửa Bắc & Flag Tower',
    narrative:
      'When the capital moved south to Huế, Thăng Long remained a major city in the north. Both Cửa Bắc Gate and the Hanoi Flag Tower were built in this period.',
    artifacts: '1882 cannon marks, thick brick walls, 8-sided brick tower',
    location: 'Cửa Bắc Gate & Flag Tower',
  },
  {
    id: 'le',
    era: 'Lê Dynasty',
    years: '1428–1789',
    depth: '1.2–2.0 m',
    swatch: '#8C6429',
    headline: 'Đoan Môn Gate & Kính Thiên Palace',
    narrative:
      'After 1428, Lê kings rebuilt a grand capital along a straight north-south line. Đoan Môn Gate and the stone dragons of Kính Thiên are the best pieces left today.',
    artifacts: 'Large stone dragons, yellow roof tiles, blue-and-white bowls',
    location: 'Đoan Môn & Kính Thiên Steps',
  },
  {
    id: 'tran',
    era: 'Trần Dynasty',
    years: '1225–1400',
    depth: '2.0–2.8 m',
    swatch: '#694932',
    headline: 'Patterned Bricks & Larger Courtyards',
    narrative:
      'Following the Lý Dynasty, Trần builders added neat brick yards, water tanks, and many famous brown-colored clay pots and tiles.',
    artifacts: 'Patterned bricks, brown clay jars, leaf-shaped roof tiles',
    location: '18 Hoàng Diệu Dig Site',
  },
  {
    id: 'ly',
    era: 'Lý Dynasty',
    years: '1010–1225',
    depth: '2.8–3.6 m',
    swatch: '#48382B',
    headline: 'Naming the City Thăng Long',
    narrative:
      'In 1010, King Lý Thái Tổ moved the capital here and named it Thăng Long (“Rising Dragon”). Big wooden palaces stood on round stone bases carved like lotus flowers.',
    artifacts: 'Lotus stone bases, clay dragon heads, stamped building bricks',
    location: 'Lotus stone bases at 18 Hoàng Diệu',
  },
  {
    id: 'dai-la',
    era: 'Đại La Period',
    years: 'VII–IX',
    depth: '3.6–4.5 m',
    swatch: '#2F2924',
    headline: 'Old Water Drains & Earliest Ground',
    narrative:
      'At the very bottom are stone water drains and wooden posts that kept the soft river ground strong. That is why later kings kept choosing this spot for their capital.',
    artifacts: 'Stone water drains, wide grey roof tiles, early floor bricks',
    location: 'Deepest part of 18 Hoàng Diệu',
  },
];

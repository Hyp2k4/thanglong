export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export const IMAGES = {
  // Real user-supplied official photos & logo of Hoàng thành Thăng Long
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
    intro: { vi: 'Giới thiệu', en: 'About' },
    monuments: { vi: 'Di tích', en: 'Places' },
    timeline: { vi: 'Lịch sử', en: 'Timeline' },
    visit: { vi: 'Tham quan', en: 'Visit' },
  },
  hero: {
    kicker: {
      vi: 'Di sản Văn hóa Thế giới · UNESCO 2010 · Hà Nội',
      en: 'UNESCO World Heritage Site · 2010 · Hanoi',
    },
    title: {
      vi: 'Khu Trung tâm Hoàng thành Thăng Long',
      en: 'Imperial Citadel of Thăng Long',
    },
    subtitle: {
      vi: 'Hơn một nghìn năm lịch sử Việt Nam nằm dưới những hàng cây xanh mát giữa lòng Hà Nội.',
      en: 'More than 1,000 years of Vietnamese history resting under quiet green trees in central Hanoi.',
    },
    cta: {
      vi: 'Khám phá di tích',
      en: 'Explore Places',
    },
    dayMode: { vi: 'Ban ngày', en: 'Day' },
    twilightMode: { vi: 'Hoàng hôn', en: 'Evening' },
    captionDay: {
      vi: 'Đoan Môn — Cổng chính phía Nam vào ban ngày',
      en: 'Đoan Môn — The main south gate during the day',
    },
    captionNight: {
      vi: 'Đoan Môn — Sáng đèn vàng vào buổi tối',
      en: 'Đoan Môn — Lit with warm lanterns in the evening',
    },
  },
  intro: {
    kicker: { vi: '01 · Lời mở đầu', en: '01 · Welcome' },
    heading: {
      vi: 'Nơi một bước chân đi qua nhiều triều đại',
      en: 'Walk Through Many Old Kingdoms',
    },
    copyBtn: { vi: 'Sao chép lời giới thiệu', en: 'Copy Text' },
    copiedBtn: { vi: 'Đã sao chép', en: 'Copied' },
    wordLabel: { vi: 'từ', en: 'words' },
    readLabel: { vi: 'giây đọc', en: 'sec read' },
    logoAlt: {
      vi: 'Logo chính thức Hoàng thành Thăng Long',
      en: 'Official logo of the Imperial Citadel of Thăng Long',
    },
    paragraphs: {
      vi: [
        'Khi bước qua cổng lớn giữa lòng Hà Nội, tiếng xe ngoài đường dần nhỏ lại và bạn sẽ nghe thấy tiếng chim trên tán cây. Dưới những hàng cây xanh mát này là Khu Trung tâm Hoàng thành Thăng Long. Đây không chỉ là một di tích cũ nằm sau lớp kính, mà là hơn một nghìn năm lịch sử Việt Nam ngay dưới chân người đi.',
        'Tại khu khảo cổ 18 Hoàng Diệu, bạn có thể nhìn thấy nhiều lớp gạch đá chồng lên nhau qua từng thời kỳ. Có rãnh nước từ thời Đại La, chân cột đá hình hoa sen thời Lý, gạch in hoa văn thời Trần và đồ gốm dùng trong cung thời Lê. Những công trình còn lại vẫn giữ vẻ đẹp giản dị và vững chãi: năm vòm gạch Đoan Môn trong nắng sớm, đôi rồng đá trên bậc thềm Điện Kính Thiên, vết đạn cũ trên tường Cửa Bắc và ngọn Cột Cờ Hà Nội cao lớn.',
        'Chúng tôi tạo trang web này cho những ai muốn tìm hiểu lịch sử một cách nhẹ nhàng và dễ hiểu. Hãy đi chậm trên những lối gạch cũ, nhìn kỹ từng bức tường rêu phong và cảm nhận một kinh đô xưa vẫn đang sống trong lòng Hà Nội hôm nay.',
      ],
      en: [
        'When you walk through the gates in central Hanoi, the busy street sounds grow quiet and you hear birds in the trees. Under these cool green trees stands the Central Sector of the Imperial Citadel of Thăng Long. It is not just an old place behind glass. It holds more than 1,000 years of Vietnamese history right under your feet.',
        'At 18 Hoàng Diệu, you can see many old layers of brick and stone stacked on top of each other. There are water pipes from the Đại La period, round stone bases shaped like lotus flowers from the Lý Dynasty, patterned bricks from the Trần Dynasty, and bowls made for Lê kings. Each old building still feels calm and strong—the five brick arches of Đoan Môn Gate in the morning sun, the carved stone dragons on Kính Thiên’s steps, old cannon marks on Cửa Bắc Gate, and the tall Hanoi Flag Tower.',
        'We made this website for visitors who want to enjoy history in a simple, unhurried way. Walk slowly along the old paths, look closely at the brick walls, and feel how a royal city from long ago is still part of Hanoi today.',
      ],
    },
    stats: [
      { value: '18,395 ha', valueEn: '18.395 ha', label: { vi: 'Diện tích khu chính', en: 'Main site area' } },
      { value: '13', valueEn: '13', label: { vi: 'Thế kỷ liên tiếp', en: 'Centuries of history' } },
      { value: '2010', valueEn: '2010', label: { vi: 'Năm UNESCO công nhận', en: 'UNESCO year' } },
      { value: '1010', valueEn: '1010', label: { vi: 'Năm chọn làm kinh đô', en: 'Year capital started' } },
    ],
  },
  compare: {
    kicker: { vi: 'So sánh ảnh thật · Xưa & Nay', en: 'Photo Comparison' },
    heading: {
      vi: 'Hoàng thành qua ánh sáng và thời gian',
      en: 'See How the Citadel Changes',
    },
    lead: {
      vi: 'Kéo thanh trượt để xem Đoan Môn (ngày và tối) hoặc thềm rồng Điện Kính Thiên (ảnh xưa và hiện nay).',
      en: 'Move the slider to compare Đoan Môn from day to night, or see Kính Thiên Palace in the past and today.',
    },
    tabDoanMon: { vi: 'Đoan Môn · Ngày / Tối', en: 'Đoan Môn · Day / Night' },
    tabKinhThien: { vi: 'Điện Kính Thiên · Xưa / Nay', en: 'Kính Thiên · Old / New' },
    beforeLabel: { vi: 'Ban ngày', en: 'Day' },
    afterLabel: { vi: 'Buổi tối', en: 'Evening' },
    archiveLabel: { vi: 'Ảnh xưa', en: 'Old Photo' },
    modernLabel: { vi: 'Hiện nay', en: 'Today' },
    ariaSlider: {
      vi: 'Thanh trượt so sánh hai ảnh Hoàng thành Thăng Long',
      en: 'Slider to compare two photos of the citadel',
    },
  },
  monumentsSection: {
    kicker: { vi: '02 · Những điểm nổi bật', en: '02 · Main Places to See' },
    heading: {
      vi: 'Các công trình còn lại trong Hoàng thành',
      en: 'Key Buildings Inside the Citadel',
    },
    zoomHint: { vi: 'Xem ảnh lớn', en: 'Open Photo' },
    closeLightbox: { vi: 'Đóng ảnh', en: 'Close' },
    prevPhoto: { vi: 'Ảnh trước', en: 'Previous' },
    nextPhoto: { vi: 'Ảnh sau', en: 'Next' },
    labels: {
      period: { vi: 'Thời gian', en: 'Built' },
      material: { vi: 'Vật liệu', en: 'Made of' },
      role: { vi: 'Công dụng', en: 'Used for' },
      note: { vi: 'Mẹo nhỏ', en: 'Tip' },
    },
  },
  timelineSection: {
    kicker: { vi: '03 · Các lớp lịch sử', en: '03 · History Underground' },
    heading: {
      vi: 'Mười ba thế kỷ xếp chồng dưới lòng đất',
      en: '1,300 Years Layer by Layer',
    },
    lead: {
      vi: 'Chọn từng thời kỳ để xem các đời vua đã xây cung điện mới ngay trên nền đất cũ như thế nào.',
      en: 'Click each time period to see how new kings built their palaces right on top of older ones.',
    },
    artifactsLabel: { vi: 'Đồ vật tìm thấy', en: 'Found here' },
    siteLabel: { vi: 'Nơi xem trực tiếp', en: 'Where to see it' },
  },
  visitSection: {
    kicker: { vi: '04 · Thông tin tham quan', en: '04 · Plan Your Visit' },
    heading: {
      vi: 'Hẹn gặp tại 19C Hoàng Diệu',
      en: 'Visit Us at 19C Hoàng Diệu',
    },
    lead: {
      vi: 'Di tích mở cửa quanh năm, rất gần Quảng trường Ba Đình và Phố cổ Hà Nội.',
      en: 'Open all year in Ba Đình District, just a short walk from Ba Đình Square and the Old Quarter.',
    },
    details: [
      {
        label: { vi: 'Địa chỉ', en: 'Address' },
        value: { vi: '19C Hoàng Diệu, Quận Ba Đình, Hà Nội', en: '19C Hoàng Diệu Street, Ba Đình, Hanoi' },
      },
      {
        label: { vi: 'Giờ mở cửa', en: 'Opening Hours' },
        value: { vi: 'Thứ Ba – Chủ Nhật · 08:00 – 17:00', en: 'Tuesday – Sunday · 08:00 – 17:00' },
      },
      {
        label: { vi: 'Giá vé người lớn', en: 'Adult Ticket' },
        value: { vi: '100.000 VNĐ', en: '100,000 VND (about $4)' },
      },
      {
        label: { vi: 'Thời gian tham quan', en: 'Recommended Time' },
        value: { vi: '90 – 120 phút đi bộ', en: '90 – 120 minutes' },
      },
    ],
    footerNote: {
      vi: 'Nhóm Hoàng Thành Thăng Long - Hà Nội · Trang giới thiệu song ngữ Việt – Anh',
      en: 'Group Imperial Citadel of Thăng Long – Hanoi · Vietnamese & English Guide',
    },
  },
} as const;

export interface MonumentItem {
  id: string;
  image: string;
  tabLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  figure: string;
  caption: LocalizedText;
  period: LocalizedText;
  material: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  visitorNote: LocalizedText;
}

export const MONUMENTS: MonumentItem[] = [
  {
    id: 'doan-mon',
    image: IMAGES.doanMonDay,
    tabLabel: { vi: 'Đoan Môn', en: 'Đoan Môn' },
    title: { vi: 'Đoan Môn — Cổng chính phía Nam', en: 'Đoan Môn (Main South Gate)' },
    subtitle: { vi: 'Lối vào chính của khu cung điện', en: 'Main entrance to the royal palace area' },
    figure: '01',
    caption: {
      vi: 'Năm cửa vòm gạch đá cân đối dưới mái lầu ngói cong.',
      en: 'Five wide brick arches under an old wooden roof.',
    },
    period: {
      vi: 'Thế kỷ XV (thời Lê), sửa lại thế kỷ XIX',
      en: '15th century, repaired in the 19th century',
    },
    material: {
      vi: 'Gạch nung, đá xanh, mái gỗ lợp ngói',
      en: 'Red brick, grey stone, wood, clay roof tiles',
    },
    role: {
      vi: 'Cổng chính dẫn thẳng tới Điện Kính Thiên',
      en: 'Main south gate leading to Kính Thiên Palace',
    },
    description: {
      vi: 'Đoan Môn có năm cửa vòm hình chữ U vững chắc dẫn vào khu trung tâm Hoàng thành. Cửa giữa lớn nhất chỉ dành cho nhà vua đi qua, còn các quan đi hai bên.',
      en: 'Đoan Môn has five strong arches that lead straight toward the main palace area. In the past, only the king could walk through the big middle door, while officers used the smaller doors on the sides.',
    },
    visitorNote: {
      vi: 'Đứng ở bãi cỏ phía trước sẽ chụp được trọn vẹn cả năm cửa vòm.',
      en: 'Stand on the front lawn for a clear photo of all five arches.',
    },
  },
  {
    id: 'doan-mon-courtyard',
    image: IMAGES.doanMonCourtyard,
    tabLabel: { vi: 'Sân trong', en: 'Courtyard' },
    title: { vi: 'Lầu trên và sân trong Đoan Môn', en: 'Upper Floor & Inner Yard' },
    subtitle: { vi: 'Góc nhìn từ phía sau cổng', en: 'View from above behind the main gate' },
    figure: '02',
    caption: {
      vi: 'Tường vàng, ô cửa thoáng hoa văn và sân gạch nhìn từ mặt Bắc.',
      en: 'Yellow walls, patterned windows, and the stone yard behind Đoan Môn.',
    },
    period: {
      vi: 'Thế kỷ XV – XIX',
      en: '15th – 19th century',
    },
    material: {
      vi: 'Đá, gạch cổ, cửa hoa văn gốm',
      en: 'Stone, old brick, patterned clay screens',
    },
    role: {
      vi: 'Khoảng sân nối cổng Đoan Môn với Điện Kính Thiên',
      en: 'Open space connecting Đoan Môn Gate to Kính Thiên Palace',
    },
    description: {
      vi: 'Khi bước lên bậc thang phía sau Đoan Môn, bạn sẽ thấy tầng lầu tường vàng với các ô cửa thoáng đẹp mắt, mái cong truyền thống và khu vườn nhỏ bên dưới.',
      en: 'When you walk up the steps behind Đoan Môn, you can see the yellow upper building with neat patterned windows, curved roofs, and the quiet green yard down below.',
    },
    visitorNote: {
      vi: 'Lên tầng trên vào buổi sáng nắng nhẹ để ngắm toàn cảnh khu di tích.',
      en: 'Go upstairs in the morning for soft light and a wide view of the trees.',
    },
  },
  {
    id: 'doan-mon-spring',
    image: IMAGES.doanMonSpring,
    tabLabel: { vi: 'Lễ hội Xuân', en: 'Spring Festival' },
    title: { vi: 'Hoàng thành Thăng Long mùa Xuân', en: 'The Citadel in Spring' },
    subtitle: { vi: 'Không khí Tết và văn hóa truyền thống', en: 'New Year flowers and local culture' },
    figure: '03',
    caption: {
      vi: 'Cờ lễ hội, hoa đào hoa mai và khách mặc áo dài chụp ảnh trước cổng Đoan Môn.',
      en: 'Flags, pink and yellow flowers, and visitors in áo dài at Đoan Môn.',
    },
    period: {
      vi: 'Hoạt động diễn ra mỗi dịp Xuân về',
      en: 'Every Lunar New Year season',
    },
    material: {
      vi: 'Cây hoa ngày Tết bên bức tường gạch cổ',
      en: 'Spring flowers and flags in front of the old brick wall',
    },
    role: {
      vi: 'Nơi người dân du xuân và tìm hiểu phong tục xưa',
      en: 'Popular place for New Year visits and traditional events',
    },
    description: {
      vi: 'Mỗi dịp Tết, trước cổng Đoan Môn ngập tràn hoa đào, hoa vàng và cờ lễ hội. Khu di tích lâu đời nhờ vậy luôn gần gũi và vui tươi trong đời sống người Hà Nội.',
      en: 'Every Lunar New Year, Đoan Môn is decorated with bright flowers and colorful flags. People come in traditional áo dài to take photos and celebrate, keeping this old landmark full of life.',
    },
    visitorNote: {
      vi: 'Tháng Một và tháng Hai là lúc khu vườn nhiều hoa và rộn ràng nhất.',
      en: 'January and February are the most colorful months to visit.',
    },
  },
  {
    id: 'kinh-thien',
    image: IMAGES.dragonSteps,
    tabLabel: { vi: 'Điện Kính Thiên', en: 'Kính Thiên' },
    title: { vi: 'Thềm Rồng Điện Kính Thiên', en: 'Kính Thiên Dragon Steps' },
    subtitle: { vi: 'Trung tâm nghi lễ của Hoàng thành', en: 'The most important royal place' },
    figure: '04',
    caption: {
      vi: 'Bốn con rồng đá lớn được chạm từ năm 1467.',
      en: 'Four stone dragons carved in 1467.',
    },
    period: {
      vi: 'Năm 1467 (thời Lê sơ)',
      en: '1467 (Early Lê Dynasty)',
    },
    material: {
      vi: 'Đá xanh Thanh Hóa nguyên khối',
      en: 'Large carved grey stone from Thanh Hóa',
    },
    role: {
      vi: 'Bậc thang chính dẫn lên điện thiết triều của nhà vua',
      en: 'Main steps up to the king’s meeting hall',
    },
    description: {
      vi: 'Ngôi điện gỗ phía trên không còn từ năm 1886, nhưng nền cao và bốn con rồng đá vẫn còn nguyên vẹn sau gần 600 năm. Các đường chạm mây và vảy rồng vẫn rất rõ nét.',
      en: 'The wooden building at the top is gone since 1886, but the stone steps and four dragons are still here after almost 600 years. You can still clearly see the clouds and scales carved on their bodies.',
    },
    visitorNote: {
      vi: 'Đứng gần cặp rồng ở giữa để nhìn rõ từng chi tiết chạm khắc.',
      en: 'Look closely at the two middle dragons to see the fine stone details.',
    },
  },
  {
    id: 'hoang-dieu',
    image: IMAGES.excavation,
    tabLabel: { vi: '18 Hoàng Diệu', en: '18 Hoàng Diệu' },
    title: { vi: 'Khu khảo cổ 18 Hoàng Diệu', en: '18 Hoàng Diệu Dig Site' },
    subtitle: { vi: 'Bằng chứng của nhiều triều đại chồng lên nhau', en: 'Real proof of many old dynasties' },
    figure: '05',
    caption: {
      vi: 'Toàn cảnh khu đào lộ thiên với nền gạch cũ, rãnh nước và các cụm đá móng.',
      en: 'Open dig area showing old brick lines, water drains, and stone bases.',
    },
    period: {
      vi: 'Thế kỷ VII – XIX',
      en: '7th – 19th century',
    },
    material: {
      vi: 'Gạch cũ, đá cuội, nền đất qua nhiều lớp',
      en: 'Old bricks, small stones, and layered earth',
    },
    role: {
      vi: 'Nơi trưng bày nền móng cổ dưới lòng đất',
      en: 'Outdoor site showing how the old city was built',
    },
    description: {
      vi: 'Được tìm thấy năm 2002, nơi đây có rất nhiều nền nhà, giếng nước và đường thoát nước nằm chồng lên nhau. Nhờ khu vực này, chúng ta hiểu rõ quy mô rộng lớn của kinh thành Thăng Long xưa.',
      en: 'Found in 2002, this open area shows old walls, water wells, and brick paths built on top of each other over hundreds of years. It helps us imagine how big the royal city really was.',
    },
    visitorNote: {
      vi: 'Đi chậm trên lối tham quan trên cao để dễ nhìn từng lớp gạch đá.',
      en: 'Walk along the raised path for the best view of each layer.',
    },
  },
  {
    id: 'bac-mon',
    image: IMAGES.bacMon,
    tabLabel: { vi: 'Cửa Bắc', en: 'Cửa Bắc' },
    title: { vi: 'Cửa Bắc (Bắc Môn)', en: 'Cửa Bắc (North Gate)' },
    subtitle: { vi: 'Cổng phía Bắc còn lại của thành Hà Nội', en: 'The only old north gate left in Hanoi' },
    figure: '06',
    caption: {
      vi: 'Cổng gạch xây năm 1805 vẫn còn dấu vết đạn pháo từ thế kỷ XIX.',
      en: 'The 1805 brick gate with old cannon marks still visible on the wall.',
    },
    period: {
      vi: 'Năm 1805 (thời Nguyễn)',
      en: '1805 (Nguyễn Dynasty)',
    },
    material: {
      vi: 'Đá, gạch nung và mái lầu gỗ ngói',
      en: 'Stone base, thick brick wall, wooden top house',
    },
    role: {
      vi: 'Cổng bảo vệ phía Bắc của thành Hà Nội xưa',
      en: 'North entrance protecting the old Hanoi citadel',
    },
    description: {
      vi: 'Nằm trên phố Phan Đình Phùng nhiều cây xanh, Cửa Bắc có bức tường gạch rất dày và một ngôi nhà mái ngói nhỏ ở trên. Hai vết đạn pháo năm 1882 vẫn được giữ lại làm chứng tích lịch sử.',
      en: 'Located on tree-lined Phan Đình Phùng Street, Cửa Bắc has a thick brick wall and a small wooden building on top. Two round cannon marks from 1882 are still kept on the wall as part of history.',
    },
    visitorNote: {
      vi: 'Tầng trên là nơi tưởng niệm hai vị quan từng giữ thành Hà Nội.',
      en: 'The top room honors two brave leaders who protected Hanoi.',
    },
  },
];

export interface TimelineStratum {
  id: string;
  era: LocalizedText;
  years: string;
  depth: string;
  swatch: string;
  headline: LocalizedText;
  narrative: LocalizedText;
  artifacts: LocalizedText;
  location: LocalizedText;
}

export const STRATIGRAPHY: TimelineStratum[] = [
  {
    id: 'modern',
    era: { vi: 'Thời kỳ Hiện đại', en: 'Modern Time' },
    years: '1954–1975',
    depth: '0.0–0.6 m',
    swatch: '#5B6259',
    headline: {
      vi: 'Nhà D67 và hầm chỉ huy dưới bóng cây',
      en: 'D67 House and Underground Shelter',
    },
    narrative: {
      vi: 'Ngay trên sân cung điện cũ, các phòng họp và hầm tránh bom được xây dựng trong thời chiến. Lớp di tích này cho thấy khu đất vẫn giữ vai trò quan trọng đến thế kỷ XX.',
      en: 'Right on top of the old palace yard, meeting rooms and a strong shelter were built during the war. This shows the land stayed important into modern times.',
    },
    artifacts: {
      vi: 'Hầm bê tông dày, bản đồ cũ, điện thoại bàn cổ',
      en: 'Concrete shelter, old wall maps, classic desk phones',
    },
    location: { vi: 'Khu nhà D67 & Hầm chỉ huy', en: 'D67 House & Shelter' },
  },
  {
    id: 'nguyen',
    era: { vi: 'Triều Nguyễn', en: 'Nguyễn Dynasty' },
    years: '1802–1945',
    depth: '0.6–1.2 m',
    swatch: '#7A543E',
    headline: {
      vi: 'Tường thành mới, Cửa Bắc và Cột Cờ',
      en: 'New Brick Walls, Cửa Bắc & Flag Tower',
    },
    narrative: {
      vi: 'Khi kinh đô chuyển vào Huế, Thăng Long vẫn là trung tâm lớn phía Bắc. Cổng Cửa Bắc và Cột Cờ Hà Nội được xây trong thời gian này.',
      en: 'When the capital moved south to Huế, Thăng Long remained a major city in the north. Both Cửa Bắc Gate and the Hanoi Flag Tower were built in this period.',
    },
    artifacts: {
      vi: 'Vết đạn năm 1882, tường gạch dày, tháp gạch 8 cạnh',
      en: '1882 cannon marks, thick brick walls, 8-sided brick tower',
    },
    location: { vi: 'Cửa Bắc & Cột Cờ Hà Nội', en: 'Cửa Bắc Gate & Flag Tower' },
  },
  {
    id: 'le',
    era: { vi: 'Triều Lê', en: 'Lê Dynasty' },
    years: '1428–1789',
    depth: '1.2–2.0 m',
    swatch: '#8C6429',
    headline: {
      vi: 'Cổng Đoan Môn và Điện Kính Thiên',
      en: 'Đoan Môn Gate & Kính Thiên Palace',
    },
    narrative: {
      vi: 'Từ năm 1428, nhà Lê xây lại kinh đô rộng lớn với trục đường chính Bắc – Nam. Đoan Môn và đôi rồng đá Điện Kính Thiên là những dấu ấn đẹp nhất còn lại.',
      en: 'After 1428, Lê kings rebuilt a grand capital along a straight north-south line. Đoan Môn Gate and the stone dragons of Kính Thiên are the best pieces left today.',
    },
    artifacts: {
      vi: 'Rồng đá lớn, ngói vàng cung đình, bát đĩa gốm hoa lam',
      en: 'Large stone dragons, yellow roof tiles, blue-and-white bowls',
    },
    location: { vi: 'Đoan Môn & Nền Điện Kính Thiên', en: 'Đoan Môn & Kính Thiên Steps' },
  },
  {
    id: 'tran',
    era: { vi: 'Triều Trần', en: 'Trần Dynasty' },
    years: '1225–1400',
    depth: '2.0–2.8 m',
    swatch: '#694932',
    headline: {
      vi: 'Gạch đất nung và sân cung mở rộng',
      en: 'Patterned Bricks & Larger Courtyards',
    },
    narrative: {
      vi: 'Tiếp nối thời Lý, nhà Trần xây thêm các sân gạch đẹp, bể nước và nhiều đồ gốm men nâu nổi tiếng.',
      en: 'Following the Lý Dynasty, Trần builders added neat brick yards, water tanks, and many famous brown-colored clay pots and tiles.',
    },
    artifacts: {
      vi: 'Gạch in hoa văn, bình gốm hoa nâu, ngói lá đề',
      en: 'Patterned bricks, brown clay jars, leaf-shaped roof tiles',
    },
    location: { vi: 'Khu khảo cổ 18 Hoàng Diệu', en: '18 Hoàng Diệu Dig Site' },
  },
  {
    id: 'ly',
    era: { vi: 'Triều Lý', en: 'Lý Dynasty' },
    years: '1010–1225',
    depth: '2.8–3.6 m',
    swatch: '#48382B',
    headline: {
      vi: 'Đặt tên kinh đô Thăng Long (Rồng bay)',
      en: 'Naming the City Thăng Long',
    },
    narrative: {
      vi: 'Năm 1010, vua Lý Thái Tổ dời đô về đây và đặt tên là Thăng Long. Nhiều cung điện gỗ lớn được dựng trên các chân cột đá chạm hoa sen.',
      en: 'In 1010, King Lý Thái Tổ moved the capital here and named it Thăng Long (“Rising Dragon”). Big wooden palaces stood on round stone bases carved like lotus flowers.',
    },
    artifacts: {
      vi: 'Chân cột đá hoa sen, đầu rồng đất nung, gạch xây cổ',
      en: 'Lotus stone bases, clay dragon heads, stamped building bricks',
    },
    location: { vi: 'Chân cột hoa sen tại 18 Hoàng Diệu', en: 'Lotus stone bases at 18 Hoàng Diệu' },
  },
  {
    id: 'dai-la',
    era: { vi: 'Thời Đại La', en: 'Đại La Period' },
    years: 'VII–IX',
    depth: '3.6–4.5 m',
    swatch: '#2F2924',
    headline: {
      vi: 'Đường thoát nước và nền móng cổ nhất',
      en: 'Old Water Drains & Earliest Ground',
    },
    narrative: {
      vi: 'Ở lớp sâu nhất là các rãnh nước bằng đá và cọc gỗ giúp đất chắc hơn gần sông Hồng. Nhờ vậy, các triều đại sau tiếp tục chọn nơi này để xây kinh đô.',
      en: 'At the very bottom are stone water drains and wooden posts that kept the soft river ground strong. That is why later kings kept choosing this spot for their capital.',
    },
    artifacts: {
      vi: 'Rãnh nước đá, ngói xám bản lớn, gạch lát nền xưa',
      en: 'Stone water drains, wide grey roof tiles, early floor bricks',
    },
    location: { vi: 'Tầng sâu nhất tại 18 Hoàng Diệu', en: 'Deepest part of 18 Hoàng Diệu' },
  },
];

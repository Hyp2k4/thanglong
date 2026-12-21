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
    intro: { vi: 'Giới thiệu', en: 'Introduction' },
    monuments: { vi: 'Di tích', en: 'Monuments' },
    timeline: { vi: 'Địa tầng', en: 'Stratigraphy' },
    visit: { vi: 'Tham quan', en: 'Visit' },
  },
  hero: {
    kicker: {
      vi: 'Di sản Văn hóa Thế giới · UNESCO 2010 · Hà Nội',
      en: 'UNESCO World Heritage Site · Inscribed 2010 · Hanoi',
    },
    title: {
      vi: 'Khu Trung tâm Hoàng thành Thăng Long',
      en: 'Central Sector of the Imperial Citadel of Thăng Long',
    },
    subtitle: {
      vi: 'Mười ba thế kỷ lịch sử Việt Nam lặng lẽ xếp chồng dưới tán cây cổ thụ giữa lòng Hà Nội.',
      en: 'Thirteen unbroken centuries of Vietnamese history resting quietly beneath shaded avenues in central Hanoi.',
    },
    cta: {
      vi: 'Khám phá di tích',
      en: 'Explore Monuments',
    },
    dayMode: { vi: 'Ban ngày', en: 'Daylight' },
    twilightMode: { vi: 'Hoàng hôn', en: 'Twilight' },
    captionDay: {
      vi: 'Đoan Môn — Mặt đứng chính phía Nam dưới ánh nắng ban ngày',
      en: 'Đoan Môn — Southern ceremonial facade in clear daylight',
    },
    captionNight: {
      vi: 'Đoan Môn — Lung linh ánh đèn vàng khi màn đêm buông xuống',
      en: 'Đoan Môn — Illuminated with golden lanterns at twilight',
    },
  },
  intro: {
    kicker: { vi: '01 · Lời mở đầu', en: '01 · Opening Essay' },
    heading: {
      vi: 'Nơi một bước chân đi qua nhiều triều đại',
      en: 'Where a Single Footstep Crosses Empires',
    },
    copyBtn: { vi: 'Sao chép lời giới thiệu', en: 'Copy Introduction' },
    copiedBtn: { vi: 'Đã sao chép', en: 'Copied Text' },
    wordLabel: { vi: 'từ', en: 'words' },
    readLabel: { vi: 'giây đọc', en: 'sec read' },
    logoAlt: {
      vi: 'Biểu trưng chính thức Hoàng thành Thăng Long',
      en: 'Official emblem of the Imperial Citadel of Thăng Long',
    },
    paragraphs: {
      vi: [
        'Bước qua cánh cổng sắt giữa lòng Hà Nội, tiếng còi xe dần nhường chỗ cho tiếng chim trên mái ngói rêu phong. Ẩn dưới những hàng cây xà cừ xanh mát là Khu Trung tâm Hoàng thành Thăng Long — không phải một phế tích lặng lẽ sau lớp kính trưng bày, mà là mười ba thế kỷ lịch sử Việt Nam còn nguyên hơi thở dưới chân người đi.',
        'Tại hố khai quật 18 Hoàng Diệu, từng lớp gạch đá xếp chồng lên nhau như những trang sách đất: rãnh thoát nước thời Đại La, chân cột chạm hoa sen thời Lý, gạch in văn thời Trần và mảnh gốm men mỏng dâng vua thời Lê. Mỗi công trình còn lại đều giữ nét cân đối bình dị và trang nghiêm — năm vòm gạch Đoan Môn ấm nắng sớm, đôi rồng đá xanh trầm mặc nơi thềm Điện Kính Thiên, vết đạn đại bác in hằn trên tường Cửa Bắc, cùng ngọn Cột Cờ Hà Nội bát giác vươn cao giữa nền trời thanh bình.',
        'Chúng tôi xây dựng không gian này cho những ai muốn đọc lịch sử bằng ánh mắt chậm rãi hơn. Hãy dừng chân bên bậc thềm cũ, lắng nghe tiếng ve dưới gốc đa cổ thụ, và cảm nhận một kinh đô ngàn năm vẫn âm thầm sống trong hiện tại.',
      ],
      en: [
        'Step past the iron gates of central Hanoi, and city traffic softens into birdsong above moss-darkened tiles. Beneath these shaded avenues lies the Central Sector of the Imperial Citadel of Thăng Long—not a sealed ruin behind glass, but thirteen unbroken centuries of Vietnam resting quietly underfoot.',
        'At the 18 Hoàng Diệu excavation, earth opens like a ledger of stacked kingdoms: Đại La stone drainage culverts beside carved Lý lotus pillar bases, stamped Trần terracotta bricks, and luminous porcelain crafted for Lê kings. Every surviving structure holds its quiet proportion—the five sun-warmed arches of Đoan Môn Gate, cool monolithic stone dragons flanking Kính Thiên’s royal steps, cannonball scars preserved along Cửa Bắc’s brick wall, and the octagonal Hanoi Flag Tower rising steadily above the southern bastions.',
        'This guide is written for visitors who prefer texture over hurried checklists. Walk slowly across the courtyard paving, read the weathered mortar between brick layers, listen for cicadas beneath ancient banyan roots, and discover a royal capital that refuses to sit quietly in yesterday.',
      ],
    },
    stats: [
      { value: '18,395 ha', valueEn: '18.395 ha', label: { vi: 'Diện tích vùng lõi', en: 'Core heritage zone' } },
      { value: '13', valueEn: '13', label: { vi: 'Thế kỷ liên tục', en: 'Continuous centuries' } },
      { value: '2010', valueEn: '2010', label: { vi: 'Ghi danh UNESCO', en: 'UNESCO inscription' } },
      { value: '1010', valueEn: '1010', label: { vi: 'Năm dời đô về Thăng Long', en: 'Capital founded' } },
    ],
  },
  compare: {
    kicker: { vi: 'Đối chiếu thực tế · Xưa & Nay', en: 'Interactive Comparison' },
    heading: {
      vi: 'Hoàng thành qua ánh sáng và thời gian',
      en: 'Thăng Long Across Light and Time',
    },
    lead: {
      vi: 'Kéo thanh trượt để đối chiếu ảnh thực tế Đoan Môn (ban ngày / hoàng hôn) và thềm rồng Điện Kính Thiên (tư liệu xưa / hiện tại).',
      en: 'Drag the handle to compare Đoan Môn from daylight to twilight, or step across a century at Kính Thiên Palace.',
    },
    tabDoanMon: { vi: 'Đoan Môn · Ngày / Đêm', en: 'Đoan Môn · Day / Dusk' },
    tabKinhThien: { vi: 'Điện Kính Thiên · Xưa / Nay', en: 'Kính Thiên · Then / Now' },
    beforeLabel: { vi: 'Ban ngày', en: 'Daylight' },
    afterLabel: { vi: 'Hoàng hôn', en: 'Twilight' },
    archiveLabel: { vi: 'Tư liệu xưa', en: 'Archival Photo' },
    modernLabel: { vi: 'Hiện nay', en: 'Today' },
    ariaSlider: {
      vi: 'Thanh trượt so sánh hai ảnh di tích Hoàng thành Thăng Long',
      en: 'Comparison slider between two Imperial Citadel photographs',
    },
  },
  monumentsSection: {
    kicker: { vi: '02 · Hệ thống di tích & Góc nhìn thực tế', en: '02 · Surviving Monuments & Views' },
    heading: {
      vi: 'Những dấu ấn còn lại trên trục Hoàng thành',
      en: 'Landmarks Along the Imperial Axis',
    },
    zoomHint: { vi: 'Xem ảnh lớn', en: 'Enlarge photograph' },
    closeLightbox: { vi: 'Đóng ảnh', en: 'Close photograph' },
    prevPhoto: { vi: 'Di tích trước', en: 'Previous landmark' },
    nextPhoto: { vi: 'Di tích sau', en: 'Next landmark' },
    labels: {
      period: { vi: 'Niên đại', en: 'Period' },
      material: { vi: 'Chất liệu', en: 'Material' },
      role: { vi: 'Vai trò', en: 'Function' },
      note: { vi: 'Gợi ý tham quan', en: 'Visitor note' },
    },
  },
  timelineSection: {
    kicker: { vi: '03 · Địa tầng khảo cổ', en: '03 · Archaeological Stratigraphy' },
    heading: {
      vi: 'Mười ba thế kỷ trong chiều sâu lòng đất',
      en: 'Thirteen Centuries in Vertical Depth',
    },
    lead: {
      vi: 'Chọn từng tầng địa chất để xem cách các triều đại tiếp nối nhau xây dựng ngay trên nền móng hoàng cung xưa.',
      en: 'Select any stratum to examine how successive dynasties raised new palaces directly atop earlier royal foundations.',
    },
    artifactsLabel: { vi: 'Hiện vật tiêu biểu', en: 'Signature artifacts' },
    siteLabel: { vi: 'Vị trí quan sát', en: 'Primary viewing zone' },
  },
  visitSection: {
    kicker: { vi: '04 · Thông tin tham quan', en: '04 · Visitor Information' },
    heading: {
      vi: 'Hẹn gặp tại 19C Hoàng Diệu',
      en: 'Plan Your Visit to 19C Hoàng Diệu',
    },
    lead: {
      vi: 'Không gian mở cửa đón khách quanh năm, thuận tiện kết hợp đi bộ cùng Quảng trường Ba Đình và Phố cổ Hà Nội.',
      en: 'Open year-round in the heart of Ba Đình District, within easy walking distance of Ba Đình Square and Hanoi’s Old Quarter.',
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
        label: { vi: 'Giá vé người lớn', en: 'Adult Admission' },
        value: { vi: '100.000 VNĐ', en: '100,000 VND (~$4 USD)' },
      },
      {
        label: { vi: 'Thời gian gợi ý', en: 'Suggested Duration' },
        value: { vi: '90 – 120 phút đi bộ', en: '90 – 120 minutes on foot' },
      },
    ],
    footerNote: {
      vi: 'Trung tâm Bảo tồn Di sản Thăng Long – Hà Nội · Trang giới thiệu song ngữ Việt – Anh',
      en: 'Imperial Citadel of Thăng Long – Hanoi Heritage Guide · Bilingual Edition',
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
    title: { vi: 'Đoan Môn — Mặt đứng chính', en: 'Đoan Môn (Main South Gate)' },
    subtitle: { vi: 'Cổng chính dẫn vào Cấm thành', en: 'Main ceremonial entrance to the Forbidden Citadel' },
    figure: '01',
    caption: {
      vi: 'Năm vòm cuốn gạch đá đăng đối dưới lầu ngói cong giữa thảm cỏ xanh.',
      en: 'Five vaulted brick arches symmetrically framed beneath a curved tiled pavilion.',
    },
    period: {
      vi: 'Thế kỷ XV (thời Lê), trùng tu thế kỷ XIX',
      en: '15th century (Lê Dynasty), restored 19th century',
    },
    material: {
      vi: 'Gạch vồ, đá xanh, hệ mái gỗ lợp ngói mũi hài',
      en: 'Kiln-fired brick, limestone voussoirs, ironwood roof',
    },
    role: {
      vi: 'Cổng phía Nam kiểm soát trục nghi lễ vào Điện Kính Thiên',
      en: 'Southern gate controlling ceremonial entry onto the palace axis',
    },
    description: {
      vi: 'Xây dựng theo bố cục năm cửa vòm hình chữ U vững chãi, Đoan Môn là cánh cổng dẫn thẳng tới không gian thiết triều trung tâm. Cửa giữa rộng và cao nhất chỉ dành riêng cho nhà vua ngự giá, trong khi các quan văn võ bước qua những vòm phụ hai bên.',
      en: 'Built across five symmetrical vaulted arches, Đoan Môn framed royal processions heading north toward Kính Thiên Palace. The tall central portal was reserved exclusively for the monarch, while court mandarins passed through the flanking gates.',
    },
    visitorNote: {
      vi: 'Khoảng sân cỏ phía trước là góc chụp toàn cảnh đối xứng năm vòm đẹp nhất.',
      en: 'The wide lawn directly south offers the clearest symmetrical view of all five arches.',
    },
  },
  {
    id: 'doan-mon-courtyard',
    image: IMAGES.doanMonCourtyard,
    tabLabel: { vi: 'Sân trong', en: 'Courtyard' },
    title: { vi: 'Lầu Ngũ Phụng & Sân trong Đoan Môn', en: 'Upper Pavilion & Inner Courtyard' },
    subtitle: { vi: 'Góc nhìn kiến trúc từ trên cao', en: 'Elevated architectural perspective behind the gate' },
    figure: '02',
    caption: {
      vi: 'Hoa văn ô thoáng gốm, dải đèn hoa sen và tường gạch cổ nhìn từ mặt phía Bắc.',
      en: 'Ceramic latticework, lotus lanterns, and weathered brick walls facing north.',
    },
    period: {
      vi: 'Thế kỷ XV – XIX',
      en: '15th–19th century',
    },
    material: {
      vi: 'Đá hộc, gạch vồ, lan can hoa văn gốm tráng men',
      en: 'Ashlar stone, fired brick, pierced ceramic balustrades',
    },
    role: {
      vi: 'Không gian chuyển tiếp giữa vòm cổng và nền Điện Kính Thiên',
      en: 'Transitional court linking the five arches to Kính Thiên Palace',
    },
    description: {
      vi: 'Bước lên bậc thang đá phía sau Đoan Môn, bạn sẽ thấy trọn vẹn tầng lầu tường vàng với các ô thoáng hoa văn tinh xảo, mái đao cong vút và lối đi lát gạch xuống hố khảo cổ phía trong.',
      en: 'Looking back from the northern ramparts reveals the yellow-plaster pavilion, finely pierced geometric window screens, sweeping curved eaves, and the shaded sunken garden connecting to earlier excavations.',
    },
    visitorNote: {
      vi: 'Lên tầng thượng vào buổi sáng nắng nhẹ để ngắm nhìn toàn bộ trục cây xanh Hoàng thành.',
      en: 'Climb to the upper terrace in gentle morning light to overlook the citadel’s tree-lined axis.',
    },
  },
  {
    id: 'doan-mon-spring',
    image: IMAGES.doanMonSpring,
    tabLabel: { vi: 'Lễ hội Xuân', en: 'Spring Festival' },
    title: { vi: 'Hoàng thành Thăng Long mùa Xuân', en: 'Imperial Citadel During Spring' },
    subtitle: { vi: 'Không gian văn hóa và lễ hội truyền thống', en: 'Living heritage and seasonal celebrations' },
    figure: '03',
    caption: {
      vi: 'Cờ ngũ sắc, hoa đào hoa mai và du khách diện áo dài du xuân trước cổng Đoan Môn.',
      en: 'Ceremonial banners, spring blossoms, and visitors in traditional áo dài at Đoan Môn.',
    },
    period: {
      vi: 'Truyền thống nghi lễ được tái hiện hằng năm',
      en: 'Annual living cultural tradition',
    },
    material: {
      vi: 'Không gian cảnh quan lễ hội trước bức tường gạch thế kỷ XV',
      en: 'Seasonal garden display framing the 15th-century brick facade',
    },
    role: {
      vi: 'Điểm hẹn du xuân và tái hiện nghi lễ cung đình Thăng Long xưa',
      en: 'Gathering place for seasonal ceremonies and traditional customs',
    },
    description: {
      vi: 'Mỗi dịp Tết đến xuân về, khuôn viên Đoan Môn bừng sáng trong sắc vàng hoa mai, hồng thắm hoa đào và những lá cờ lễ hội rực rỡ trên thành cổ. Di sản ngàn năm vì thế không chỉ nằm yên trong quá khứ mà luôn gắn bó sống động với nhịp sống người Hà Nội.',
      en: 'Each Lunar New Year, Đoan Môn fills with peach blossoms, golden flowers, and silk festival banners waving above the ancient brickwork—turning the thousand-year-old monument into a vibrant gathering space for modern Hanoi.',
    },
    visitorNote: {
      vi: 'Tháng Giêng – tháng Hai là thời điểm rực rỡ nhất để ghé thăm và thưởng thức không khí lễ hội.',
      en: 'January and February bring the liveliest spring atmosphere and seasonal exhibitions.',
    },
  },
  {
    id: 'kinh-thien',
    image: IMAGES.dragonSteps,
    tabLabel: { vi: 'Điện Kính Thiên', en: 'Kính Thiên' },
    title: { vi: 'Thềm Rồng Điện Kính Thiên', en: 'Kính Thiên Dragon Steps' },
    subtitle: { vi: 'Trái tim nghi lễ của Hoàng thành', en: 'Ceremonial heart of the royal court' },
    figure: '04',
    caption: {
      vi: 'Bốn lan can rồng đá nguyên khối chạm khắc tinh xảo từ năm 1467.',
      en: 'Monolithic carved limestone dragon balustrades dating to 1467.',
    },
    period: {
      vi: '1467 (Thời Lê sơ)',
      en: '1467 (Early Lê Dynasty)',
    },
    material: {
      vi: 'Đá xanh Thanh Hóa nguyên khối',
      en: 'Monolithic green-grey Thanh Hóa limestone',
    },
    role: {
      vi: 'Bậc thềm chính lên tòa điện thiết triều quan trọng nhất',
      en: 'Primary staircase ascending to the main throne hall',
    },
    description: {
      vi: 'Dù tòa điện gỗ phía trên không còn từ năm 1886, nền cao và bốn thành bậc rồng đá vẫn đứng vững gần sáu trăm năm. Thân rồng uốn lượn mềm mại giữa vân mây cuộn, từng vảy và bờm rồng giữ nguyên dấu tay bậc thầy điêu khắc thời Lê sơ.',
      en: 'Although the wooden hall above was dismantled in 1886, its raised foundation and four stone dragon balustrades survive remarkably intact. Each dragon arcs through swirling cloud scrolls—a defining masterpiece of 15th-century Vietnamese stone carving.',
    },
    visitorNote: {
      vi: 'Hãy đứng gần cặp rồng trung tâm để quan sát từng dải mây lửa chạm nổi sắc nét.',
      en: 'Pause beside the central pair to compare the delicate carved cloud flames on each flank.',
    },
  },
  {
    id: 'hoang-dieu',
    image: IMAGES.excavation,
    tabLabel: { vi: '18 Hoàng Diệu', en: '18 Hoàng Diệu' },
    title: { vi: 'Khu khảo cổ 18 Hoàng Diệu', en: '18 Hoàng Diệu Archaeological Site' },
    subtitle: { vi: 'Bằng chứng địa tầng mười ba thế kỷ', en: 'Open-air proof of thirteen stacked centuries' },
    figure: '05',
    caption: {
      vi: 'Toàn cảnh hố khai quật lộ thiên với nền gạch cổ, rãnh nước và cụm chân móng đá sỏi xếp tầng.',
      en: 'Open-air excavation revealing layered brick walls, drainage channels, and stone footing clusters.',
    },
    period: {
      vi: 'Thế kỷ VII – XIX (đa tầng văn hóa)',
      en: '7th–19th century (multi-layer excavation)',
    },
    material: {
      vi: 'Gạch đất nung xếp mạch, chân cột đá hoa sen, đồ gốm men',
      en: 'Interlocked clay bricks, granite lotus plinths, glazed ceramics',
    },
    role: {
      vi: 'Khu khai quật ngoài trời chứng minh tính liên tục của kinh đô',
      en: 'Chronological archive proving continuous royal occupation',
    },
    description: {
      vi: 'Phát hiện năm 2002, khu khảo cổ hé lộ mạng lưới nền điện, giếng nước và hệ thống thoát nước chồng lấp lên nhau qua nhiều triều đại. Chính những chân cột chạm đài sen khổng lồ này đã giúp thế giới hình dung quy mô nguy nga của kinh thành Thăng Long xưa.',
      en: 'Uncovered in 2002, this excavation revealed overlapping brick walls, stone wells, and drainage channels laid directly atop one another over more than a millennium—offering tangible proof of Thăng Long’s enduring architectural stature.',
    },
    visitorNote: {
      vi: 'Đi dọc lối gỗ nâng cao để dễ nhìn rõ từng tầng đất sẫm màu khác biệt.',
      en: 'Follow the elevated timber walkways to trace the distinct horizontal color bands in the earth.',
    },
  },
  {
    id: 'bac-mon',
    image: IMAGES.bacMon,
    tabLabel: { vi: 'Cửa Bắc', en: 'Cửa Bắc' },
    title: { vi: 'Cửa Bắc (Bắc Môn)', en: 'Bắc Môn (North Gate)' },
    subtitle: { vi: 'Chứng nhân phòng thủ thành Hà Nội cổ', en: 'Fortified northern witness to Hanoi’s history' },
    figure: '06',
    caption: {
      vi: 'Cổng thành hình thang xây năm 1805 vẫn giữ rõ dấu vết đạn pháo thế kỷ XIX.',
      en: 'Trapezoidal 1805 fortress gate bearing historic 19th-century cannonball indentations.',
    },
    period: {
      vi: '1805 (Thời Nguyễn)',
      en: '1805 (Nguyễn Dynasty)',
    },
    material: {
      vi: 'Đá hộc, gạch vồ tường nghiêng, lầu gỗ ngói âm dương',
      en: 'Cut stone base, battered brick wall, tiled wooden watchtower',
    },
    role: {
      vi: 'Cửa thành phía Bắc duy nhất còn lại của thành Hà Nội thời Nguyễn',
      en: 'The only surviving northern gate of the Nguyễn-era citadel',
    },
    description: {
      vi: 'Nằm trên phố Phan Đình Phùng rợp bóng sấu già, Cửa Bắc kết hợp khối tường đá gạch kiên cố bên dưới với lầu vọng gác hai mái duyên dáng bên trên. Hai vết đạn pháo từ năm 1882 vẫn được bảo tồn nguyên trạng như một trang ký ức không thể quên.',
      en: 'Set beneath tall tamarind trees along Phan Đình Phùng Street, Cửa Bắc pairs a rugged trapezoidal brick bastion with a graceful two-tiered wooden pavilion. Cannonball marks from 1882 remain carefully preserved in its weathered facade.',
    },
    visitorNote: {
      vi: 'Phía trên lầu cửa hiện là nơi tưởng niệm hai vị Tổng đốc Nguyễn Tri Phương và Hoàng Diệu.',
      en: 'The upper pavilion honors two revered Hanoi governors who defended the citadel in the late 19th century.',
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
    era: { vi: 'Thời kỳ Hiện đại', en: 'Modern Era' },
    years: '1954–1975',
    depth: '0.0–0.6 m',
    swatch: '#5B6259',
    headline: {
      vi: 'Tổng hành dinh & Hầm chỉ huy giữa lòng di sản',
      en: 'Command Precinct Beneath Ancient Trees',
    },
    narrative: {
      vi: 'Ngay trên nền sân hoàng cung xưa, cơ quan chỉ huy thời kháng chiến đặt các phòng làm việc và hầm trú ẩn bê tông kiên cố. Lớp di tích gần gũi này nối dài vai trò trung tâm chính trị của khu đất tới tận thế kỷ XX.',
      en: 'Built directly across historic palace yards, the 20th-century headquarters extended the citadel’s role as a center of national decision-making into modern memory.',
    },
    artifacts: {
      vi: 'Hệ hầm bê tông chịu lực, bản đồ tác chiến, điện thoại hữu tuyến cổ',
      en: 'Reinforced subterranean bunker, operational maps, rotary field telephones',
    },
    location: { vi: 'Khu nhà D67 & Hầm chỉ huy', en: 'D67 Command House & Bunker' },
  },
  {
    id: 'nguyen',
    era: { vi: 'Triều Nguyễn', en: 'Nguyễn Dynasty' },
    years: '1802–1945',
    depth: '0.6–1.2 m',
    swatch: '#7A543E',
    headline: {
      vi: 'Thành lũy kiểu Vauban, Cửa Bắc & Cột Cờ',
      en: 'Vauban Bastions, Cửa Bắc & Flag Tower',
    },
    narrative: {
      vi: 'Khi kinh đô chuyển vào Huế, Thăng Long trở thành trấn thành phía Bắc. Hệ tường gạch đá kiên cố, cổng Cửa Bắc và ngọn Cột Cờ Hà Nội được dựng lên, định hình diện mạo bề thế mà du khách vẫn chiêm ngưỡng hôm nay.',
      en: 'When the court moved south to Huế, Thăng Long was remodeled into Hanoi’s northern citadel—leaving behind the resilient Cửa Bắc Gate and the 1812 Flag Tower.',
    },
    artifacts: {
      vi: 'Vết đạn đại bác năm 1882, tường gạch vồ nghiêng, kiến trúc bát giác',
      en: '1882 cannonball indentations, battered brick bastions, octagonal masonry',
    },
    location: { vi: 'Cửa Bắc & Cột Cờ Hà Nội', en: 'Bắc Môn Gate & Flag Tower' },
  },
  {
    id: 'le',
    era: { vi: 'Triều Lê', en: 'Lê Dynasty' },
    years: '1428–1789',
    depth: '1.2–2.0 m',
    swatch: '#8C6429',
    headline: {
      vi: 'Trục thần đạo Đoan Môn & Điện Kính Thiên',
      en: 'Đoan Môn & The Dragons of Kính Thiên',
    },
    narrative: {
      vi: 'Sau thắng lợi năm 1428, nhà Lê dựng Đông Kinh trên trục chính Bắc – Nam đồ sộ. Cổng Đoan Môn năm vòm và thềm rồng đá xanh Điện Kính Thiên là những kiệt tác điêu khắc còn giữ nguyên vẻ đường bệ.',
      en: 'Re-establishing the capital after 1428, Lê monarchs laid the grand north-south ritual axis anchored by Đoan Môn Gate and the carved limestone dragons of Kính Thiên.',
    },
    artifacts: {
      vi: 'Rồng đá nguyên khối, ngói rồng men vàng hoàng gia, đồ sứ hoa lam',
      en: 'Monolithic stone dragons, yellow-glazed imperial roof tiles, blue-and-white porcelain',
    },
    location: { vi: 'Đoan Môn & Nền Điện Kính Thiên', en: 'Đoan Môn & Kính Thiên Terrace' },
  },
  {
    id: 'tran',
    era: { vi: 'Triều Trần', en: 'Trần Dynasty' },
    years: '1225–1400',
    depth: '2.0–2.8 m',
    swatch: '#694932',
    headline: {
      vi: 'Kiến trúc đất nung & Mở rộng hoàng cung',
      en: 'Refined Terracotta & Expanded Courtyards',
    },
    narrative: {
      vi: 'Tiếp nối mặt bằng thời Lý, triều Trần hoàn thiện các sân gạch vuông vức, bể chứa nước và nghệ thuật gốm hoa nâu độc đáo. Mỗi tầng gạch khai quật đều phản ánh kỹ thuật xây dựng tinh vi của thế kỷ XIII – XIV.',
      en: 'Building atop the Lý city blueprint, Trần artisans refined brick-paved courtyards, water cisterns, and distinctive iron-brown glazed stoneware across expanding royal halls.',
    },
    artifacts: {
      vi: 'Gạch in hoa văn, bình gốm hoa nâu, lá đề đất nung chạm nổi',
      en: 'Stamped terracotta bricks, iron-brown ceramic jars, carved bodhi-leaf roof tiles',
    },
    location: { vi: 'Khu khảo cổ 18 Hoàng Diệu (Khu A & B)', en: '18 Hoàng Diệu Zones A & B' },
  },
  {
    id: 'ly',
    era: { vi: 'Triều Lý', en: 'Lý Dynasty' },
    years: '1010–1225',
    depth: '2.8–3.6 m',
    swatch: '#48382B',
    headline: {
      vi: 'Chiếu dời đô & Khởi nguyên Rồng bay',
      en: 'The Founding of the Rising Dragon',
    },
    narrative: {
      vi: 'Mùa thu năm 1010, vua Lý Thái Tổ dời đô về đây và đặt tên Thăng Long. Hệ cung điện gỗ nguy nga đặt trên những chân tảng đá chạm hoa sen lớn, bao quanh bởi hồ sen và hành lang mái ngói uyển chuyển.',
      en: 'In 1010, King Lý Thái Tổ moved the capital to this bend in the Red River and named it Thăng Long—“Rising Dragon.” Monumental timber halls rose from sculpted stone lotus plinths.',
    },
    artifacts: {
      vi: 'Chân tảng đá hoa sen, đầu rồng đất nung, gạch “Giang Tây quân”',
      en: 'Carved stone lotus bases, terracotta dragon heads, stamped foundation bricks',
    },
    location: { vi: 'Hệ móng cột hoa sen 18 Hoàng Diệu', en: 'Lotus Pillar Grid, 18 Hoàng Diệu' },
  },
  {
    id: 'dai-la',
    era: { vi: 'Thời kỳ Đại La', en: 'Đại La Period' },
    years: 'VII–IX',
    depth: '3.6–4.5 m',
    swatch: '#2F2924',
    headline: {
      vi: 'Cống đá thoát nước & Nền móng cổ nhất',
      en: 'Earliest Walls & Riverine Drainage',
    },
    narrative: {
      vi: 'Ở tầng sâu nhất của hố khai quật là những mương thoát nước lát đá và cọc gỗ gia cố nền đất phù sa ven sông Hồng. Kỹ thuật trị thủy sớm này lý giải vì sao nhiều triều đại liên tiếp chọn nơi đây làm trung tâm quyền lực.',
      en: 'At the deepest trench level sit timber pilings and brick drainage culverts engineered to stabilize the Red River flood plain—explaining why later kingdoms kept returning here.',
    },
    artifacts: {
      vi: 'Rãnh thoát nước chữ V, ngói xám bản lớn, gạch lát nền cổ',
      en: 'V-cut stone culverts, broad gray floor tiles, early stamped bricks',
    },
    location: { vi: 'Tầng sâu nhất, Khu 18 Hoàng Diệu', en: 'Deepest Trench, 18 Hoàng Diệu' },
  },
];

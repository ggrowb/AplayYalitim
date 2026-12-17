export const SITE = {
  name: 'Aplay Yalıtım',
  tagline: 'Su, Çatı ve Membran Yalıtımı',
  title: 'Aplay Yalıtım | Ankara Su, Çatı ve Membran Yalıtımı — Mamak',
  description:
    'Mamak / Ankara merkezli Aplay Yalıtım; su yalıtımı, çatı ve teras izolasyonu, temel-perde bohçalama, sürme izolasyon, PVC ve TPO membran sistemlerinde ücretsiz keşif ve yazılı garanti sunar.',
  district: 'Mamak / Ankara',
  address: {
    street: 'Cengizhan Mahallesi, Sultan Fatih Caddesi No: 25/3',
    postalCode: '06480',
    district: 'Mamak',
    city: 'Ankara',
    full: 'Cengizhan Mahallesi, Sultan Fatih Caddesi No: 25/3, 06480 Mamak / Ankara',
  },
  phone: {
    display: '0543 926 31 95',
    international: '+90 543 926 31 95',
    href: 'tel:+905439263195',
    raw: '905439263195',
  },
  whatsapp: {
    href: 'https://wa.me/905439263195?text=Merhaba%2C%20%C3%BCcretsiz%20ke%C5%9Fif%20ve%20yal%C4%B1t%C4%B1m%20teklifi%20almak%20istiyorum.',
  },
  maps: {
    directions:
      'https://maps.google.com?q=Aplay%20Yal%C4%B1t%C4%B1m,%20Cengizhan,%20Sultan%20Fatih%20Cd.%20no:25/3,%2006480%20Mamak/Ankara&ftid=0x6a617d933862b0df:0xf4a3506e314f3d1d',
    embed:
      'https://maps.google.com/maps?q=Aplay+Yal%C4%B1t%C4%B1m+Cengizhan+Sultan+Fatih+Cd+No:25/3+Mamak+Ankara&hl=tr&z=16&output=embed',
  },
  instagram: {
    handle: '@aplay_yalitim',
    href: 'https://instagram.com/aplay_yalitim',
  },
  googleRating: {
    score: '5.0',
    max: '5',
    count: 7,
    label: '7 Google Değerlendirmesi',
  },
  hours: [
    { days: 'Pazartesi – Cuma', time: '08:30 – 18:30' },
    { days: 'Cumartesi', time: '09:00 – 15:00' },
    { days: 'Pazar', time: 'Kapalı (Acil keşif randevusu için telefon/WhatsApp)' },
  ],
} as const;

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  scope: string;
  surfaces: string[];
  highlights: string[];
  systemType: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'su-yalitimi',
    code: '01',
    title: 'Su Yalıtımı',
    shortDesc:
      'Islak hacim, balkon, cephe ve parapet/perde duvarlarda yapı ömrünü koruyan kalıcı sızdırmazlık çözümleri.',
    scope:
      'Yapının su ve neme maruz kalan tüm kritik birleşim noktalarında yüzey hazırlığı, pah bandı detaylandırması ve standartlara uygun yalıtım katmanları ile kesintisiz koruma sağlarız.',
    surfaces: ['Balkonlar', 'Parapet duvarları', 'Cephe birleşimleri', 'Islak zeminler'],
    highlights: [
      'Nem, rutubet ve donatı korozyonuna karşı kalıcı bariyer',
      'Gider çevresi ve köşe birleşimlerinde takviyeli detay işçiliği',
      'Malzeme ve işçilik için yazılı uygulama garantisi',
    ],
    systemType: 'Çok Katmanlı Sızdırmazlık',
  },
  {
    id: 'cati-teras',
    code: '02',
    title: 'Çatı ve Teras Yalıtımı',
    shortDesc:
      'Geniş site çatıları, konut blokları, müstakil villalar ve kubbeli teraslarda membran ve sürme izolasyonla uzun ömürlü koruma.',
    scope:
      'Ankara’nın sert kış donma-çözülme döngüleri ve yaz güneş yüküne karşı eğim kontrolü, ısı yalıtımı uyumu ve yüksek dayanımlı membran veya sürme kaplama sistemleri uygularız.',
    surfaces: ['Site çatıları', 'Konut blokları', 'Müstakil villalar', 'Kubbeli ve açık teraslar'],
    highlights: [
      'Sıcak hava kaynaklı veya eksiz sürme alternatifleri',
      'Süzgeç, baca dibi ve parapet dönüşlerinde tam sızdırmazlık',
      'Enerji verimliliğini destekleyen uzun ömürlü katman yapısı',
    ],
    systemType: 'Membran & Sürme İzolasyon',
  },
  {
    id: 'temel-perde',
    code: '03',
    title: 'Temel ve Perde Su Yalıtımı',
    shortDesc:
      'Toprak altında kalan temel ve perde betonlarda bohçalama yöntemiyle nem ve yeraltı suyuna karşı güçlü bariyer.',
    scope:
      'Yeni inşaat aşamasında temel altı ve perde duvarlarda pozitif yönden bohçalama, koruma levhası ve drenaj uyumu ile yapının taşıyıcı sistemini yeraltı suyundan izole ederiz.',
    surfaces: ['Radye temel altı', 'Bodrum perde duvarları', 'İstinat yapıları', 'Toprak temaslı beton'],
    highlights: [
      'Bohçalama yöntemiyle kesintisiz toprak altı bariyeri',
      'Betonarme donatıyı korozyondan koruyan yapısal güvence',
      'TSE ve Avrupa standartlarına uygun membran katmanları',
    ],
    systemType: 'Bohçalama Sistemi',
  },
  {
    id: 'surme-izolasyon',
    code: '04',
    title: 'Sürme İzolasyon',
    shortDesc:
      'Fırça ve rulo ile uygulanan, yüzeye tam yapışan, eksiz ve esnek su yalıtımı.',
    scope:
      'Karmaşık geometrili yüzeyler, gider çevreleri, kubbeli formlar ve dar balkonlarda ek yeri bırakmadan yüzeye monoblok yapışan esnek sürme su yalıtım sistemleri uygularız.',
    surfaces: ['Teras ve balkonlar', 'Kubbeli yüzeyler', 'Seramik altı zeminler', 'Detaylı parapetler'],
    highlights: [
      'Ek yeri olmadan yüzeye tam aderans sağlayan monoblok film',
      'Termal genleşme hareketlerine uyum sağlayan esnek yapı',
      'Köşe pah bantları ile takviyeli sızdırmazlık',
    ],
    systemType: 'Eksiz Likit Uygulama',
  },
  {
    id: 'pvc-membran',
    code: '05',
    title: 'PVC Membran',
    shortDesc:
      'Sıcak hava kaynaklı, yüksek mekanik ve UV dayanımlı profesyonel çatı ve teras membranı.',
    scope:
      'Geniş metrajlı düz ve hafif eğimli çatılarda, otomatik sıcak hava kaynak makineleri ile homojen ek birleşimi sağlayan yüksek mukavemetli sentetik PVC membran uygulamaları gerçekleştiririz.',
    surfaces: ['Geniş site çatıları', 'Ticari yapı çatıları', 'Teras çatılar', 'Temel bohçalama'],
    highlights: [
      'Sıcak hava kaynağı ile homojen ve yüksek dayanımlı bindirme',
      'UV ışınlarına, yırtılmaya ve mekanik yüklere karşı üstün direnç',
      'Düşük bakım ihtiyacı ve hızlı saha montajı',
    ],
    systemType: 'Sentetik PVC Sistem',
  },
  {
    id: 'tpo-membran',
    code: '06',
    title: 'TPO Membran',
    shortDesc:
      'Çevre dostu, güneş ışınlarını yansıtan yüzeyiyle ısı yükünü düşüren enerji tasarruflu sentetik su yalıtım membranı.',
    scope:
      'Açık teras ve geniş çatı yüzeylerinde güneş radyasyonunu yansıtarak çatı yüzey sıcaklığını azaltan, plastikleştirici içermeyen uzun ömürlü TPO membran sistemleri uygularız.',
    surfaces: ['Güneşe açık geniş çatılar', 'Konut ve site terasları', 'Ticari ve sanayi çatıları'],
    highlights: [
      'Yüksek güneş yansıtma oranı ile yaz aylarında ısı yükünü azaltır',
      'Çevre dostu formülasyon ve yüksek kimyasal/UV dayanımı',
      'Sıcak hava kaynaklı sızdırmaz birleşim detayları',
    ],
    systemType: 'Reflektif TPO Sistem',
  },
  {
    id: 'islak-hacimler',
    code: '07',
    title: 'Islak Hacimler',
    shortDesc:
      'Banyo, mutfak ve tuvaletlerde fayans altı kalıcı su yalıtımı ile alt katlara sızıntı riskini ortadan kaldırır.',
    scope:
      'Seramik kaplama öncesinde zemin ve duş duvarlarında su geçirimsiz sürme sistemler ve elastik pah bantları kullanarak yıllarca sorunsuz ıslak hacim koruması oluştururuz.',
    surfaces: ['Banyo ve duş alanları', 'Mutfak zeminleri', 'Tuvalet ve çamaşır odaları'],
    highlights: [
      'Fayans ve seramik altı esnek ve tam yapışan yalıtım katmanı',
      'Duvar-zemin birleşimlerinde elastik pah bandı güvencesi',
      'Alt kat tavanlarında nem, kabarma ve sızıntıyı önler',
    ],
    systemType: 'Fayans Altı İzolasyon',
  },
];

export interface ComparisonRow {
  criterion: string;
  pvc: string;
  tpo: string;
  surme: string;
}

export const SYSTEM_COMPARISON: ComparisonRow[] = [
  {
    criterion: 'Uygulama Yöntemi',
    pvc: 'Otomatik sıcak hava kaynaklı bindirme',
    tpo: 'Sıcak hava kaynaklı homojen birleşim',
    surme: 'Fırça / rulo ile eksiz likit katmanlar',
  },
  {
    criterion: 'Güneş & UV Performansı',
    pvc: 'Yüksek UV ve atmosferik dayanım',
    tpo: 'Güneş ışınlarını yansıtan reflektif yüzey',
    surme: 'Esnek yapı, kaplama altı veya UV dayanımlı son kat',
  },
  {
    criterion: 'İdeal Kullanım Alanı',
    pvc: 'Geniş site çatıları, teraslar, temel bohçalama',
    tpo: 'Güneşe açık geniş çatılar, enerji odaklı yapılar',
    surme: 'Balkon, banyo, kubbeli teras ve detaylı yüzeyler',
  },
  {
    criterion: 'Öne Çıkan Avantaj',
    pvc: 'Yüksek mekanik mukavemet ve uzun ömür',
    tpo: 'Çevre dostu yapı ve düşük çatı ısı yükü',
    surme: 'Ek yeri olmadan yüzeye tam yapışma',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Keşif',
    subtitle: 'Ücretsiz Yerinde İnceleme',
    desc: 'Mamak ve Ankara genelindeki yapınızda mevcut durumu, nem kaynağını ve yüzey detaylarını yerinde inceler, doğru sistem ihtiyacını tespit ederiz.',
  },
  {
    number: '02',
    title: 'Teklif',
    subtitle: 'Şeffaf & Sürprizsiz Plan',
    desc: 'Seçilen malzeme katmanlarını, uygulama kapsamını, iş süresini ve net maliyeti içeren anlaşılır, sürprizsiz fiyat teklifini sunarız.',
  },
  {
    number: '03',
    title: 'Uygulama',
    subtitle: 'Standartlara Uygun İşçilik',
    desc: 'Deneyimli usta kadromuzla yüzey hazırlığından kaynak ve pah detaylarına kadar TSE ve Avrupa standartlarına uygun şekilde planlanan sürede tamamlarız.',
  },
  {
    number: '04',
    title: 'Teslim',
    subtitle: 'Yazılı Uygulama Garantisi',
    desc: 'Son sızdırmazlık ve detay kontrollerinin ardından malzeme ve işçilik için yazılı uygulama garantisiyle teslim eder, teslim sonrası desteğimizi sürdürürüz.',
  },
] as const;

export type TypologyCategory =
  | 'tumu'
  | 'cati-teras'
  | 'temel-perde'
  | 'surme'
  | 'islak-hacim';

export interface ApplicationTypology {
  id: string;
  code: string;
  title: string;
  category: Exclude<TypologyCategory, 'tumu'>;
  categoryLabel: string;
  system: string;
  summary: string;
  details: string[];
  diagram: 'site-roof' | 'block-terrace' | 'villa-roof' | 'dome-terrace' | 'foundation' | 'liquid-terrace' | 'wet-room';
}

export const TYPOLOGY_CATEGORIES: { id: TypologyCategory; label: string }[] = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'cati-teras', label: 'Çatı & Teras' },
  { id: 'temel-perde', label: 'Temel & Perde' },
  { id: 'surme', label: 'Sürme İzolasyon' },
  { id: 'islak-hacim', label: 'Islak Hacimler' },
];

export const APPLICATION_TYPOLOGIES: ApplicationTypology[] = [
  {
    id: 'genis-site-cati',
    code: 'UYG-01',
    title: 'Geniş Site Çatı Membranı',
    category: 'cati-teras',
    categoryLabel: 'Çatı & Teras',
    system: 'PVC / TPO Membran',
    summary:
      'Çok bloklu yerleşimlerde geniş düz çatı yüzeyleri için sıcak hava kaynaklı, yüksek UV ve rüzgar emiş dayanımlı sentetik membran uygulaması.',
    details: ['Parapet & baca dibi dönüşleri', 'Sıcak hava kaynak kontrolü', 'Yazılı uygulama garantisi'],
    diagram: 'site-roof',
  },
  {
    id: 'konut-blogu-teras',
    code: 'UYG-02',
    title: 'Konut Bloğu Teras Çatısı',
    category: 'cati-teras',
    categoryLabel: 'Çatı & Teras',
    system: 'TPO Reflektif Membran',
    summary:
      'Apartman ve konut bloklarının açık teras çatılarında güneş ışınlarını yansıtarak ısı yükünü düşüren enerji tasarruflu su yalıtımı.',
    details: ['Isı yükünü düşüren yansıtıcı yüzey', 'Gider ve süzgeç sızdırmazlığı', 'Dört mevsim donma direnci'],
    diagram: 'block-terrace',
  },
  {
    id: 'mustakil-villa-cati',
    code: 'UYG-03',
    title: 'Müstakil Villa Çatı Yalıtımı',
    category: 'cati-teras',
    categoryLabel: 'Çatı & Teras',
    system: 'Membran & Detay İzolasyonu',
    summary:
      'Müstakil konut ve villalarda çatı katı, dere oluğu ve teras birleşimlerinde estetiği koruyan uzun ömürlü su ve nem yalıtımı.',
    details: ['Dere ve mahya detay koruması', 'Isı yalıtımı ile tam uyum', 'Uzun ömürlü dış ortam direnci'],
    diagram: 'villa-roof',
  },
  {
    id: 'kubbeli-teras',
    code: 'UYG-04',
    title: 'Kubbeli Teras Geometrisi',
    category: 'cati-teras',
    categoryLabel: 'Çatı & Teras',
    system: 'Esnek Membran / Sürme Sistem',
    summary:
      'Eğrisel ve kubbeli teras formlarında form bozulması olmadan yüzeye tam oturan, eksiz ve esnek sızdırmazlık katmanları.',
    details: ['Eğrisel yüzeye kesintisiz uyum', 'Ek yerlerinde yüksek sızdırmazlık', 'Termal hareket esnekliği'],
    diagram: 'dome-terrace',
  },
  {
    id: 'temel-perde-bohcalama',
    code: 'UYG-05',
    title: 'Temel & Perde Beton Bohçalama',
    category: 'temel-perde',
    categoryLabel: 'Temel & Perde',
    system: 'Pozitif Yönlü Bohçalama',
    summary:
      'Toprak altında kalan radye temel ve bodrum perde duvarlarında yeraltı suyuna ve rutubete karşı kesintisiz bohçalama bariyeri.',
    details: ['Toprak altı nem ve su bariyeri', 'Donatı korozyon koruması', 'Standartlara uygun katman kalınlığı'],
    diagram: 'foundation',
  },
  {
    id: 'surme-teras-kaplama',
    code: 'UYG-06',
    title: 'Sürme İzolasyon Teras Kaplaması',
    category: 'surme',
    categoryLabel: 'Sürme İzolasyon',
    system: 'Eksiz Sürme İzolasyon',
    summary:
      'Balkon ve açık teraslarda fırça ve rulo ile uygulanan, ek yeri bırakmayan, yüzeye tam aderanslı esnek su yalıtım sistemi.',
    details: ['Eksiz monoblok yüzey filmi', 'Köşe pah bandı takviyesi', 'Hızlı kürlenme ve esneklik'],
    diagram: 'liquid-terrace',
  },
  {
    id: 'islak-hacim-fayans-alti',
    code: 'UYG-07',
    title: 'Islak Hacim Fayans Altı Yalıtımı',
    category: 'islak-hacim',
    categoryLabel: 'Islak Hacimler',
    system: 'Fayans Altı Sürme Sistem',
    summary:
      'Banyo, mutfak ve tuvaletlerde seramik kaplama öncesinde uygulanan, alt katlara sızıntı ve nem geçişini engelleyen kalıcı bariyer.',
    details: ['Duvar-zemin pah detayı', 'Tesisat geçişlerinde sızdırmazlık', 'Seramik yapıştırıcı ile tam uyum'],
    diagram: 'wet-room',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Ankara’nın hangi bölgelerinde ücretsiz keşif hizmeti veriyorsunuz?',
    a: 'Mamak Cengizhan Mahallesi merkezli ekibimizle başta Mamak olmak üzere Ankara’nın tüm ilçeleri ve çevre yerleşimlerde konut, site, villa ve ticari yapılar için ücretsiz yerinde keşif ve net fiyat teklifi sunuyoruz.',
  },
  {
    q: 'Çatı veya terasımda PVC membran, TPO membran yoksa sürme izolasyon mu tercih edilmeli?',
    a: 'Doğru sistem seçimi çatı geometrisine, güneş maruziyetine, yaya trafiğine ve mevcut zemin kaplamasına göre belirlenir. Geniş düz çatılarda PVC veya güneş yansıtıcı TPO membran öne çıkarken; dar balkonlar, ıslak hacimler ve kubbeli yüzeylerde eksiz sürme izolasyon yüksek verim sağlar. Ücretsiz keşif sırasında en uygun ve ekonomik çözümü birlikte netleştiriyoruz.',
  },
  {
    q: 'Uygulamalarınız garanti kapsamında mı?',
    a: 'Evet. Tüm yalıtım uygulamalarımız standartlara uygun malzemelerle deneyimli ekibimiz tarafından yapılır ve son kontrol sonrasında malzeme ile işçiliği kapsayan yazılı uygulama garantisi ile teslim edilir.',
  },
  {
    q: 'Fiyat teklifi ve uygulama süresi nasıl belirlenir?',
    a: 'Yerinde keşif ile alan ölçüsü, yüzey hazırlık ihtiyacı ve detay noktaları (parapet, gider, baca dibi) belirlendikten sonra sürprizsiz, net bir teklif ve iş programı paylaşılır. Uygulamalar planlanan sürede ve düzenli saha disipliniyle tamamlanır.',
  },
  {
    q: 'Hafta sonu veya çalışma saatleri dışında nasıl ulaşabiliriz?',
    a: 'Hafta içi 08:30 – 18:30, Cumartesi 09:00 – 15:00 saatleri arasında hizmet veriyoruz. Pazar günleri kapalı olmakla birlikte, acil keşif ve randevu talepleriniz için 0543 926 31 95 numaralı telefon veya WhatsApp hattımız üzerinden bize ulaşabilirsiniz.',
  },
] as const;

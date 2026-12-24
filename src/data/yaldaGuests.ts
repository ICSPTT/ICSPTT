export type Language = 'en' | 'fa';

export interface BilingualText {
  en: string;
  fa: string;
}

export type GuestCategoryId =
  | 'all'
  | 'diplomatic'
  | 'policy'
  | 'academia'
  | 'industry'
  | 'culture'
  | 'hosts';

export interface SponsorItem {
  name: BilingualText;
  role: BilingualText;
  tier?: 'principal' | 'strategic-financial' | 'strategic' | 'partner';
}

export interface GuestEntry {
  no: number;
  category: Exclude<GuestCategoryId, 'all'>;
  name: BilingualText;
  role: BilingualText;
  purpose: BilingualText;
}

export const GUEST_CATEGORIES: { id: GuestCategoryId; label: BilingualText }[] = [
  { id: 'all', label: { en: 'All Guests', fa: 'همه مهمانان' } },
  {
    id: 'diplomatic',
    label: { en: 'Diplomatic & Regional', fa: 'دیپلماتیک و منطقه‌ای' },
  },
  {
    id: 'policy',
    label: { en: 'Policy & Institutions', fa: 'سیاست‌پژوهی و نهادها' },
  },
  {
    id: 'academia',
    label: { en: 'Academia & Sciences', fa: 'دانشگاه و علوم پایه' },
  },
  {
    id: 'industry',
    label: { en: 'Industry & Trade', fa: 'صنعت و تجارت' },
  },
  {
    id: 'culture',
    label: { en: 'Women, Arts & Culture', fa: 'زنان، هنر و فرهنگ' },
  },
  {
    id: 'hosts',
    label: { en: 'Hosts & Associates', fa: 'میزبانان و همکاران' },
  },
];

export const SPONSORS_AND_PARTNERS: SponsorItem[] = [
  {
    name: {
      en: 'Farsi Food Industry Group',
      fa: 'گروه صنایع غذایی فارسی',
    },
    role: {
      en: 'Principal financial sponsor',
      fa: 'حامی مالی اصلی جشن',
    },
    tier: 'principal',
  },
  {
    name: {
      en: 'Gamma Group of Companies',
      fa: 'گروه شرکت‌های گاما',
    },
    role: {
      en: 'Strategic partner and financial sponsor',
      fa: 'شریک راهبردی و حامی مالی',
    },
    tier: 'strategic-financial',
  },
  {
    name: {
      en: 'Iran Development Studies Think Tank (Baharestan)',
      fa: 'اندیشکده مطالعات توسعه ایران (بهارستان)',
    },
    role: {
      en: 'Strategic partner',
      fa: 'شریک راهبردی',
    },
    tier: 'strategic',
  },
  {
    name: {
      en: 'Tusi Cultural and Art Institute',
      fa: 'مؤسسه فرهنگ و هنر طوسی',
    },
    role: {
      en: 'Strategic partner',
      fa: 'شریک راهبردی',
    },
    tier: 'strategic',
  },
  {
    name: {
      en: 'Café Tarikh',
      fa: 'کافه تاریخ',
    },
    role: {
      en: 'Host and strategic partner',
      fa: 'میزبان و شریک راهبردی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: "Shahid Beheshti University Law Students' Scientific Association",
      fa: 'انجمن علمی دانشجویی حقوق دانشگاه شهید بهشتی',
    },
    role: {
      en: 'Strategic partner',
      fa: 'شریک راهبردی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Apex (Ouj Rah Gostar Parsian)',
      fa: 'شرکت اپکس (اوج راه گستر پارسیان)',
    },
    role: {
      en: 'Trade and logistics cooperation',
      fa: 'همکاری بازرگانی و لجستیک',
    },
    tier: 'partner',
  },
  {
    name: { en: 'PSP EXPRESS', fa: 'PSP EXPRESS' },
    role: {
      en: 'International air courier services',
      fa: 'پست هوایی بین‌المللی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'China Studies Center, Islamic Azad University',
      fa: 'مرکز مطالعات چین دانشگاه آزاد اسلامی',
    },
    role: {
      en: 'Academic cooperation',
      fa: 'همکاری دانشگاهی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Institute for Political and International Studies (IPIS), Ministry of Foreign Affairs',
      fa: 'مرکز مطالعات سیاسی و بین‌المللی وزارت امور خارجه',
    },
    role: {
      en: 'Policy research cooperation',
      fa: 'همکاری سیاست‌پژوهی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Tehran University of Medical Sciences',
      fa: 'دانشگاه علوم پزشکی تهران',
    },
    role: {
      en: 'Science and health cooperation',
      fa: 'همکاری علمی و سلامت',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Shahid Beheshti University',
      fa: 'دانشگاه شهید بهشتی',
    },
    role: {
      en: 'Academic and legal cooperation',
      fa: 'همکاری دانشگاهی و حقوقی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'University of Tehran',
      fa: 'دانشگاه تهران',
    },
    role: {
      en: 'Academic and educational cooperation',
      fa: 'همکاری علمی و آموزشی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: "Allameh Tabataba'i University",
      fa: 'دانشگاه علامه طباطبائی',
    },
    role: {
      en: 'Education and cultural cooperation',
      fa: 'همکاری آموزشی و فرهنگی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Mohammadian Oil and Gas Engineering and Development Company',
      fa: 'شرکت مهندسی و توسعه نفت و گاز محمدیان',
    },
    role: {
      en: 'Energy and industry',
      fa: 'زنجیره انرژی و صنعت',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Sani Plast Industrial Group',
      fa: 'گروه صنعتی ثانی پلاست',
    },
    role: {
      en: 'Industrial cooperation',
      fa: 'همکاری صنعتی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Sheyda Platform',
      fa: 'پلتفرم شیدا',
    },
    role: {
      en: 'Arts and media',
      fa: 'هنر و رسانه',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Embassy of the Islamic Republic of Pakistan',
      fa: 'سفارت جمهوری اسلامی پاکستان',
    },
    role: {
      en: 'Diplomatic and cultural engagement',
      fa: 'تعامل دیپلماتیک و فرهنگی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: 'Embassy of the Republic of Tajikistan',
      fa: 'سفارت جمهوری تاجیکستان',
    },
    role: {
      en: 'Diplomatic and cultural engagement',
      fa: 'تعامل دیپلماتیک و فرهنگی',
    },
    tier: 'partner',
  },
  {
    name: {
      en: "Embassy of the People's Republic of China and Embassy of Afghanistan",
      fa: 'سفارت جمهوری خلق چین و سفارت افغانستان',
    },
    role: {
      en: 'Diplomatic and cultural engagement',
      fa: 'تعامل دیپلماتیک و فرهنگی',
    },
    tier: 'partner',
  },
];

export const CONFIRMED_GUESTS: GuestEntry[] = [
  // Diplomatic representatives and regional cooperation (1-22)
  {
    no: 1,
    category: 'diplomatic',
    name: { en: "Embassy of the People's Republic of China", fa: 'سفارت جمهوری خلق چین' },
    role: { en: 'Diplomatic mission of China', fa: 'نمایندگی دیپلماتیک چین' },
    purpose: { en: 'Advancing cultural, academic and economic relations', fa: 'گسترش مناسبات فرهنگی، علمی و اقتصادی' },
  },
  {
    no: 2,
    category: 'diplomatic',
    name: { en: 'Cong Peiwu', fa: 'زونگ پی‌وو' },
    role: { en: "Ambassador of the People's Republic of China", fa: 'سفیر جمهوری خلق چین' },
    purpose: { en: 'Iran-China strategic dialogue', fa: 'گفت‌وگوی راهبردی ایران و چین' },
  },
  {
    no: 3,
    category: 'diplomatic',
    name: { en: 'Cai Fei Fei', fa: 'کای فی‌فی' },
    role: { en: 'Invited guest from the cultural section of the Chinese Embassy', fa: 'مدعو بخش فرهنگی سفارت چین' },
    purpose: { en: 'Cultural address and intergenerational ties', fa: 'سخنرانی فرهنگی و پیوند نسل‌ها' },
  },
  {
    no: 4,
    category: 'diplomatic',
    name: { en: 'Economic and Commercial Counselor of China', fa: 'رایزن اقتصادی و تجاری چین' },
    role: { en: "Embassy of the People's Republic of China", fa: 'سفارت جمهوری خلق چین' },
    purpose: { en: 'Industrial cooperation and shared market opportunities', fa: 'همکاری صنعتی و بازار مشترک' },
  },
  {
    no: 5,
    category: 'diplomatic',
    name: { en: 'Yu Han', fa: 'یو هان' },
    role: { en: "Cultural and media figure in Iran's Chinese community", fa: 'فعال فرهنگی و رسانه‌ای جامعه چینیان ایران' },
    purpose: { en: 'Strengthening cultural and academic ties', fa: 'تقویت ارتباطات فرهنگی و دانشگاهی' },
  },
  {
    no: 6,
    category: 'diplomatic',
    name: { en: 'Bill Lee', fa: 'Bill Lee' },
    role: { en: 'Associate in the embassy liaison network', fa: 'همکار شبکه ارتباطی سفارت' },
    purpose: { en: 'Building connections and promoting cultural dialogue', fa: 'توسعه ارتباطات و گفت‌وگوی فرهنگی' },
  },
  {
    no: 7,
    category: 'diplomatic',
    name: { en: 'Professor Li', fa: 'پروفسور لی' },
    role: { en: 'Invited academic and linguist', fa: 'مدعو دانشگاهی و زبان‌شناس' },
    purpose: { en: 'Cooperation in Chinese-language education', fa: 'همکاری در آموزش زبان چینی' },
  },
  {
    no: 8,
    category: 'diplomatic',
    name: { en: 'Embassy of the Islamic Republic of Pakistan', fa: 'سفارت جمهوری اسلامی پاکستان' },
    role: { en: 'Diplomatic mission of Pakistan', fa: 'نمایندگی دیپلماتیک پاکستان' },
    purpose: { en: "Regional cooperation and Baloch women's cultural heritage", fa: 'همکاری منطقه‌ای و فرهنگ زنان بلوچ' },
  },
  {
    no: 9,
    category: 'diplomatic',
    name: { en: 'Imran Ahmed Siddiqui', fa: 'عمران احمد صدیقی' },
    role: { en: 'Ambassador of Pakistan', fa: 'سفیر پاکستان' },
    purpose: { en: 'Strengthening cultural and regional cooperation', fa: 'تقویت همکاری فرهنگی و منطقه‌ای' },
  },
  {
    no: 10,
    category: 'diplomatic',
    name: { en: 'Farhat Jabeen', fa: 'فرحت جبین' },
    role: { en: 'Press, Education, Cultural and Tourism Counselor of Pakistan', fa: 'رایزن مطبوعاتی، آموزشی، فرهنگی و گردشگری پاکستان' },
    purpose: { en: 'Cultural and educational dialogue', fa: 'گفت‌وگوی فرهنگی و آموزشی' },
  },
  {
    no: 11,
    category: 'diplomatic',
    name: { en: 'Aeman Jaweria', fa: 'ایمن جاویریا' },
    role: { en: 'Commercial and Investment Counselor of Pakistan', fa: 'رایزن بازرگانی و سرمایه‌گذاری پاکستان' },
    purpose: { en: 'Trade and networks of women entrepreneurs', fa: 'تجارت و شبکه زنان کارآفرین' },
  },
  {
    no: 12,
    category: 'diplomatic',
    name: { en: 'Elham Raeisi', fa: 'الهام رئیسی' },
    role: { en: 'Community liaison practitioner', fa: 'فعال ارتباطات جوامع محلی' },
    purpose: { en: 'Connecting Baloch women and fostering regional cooperation', fa: 'پیوند زنان بلوچ و همکاری منطقه‌ای' },
  },
  {
    no: 13,
    category: 'diplomatic',
    name: { en: 'Rahmatollah Baloch', fa: 'رحمت‌الله بلوچ' },
    role: { en: 'Regional cooperation participant', fa: 'مدعو حوزه همکاری منطقه‌ای' },
    purpose: { en: 'Developing regional connections', fa: 'توسعه ارتباطات منطقه‌ای' },
  },
  {
    no: 14,
    category: 'diplomatic',
    name: { en: 'Embassy of Afghanistan', fa: 'سفارت افغانستان' },
    role: { en: 'Diplomatic mission of Afghanistan', fa: 'نمایندگی دیپلماتیک افغانستان' },
    purpose: { en: 'Shared heritage and academic cooperation', fa: 'میراث مشترک و همکاری دانشگاهی' },
  },
  {
    no: 15,
    category: 'diplomatic',
    name: { en: 'Mawlawi Fazal Muhammad Haqqani', fa: 'مولوی فضل‌محمد حقانی' },
    role: { en: "Invited representative of Afghanistan's diplomatic mission", fa: 'مدعو نمایندگی افغانستان' },
    purpose: { en: 'Cultural and diplomatic dialogue', fa: 'گفت‌وگوی فرهنگی و دیپلماتیک' },
  },
  {
    no: 16,
    category: 'diplomatic',
    name: { en: 'Cultural Affairs Representative of Afghanistan', fa: 'مسئول امور فرهنگی افغانستان' },
    role: { en: 'Diplomatic mission of Afghanistan', fa: 'نمایندگی افغانستان' },
    purpose: { en: 'Art, literature and education', fa: 'هنر، ادبیات و آموزش' },
  },
  {
    no: 17,
    category: 'diplomatic',
    name: { en: 'Moein Khafi', fa: 'معین خوافی' },
    role: { en: 'Trade affairs participant from Afghanistan', fa: 'مدعو حوزه وابستگی تجاری افغانستان' },
    purpose: { en: 'Agriculture and trade', fa: 'کشاورزی و تجارت' },
  },
  {
    no: 18,
    category: 'diplomatic',
    name: { en: 'Fazl-ur-Rahman Soleimani', fa: 'فاضل‌رحمان سلیمانی' },
    role: { en: 'Former ambassador of Afghanistan', fa: 'سفیر پیشین افغانستان' },
    purpose: { en: 'Distinguished guest; diplomatic expertise', fa: 'مهمان ویژه و تجربه دیپلماتیک' },
  },
  {
    no: 19,
    category: 'diplomatic',
    name: { en: 'Embassy of the Republic of Tajikistan', fa: 'سفارت جمهوری تاجیکستان' },
    role: { en: 'Diplomatic mission of Tajikistan', fa: 'نمایندگی دیپلماتیک تاجیکستان' },
    purpose: { en: 'Persian heritage and regional cooperation', fa: 'میراث فارسی و همکاری منطقه‌ای' },
  },
  {
    no: 20,
    category: 'diplomatic',
    name: { en: 'Nizomiddin Zohidi', fa: 'نظام‌الدین زاهدی' },
    role: { en: 'Ambassador of Tajikistan', fa: 'سفیر تاجیکستان' },
    purpose: { en: 'Cultural and civilizational cooperation', fa: 'همکاری فرهنگی و تمدنی' },
  },
  {
    no: 21,
    category: 'diplomatic',
    name: { en: 'Cultural Affairs Representative of Tajikistan', fa: 'مسئول امور فرهنگی تاجیکستان' },
    role: { en: 'Embassy of the Republic of Tajikistan', fa: 'سفارت جمهوری تاجیکستان' },
    purpose: { en: 'Art and academic ties', fa: 'هنر و ارتباط دانشگاهی' },
  },
  {
    no: 22,
    category: 'diplomatic',
    name: { en: 'Economic and Commercial Affairs Representative of Tajikistan', fa: 'مسئول امور اقتصادی و تجاری تاجیکستان' },
    role: { en: 'Embassy of the Republic of Tajikistan', fa: 'سفارت جمهوری تاجیکستان' },
    purpose: { en: 'Market development and handicrafts', fa: 'توسعه بازار و صنایع دستی' },
  },

  // Policy research, institutions and international relations (23-39)
  {
    no: 23,
    category: 'policy',
    name: { en: 'Dr. Saeed Khatibzadeh', fa: 'دکتر سعید خطیب‌زاده' },
    role: { en: 'Deputy minister of foreign affairs and president of the Institute for Political and International Studies', fa: 'معاون وزیر امور خارجه و رئیس مرکز مطالعات سیاسی و بین‌المللی' },
    purpose: { en: 'Distinguished guest; joint policy research', fa: 'مهمان ویژه؛ سیاست‌پژوهی مشترک' },
  },
  {
    no: 24,
    category: 'policy',
    name: { en: 'Dr. Alireza Khodagholipour', fa: 'دکتر علیرضا خداقلی‌پور' },
    role: { en: 'Deputy for research, Institute for Political and International Studies', fa: 'معاون پژوهشی مرکز مطالعات سیاسی و بین‌المللی' },
    purpose: { en: 'Distinguished guest; research cooperation', fa: 'مهمان ویژه؛ همکاری پژوهشی' },
  },
  {
    no: 25,
    category: 'policy',
    name: { en: 'Dr. Attarzadeh', fa: 'دکتر عطارزاده' },
    role: { en: 'Institute for Political and International Studies (IPIS), Ministry of Foreign Affairs', fa: 'مرکز مطالعات سیاسی و بین‌المللی وزارت امور خارجه (IPIS)' },
    purpose: { en: 'Advancing research cooperation', fa: 'توسعه همکاری پژوهشی' },
  },
  {
    no: 26,
    category: 'policy',
    name: { en: 'Dr. Masoud Karbasian', fa: 'دکتر مسعود کرباسیان' },
    role: { en: "Senior Adviser to Iran's Special Representative for China Affairs; former Minister of Economic Affairs and Finance", fa: 'مشاور عالی نماینده ویژه ایران در امور چین؛ وزیر پیشین امور اقتصادی و دارایی' },
    purpose: { en: 'Strategic guest and speaker', fa: 'مهمان و سخنران راهبردی' },
  },
  {
    no: 27,
    category: 'policy',
    name: { en: 'Taghi Moinoddini Saeidi', fa: 'تقی معین‌الدین سعیدی' },
    role: { en: 'Former member of Parliament for Chabahar', fa: 'نماینده پیشین چابهار' },
    purpose: { en: 'Regional development and women entrepreneurs', fa: 'توسعه منطقه‌ای و زنان کارآفرین' },
  },
  {
    no: 28,
    category: 'policy',
    name: { en: 'Saeedeh Khashi', fa: 'سعیده خاشی' },
    role: { en: 'Invitee from the Sistan and Baluchestan Governorate', fa: 'مدعو از استانداری سیستان و بلوچستان' },
    purpose: { en: "Cooperation on the women's cooperative", fa: 'همکاری در تعاونی زنان' },
  },
  {
    no: 29,
    category: 'policy',
    name: { en: 'Motiollah Noorzehi', fa: 'مطیع‌الله نورزهی' },
    role: { en: 'Businessperson', fa: 'بازرگان' },
    purpose: { en: 'Trade and regional cooperation', fa: 'تجارت و همکاری منطقه‌ای' },
  },
  {
    no: 30,
    category: 'policy',
    name: { en: 'Dr. Seyed Hossein Mousavi', fa: 'دکتر سیدحسین موسوی' },
    role: { en: 'Center for Middle East Strategic Studies', fa: 'مرکز مطالعات استراتژیک خاورمیانه' },
    purpose: { en: 'Research cooperation and a joint working forum', fa: 'همکاری پژوهشی و اتاق مشترک' },
  },
  {
    no: 31,
    category: 'policy',
    name: { en: 'Sepehr Sabouri', fa: 'سپهر صبوری' },
    role: { en: 'Invitee from Baharestan Think Tank', fa: 'مدعو اندیشکده بهارستان' },
    purpose: { en: 'Exchange of policy research experience', fa: 'تبادل تجربه سیاست‌پژوهی' },
  },
  {
    no: 32,
    category: 'policy',
    name: { en: 'Mr. Khosravi', fa: 'آقای خسروی' },
    role: { en: 'Executive representative from Baharestan Think Tank', fa: 'مدعو اجرایی اندیشکده بهارستان' },
    purpose: { en: 'Institutional and strategic cooperation', fa: 'همکاری نهادی و راهبردی' },
  },
  {
    no: 33,
    category: 'policy',
    name: { en: 'Dr. Hamzeh Safavi', fa: 'دکتر حمزه صفوی' },
    role: { en: 'Researcher in political and regional affairs', fa: 'پژوهشگر سیاسی و منطقه‌ای' },
    purpose: { en: 'Strategic consultation and dialogue', fa: 'مشاوره و گفت‌وگوی راهبردی' },
  },
  {
    no: 34,
    category: 'policy',
    name: { en: 'Dr. Hamed Vafaei', fa: 'دکتر حامد وفایی' },
    role: { en: 'University of Tehran faculty member and China studies researcher', fa: 'عضو هیئت علمی دانشگاه تهران و پژوهشگر چین' },
    purpose: { en: 'Academic and industry cooperation', fa: 'همکاری دانشگاهی و صنعت' },
  },
  {
    no: 35,
    category: 'policy',
    name: { en: 'Dr. Zakiani', fa: 'دکتر زاکیانی' },
    role: { en: "Invitee from Allameh Tabataba'i University", fa: 'مدعو دانشگاه علامه طباطبائی' },
    purpose: { en: 'Academic and institutional cooperation', fa: 'همکاری دانشگاهی و نهادی' },
  },
  {
    no: 36,
    category: 'policy',
    name: { en: 'Ahmad Janjan', fa: 'احمد جان‌جان' },
    role: { en: 'International relations expert', fa: 'کارشناس روابط بین‌الملل' },
    purpose: { en: 'Regional dialogue', fa: 'گفت‌وگوی منطقه‌ای' },
  },
  {
    no: 37,
    category: 'policy',
    name: { en: 'Dr. Alireza Maki', fa: 'دکتر علیرضا مکی' },
    role: { en: 'Political adviser to the Think Tank', fa: 'مشاور سیاسی اندیشکده' },
    purpose: { en: 'Strategic dialogue', fa: 'گفت‌وگوی راهبردی' },
  },
  {
    no: 38,
    category: 'policy',
    name: { en: 'Nazanin Janfada', fa: 'نازنین جانفدا' },
    role: { en: 'International law practitioner and legal team member', fa: 'فعال حقوق بین‌الملل و تیم حقوقی' },
    purpose: { en: "Legal support for the women's cooperative", fa: 'پشتیبانی حقوقی تعاونی زنان' },
  },
  {
    no: 39,
    category: 'policy',
    name: { en: 'Pouya Ahmadi', fa: 'پویا احمدی' },
    role: { en: "Event host; legal team and Law Students' Scientific Association, Shahid Beheshti University", fa: 'میزبان اجرایی؛ تیم حقوقی و انجمن علمی حقوق دانشگاه شهید بهشتی' },
    purpose: { en: 'Event coordination, trade and cooperative law', fa: 'هدایت مراسم، حقوق تجارت و تعاونی' },
  },

  // Academia, research and the basic sciences (40-63)
  {
    no: 40,
    category: 'academia',
    name: { en: 'Dr. Amir Akbari Ghamsari', fa: 'دکتر امیر اکبری قمصری' },
    role: { en: 'Faculty member in sociology, Shahid Beheshti University', fa: 'عضو هیئت علمی جامعه‌شناسی دانشگاه شهید بهشتی' },
    purpose: { en: 'Building academic cooperation between the university and the Think Tank', fa: 'پل همکاری علمی دانشگاه و اندیشکده' },
  },
  {
    no: 41,
    category: 'academia',
    name: { en: 'Dr. Ahmad Shekarchi', fa: 'دکتر احمد شکرچی' },
    role: { en: 'Professor of sociology, Shahid Beheshti University', fa: 'استاد جامعه‌شناسی دانشگاه شهید بهشتی' },
    purpose: { en: 'Social research cooperation', fa: 'همکاری پژوهش اجتماعی' },
  },
  {
    no: 42,
    category: 'academia',
    name: { en: 'Dr. Parchami', fa: 'دکتر پرچمی' },
    role: { en: 'Invitee from Shahid Beheshti University', fa: 'مدعو دانشگاه شهید بهشتی' },
    purpose: { en: 'Advice on China affairs and industry links', fa: 'مشاوره در امور چین و پیوند صنعت' },
  },
  {
    no: 43,
    category: 'academia',
    name: { en: 'Dr. Kourosh Mohammadkhani', fa: 'دکتر کورش محمدخانی' },
    role: { en: 'Archaeology, Shahid Beheshti University', fa: 'باستان‌شناسی دانشگاه شهید بهشتی' },
    purpose: { en: 'Joint forum for civilizational studies', fa: 'اتاق مطالعات تمدنی' },
  },
  {
    no: 44,
    category: 'academia',
    name: { en: 'Taban Seyghali', fa: 'تابان صیقلی' },
    role: { en: 'Representative of the Archaeology Association, Shahid Beheshti University', fa: 'نماینده انجمن باستان‌شناسی دانشگاه شهید بهشتی' },
    purpose: { en: 'Joint student activities', fa: 'فعالیت مشترک دانشجویی' },
  },
  {
    no: 45,
    category: 'academia',
    name: { en: 'Dr. Jaleh Amouzgar', fa: 'دکتر ژاله آموزگار' },
    role: { en: 'Scholar of ancient languages and cultures', fa: 'پژوهشگر زبان‌ها و فرهنگ باستانی' },
    purpose: { en: 'Distinguished cultural guest', fa: 'مهمان افتخاری و فرهنگی' },
  },
  {
    no: 46,
    category: 'academia',
    name: { en: 'Dr. Fallahi', fa: 'دکتر فلاحی' },
    role: { en: 'Lecturer in logic, Iranian Institute of Philosophy', fa: 'مدرس منطق مؤسسه پژوهشی حکمت و فلسفه ایران' },
    purpose: { en: 'Academic and philosophical consultation', fa: 'مشاوره علمی و فلسفه' },
  },
  {
    no: 47,
    category: 'academia',
    name: { en: 'Dr. Ebrahim Azadegan', fa: 'دکتر ابراهیم آزادگان' },
    role: { en: 'Philosophy of science, Sharif University of Technology', fa: 'فلسفه علم دانشگاه صنعتی شریف' },
    purpose: { en: 'Linking science and industry', fa: 'پیوند علوم و صنعت' },
  },
  {
    no: 48,
    category: 'academia',
    name: { en: 'Dr. Nima Narimani', fa: 'دکتر نیما نریمانی' },
    role: { en: 'Faculty member, Institute for Fundamental Studies in Science and Technology, Shahid Beheshti University', fa: 'هیئت علمی پژوهشکده مطالعات بنیادین علم و فناوری دانشگاه شهید بهشتی' },
    purpose: { en: 'Interdisciplinary cooperation', fa: 'همکاری میان‌رشته‌ای' },
  },
  {
    no: 49,
    category: 'academia',
    name: { en: 'Dr. Hamed Arezaei', fa: 'دکتر حامد ارضایی' },
    role: { en: 'Department of History of Medicine, Iran University of Medical Sciences', fa: 'گروه تاریخ علوم پزشکی دانشگاه علوم پزشکی ایران' },
    purpose: { en: 'History of medicine and health', fa: 'تاریخ پزشکی و سلامت' },
  },
  {
    no: 50,
    category: 'academia',
    name: { en: 'Dr. Hamidreza Namazi', fa: 'دکتر حمیدرضا نمازی' },
    role: { en: 'Director of the National Museum of Medical Sciences History', fa: 'رئیس موزه ملی تاریخ علوم پزشکی' },
    purpose: { en: 'Joint museum of medical history', fa: 'موزه مشترک تاریخ پزشکی' },
  },
  {
    no: 51,
    category: 'academia',
    name: { en: 'Dr. Akbar Soltani', fa: 'دکتر اکبر سلطانی' },
    role: { en: 'Researcher in evidence-based medicine', fa: 'پژوهشگر پزشکی مبتنی بر شواهد' },
    purpose: { en: 'Joint health research', fa: 'پژوهش مشترک سلامت' },
  },
  {
    no: 52,
    category: 'academia',
    name: { en: 'Dr. Azarakhsh Mokri', fa: 'دکتر آذرخش مکری' },
    role: { en: 'Psychiatrist, Tehran University of Medical Sciences', fa: 'روانپزشک، دانشگاه علوم پزشکی تهران' },
    purpose: { en: 'Research in health and culture', fa: 'پژوهش سلامت و فرهنگ' },
  },
  {
    no: 53,
    category: 'academia',
    name: { en: 'Dr. Shahin Rouhani', fa: 'دکتر شاهین روحانی' },
    role: { en: 'Professor of physics, Sharif University of Technology', fa: 'استاد فیزیک دانشگاه صنعتی شریف' },
    purpose: { en: 'Basic sciences network', fa: 'شبکه علوم پایه' },
  },
  {
    no: 54,
    category: 'academia',
    name: { en: 'Dr. Kazem Azizi', fa: 'دکتر کاظم عزیزی' },
    role: { en: 'Professor of physics, University of Tehran', fa: 'استاد فیزیک دانشگاه تهران' },
    purpose: { en: 'Basic sciences network', fa: 'شبکه علوم پایه' },
  },
  {
    no: 55,
    category: 'academia',
    name: { en: 'Dr. Ali Tayefe Rezakhani', fa: 'دکتر علی طایفه رضاخانی' },
    role: { en: 'Associate professor of physics and quantum technology', fa: 'دانشیار فیزیک و فناوری کوانتومی' },
    purpose: { en: 'Joint research', fa: 'پژوهش مشترک' },
  },
  {
    no: 56,
    category: 'academia',
    name: { en: 'Dr. Amin Faraji Astaneh', fa: 'دکتر امین فرجی آستانه' },
    role: { en: 'Researcher in theoretical physics, Sharif University of Technology', fa: 'پژوهشگر فیزیک نظری دانشگاه صنعتی شریف' },
    purpose: { en: 'Basic sciences and industry', fa: 'علوم پایه و صنایع' },
  },
  {
    no: 57,
    category: 'academia',
    name: { en: 'Dr. Shant Baghram', fa: 'دکتر شانت باغرام' },
    role: { en: 'Associate professor of cosmology, Sharif University of Technology', fa: 'دانشیار کیهان‌شناسی دانشگاه صنعتی شریف' },
    purpose: { en: 'Research and basic sciences', fa: 'پژوهش و علوم پایه' },
  },
  {
    no: 58,
    category: 'academia',
    name: { en: 'Dr. Ahmad Rajabi', fa: 'دکتر احمد رجبی' },
    role: { en: 'Academic guest', fa: 'مهمان دانشگاهی' },
    purpose: { en: 'Development of the academic network', fa: 'توسعه شبکه علمی' },
  },
  {
    no: 59,
    category: 'academia',
    name: { en: 'Dr. Mohsen Bagherian Farrokhabadi', fa: 'دکتر محسن باقریان فرخ‌آبادی' },
    role: { en: 'Gamma adviser and academic participant', fa: 'مشاور گاما و مدعو دانشگاهی' },
    purpose: { en: 'University-industry links', fa: 'پیوند دانشگاه و صنعت' },
  },
  {
    no: 60,
    category: 'academia',
    name: { en: 'Dr. Hossein Mohammadpour Zarandi', fa: 'دکتر حسین محمدپورزرندی' },
    role: { en: 'President of Andisheh Moein Institute of Higher Education', fa: 'رئیس مؤسسه آموزش عالی آزاد اندیشه معین' },
    purpose: { en: 'Distinguished guest; DBA programs', fa: 'مهمان ویژه؛ دوره‌های DBA' },
  },
  {
    no: 61,
    category: 'academia',
    name: { en: 'Dr. Kimia Takht-Ravanchi', fa: 'دکتر کیمیا تخت‌روانچی' },
    role: { en: 'Researcher and international affairs analyst', fa: 'پژوهشگر و تحلیلگر مسائل بین‌الملل' },
    purpose: { en: "Expert consultation and academic cooperation in women's studies", fa: 'مشاوره تخصصی و همکاری علمی' },
  },
  {
    no: 62,
    category: 'academia',
    name: { en: 'Hossein Salehi', fa: 'حسین صالحی' },
    role: { en: 'China Studies Center, Islamic Azad University', fa: 'مرکز مطالعات چین دانشگاه آزاد اسلامی' },
    purpose: { en: 'School of China studies and academic cooperation', fa: 'مدرسه چین‌شناسی و همکاری دانشگاهی' },
  },
  {
    no: 63,
    category: 'academia',
    name: { en: 'Mr. Vaezi', fa: 'آقای واعظی' },
    role: { en: 'Invitee from the Academic Center for Education, Culture and Research (ACECR)', fa: 'مدعو جهاد دانشگاهی' },
    purpose: { en: 'Skills development and industry', fa: 'مهارت‌آموزی و صنعت' },
  },

  // Industry, technology, trade and investment (64-83)
  {
    no: 64,
    category: 'industry',
    name: { en: 'Pouria Dadlouei', fa: 'پوریا دادلویی' },
    role: { en: 'CEO, Gamma Hooshmand', fa: 'مدیرعامل گاما هوشمند' },
    purpose: { en: 'Product introduction and R&D network', fa: 'معرفی محصول و شبکه تحقیق و توسعه' },
  },
  {
    no: 65,
    category: 'industry',
    name: { en: 'Mehran Hajilou', fa: 'مهران حاجیلو' },
    role: { en: 'Chief marketing officer, Gamma', fa: 'مدیر ارشد بازاریابی گاما' },
    purpose: { en: 'Market and product development', fa: 'توسعه بازار و محصول' },
  },
  {
    no: 66,
    category: 'industry',
    name: { en: 'Melika Sobhgol', fa: 'ملیکا صبح‌گل' },
    role: { en: 'Technical director, Gamma', fa: 'مدیر فنی گاما' },
    purpose: { en: 'Technology, research and development', fa: 'فناوری و تحقیق و توسعه' },
  },
  {
    no: 67,
    category: 'industry',
    name: { en: 'Hanieh Farsi', fa: 'حانیه فارسی' },
    role: { en: 'Farsi Food Industry Group', fa: 'گروه صنایع غذایی فارسی' },
    purpose: { en: 'Representative of principal sponsor; engagement with guests', fa: 'حامی اصلی جشن و تعامل با مهمانان' },
  },
  {
    no: 68,
    category: 'industry',
    name: { en: 'Tayebeh Batmani', fa: 'طیبه باتمانی' },
    role: { en: 'Farsi Food Industry Group', fa: 'گروه صنایع غذایی فارسی' },
    purpose: { en: 'Representative of principal sponsor; engagement with guests', fa: 'حامی اصلی جشن و تعامل با مهمانان' },
  },
  {
    no: 69,
    category: 'industry',
    name: { en: 'Mohammad Saeed Saadatmand', fa: 'محمدسعید سعادتمند' },
    role: { en: 'CEO of Jahan Nano and Chamber of Commerce instructor', fa: 'مدیرعامل جهان نانو و مدرس اتاق بازرگانی' },
    purpose: { en: 'Linking industry and science', fa: 'پیوند صنعت و علم' },
  },
  {
    no: 70,
    category: 'industry',
    name: { en: 'Mohammad Pouriani', fa: 'محمد پوریانی' },
    role: { en: 'Commercial adviser, Apex', fa: 'مشاور بازرگانی شرکت اپکس' },
    purpose: { en: 'Trade and rail logistics', fa: 'تجارت و لجستیک ریلی' },
  },
  {
    no: 71,
    category: 'industry',
    name: { en: 'Mr. Haghdal', fa: 'آقای حقدل' },
    role: { en: 'Invitee in knowledge-based markets', fa: 'مدعو حوزه بازارهای دانش‌بنیان' },
    purpose: { en: 'Investment and entrepreneurship', fa: 'سرمایه‌گذاری و کارآفرینی' },
  },
  {
    no: 72,
    category: 'industry',
    name: { en: 'Mr. Tabavor', fa: 'آقای تباور' },
    role: { en: 'Trade and hosting associate', fa: 'همکار حوزه تجارت و میزبانی' },
    purpose: { en: 'Business networking', fa: 'شبکه‌سازی تجاری' },
  },
  {
    no: 73,
    category: 'industry',
    name: { en: 'Eng. Emad Thani', fa: 'مهندس عماد ثانی' },
    role: { en: 'CEO of Sani Plast Industrial Group', fa: 'مدیرعامل گروه صنعتی ثانی پلاست' },
    purpose: { en: 'Materials sourcing and market development', fa: 'تأمین مواد و توسعه بازار' },
  },
  {
    no: 74,
    category: 'industry',
    name: { en: 'Mahdis Vafaeinejad', fa: 'مهدیس وفایی‌نژاد' },
    role: { en: 'Commercial director, Sani Plast Industrial Group', fa: 'مدیر بازرگانی گروه صنعتی ثانی پلاست' },
    purpose: { en: 'Commercial relations', fa: 'ارتباطات تجاری' },
  },
  {
    no: 75,
    category: 'industry',
    name: { en: 'Dr. Gholipour', fa: 'دکتر قلی‌پور' },
    role: { en: 'Invitee from Sani Plast Industrial Group', fa: 'مدعو گروه صنعتی ثانی پلاست' },
    purpose: { en: 'Advancing industrial cooperation', fa: 'توسعه همکاری صنعتی' },
  },
  {
    no: 76,
    category: 'industry',
    name: { en: 'Eng. Nader Najarian', fa: 'مهندس نادر نجاریان' },
    role: { en: 'CEO, Chaharkhooneh Holding', fa: 'مدیرعامل هلدینگ چهارخونه' },
    purpose: { en: 'Commercial cooperation', fa: 'همکاری تجاری' },
  },
  {
    no: 77,
    category: 'industry',
    name: { en: 'Dr. Naghavi', fa: 'دکتر نقوی' },
    role: { en: 'Management representative, Mohammadian Oil and Gas Engineering and Development Company', fa: 'مدعو مدیریت شرکت مهندسی و توسعه نفت و گاز محمدیان' },
    purpose: { en: 'Energy cooperation and distinguished hosting', fa: 'همکاری انرژی و میزبانی ویژه' },
  },
  {
    no: 78,
    category: 'industry',
    name: { en: 'Eng. Ali Jalalian', fa: 'مهندس علی جلالیان' },
    role: { en: 'Manager, Isfahan office, PSP EXPRESS', fa: 'مدیریت دفتر اصفهان PSP EXPRESS' },
    purpose: { en: 'Logistics and trade', fa: 'لجستیک و تجارت' },
  },
  {
    no: 79,
    category: 'industry',
    name: { en: 'Mohammaderfan Moeini', fa: 'محمدعرفان معینی' },
    role: { en: 'Industrial design practitioner', fa: 'فعال طراحی صنعتی' },
    purpose: { en: 'Product development', fa: 'توسعه محصول' },
  },
  {
    no: 80,
    category: 'industry',
    name: { en: 'Mohsen Sharif', fa: 'محسن شریف' },
    role: { en: 'Management, Protein Sharif', fa: 'مدیریت پروتئین شریف' },
    purpose: { en: 'Sponsorship and product introduction', fa: 'حمایت و معرفی محصولات' },
  },
  {
    no: 81,
    category: 'industry',
    name: { en: 'Siamak Shadafza', fa: 'سیامک شادافزا' },
    role: { en: 'Producer of protein products', fa: 'تولیدکننده محصولات پروتئینی' },
    purpose: { en: 'Supply chain development', fa: 'توسعه زنجیره تأمین' },
  },
  {
    no: 82,
    category: 'industry',
    name: { en: 'Management of Lamour', fa: 'مدیریت المور' },
    role: { en: 'Café-boutique business', fa: 'مجموعه کافه‌بوتیک' },
    purpose: { en: 'Supporting participation', fa: 'مشارکت حمایتی' },
  },
  {
    no: 83,
    category: 'industry',
    name: { en: 'Management of Shirini France', fa: 'مدیریت شیرینی فرانسه' },
    role: { en: 'Food industry business', fa: 'مجموعه صنایع غذایی' },
    purpose: { en: 'Supporting participation', fa: 'مشارکت حمایتی' },
  },

  // Women, arts, society and culture (84-97)
  {
    no: 84,
    category: 'culture',
    name: { en: 'Farzaneh Khakpash', fa: 'فرزانه خاکپاش' },
    role: { en: 'Handicraft and jewelry entrepreneur', fa: 'کارآفرین صنایع دستی و زیورآلات' },
    purpose: { en: "Women's cooperative and market development", fa: 'تعاونی زنان و توسعه بازار' },
  },
  {
    no: 85,
    category: 'culture',
    name: { en: 'Faezeh Khakpash', fa: 'فائزه خاکپاش' },
    role: { en: 'Handicraft and jewelry entrepreneur', fa: 'کارآفرین صنایع دستی و زیورآلات' },
    purpose: { en: "Women's cooperative and market development", fa: 'تعاونی زنان و توسعه بازار' },
  },
  {
    no: 86,
    category: 'culture',
    name: { en: 'Arash Fathi', fa: 'آرش فتحی' },
    role: { en: 'Handicraft and jewelry entrepreneur', fa: 'کارآفرین صنایع دستی و زیورآلات' },
    purpose: { en: 'Product distribution and market development', fa: 'توسعه عرضه و بازار' },
  },
  {
    no: 87,
    category: 'culture',
    name: { en: 'Mansoureh Pursangari', fa: 'منصوره پورسنگری' },
    role: { en: 'Co-founder, Moon Ceramic', fa: 'بنیان‌گذار مون سرامیک' },
    purpose: { en: 'Art and cultural products', fa: 'هنر و محصول فرهنگی' },
  },
  {
    no: 88,
    category: 'culture',
    name: { en: 'Hamoun Vafadari', fa: 'هامون وفاداری' },
    role: { en: 'Co-founder, Moon Ceramic', fa: 'بنیان‌گذار مون سرامیک' },
    purpose: { en: 'Art and cultural products', fa: 'هنر و محصول فرهنگی' },
  },
  {
    no: 89,
    category: 'culture',
    name: { en: 'Parvaneh Razaghi', fa: 'پروانه رزاقی' },
    role: { en: 'Handicraft artist', fa: 'هنرمند صنایع دستی' },
    purpose: { en: 'Artistic and educational cooperation', fa: 'همکاری هنری و آموزشی' },
  },
  {
    no: 90,
    category: 'culture',
    name: { en: 'Mobina Mansouri', fa: 'مبینا منصوری' },
    role: { en: "Graphic design and children's cultural products practitioner", fa: 'فعال طراحی گرافیک و محصولات فرهنگی کودک' },
    purpose: { en: 'Joint cultural product development', fa: 'همکاری در محصول فرهنگی مشترک' },
  },
  {
    no: 91,
    category: 'culture',
    name: { en: 'Yasamin Sadri', fa: 'یاسمین صدری' },
    role: { en: "Secretary, Women's Studies Group", fa: 'دبیر گروه مطالعات زنان' },
    purpose: { en: "Women's studies and women's cooperative", fa: 'مطالعات و تعاونی زنان' },
  },
  {
    no: 92,
    category: 'culture',
    name: { en: 'Anita Safarian', fa: 'آنیتا صفریان' },
    role: { en: 'Member, Social Sciences Working Group', fa: 'عضو کارگروه علوم اجتماعی' },
    purpose: { en: "Social research and women's studies", fa: 'پژوهش اجتماعی و زنان' },
  },
  {
    no: 93,
    category: 'culture',
    name: { en: 'Management of Pamooj Charity', fa: 'مدیریت خیریه پاموج' },
    role: { en: 'Social sector organization', fa: 'نهاد اجتماعی' },
    purpose: { en: 'Supporting women in Sistan and Baluchestan', fa: 'حمایت از زنان سیستان و بلوچستان' },
  },
  {
    no: 94,
    category: 'culture',
    name: { en: 'Parimah Aghaei', fa: 'پریماه آقایی' },
    role: { en: 'Manager, Avijeh, as recorded in invitation materials', fa: 'مدیر آویژه طبق اسناد دعوت' },
    purpose: { en: 'Cultural tourism', fa: 'گردشگری فرهنگی' },
  },
  {
    no: 95,
    category: 'culture',
    name: { en: 'Pirouz Arjmand', fa: 'پیروز ارجمند' },
    role: { en: 'Arts and media participant from Sheyda Platform', fa: 'مدعو حوزه هنر و رسانه پلتفرم شیدا' },
    purpose: { en: 'Cultural and media cooperation', fa: 'همکاری فرهنگی و رسانه‌ای' },
  },
  {
    no: 96,
    category: 'culture',
    name: { en: 'Saman Taheri', fa: 'سامان طاهری' },
    role: { en: 'Culture and Media Working Group', fa: 'کارگروه فرهنگ و رسانه' },
    purpose: { en: "Presenting women's art and experiences", fa: 'بازنمایی هنر و تجربه زنان' },
  },
  {
    no: 97,
    category: 'culture',
    name: { en: 'Atefeh Namdari', fa: 'عاطفه نامداری' },
    role: { en: 'Distinguished guest of the Think Tank', fa: 'مهمان ویژه اندیشکده' },
    purpose: { en: "Helping establish the joint women's cooperative", fa: 'همراهی در شکل‌گیری تعاونی مشترک زنان' },
  },

  // Hosts and institutional associates (98-111)
  {
    no: 98,
    category: 'hosts',
    name: { en: 'Hossein Qaheri', fa: 'حسین قاهری' },
    role: { en: 'President, Iran-China Think Tank for Strategic Studies', fa: 'رئیس اندیشکده مطالعات راهبردی ایران و چین' },
    purpose: { en: 'Host and speaker', fa: 'میزبانی و سخنرانی' },
  },
  {
    no: 99,
    category: 'hosts',
    name: { en: 'Hossein Dehbashi', fa: 'حسین دهباشی' },
    role: { en: 'Cultural host and oral history researcher', fa: 'میزبان فرهنگی و پژوهشگر تاریخ شفاهی' },
    purpose: { en: 'Host and speaker', fa: 'میزبانی و سخنرانی' },
  },
  {
    no: 100,
    category: 'hosts',
    name: { en: 'Ms. Behnam', fa: 'خانم بهنام' },
    role: { en: 'Café Tarikh', fa: 'مجموعه کافه تاریخ' },
    purpose: { en: 'Hosting and hospitality support', fa: 'همراهی در میزبانی و پذیرایی' },
  },
  {
    no: 101,
    category: 'hosts',
    name: { en: 'Farshad Adel', fa: 'فرشاد عادل' },
    role: { en: 'Secretary-general of the Think Tank and secretary of the gathering', fa: 'دبیرکل اندیشکده و دبیر جشن' },
    purpose: { en: 'Follow-up on institutional cooperation', fa: 'پیگیری همکاری‌های نهادی' },
  },
  {
    no: 102,
    category: 'hosts',
    name: { en: 'Ms. Fotouhi', fa: 'خانم فتوحی' },
    role: { en: 'Invited guest in language education and communications', fa: 'مدعو حوزه آموزش زبان و ارتباطات' },
    purpose: { en: 'Cultural and educational support', fa: 'همراهی فرهنگی و آموزشی' },
  },
  {
    no: 103,
    category: 'hosts',
    name: { en: 'Erfan Hamzeh', fa: 'عرفان حمزه' },
    role: { en: 'International Affairs, Think Tank', fa: 'امور بین‌الملل اندیشکده' },
    purpose: { en: 'Building connections and advancing cooperation', fa: 'ارتباطات و توسعه همکاری‌ها' },
  },
  {
    no: 104,
    category: 'hosts',
    name: { en: 'Yazdan Shadafza', fa: 'یزدان شادافزا' },
    role: { en: 'Culture and arts', fa: 'حوزه فرهنگ و هنر' },
    purpose: { en: 'Cultural programming', fa: 'برنامه‌های فرهنگی' },
  },
  {
    no: 105,
    category: 'hosts',
    name: { en: 'Mr. Shirzi', fa: 'آقای شیرزی' },
    role: { en: 'Associate of the Think Tank', fa: 'همکار اندیشکده' },
    purpose: { en: 'Participation in joint initiatives', fa: 'همراهی در برنامه‌های مشترک' },
  },
  {
    no: 106,
    category: 'hosts',
    name: { en: 'Hossein Zamani', fa: 'حسین زمانی' },
    role: { en: 'Event host and ceremony coordinator', fa: 'میزبان اجرایی و هدایت‌کننده مراسم' },
    purpose: { en: 'Guiding and coordinating event delivery', fa: 'هدایت و هماهنگی اجرا' },
  },
  {
    no: 107,
    category: 'hosts',
    name: { en: 'Amir Mohammad Hamdollahi', fa: 'امیرمحمد حمدالهی' },
    role: { en: 'Event host and ceremony coordinator', fa: 'میزبان اجرایی و هدایت‌کننده مراسم' },
    purpose: { en: 'Guiding and coordinating event delivery', fa: 'هدایت و هماهنگی اجرا' },
  },
  {
    no: 108,
    category: 'hosts',
    name: { en: 'Danial Radfar', fa: 'دانیال رادفر' },
    role: { en: 'Event host and ceremony coordinator', fa: 'میزبان اجرایی و هدایت‌کننده مراسم' },
    purpose: { en: 'Guiding and coordinating event delivery', fa: 'هدایت و هماهنگی اجرا' },
  },
  {
    no: 109,
    category: 'hosts',
    name: { en: 'Amir Hossein Ardestani', fa: 'امیرحسین اردستانی' },
    role: { en: 'Event host and ceremony coordinator', fa: 'میزبان اجرایی و هدایت‌کننده مراسم' },
    purpose: { en: 'Guiding and coordinating event delivery', fa: 'هدایت و هماهنگی اجرا' },
  },
  {
    no: 110,
    category: 'hosts',
    name: { en: 'Amir Arabi', fa: 'امیر عربی' },
    role: { en: 'Event host and ceremony coordinator', fa: 'میزبان اجرایی و هدایت‌کننده مراسم' },
    purpose: { en: 'Guiding and coordinating event delivery', fa: 'هدایت و هماهنگی اجرا' },
  },
  {
    no: 111,
    category: 'hosts',
    name: { en: 'Artin Darikvandi', fa: 'آرتین دریک‌وندی' },
    role: { en: 'Event host and ceremony coordinator', fa: 'میزبان اجرایی و هدایت‌کننده مراسم' },
    purpose: { en: 'Guiding and coordinating event delivery', fa: 'هدایت و هماهنگی اجرا' },
  },
];

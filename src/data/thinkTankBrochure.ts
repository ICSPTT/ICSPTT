export type BrochureLang = 'en' | 'fa';

export type BiStr = Record<BrochureLang, string>;

const ASSET_BASE = import.meta.env.BASE_URL;

export const BROCHURE_ASSETS = {
  logo: `${ASSET_BASE}assets/images/ictt_logo.png`,
  pdf: `${ASSET_BASE}assets/aistudio/Yalda_Ceremony_final_61c16c77.pdf`,
  calendarPdf: `${ASSET_BASE}assets/aistudio/Iran-China-2027-Strategic-Calendar-Yalda-Press-Edition_fbaebe98.pdf`,
  shenzhenPdfEn: `${ASSET_BASE}assets/aistudio/Shenzhen-EN-Reviewed-With-Original-Covers__1__73ac3979.pdf`,
  shenzhenPdfFa: `${ASSET_BASE}assets/aistudio/Shenzhen-FA-Academic-Editorial-Review_c74daa84.pdf`,
  pomegranateSmall: `${ASSET_BASE}assets/images/brochure/yalda_pomegranate_small.png`,
  pomegranateBranch: `${ASSET_BASE}assets/images/brochure/yalda_pomegranate_branch.png`,
  hare: `${ASSET_BASE}assets/images/brochure/yalda_hare.png`,
  lady: `${ASSET_BASE}assets/images/brochure/yalda_lady.png`,
  watermelon: `${ASSET_BASE}assets/images/brochure/yalda_watermelon.png`,
  pomegranateDiv: `${ASSET_BASE}assets/images/brochure/yalda_pomegranate_div.png`,
  logoBaharestan: `${ASSET_BASE}assets/images/brochure/logo_baharestan.png`,
  logoGama: `${ASSET_BASE}assets/images/brochure/logo_gama.png`,
  logoTarikh: `${ASSET_BASE}assets/images/brochure/logo_tarikh.png`,
  logoMoein: `${ASSET_BASE}assets/images/brochure/logo_moein.png`,
  logoNounama: `${ASSET_BASE}assets/images/brochure/logo_nounama.png`,
  logoTusi: `${ASSET_BASE}assets/images/brochure/logo_tusi.png`,
  logoChaharkhaneh: `${ASSET_BASE}assets/images/brochure/logo_chaharkhaneh.png`,
};

export const BROCHURE_META = {
  orgName: {
    en: 'Iran–China Strategic Studies Think Tank',
    fa: 'اندیشکده مطالعات راهبردی ایران و چین',
  } as BiStr,
  orgShort: {
    en: 'Iran–China Think Tank',
    fa: 'اندیشکده ایران و چین',
  } as BiStr,
  chineseVertical: '中伊冬至节庆典',
  heroKicker: {
    en: 'Strategic Cooperation · Culture, Academia, Entrepreneurship & Industry',
    fa: 'همکاری راهبردی؛ فرهنگ، دانشگاه، کارآفرینی و صنعت',
  } as BiStr,
  heroTitle: {
    en: 'Research for Understanding; Cooperation for Development',
    fa: 'همکاری راهبردی؛ فرهنگ، دانشگاه و کارآفرینی و صنعت',
  } as BiStr,
  heroLead: {
    en: 'The Iran–China Strategic Studies Think Tank and Baharestan Think Tank have come together—from cultural and civilizational ties to university–industry collaboration—to build a network of scientific, cultural, and economic cooperation that turns academic and industrial capacity into sustainable opportunities.',
    fa: 'اندیشکده مطالعات راهبردی ایران و چین و اندیشکده بهارستان از پیوند فرهنگ و تمدن تا پیوند دانشگاه و صنعت در مسیر شکل‌دهی به شبکه‌ای از همکاری‌های علمی، فرهنگی و اقتصادی گردهم آمده‌ایم تا ظرفیت‌های دانشگاهی و صنعتی را به فرصت‌های پایدار برای همکاری و کارآفرینی تبدیل کنیم.',
  } as BiStr,
  partnersIntro: {
    en: 'In strategic partnership with',
    fa: 'با مشارکت و همراهی راهبردی',
  } as BiStr,
  partnersSummary: {
    en: 'Baharestan Think Tank · GAMA · Café Tarikh · Center for Middle East Strategic Studies · Andisheh Moein Institute of Higher Education · NouNama Cultural & Art Studio · Chaharkhaneh',
    fa: 'اندیشکده بهارستان · گاما · کافه تاریخ · مرکز مطالعات استراتژیک خاورمیانه · مؤسسه آموزش آزاد اندیشه معین · استودیو فرهنگی و هنری نونما · چهار خانه',
  } as BiStr,
  editorialReviewCta: {
    en: 'Download Shenzhen Editorial Review',
    fa: 'دریافت ویژه‌نامه شنژن (ویرایش علمی)',
  } as BiStr,
  editorialReviewOtherLang: {
    en: 'Shenzhen Review (FA)',
    fa: 'نسخه انگلیسی ویژه‌نامه (EN)',
  } as BiStr,
  calendarCta: {
    en: '2027 Strategic Calendar',
    fa: 'تقویم راهبردی ۲۰۲۷',
  } as BiStr,
  secondaryAnchorCta: {
    en: 'Read the Brochure',
    fa: 'مرور معرفی‌نامه',
  } as BiStr,
  downloadPdf: {
    en: 'Brochure PDF',
    fa: 'دریافت PDF بروشور',
  } as BiStr,
  shareQr: {
    en: 'Share QR',
    fa: 'اشتراک و QR',
  } as BiStr,
  shareTitle: {
    en: 'Share Think Tank Brochure',
    fa: 'اشتراک‌گذاری بروشور اندیشکده',
  } as BiStr,
  shareHint: {
    en: 'Scan this code to open the Iran–China Think Tank brochure on another phone.',
    fa: 'برای باز کردن بروشور اندیشکده مطالعات راهبردی ایران و چین روی گوشی دیگر، این کد را اسکن کنید.',
  } as BiStr,
  openMenu: { en: 'Open menu', fa: 'باز کردن منو' } as BiStr,
  closeMenu: { en: 'Close menu', fa: 'بستن منو' } as BiStr,
  domain: 'www.iranchinathinktank.com',
  websiteUrl: 'https://www.iranchinathinktank.com',
  email: 'info@iranchinathinktank.com',
};

export const BROCHURE_NAV = [
  { href: '#vision', label: { en: 'Vision', fa: 'چشم‌انداز' } },
  { href: '#culture', label: { en: 'Culture', fa: 'فرهنگ و رسانه' } },
  { href: '#academia', label: { en: 'Academia', fa: 'دانشگاه' } },
  { href: '#empowerment', label: { en: 'Empowerment', fa: 'توانمندسازی' } },
  { href: '#contact', label: { en: 'Contact', fa: 'ارتباط' } },
];

export const VISION_SECTION = {
  kicker: {
    en: 'Cultural & Strategic Mandate',
    fa: 'پیوند فرهنگ و دانش',
  } as BiStr,
  title: {
    en: 'Yalda: An Opportunity to Connect Culture, Knowledge, and a Shared Future',
    fa: 'یلدا؛ فرصتی برای پیوند فرهنگ، دانش و آینده مشترک',
  } as BiStr,
  paragraphs: [
    {
      en: 'We believe sustainable cooperation between nations rests, above all, on mutual cultural understanding, social trust, and the active participation of scholars and elites.',
      fa: 'ما باور داریم که همکاری پایدار میان ملت‌ها، پیش از هر چیز بر شناخت متقابل فرهنگی، اعتماد اجتماعی و مشارکت نخبگان استوار است.',
    },
    {
      en: 'Together with its strategic partners, the Iran–China Strategic Studies Think Tank is building a platform linking academia, industry, culture, and society—where university knowledge translates into practical solutions and economic capacity turns into shared opportunity.',
      fa: 'اندیشکده مطالعات راهبردی ایران و چین، با همراهی شرکای راهبردی خود، در پی ایجاد بستری برای پیوند دانشگاه، صنعت، فرهنگ و جامعه است؛ بستری که در آن دانش دانشگاهی به راه‌حل‌های کاربردی و ظرفیت‌های اقتصادی به فرصت‌های مشترک تبدیل شوند.',
    },
    {
      en: 'Along this path, empowering women, fostering social entrepreneurship, and strengthening universities in producing problem-oriented knowledge remain central priorities.',
      fa: 'در این مسیر، توانمندسازی زنان، توسعه کارآفرینی اجتماعی و تقویت نقش دانشگاه‌ها در تولید دانش مسئله‌محور، از اولویت‌های اصلی ماست.',
    },
    {
      en: 'For us, Yalda is more than preserving an ancient ritual; it is an opening for a renewed dialogue among cultures, universities, entrepreneurs, and the next generation of Iran and China.',
      fa: 'جشن یلدا برای ما صرفاً پاسداشت یک آیین کهن نیست؛ فرصتی است برای آغاز گفت‌وگویی تازه میان فرهنگ‌ها، دانشگاه‌ها، کارآفرینان و نسل آینده ایران و چین.',
    },
    {
      en: 'Our goal is to build an accountable network of scientific, cultural, and economic partnerships oriented toward long-term national interests and sustainable development for both countries.',
      fa: 'هدف ما، ساختن شبکه‌ای مسئولیت‌پذیر از همکاری‌های علمی، فرهنگی و اقتصادی با نگاه بلندمدت به منافع ملی و توسعه پایدار دو کشور است.',
    },
  ] as BiStr[],
};

export const CULTURE_SECTION = {
  kicker: {
    en: 'Culture & Media Unveiling',
    fa: 'رونمایی فرهنگی و رسانه‌ای',
  } as BiStr,
  title: {
    en: 'From Civilizational Understanding to Cultural Content Creation',
    fa: 'رونمایی از طرح فرهنگ و رسانه ایران و چین، از شناخت تمدنی تا تولید محتوای فرهنگی',
  } as BiStr,
  items: [
    {
      num: { en: '01', fa: '۱' },
      title: {
        en: 'Kai Project (KAI)',
        fa: 'پروژه کای (KAI)',
      },
      body: {
        en: 'Establishing a dedicated platform to understand, introduce, and represent the cultural and civilizational capacities of Iran and China while expanding media collaboration between both societies.',
        fa: 'ایجاد بستری برای شناخت، معرفی و بازنمایی ظرفیت‌های فرهنگی و تمدنی ایران و چین و توسعه همکاری‌های رسانه‌ای میان دو جامعه.',
      },
    },
    {
      num: { en: '02', fa: '۲' },
      title: {
        en: 'Training Cultural Bloggers and Influencers',
        fa: 'تربیت و کادرسازی بلاگرها و اینفلوئنسرهای فرهنگی',
      },
      body: {
        en: 'Designing specialized courses to identify and mentor a new generation of digital content creators focused on the culture, civilization, society, and bilateral relations of Iran and China.',
        fa: 'طراحی دوره‌های تخصصی برای شناسایی و پرورش نسل جدیدی از تولیدکنندگان محتوای دیجیتال با تمرکز بر شناخت فرهنگ، تمدن، جامعه و مناسبات ایران و چین.',
      },
    },
    {
      num: { en: '03', fa: '۳' },
      title: {
        en: 'Permanent Iran–China Gallery & Event House',
        fa: 'تأسیس گالری و خانه رویداد دائمی ایران و چین',
      },
      body: {
        en: 'Creating a lasting venue for exhibitions, roundtables, artistic gatherings, showcasing cultural heritage, and sustained exchange among practitioners from both nations.',
        fa: 'ایجاد فضایی برای نمایشگاه‌ها، نشست‌ها، رویدادهای هنری، معرفی ظرفیت‌های فرهنگی و تعامل مستمر فعالان دو کشور.',
      },
    },
    {
      num: { en: '04', fa: '۴' },
      title: {
        en: 'Iran–China School of Culture, Arts, and Media',
        fa: 'مدرسه فرهنگ، هنر و رسانه ایران و چین',
      },
      body: {
        en: 'Advancing specialized education in civilizational studies, arts, media, and cultural storytelling—from ideation and research through professional production and cultural documentaries.',
        fa: 'توسعه آموزش‌های تخصصی در حوزه شناخت تمدنی، هنر، رسانه و روایت فرهنگی؛ از ایده‌پردازی و پژوهش تا تولید محتوای حرفه‌ای و مستندهای فرهنگی.',
      },
    },
  ],
};

export const ACADEMIA_SECTION = {
  kicker: {
    en: 'Academic Projects Unveiling',
    fa: 'رونمایی از پروژه‌های دانشگاهی',
  } as BiStr,
  title: {
    en: 'The University: Infrastructure for Knowledge Production and Economic Cooperation',
    fa: 'دانشگاه؛ زیرساخت تولید دانش و همکاری اقتصادی',
  } as BiStr,
  intro: {
    en: 'Through expanding partnerships with the student scientific associations of Shahid Beheshti University, the Think Tank connects interdisciplinary academic scholarship directly to real-world societal and industrial needs.',
    fa: 'اندیشکده در مسیر توسعه همکاری با انجمن‌های علمی دانشگاه شهید بهشتی، زمینه تعامل میان رشته‌های دانشگاهی و مسائل واقعی جامعه و صنعت را فراهم می‌کند.',
  } as BiStr,
  fieldsTitle: {
    en: 'Fields of Academic Cooperation',
    fa: 'حوزه‌های همکاری دانشگاهی',
  } as BiStr,
  fieldsBody: {
    en: 'Partnering with the Shahid Beheshti University scientific associations in Archaeology, Sociology, Theology, Law, Philosophy, Chemistry, Planning and Management, and Physics.',
    fa: 'با انجمن‌های علمی باستان‌شناسی، جامعه‌شناسی، الهیات، حقوق، فلسفه، شیمی، برنامه‌ریزی و مدیریت و فیزیک دانشگاه شهید بهشتی.',
  } as BiStr,
  programsTitle: {
    en: 'Operational Programs',
    fa: 'برنامه‌های عملیاتی',
  } as BiStr,
  programs: [
    {
      en: 'Expanding memoranda of understanding with scientific and university associations.',
      fa: 'توسعه تفاهم‌نامه‌های همکاری با انجمن‌های علمی و دانشگاهی.',
    },
    {
      en: 'Hosting joint educational and research programs centered on Iran and China.',
      fa: 'برگزاری دوره‌های آموزشی و پژوهشی مشترک با تمرکز بر ایران و چین.',
    },
    {
      en: 'Translating university research into applied knowledge, scientific products, and problem-oriented solutions.',
      fa: 'تبدیل پژوهش‌های دانشگاهی به دانش کاربردی، محصولات علمی و راه‌حل‌های مسئله‌محور.',
    },
    {
      en: 'Establishing a Chinese-language school oriented toward business, culture, arts, media, and banking systems.',
      fa: 'تأسیس مدرسه آموزش زبان چینی با رویکرد کسب‌وکار، فرهنگ، هنر، رسانه و نظام بانکداری.',
    },
    {
      en: 'Delivering specialized DBA programs focused on management, trade, and understanding China’s economic environment.',
      fa: 'برگزاری دوره‌های تخصصی DBA با تمرکز بر مدیریت، تجارت و شناخت محیط اقتصادی چین.',
    },
  ] as BiStr[],
  approachLabel: {
    en: 'Our Approach',
    fa: 'رویکرد ما',
  } as BiStr,
  approachText: {
    en: 'Moving beyond passive instruction toward producing knowledge, skills, and practical outputs ready for the real economy and society.',
    fa: 'عبور از آموزش صرف به سوی تولید دانش، مهارت و محصول قابل استفاده در عرصه واقعی اقتصاد و جامعه.',
  } as BiStr,
};

export const EMPOWERMENT_SECTION = {
  kicker: {
    en: 'Social Responsibility & Institutional Horizon',
    fa: 'مسئولیت اجتماعی و چشم‌انداز نهادی',
  } as BiStr,
  title: {
    en: 'Social Entrepreneurship & Women’s Empowerment: From Cultural Participation to Responsible Economics',
    fa: 'کارآفرینی اجتماعی و توانمندسازی زنان: از مشارکت فرهنگی تا اقتصاد مسئولیت‌پذیر و رسیدن به مسئولیت اجتماعی',
  } as BiStr,
  initiativeTag: {
    en: 'Joint Cooperative & Charity for Women Entrepreneurs — “From Handicrafts to Knowledge-Based”',
    fa: 'تعاونی و خیریه مشترک زنان کارآفرین — «از دست‌آفرین تا دانش‌بنیان»',
  } as BiStr,
  paragraphs: [
    {
      en: 'A flagship pillar of this initiative is shaping a cross-border collaborative program among participating nations to empower women entrepreneurs.',
      fa: 'یکی از محورهای ویژه این جشن، شکل‌دهی به ابتکار همکاری میان کشورهای حاضر برای توانمندسازی زنان کارآفرین است.',
    },
    {
      en: 'Designed to identify, support, and scale women’s economic capacities across handicrafts, cultural goods, indigenous arts, food products, and local enterprises.',
      fa: 'این ابتکار با هدف شناسایی، حمایت و توسعه ظرفیت‌های اقتصادی زنان در حوزه‌هایی همچون صنایع‌دستی، محصولات فرهنگی، هنرهای بومی، فرآورده‌های غذایی و کسب‌وکارهای محلی طراحی شده است.',
    },
    {
      en: 'Building a network of women entrepreneurs, showcasing products, developing shared markets, and connecting directly with universities and economic actors are core objectives.',
      fa: 'ایجاد شبکه‌ای از زنان کارآفرین، معرفی محصولات، توسعه بازارهای مشترک و تسهیل ارتباط با دانشگاه‌ها و فعالان اقتصادی، از اهداف این همکاری خواهد بود.',
    },
  ] as BiStr[],
  institutionalTitle: {
    en: 'Institutional Vision',
    fa: 'چشم‌انداز نهادی اندیشکده',
  } as BiStr,
  institutionalBody: {
    en: 'The Iran–China Strategic Studies Think Tank and its strategic partners are building a mission-driven, accountable hub connecting academia and industry—linking sciences, university disciplines, financial resources, production capacities, and specialist networks.',
    fa: 'اندیشکده مطالعات راهبردی ایران و چین و شرکای راهبردی آن، در مسیر ایجاد یک هاب مأموریت‌محور و مسئولیت‌پذیر در پیوند دانشگاه و صنعت حرکت می‌کنند؛ بستری برای اتصال علوم، رشته‌های دانشگاهی، منابع مالی، ظرفیت‌های تولیدی و شبکه‌های تخصصی.',
  } as BiStr,
  pillarsTitle: {
    en: 'Three Core Research Pillars',
    fa: 'سه محور اصلی مطالعاتی اندیشکده',
  } as BiStr,
  pillars: [
    {
      num: { en: '01', fa: '۱' },
      title: {
        en: 'Security Studies & Governance Systems',
        fa: 'مطالعات امنیتی و نظام حکمرانی',
      },
    },
    {
      num: { en: '02', fa: '۲' },
      title: {
        en: 'Social Sciences & Civilizational Genealogy',
        fa: 'علوم اجتماعی و تبارشناسی تمدنی',
      },
    },
    {
      num: { en: '03', fa: '۳' },
      title: {
        en: 'Environment & Human Development of Iran and China',
        fa: 'محیط زیست و توسعه انسانی ایران و چین',
      },
    },
  ],
  goalsTitle: {
    en: 'Organizational & National Goals',
    fa: 'اهداف سازمانی و ملی',
  } as BiStr,
  goals: [
    {
      en: 'Strengthening strategic understanding and sustainable Iran–China engagement.',
      fa: 'تقویت شناخت راهبردی و تعامل پایدار ایران و چین.',
    },
    {
      en: 'Turning academic capacity into economic and social opportunities.',
      fa: 'تبدیل ظرفیت دانشگاهی به فرصت‌های اقتصادی و اجتماعی.',
    },
    {
      en: 'Expanding networks of scholars, entrepreneurs, and cultural actors in both countries.',
      fa: 'توسعه شبکه نخبگان، کارآفرینان و فعالان فرهنگی دو کشور.',
    },
    {
      en: 'Supporting women’s entrepreneurship and broader social participation.',
      fa: 'حمایت از کارآفرینی زنان و توسعه مشارکت اجتماعی.',
    },
    {
      en: 'Fostering scientific, financial, industrial, and civilizational cooperation.',
      fa: 'کمک به شکل‌گیری همکاری‌های علمی، مالی، صنعتی و تمدنی.',
    },
    {
      en: 'Elevating Iran’s standing in regional and international engagement.',
      fa: 'تقویت جایگاه ایران در تعاملات منطقه‌ای و بین‌المللی.',
    },
  ] as BiStr[],
};

export const EVENT_BRIDGE_SECTION = {
  kicker: {
    en: 'Featured Gathering · December 26, 2026',
    fa: 'رویداد ویژه · ۵ دی‌ماه ۱۴۰۵',
  } as BiStr,
  title: {
    en: 'Yalda 2026: Culture, Women, and a Shared Future',
    fa: 'جشن یلدا ۱۴۰۵: پیوند آینده، فرهنگ و زنان',
  } as BiStr,
  body: {
    en: 'Open the full five-language event programme (English, Persian, Chinese, Urdu, Tajik) featuring the timed schedule at Café Tarikh, speakers, 131-guest directory (111 main + 20 supplementary), 16 cooperation initiatives, and the Business Club cooperation request form.',
    fa: 'برای مشاهده دفترچه کامل پنج‌زبانه (فارسی، انگلیسی، چینی، اردو و تاجیکی) شامل جدول زمان‌بندی در کافه تاریخ، سخنرانان، فهرست ۱۳۱ مهمان (۱۱۱ اصلی + ۲۰ تکمیلی)، ۱۶ طرح پیشنهادی همکاری و فرم درخواست همکاری تجاری وارد صفحه رویداد شوید.',
  } as BiStr,
  detailsLine: {
    en: 'Saturday, December 26, 2026 · 17:00–19:00 Tehran Time · Café Tarikh, Tehran',
    fa: 'شنبه ۵ دی‌ماه ۱۴۰۵ · ساعت ۱۷:۰۰ تا ۱۹:۰۰ به وقت تهران · کافه تاریخ، تهران',
  } as BiStr,
  cta: {
    en: 'Open Yalda 2026 Event Page',
    fa: 'ورود به صفحه جشن یلدا ۱۴۰۵',
  } as BiStr,
};

export const CALENDAR_BRIDGE_SECTION = {
  kicker: {
    en: 'Annual Planning Framework · 2027',
    fa: 'چارچوب برنامه‌ریزی سالانه · ۲۰۲۷',
  } as BiStr,
  title: {
    en: '2027 Iran–China Joint Strategic Calendar',
    fa: 'تقویم مشترک راهبردی ایران و چین — ۲۰۲۷',
  } as BiStr,
  body: {
    en: 'Explore the bilingual annual calendar covering culture, economy, trade, finance, and banking—combining documented observances, announced trade exhibitions, and proposed research or cooperation milestones with Gregorian and Solar Hijri dates.',
    fa: 'تقویم دوزبانه سالانه در محورهای فرهنگ، اقتصاد، تجارت، امور مالی و بانکی را مرور کنید؛ شامل مناسبت‌های مستند، موعدهای اعلام‌شدهٔ نمایشگاه‌ها و برنامه‌های پیشنهادی پژوهشی و همکاری با تاریخ‌های میلادی و هجری شمسی.',
  } as BiStr,
  detailsLine: {
    en: '24 Milestones · 12 Months · 4 Quarters · 7 Official Sources',
    fa: '۲۴ نقطهٔ عطف · ۱۲ ماه · ۴ فصل · ۷ مأخذ رسمی',
  } as BiStr,
  openCta: {
    en: 'Open 2027 Calendar',
    fa: 'مشاهده تقویم ۲۰۲۷',
  } as BiStr,
  downloadCta: {
    en: 'Download PDF',
    fa: 'دریافت PDF',
  } as BiStr,
};

export const CONTACT_SECTION = {
  title: {
    en: 'Research for Understanding; Cooperation for Development; Engagement for the Future',
    fa: 'پژوهش برای شناخت؛ همکاری برای توسعه؛ تعامل برای آینده',
  } as BiStr,
  invite: {
    en: 'We warmly invite universities, research centers, enterprises, entrepreneurs, scholars, and cultural practitioners to join the Iran–China strategic cooperation network.',
    fa: 'ما از دانشگاه‌ها، مراکز پژوهشی، شرکت‌ها، کارآفرینان، نخبگان و فعالان فرهنگی دعوت می‌کنیم به شبکه همکاری‌های راهبردی ایران و چین بپیوندند.',
  } as BiStr,
  heading: {
    en: 'Connect With Us',
    fa: 'پیوند با ما',
  } as BiStr,
  addressLabel: { en: 'Address', fa: 'نشانی' } as BiStr,
  address: {
    en: 'No. 5, Malakouti Dead-End, Jalil Shahnaz St., Darbandi St., Elahiyeh, Tajrish, District 1, Tehran, Iran',
    fa: 'تهران، منطقه یک، محله تجریش، الهیه، خیابان دربندی، جلیل شهناز، بست ملکوتی، پلاک ۵',
  } as BiStr,
  websiteLabel: { en: 'Website', fa: 'وب‌سایت' } as BiStr,
  emailLabel: { en: 'Email', fa: 'ایمیل' } as BiStr,
  socialLabel: { en: 'Social Channels', fa: 'شبکه‌های اجتماعی' } as BiStr,
  socialStatus: { en: 'Being relaunched', fa: 'در دست راه‌اندازی' } as BiStr,
  partnersHeading: {
    en: 'Strategic Partners',
    fa: 'با همراهی شرکای راهبردی',
  } as BiStr,
  partners: [
    {
      src: BROCHURE_ASSETS.logoBaharestan,
      name: { en: 'Baharestan Think Tank', fa: 'اندیشکده بهارستان' },
      darkBadge: false,
    },
    {
      src: BROCHURE_ASSETS.logoGama,
      name: { en: 'GAMA Group', fa: 'گروه گاما' },
      darkBadge: true,
    },
    {
      src: BROCHURE_ASSETS.logoTarikh,
      name: { en: 'Café Tarikh', fa: 'کافه تاریخ' },
      darkBadge: false,
    },
    {
      src: BROCHURE_ASSETS.logoTusi,
      name: { en: 'Tusi Cultural & Art Institute', fa: 'مؤسسه فرهنگ و هنر طوسی' },
      darkBadge: true,
    },
    {
      src: BROCHURE_ASSETS.logoMoein,
      name: { en: 'Andisheh Moein Institute', fa: 'مؤسسه اندیشه معین' },
      darkBadge: false,
    },
    {
      src: BROCHURE_ASSETS.logoNounama,
      name: { en: 'NouNama Studio', fa: 'استودیو نونما' },
      darkBadge: false,
    },
    {
      src: BROCHURE_ASSETS.logoChaharkhaneh,
      name: { en: 'Chaharkhaneh', fa: 'چهار خانه' },
      darkBadge: false,
    },
  ],
};

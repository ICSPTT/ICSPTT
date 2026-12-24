import { BilingualText, Language } from './yaldaGuests';

export interface ProgramItem {
  num: number;
  title: BilingualText;
  body: BilingualText;
}

export interface InitiativeItem {
  num: number;
  group: 'education' | 'science' | 'media';
  title: BilingualText;
  body: BilingualText;
}

const ASSET_BASE = import.meta.env.BASE_URL;

export const EVENT_INFO = {
  logoPath: `${ASSET_BASE}assets/images/ictt_logo.png`,
  enPdfPath: `${ASSET_BASE}assets/aistudio/ICTT-Yalda-Programme-EN_69eee1fd.pdf`,
  faPdfPath: `${ASSET_BASE}assets/aistudio/ICTT-Yalda-Programme-FA_2cc4f200.pdf`,
  domain: 'chinathinktank.com',
  url: 'https://chinathinktank.com',
  email: 'info@chinathinktank.com',
  orgName: {
    en: 'Iran-China Think Tank for Strategic Studies',
    fa: 'اندیشکده مطالعات راهبردی ایران و چین',
  },
  orgShort: {
    en: 'ICTT · Yalda 2026',
    fa: 'آیین بین‌المللی یلدا ۱۴۰۵',
  },
  kicker: {
    en: 'International cultural and diplomatic gathering',
    fa: 'آیین بین‌المللی و دیپلماتیک',
  },
  title: {
    en: 'YALDA',
    fa: 'یلدا',
  },
  subtitle: {
    en: 'Culture, women and a shared future',
    fa: 'پیوند آینده، فرهنگ و زنان',
  },
  editionLabel: {
    en: 'Official program and guest directory',
    fa: 'دفترچه رسمی برنامه جشن و معرفی مدعوین',
  },
  dateLine: {
    en: 'Saturday, December 26, 2026 | 5 Dey 1405',
    fa: 'شنبه ۵ دی‌ماه ۱۴۰۵ | ۲۶ دسامبر ۲۰۲۶',
  },
  timeVenueLine: {
    en: '17:00–19:00 Tehran time | Café Tarikh, Tehran',
    fa: 'ساعت ۱۷:۰۰ تا ۱۹:۰۰ | کافه تاریخ، تهران',
  },
  footerLeft: {
    en: 'December 26, 2026 | Tehran',
    fa: '۵ دی‌ماه ۱۴۰۵ | تهران',
  },
  footerRight: {
    en: 'With thanks for your participation',
    fa: 'با سپاس از همراهی شما',
  },
};

export const NAV_COPY = {
  guests: { en: 'Guests', fa: 'مهمانان' },
  about: { en: 'About', fa: 'معرفی' },
  program: { en: 'Program', fa: 'برنامه' },
  initiatives: { en: 'Initiatives', fa: 'طرح‌ها' },
  club: { en: 'Club', fa: 'باشگاه تجار' },
};

export const ABOUT_SECTION = {
  kicker: { en: '02 | About the gathering', fa: '۰۲ | معرفی آیین' },
  title: {
    en: 'Yalda: From shared heritage to future cooperation',
    fa: 'یلدا؛ از میراث مشترک تا همکاری آینده',
  },
  lead: {
    en: 'Yalda celebrates intergenerational connection, dialogue, hope and hospitality. This gathering draws on that cultural heritage to foster lasting academic, social and economic cooperation.',
    fa: 'یلدا یادآور پیوند نسل‌ها، گفت‌وگو، امید و مهمان‌نوازی است. آیین امسال می‌کوشد این ظرفیت فرهنگی را به نقطه آغاز مناسبات علمی، اجتماعی و اقتصادی پایدار تبدیل کند.',
  },
  pullQuote: {
    en: 'One evening for new connections; a longer path for lasting cooperation.',
    fa: 'یک شب برای آشنایی؛ یک مسیر برای همکاری پایدار.',
  },
  body: {
    en: 'With Iran and China at its core, and with representatives from Pakistan, Tajikistan and Afghanistan, the event creates a setting in which people from different sectors can meet and identify common interests. Women entrepreneurs, particularly those from Sistan and Baluchestan, are central to this effort, including their access to education, markets and networks of cooperation.',
    fa: 'این گردهمایی با محوریت ایران و چین و با دعوت از نمایندگان پاکستان، تاجیکستان و افغانستان، فضایی برای آشنایی و گفت‌وگو میان صاحبان تجربه فراهم می‌کند. در مرکز این مسیر، زنان کارآفرین، به‌ویژه زنان سیستان و بلوچستان، و فرصت‌های دسترسی آنان به آموزش، بازار و شبکه‌های همکاری قرار دارند.',
  },
  pillars: [
    {
      title: { en: 'Culture and civilization', fa: 'فرهنگ و تمدن' },
      body: {
        en: 'Promote mutual understanding, share cultural heritage and support intergenerational engagement.',
        fa: 'شناخت متقابل، روایت میراث و فعالیت‌های فرهنگی میان نسل‌ها.',
      },
    },
    {
      title: { en: 'Women and entrepreneurship', fa: 'زنان و کارآفرینی' },
      body: {
        en: "Explore a joint women's cooperative, access to handicraft markets and stronger economic opportunities.",
        fa: 'گفت‌وگو برای شکل‌گیری تعاونی مشترک، عرضه صنایع دستی و توسعه ظرفیت اقتصادی.',
      },
    },
    {
      title: { en: 'Universities and industry', fa: 'دانشگاه و صنعت' },
      body: {
        en: 'Connect research, skills and technology with the practical needs of businesses.',
        fa: 'پیوند پژوهش، مهارت، فناوری و نیازهای عملی کسب‌وکار.',
      },
    },
    {
      title: { en: 'Diplomacy and trade', fa: 'دیپلماسی و تجارت' },
      body: {
        en: 'Build lasting professional networks and facilitate private-sector cooperation.',
        fa: 'ایجاد شبکه ارتباطی پایدار و زمینه‌سازی برای همکاری بخش خصوصی.',
      },
    },
  ],
  unescoNote: {
    en: "Yalda/Chella was inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity in 2022, jointly for Iran and Afghanistan.",
    fa: 'یلدا/چله در سال ۲۰۲۲ در فهرست میراث فرهنگی ناملموس یونسکو به نام ایران و افغانستان ثبت شد.',
  },
};

export const HOSTING_SECTION = {
  kicker: { en: '03 | Hosting the gathering', fa: '۰۳ | میزبانی' },
  title: {
    en: 'Café Tarikh: A space for dialogue',
    fa: 'کافه تاریخ؛ میزبان گفت‌وگو',
  },
  lead: {
    en: 'The Think Tank extends its appreciation to Hossein Dehbashi and the Café Tarikh team, cultural hosts and principal co-organizers of the Yalda gathering.',
    fa: 'با سپاس از حسین دهباشی و تیم کافه تاریخ، از میزبانان و برگزارکنندگان اصلی آیین یلدا.',
  },
  body: {
    en: "By bringing historical narratives, collective memory and hospitality into one cultural space, Café Tarikh offers a distinctive setting for intercultural exchange. Its team and the Think Tank will guide guests through the program and introduce them to aspects of Iranian cultural heritage.",
    fa: 'کافه تاریخ، با پیوند میان روایت تاریخی، حافظه جمعی و تجربه حضور در یک فضای فرهنگی، زمینه مناسبی برای گفت‌وگوهای میان‌فرهنگی فراهم می‌کند. در این جشن، میزبانی فرهنگی کافه تاریخ به همراه تیم اندیشکده، فرصت آشنایی نزدیک‌تر مهمانان با ظرفیت‌های فرهنگی ایران را فراهم می‌سازد.',
  },
  cards: [
    {
      title: { en: 'Cultural hosting', fa: 'میزبانی فرهنگی' },
      body: {
        en: 'Welcome guests, introduce the venue and support dialogue and cultural engagement.',
        fa: 'استقبال و معرفی فضای کافه تاریخ، همراهی در تجربه فرهنگی و گفت‌وگوی مهمانان.',
      },
    },
    {
      title: { en: 'Hospitality and support', fa: 'پذیرایی و همراهی' },
      body: {
        en: "Coordinate reception and refreshments with the Think Tank's event team.",
        fa: 'همکاری تیم کافه تاریخ با تیم اجرایی اندیشکده برای برگزاری منظم برنامه.',
      },
    },
  ],
  coordinatorsTitle: {
    en: 'Event hosts and guest coordinators',
    fa: 'میزبانان اجرایی و هدایت‌کنندگان مراسم',
  },
  coordinators: {
    en: 'Hossein Zamani • Amir Mohammad Hamdollahi • Danial Radfar • Amir Hossein Ardestani • Amir Arabi • Pouya Ahmadi • Artin Darikvandi',
    fa: 'حسین زمانی • امیرمحمد حمدالهی • دانیال رادفر • امیرحسین اردستانی • امیر عربی • پویا احمدی • آرتین دریک‌وندی',
  },
  note: {
    en: 'The event team will assist guests throughout the gathering, from arrival and orientation to introductions at the discussion areas.',
    fa: 'تیم میزبانان اجرایی در تمام مراحل، از استقبال و هدایت مهمانان تا معرفی میزهای گفت‌وگو، در کنار شما خواهد بود.',
  },
};

export const ORGANIZATION_SECTION = {
  kicker: {
    en: '04 | Event concept and organization',
    fa: '۰۴ | ایده‌پرداز و برگزارکننده جشن',
  },
  title: {
    en: 'Iran-China Think Tank for Strategic Studies',
    fa: 'اندیشکده مطالعات راهبردی ایران و چین',
  },
  lead: {
    en: 'The Think Tank developed the concept for the Yalda gathering and is one of its principal organizers. It studies China and bilateral relations, fosters research and policy dialogue, and connects academic, industrial, cultural and commercial expertise to advance practical and sustained cooperation.',
    fa: 'اندیشکده، طراح مفهومی آیین یلدا و یکی از برگزارکنندگان اصلی آن است. این مجموعه با تمرکز بر شناخت راهبردی چین و مناسبات دو کشور، در پی ایجاد بستری برای پژوهش، آموزش، گفت‌وگوی نخبگانی و پیوند ظرفیت‌های دانشگاه، صنعت، فرهنگ و تجارت است. هدف، تبدیل شناخت و تعامل علمی به طرح‌های عملی و همکاری پایدار است.',
  },
  leadershipTitle: {
    en: 'Leadership and administration',
    fa: 'هیئت راهبری و مدیریت',
  },
  leadership: [
    { role: { en: 'President', fa: 'رئیس اندیشکده' }, name: { en: 'Hossein Qaheri', fa: 'حسین قاهری' } },
    { role: { en: 'Secretary-General', fa: 'دبیرکل' }, name: { en: 'Farshad Adel', fa: 'فرشاد عادل' } },
    { role: { en: 'Executive Director', fa: 'مدیر اجرایی' }, name: { en: 'Atefeh Namdari', fa: 'عاطفه نامداری' } },
  ],
  deputiesTitle: { en: 'Deputy offices', fa: 'معاونت‌ها' },
  deputies: [
    { role: { en: 'International Affairs', fa: 'معاونت امور بین‌الملل' }, name: { en: 'Hamzeh', fa: 'حمزه' } },
    { role: { en: 'Social Affairs', fa: 'معاونت امور اجتماعی' }, name: { en: 'Hamdollahi', fa: 'حمدالهی' } },
    { role: { en: 'Media Affairs', fa: 'معاونت امور رسانه' }, name: { en: 'Zamani', fa: 'زمانی' } },
  ],
  workingGroupsTitle: {
    en: 'Specialized research working groups',
    fa: 'کارگروه‌های تخصصی و پژوهشی',
  },
  workingGroups: [
    { group: { en: 'Law and Arbitration', fa: 'حقوق و داوری' }, lead: { en: 'Dr. Sohrabi', fa: 'دکتر سهرابی' } },
    { group: { en: 'Energy', fa: 'انرژی' }, lead: { en: 'Dr. Raoufi', fa: 'دکتر رئوفی' } },
    { group: { en: 'Environment', fa: 'محیط زیست' }, lead: { en: 'Dr. Alamouti', fa: 'دکتر الموتی' } },
    { group: { en: 'Political Affairs', fa: 'سیاسی' }, lead: { en: 'Dr. Khorsand', fa: 'دکتر خرسند' } },
    { group: { en: 'Science and Culture', fa: 'علمی و فرهنگی' }, lead: { en: 'Salehi', fa: 'صالحی' } },
    { group: { en: 'Economics and Trade', fa: 'اقتصادی و تجاری' }, lead: { en: 'Radfar', fa: 'رادفر' } },
    { group: { en: 'Silk Road', fa: 'جاده ابریشم' }, lead: { en: 'Dr. Hadavi', fa: 'دکتر هادوی' } },
  ],
  approachTitle: { en: 'Our research approach', fa: 'رویکرد اندیشکده' },
  approachBody: {
    en: 'Financial architecture and geoeconomics; political intelligence and geopolitics; and authoritative scholarship and strategic knowledge. These priorities are translated into policy recommendations and practical initiatives through collaboration with scholars, universities and industry.',
    fa: 'معماری مالی و ژئواکونومیک؛ هوشمندی سیاسی و ژئوپلیتیک؛ مرجعیت علمی و تولید دانش راهبردی. این محورها با همکاری نخبگان، دانشگاه‌ها و صنعت به توصیه سیاستی و راهکار اجرایی تبدیل می‌شوند.',
  },
  sourceNote: {
    en: "Organizational structure based on the Think Tank's website and subsequent updates provided by its management.",
    fa: 'ساختار سازمانی بر مبنای وبگاه اندیشکده و به‌روزرسانی اعلامی مدیریت.',
  },
};

export const PROGRAM_SECTION = {
  kicker: { en: '05 | Program', fa: '۰۵ | برنامه جشن' },
  title: { en: 'The guest experience', fa: 'مسیر تجربه مهمانان' },
  lead: {
    en: 'The gathering begins with arrivals at Café Tarikh and develops into cultural experiences, strategic dialogue and an introduction to joint initiatives.',
    fa: 'برنامه از لحظه ورود در فضای کافه تاریخ آغاز می‌شود و به گفت‌وگوهای تخصصی و معرفی طرح‌های مشترک می‌رسد.',
  },
  privacyTitle: {
    en: 'Guest privacy and media policy',
    fa: 'حریم خصوصی مهمانان',
  },
  privacyBody: {
    en: "No domestic media outlets will attend to provide independent coverage. Photographs and videos will be recorded exclusively by the Think Tank's private in-house team and shared confidentially with guests after the gathering. Guests' preferences regarding photography and the receipt of images will be respected.",
    fa: 'هیچ رسانه داخلی برای پوشش مستقل مراسم حضور نخواهد داشت. تصویربرداری و فیلم‌برداری صرفاً به‌وسیله تیم خصوصی و داخلی اندیشکده انجام می‌شود و تصاویر پس از جشن به‌صورت محرمانه در اختیار مهمانان قرار می‌گیرد. رعایت تمایل مهمانان درباره ثبت و دریافت تصویر ضروری است.',
  },
  footnote: {
    en: "The program sequence is announced in advance; individual timings will be managed in accordance with the event's proceedings.",
    fa: 'توالی برنامه اعلامی است؛ زمان‌بندی جزئی بر اساس تشریفات و جریان مراسم مدیریت خواهد شد.',
  },
};

export const PROGRAM_ITEMS: ProgramItem[] = [
  {
    num: 1,
    title: { en: 'Arrival and welcome', fa: 'ورود و خوشامدگویی' },
    body: {
      en: 'The event team welcomes guests, provides orientation and introduces the program.',
      fa: 'استقبال از مهمانان توسط تیم اجرایی، همراهی و معرفی مسیر حضور در برنامه.',
    },
  },
  {
    num: 2,
    title: { en: 'Commemorative photographs in the courtyard', fa: 'عکاسی در حیاط کافه تاریخ' },
    body: {
      en: 'Guests are invited to the courtyard for commemorative photographs and an initial introduction to the venue.',
      fa: 'هدایت مهمانان برای ثبت تصاویر یادگاری و آشنایی اولیه با فضای مراسم.',
    },
  },
  {
    num: 3,
    title: { en: 'Introduction to Café Tarikh and entry to the assembly hall', fa: 'معرفی کافه تاریخ و ورود به سالن اجتماعات' },
    body: {
      en: 'The hosts introduce the cultural setting and guide guests to the hall for the formal opening.',
      fa: 'معرفی فضای فرهنگی و هدایت مهمانان به سالن برای آغاز رسمی مراسم.',
    },
  },
  {
    num: 4,
    title: { en: 'Keynote addresses', fa: 'سخنرانی‌های اصلی' },
    body: {
      en: "Addresses by Hossein Qaheri, Hossein Dehbashi, the Cultural Counselor of the Embassy of the People's Republic of China, and Dr. Masoud Karbasian (Senior Adviser to Iran's Special Representative for China Affairs; former Minister of Economic Affairs and Finance), in accordance with the event program.",
      fa: 'سخنرانی حسین قاهری، حسین دهباشی، رایزن فرهنگی سفارت جمهوری خلق چین و دکتر مسعود کرباسیان (مشاور عالی نماینده ویژه ایران در امور چین؛ وزیر پیشین امور اقتصادی و دارایی)، مطابق برنامه و تشریفات مراسم.',
    },
  },
  {
    num: 5,
    title: { en: 'Tai and Kai: Cultural Ambassadors of Iran and China (two minutes)', fa: 'رونمایی از «تای و کای» | دو دقیقه' },
    body: {
      en: "Immediately following the keynote addresses, a short animation introduces a long-term educational and cultural initiative promoting bilateral understanding. Through storytelling and animation, Tai and Kai present the Think Tank's programs and seek to create a platform for sustainable cultural development between Iran and China.",
      fa: 'پخش انیمیشن معرفی طرح سفیر فرهنگی ملل ایران و چین پس از سخنرانی‌ها. این طرح بلندمدت، آموزش فرهنگی مناسبات دو کشور و معرفی برنامه‌های اندیشکده از طریق زبان داستان و تصویر را دنبال می‌کند و به‌دنبال فراهم کردن بستر توسعه پایدار فرهنگی است.',
    },
  },
  {
    num: 6,
    title: { en: 'Cultural program in the lower halls', fa: 'ادامه مراسم در سالن‌های پایین' },
    body: {
      en: "Guests are invited to continue the celebration with traditional music from Sistan and Baluchestan, an introduction to its cultural heritage and women's handicrafts, and refreshments.",
      fa: 'دعوت مهمانان به ادامه جشن، اجرای موسیقی سنتی سیستان و بلوچستان، معرفی فرهنگ و صنایع دستی زنان این منطقه و پذیرایی.',
    },
  },
  {
    num: 7,
    title: { en: 'Strategic dialogue and networking', fa: 'گفت‌وگوهای تخصصی و شبکه‌سازی' },
    body: {
      en: "The Think Tank presents practical bilateral initiatives and facilitates direct discussions among guests, with particular attention to a joint women's cooperative involving the participating countries and a joint platform for Iran-China strategic cooperation.",
      fa: 'معرفی برنامه‌های اجرایی و راهبردی ایران و چین، گفت‌وگوی مستقیم مهمانان و رایزنی ویژه برای شکل‌گیری تعاونی مشترک زنان کشورهای حاضر و اتاق مشترک همکاری‌های راهبردی.',
    },
  },
  {
    num: 8,
    title: { en: 'Gamma Group product unveiling', fa: 'رونمایی محصول گروه شرکت‌های گاما' },
    body: {
      en: 'Gamma, an enterprise connecting universities and industry, introduces its product and its capacity to serve businesses of different sizes across Iran. The presentation addresses artificial intelligence, financial technology, bilateral research and development teams, and the proposed research hub linking foundational industries with academic and think tank networks in Iran and China.',
      fa: 'معرفی ظرفیت یک مجموعه کارآفرین پیونددهنده دانشگاه و صنعت، با محور توسعه هوش مصنوعی و فناوری مالی، خدمت‌رسانی به بخش‌های خرد و کلان، و همکاری تیم‌های تحقیق و توسعه ایران و چین. هدف، ایجاد بستری پژوهشی در حوزه صنایع مادر و اتصال به بدنه دانشگاهی و اندیشکده‌ای دو کشور است.',
    },
  },
  {
    num: 9,
    title: { en: 'Closing presentation by the Think Tank', fa: 'جمع‌بندی تیم اندیشکده' },
    body: {
      en: "The team presents joint initiatives and invites guests to contribute to shared national and international goals. The presentation introduces the proposed joint advisory group and strategic cooperation platform, the Iran-China Traders and Economic Stakeholders Club for non-state and private-sector participants, and the Think Tank's new website.",
      fa: 'معرفی مسیر طرح‌های مشترک و دعوت از هر مهمان برای نقش‌آفرینی در تحقق اهداف ملی و بین‌المللی؛ زمینه‌سازی برای اتاق مشترک و گروه مشاوران ایران و چین ذیل اندیشکده و رونمایی از باشگاه تاجران و فعالان اقتصادی ایران و چین و معرفی سایت جدید اندیشکده، برای پیوند دانشگاه، صنعت و تاجران دو کشور.',
    },
  },
  {
    num: 10,
    title: { en: 'Closing of the gathering', fa: 'پایان آیین' },
    body: {
      en: 'The organizers thank guests, sponsors and hosts and invite continued dialogue and cooperation after the event.',
      fa: 'سپاس از مهمانان، حامیان و میزبانان و دعوت به استمرار گفت‌وگو و همکاری پس از جشن.',
    },
  },
];

export const INITIATIVES_SECTION = {
  kicker: { en: '06 | Strategic initiatives', fa: '۰۶ | طرح‌های راهبردی اندیشکده' },
  title: {
    en: 'Short- and long-term partnership initiatives',
    fa: 'برنامه‌های کوتاه‌مدت و بلندمدت همکاری',
  },
  lead: {
    en: "The Think Tank's short- and long-term initiatives are intended to support practical and lasting partnerships. They constitute invitations to collaborate, not a representation that every proposed agreement has already been concluded.",
    fa: 'برنامه‌های کوتاه‌مدت و بلندمدت اندیشکده، برای شکل‌گیری همکاری‌های اجرایی و پایدار طراحی شده‌اند. فهرست زیر فراخوان مشارکت است و به معنای انعقاد نهایی همه تفاهم‌ها نیست.',
  },
  groups: [
    {
      id: 'all' as const,
      label: { en: 'All 16', fa: 'همه ۱۶ طرح' },
    },
    {
      id: 'education' as const,
      label: { en: 'Education & Industry', fa: 'آموزش و صنعت' },
    },
    {
      id: 'science' as const,
      label: { en: 'Science & Trade', fa: 'علوم، فناوری و تجارت' },
    },
    {
      id: 'media' as const,
      label: { en: 'Media, Women & Policy', fa: 'رسانه، زنان و سیاست‌پژوهی' },
    },
  ],
  inviteTitle: { en: 'An invitation to participate', fa: 'مشارکت مهمانان' },
  inviteBody: {
    en: 'The Think Tank welcomes the expertise, experience and institutional capacities of each guest to help translate these objectives into action.',
    fa: 'برای تبدیل این اهداف به اقدام، از تجربه، تخصص و ظرفیت نهادی هر یک از مهمانان دعوت به همکاری می‌کنیم.',
  },
};

export const STRATEGIC_INITIATIVES: InitiativeItem[] = [
  {
    num: 1,
    group: 'education',
    title: { en: 'Specialized Doctor of Business Administration (DBA) programs', fa: 'دوره‌های تخصصی DBA' },
    body: {
      en: 'Develop business administration programs with Andisheh Moein Institute of Higher Education, focusing on the practical needs of Iranian and Chinese industry and strengthening university-industry cooperation.',
      fa: 'برگزاری دوره‌های مدیریت کسب‌وکار با مؤسسه آموزش عالی آزاد اندیشه معین؛ حمایت از پیوند دانشگاه و صنعت، با تمرکز بر نیازهای ایران و چین.',
    },
  },
  {
    num: 2,
    group: 'education',
    title: { en: 'Specialized school of China studies', fa: 'مدرسه تخصصی چین‌شناسی' },
    body: {
      en: "Begin with specialist courses through the Think Tank's summer school and develop a dedicated school for understanding China's civilizational and modern approaches, strategic sectors and the country's role in the wider world. The initiative supports informed understanding among the public and institutions.",
      fa: 'آغاز از دوره‌های تخصصی مدرسه تابستانه اندیشکده و حرکت به سمت مدرسه‌ای برای شناخت رویکردهای تمدنی و مدرن چین، حوزه‌های کلان راهبردی و آشنایی دقیق‌تر جامعه و نهادها با چین.',
    },
  },
  {
    num: 3,
    group: 'education',
    title: { en: 'Iran-China commercial law', fa: 'حقوق تجاری ایران و چین' },
    body: {
      en: "Offer specialist courses at Shahid Beheshti University in cooperation with its Law Students' Scientific Association, connecting legal knowledge with international trade and private-sector needs.",
      fa: 'برگزاری دوره‌های تخصصی حقوق تجاری در دانشگاه شهید بهشتی با همکاری انجمن علمی دانشجویی حقوق؛ پیوند دانش حقوقی با تجارت و نیازهای بخش خصوصی.',
    },
  },
  {
    num: 4,
    group: 'education',
    title: { en: 'Specialized Chinese language and business school', fa: 'مدرسه تخصصی زبان چینی کسب‌وکار' },
    body: {
      en: "Provide Chinese-language courses in culture, media, commerce and international affairs, with particular attention to educational opportunities for women. Pursue a specialized business Chinese school with Allameh Tabataba'i University.",
      fa: 'دوره‌های زبان چینی در فرهنگ، رسانه، تجارت و روابط بین‌الملل با توجه ویژه به فرصت‌های آموزشی زنان؛ حرکت به‌سوی مدرسه زبان تخصصی کسب‌وکار با همکاری دانشگاه علامه طباطبائی.',
    },
  },
  {
    num: 5,
    group: 'education',
    title: { en: 'School of culture, arts and media', fa: 'مدرسه فرهنگ، هنر و رسانه' },
    body: {
      en: "Develop a cultural and media collaboration hub at multiple levels, promoting understanding of bilateral priorities while taking account of China's 15th Five-Year Plan for 2026–2030.",
      fa: 'توسعه مرکز همکاری رسانه‌ای و فرهنگی در سطوح خرد و کلان، با تمرکز بر شناخت راهبردهای دو کشور و توجه به برنامه پنج‌ساله پانزدهم توسعه چین (۲۰۲۶ تا ۲۰۳۰).',
    },
  },
  {
    num: 6,
    group: 'science',
    title: { en: 'Specialized journal of philosophy of science', fa: 'فصلنامه تخصصی فلسفه علم' },
    body: {
      en: 'Establish a research platform for philosophy of science and its relationship to the needs of foundational industries and smaller industries in Iran and China, with proposed cooperation from the University of Tehran and Tehran University of Medical Sciences.',
      fa: 'ایجاد بستری برای پژوهش فلسفه علم و ارتباط آن با نیازهای صنایع مادر و خرد ایران و چین، با همکاری پیشنهادی دانشگاه تهران و دانشگاه علوم پزشکی تهران.',
    },
  },
  {
    num: 7,
    group: 'science',
    title: { en: 'Specialized courses in the basic sciences', fa: 'دوره‌های تخصصی علوم پایه' },
    body: {
      en: "Link basic-science education to industrial applications and prepare students for business and research opportunities connected with Iran and China, with university associations at Shahid Beheshti, Tehran, Tarbiat Modares, Islamic Azad and Allameh Tabataba'i universities.",
      fa: 'آموزش پیونددهنده علوم پایه و صنعت، برای ورود دانشجویان به فعالیت‌های کسب‌وکار و پژوهش مرتبط با ایران و چین؛ با همکاری انجمن‌های دانشگاه شهید بهشتی، دانشگاه تهران، تربیت مدرس، آزاد اسلامی و علامه طباطبائی.',
    },
  },
  {
    num: 8,
    group: 'science',
    title: { en: 'Joint museum of the history of medicine', fa: 'موزه مشترک تاریخ پزشکی ایران و چین' },
    body: {
      en: 'Explore a joint Iran-China medical history museum with scholars and members of the National Museum of Medical Sciences History and the University of Tehran, showcasing medical heritage and supporting scientific and cultural exchange.',
      fa: 'پیگیری ایده تأسیس موزه مشترک تاریخ پزشکی با بهره از همکاری استادان و اعضای موزه ملی تاریخ علوم پزشکی و دانشگاه تهران؛ معرفی میراث پزشکی و گسترش مبادلات علمی و فرهنگی.',
    },
  },
  {
    num: 9,
    group: 'science',
    title: { en: 'Industrial research and innovation network', fa: 'شبکه پژوهش و نوآوری صنعتی' },
    body: {
      en: 'Connect bilateral research and development teams with academic and think tank networks, emphasizing foundational industries, financial technology and artificial intelligence.',
      fa: 'ایجاد بستر ارتباط تیم‌های تحقیق و توسعه دو کشور و بدنه دانشگاهی و اندیشکده‌ای، با توجه ویژه به صنایع مادر، فناوری مالی و هوش مصنوعی.',
    },
  },
  {
    num: 10,
    group: 'science',
    title: { en: 'Iran-China Traders and Economic Stakeholders Club', fa: 'باشگاه تاجران و فعالان اقتصادی ایران و چین' },
    body: {
      en: 'Bring together private-sector and non-state economic actors to assess trade needs, identify cooperation opportunities, build professional networks and link business with knowledge and technology.',
      fa: 'گردهم‌آوردن فعالان غیردولتی و بخش خصوصی دو کشور برای نیازسنجی تجاری، شناسایی ظرفیت‌های همکاری، شبکه‌سازی و پیوند کسب‌وکار با دانش و فناوری.',
    },
  },
  {
    num: 11,
    group: 'media',
    title: { en: 'Training cultural bloggers and influencers', fa: 'تربیت بلاگر و اینفلوئنسر فرهنگی' },
    body: {
      en: 'Develop specialist training for content creators to strengthen cultural and social identity, establish a professional media talent pipeline, foster informed mutual understanding, and address inaccurate perceptions of Iran and China.',
      fa: 'دوره آموزشی تولیدکنندگان محتوا با هدف هویت‌بخشی فرهنگی و اجتماعی، ارتقای شناخت متقابل ایران و چین، اصلاح برداشت‌های نادقیق و پرورش نیروی حرفه‌ای در حوزه رسانه.',
    },
  },
  {
    num: 12,
    group: 'media',
    title: { en: 'Specialized Iran-China publications', fa: 'ویژه‌نامه‌های تخصصی ایران و چین' },
    body: {
      en: 'Produce thematic publications on practical areas of joint interest, with proposed participation from the China Studies Center of Islamic Azad University.',
      fa: 'تولید ویژه‌نامه‌های تخصصی و کاربردی پیرامون حوزه‌های مشترک دو کشور، با مشارکت پیشنهادی مرکز مطالعات چین دانشگاه آزاد اسلامی.',
    },
  },
  {
    num: 13,
    group: 'media',
    title: { en: 'Education, academic journals and China policy papers', fa: 'آموزش، فصلنامه و سیاست‌نامه چین' },
    body: {
      en: 'Develop specialized courses, journals, policy papers and an education and research hub to advance rigorous understanding of China in bilateral strategic affairs, with proposed cooperation from the Ministry of Foreign Affairs and IPIS.',
      fa: 'برگزاری دوره‌های خاص، تدوین فصلنامه و سیاست‌نامه و ایجاد بستری آموزشی و پژوهشی برای شناخت علمی چین در معادلات راهبردی دو کشور؛ با همکاری پیشنهادی وزارت امور خارجه و مرکز مطالعات سیاسی و بین‌المللی آن.',
    },
  },
  {
    num: 14,
    group: 'media',
    title: { en: "Joint women's cooperative", fa: 'تعاونی مشترک زنان' },
    body: {
      en: 'Explore a cooperative network of women entrepreneurs from the participating countries, with particular attention to women of Sistan and Baluchestan, market access for handicrafts and other products, and educational capacity-building.',
      fa: 'گفت‌وگو و زمینه‌سازی برای پیوند کارآفرینان زن کشورهای حاضر، مشارکت زنان سیستان و بلوچستان، توسعه بازار صنایع دستی و محصولات و ظرفیت‌سازی آموزشی.',
    },
  },
  {
    num: 15,
    group: 'media',
    title: { en: 'Joint Iran-China advisory group and cooperation platform', fa: 'اتاق مشترک و گروه مشاوران ایران و چین' },
    body: {
      en: "Build a network of scholars, cultural practitioners, industry representatives, traders and specialists to design and pursue joint initiatives, with roles tailored to participants' expertise and interests.",
      fa: 'ایجاد شبکه‌ای از اهل علم، فرهنگ، صنعت، بازرگانان و متخصصان برای طراحی و پیگیری پروژه‌های مشترک؛ پذیرش نقش‌آفرینی مهمانان در چارچوب تخصص و علاقه آنان.',
    },
  },
  {
    num: 16,
    group: 'media',
    title: { en: "Unveiling the Think Tank's new website", fa: 'رونمایی از سایت جدید اندیشکده' },
    body: {
      en: 'Introduce a new website designed to facilitate interaction among universities, industry and economic stakeholders. A dedicated section, the Iran-China Traders and Economic Stakeholders Club, will enable participants to register needs, present capabilities and pursue cooperation.',
      fa: 'معرفی سایت جدید با هدف برقراری تعامل مؤثرتر و پیوند دانشگاه، صنعت و تاجران. بخش اختصاصی «باشگاه تاجران و فعالان اقتصادی ایران و چین» برای ثبت نیازها، معرفی ظرفیت‌ها و پیگیری ارتباطات طراحی خواهد شد.',
    },
  },
];

export const CLOSING_SECTION = {
  kicker: { en: '07 | Closing remarks', fa: '۰۷ | سخن پایانی' },
  title: {
    en: 'The gathering concludes; cooperation begins',
    fa: 'پایان جشن، آغاز همکاری',
  },
  quote: {
    en: 'From new connections this evening to a shared future.',
    fa: 'از آشنایی امشب تا ساختن آینده‌ای مشترک',
  },
  p1: {
    en: 'The Iran-China Think Tank for Strategic Studies sincerely thanks you for joining this celebration. Through the gathering, participants from academia, culture, industry, commerce and diplomacy have an opportunity to exchange perspectives and explore practical collaboration.',
    fa: 'اندیشکده مطالعات راهبردی ایران و چین از همراهی ارزشمند شما در این آیین سپاسگزار است. این جشن فرصتی است تا صاحبان تجربه متفاوت، از دانشگاه و فرهنگ تا صنعت، اقتصاد و دیپلماسی، درباره مسائل و ظرفیت‌های مشترک گفت‌وگو کنند و برای همکاری‌های ملموس زمینه بسازند.',
  },
  p2: {
    en: 'We warmly invite you to visit the Think Tank following the event, meet its specialist teams, discuss short- and long-term initiatives, and join the Iran-China cooperation network in an area suited to your interests and expertise.',
    fa: 'از شما دعوت می‌کنیم پس از جشن نیز در اندیشکده حضور یابید؛ با تیم‌های تخصصی آشنا شوید، درباره طرح‌های کوتاه‌مدت و بلندمدت گفت‌وگو کنید و در حوزه متناسب با تخصص و علاقه خود به شبکه همکاری ایران و چین بپیوندید.',
  },
  cards: [
    {
      title: { en: 'Dialogue and advice', fa: 'گفت‌وگو و مشاوره' },
      body: {
        en: 'Contribute expertise and practical insights to specialized working groups.',
        fa: 'همراهی با گروه‌های تخصصی، ارائه دیدگاه و تجربه اجرایی.',
      },
    },
    {
      title: { en: 'Institutional cooperation', fa: 'همکاری نهادی' },
      body: {
        en: 'Strengthen connections among universities, industry, media and cultural institutions.',
        fa: 'توسعه ارتباط دانشگاه، صنعت، رسانه و نهادهای فرهنگی.',
      },
    },
    {
      title: { en: 'Economic and social participation', fa: 'مشارکت اقتصادی و اجتماعی' },
      body: {
        en: 'Engage in women-focused initiatives, private-sector trade and regional capacity-building.',
        fa: 'همراهی با طرح‌های زنان، تجارت خصوصی و ظرفیت‌سازی منطقه‌ای.',
      },
    },
    {
      title: { en: 'Practical follow-up', fa: 'پیگیری عملی' },
      body: {
        en: 'Define collaborative projects and pursue next steps through dialogue with the Think Tank.',
        fa: 'تعریف کار مشترک و پیشبرد گام‌های بعدی در گفت‌وگو با اندیشکده.',
      },
    },
  ],
  signoff: {
    en: 'With appreciation and respect,',
    fa: 'با سپاس و احترام،',
  },
};

export const CLUB_FORM_COPY = {
  kicker: {
    en: 'Trade cooperation and business matchmaking | Initial intake',
    fa: 'فرم شناسایی و تطبیق فرصت‌های همکاری تجاری | نسخه اولیه',
  },
  title: {
    en: 'Iran-China Traders and Economic Stakeholders Club',
    fa: 'باشگاه تاجران و فعالان اقتصادی ایران و چین',
  },
  subtitle: {
    en: 'Identifying needs and building sustainable trade partnerships.',
    fa: 'از شناخت نیازها تا همکاری‌های تجاری پایدار',
  },
  intro: {
    en: "This form will be referred to the Joint Iran-China Traders' Chamber to identify suitable partners and follow-up opportunities based on needs, capabilities and implementation criteria. A dedicated club section on the Think Tank's new website will also support ongoing registration and cooperation.",
    fa: 'این فرم به اتاق مشترک تاجران ایران و چین ارجاع می‌شود تا بر مبنای نیازها، ظرفیت‌ها و معیارهای اجرایی، شریک مناسب و مسیر پیگیری شناسایی شود. بخش اختصاصی باشگاه در سایت جدید اندیشکده نیز برای ثبت و تداوم همکاری طراحی خواهد شد.',
  },
  sec1: { en: '1  Applicant and business profile', fa: '۱  شناسه متقاضی و فعالیت اقتصادی' },
  repName: { en: "Representative's name and title / individual applicant", fa: 'نام و سمت نماینده / نام شخص حقیقی' },
  company: { en: 'Registered company or organization name', fa: 'نام رسمی شرکت یا مجموعه' },
  location: { en: 'Country, city and main market', fa: 'کشور و شهر / بازار اصلی' },
  sector: { en: 'Sector / website', fa: 'حوزه فعالیت / وب‌سایت' },
  contact: { en: 'Business telephone / email', fa: 'شماره تماس / رایانامه کاری' },
  sec2: { en: '2  Cross-border cooperation profile (select all that apply)', fa: '۲  نمایه همکاری فرامرزی (انتخاب چند مورد)' },
  coopOptions: [
    { id: 'exports', en: 'Exports to China', fa: 'صادرات به چین' },
    { id: 'imports', en: 'Imports from China', fa: 'واردات از چین' },
    { id: 'joint_prod', en: 'Joint production', fa: 'تولید مشترک' },
    { id: 'investment', en: 'Investment', fa: 'سرمایه‌گذاری' },
    { id: 'tech', en: 'Technology transfer / R&D', fa: 'انتقال فناوری و تحقیق' },
    { id: 'logistics', en: 'Services / logistics / distribution', fa: 'خدمات، حمل و توزیع' },
  ],
  priorBiz: { en: 'Prior business with China (none / yes, describe)', fa: 'سابقه فعالیت با چین (ندارد / دارد؛ شرح)' },
  targetMarket: { en: 'Target market / province in China or Iran', fa: 'بازار یا استان هدف در چین / ایران' },
  sec3: { en: '3  Trade needs and capabilities', fa: '۳  نیاز تجاری و ظرفیت قابل عرضه' },
  primaryNeed: {
    en: 'Primary need: product or service, technical specifications, target market, indicative volume and HS code if available.',
    fa: 'نیاز اصلی: کالا یا خدمت، مشخصات فنی، بازار هدف و حجم تقریبی (در صورت امکان کد HS)',
  },
  offering: {
    en: 'Offering: product, service, production, technology, licenses or distribution network; indicative capacity.',
    fa: 'ظرفیت قابل ارائه: کالا، خدمت، تولید، فناوری، مجوز یا شبکه توزیع؛ مقیاس تقریبی',
  },
  sec4: { en: '4  Partner criteria and implementation requirements', fa: '۴  معیار تطبیق شریک و الزامات اجرایی' },
  partnerSought: {
    en: 'Partner sought (manufacturer, distributor, investor, etc.)',
    fa: 'نوع شریک مطلوب (تولیدکننده، توزیع‌کننده، سرمایه‌گذار و...)',
  },
  timeline: {
    en: 'Target timeline / indicative value or volume (optional)',
    fa: 'زمان هدف / ارزش یا حجم تقریبی (اختیاری)',
  },
  constraints: {
    en: 'Constraints or support required: standards, licensing, logistics, lawful payment, market information, negotiations, etc.',
    fa: 'موانع و نیاز به حمایت: استاندارد/مجوز، حمل‌ونقل، پرداخت قانونی، اطلاعات بازار، مذاکره یا سایر موارد',
  },
  sec5: { en: '5  Specific request and follow-up', fa: '۵  درخواست مشخص از اتاق مشترک و پیگیری' },
  followUpOptions: [
    { id: 'intro', en: 'Qualified partner introduction', fa: 'معرفی شریک معتبر' },
    { id: 'info', en: 'Market information', fa: 'اطلاعات و شناخت بازار' },
    { id: 'b2b', en: 'Specialist or B2B meeting', fa: 'جلسه تخصصی یا B2B' },
  ],
  requestedAction: {
    en: 'Requested action / priority (urgent, short-term, long-term)',
    fa: 'اقدام مورد انتظار / اولویت پیگیری (فوری، کوتاه‌مدت، بلندمدت)',
  },
  consent: {
    en: "Information will be used by the Joint Iran-China Traders' Chamber solely for assessment, matchmaking and follow-up. Submitting this form does not guarantee a transaction. By submitting, I consent to this assessment.",
    fa: 'اطلاعات صرفاً برای نیازسنجی، ارزیابی و پیگیری در اتاق مشترک استفاده می‌شود؛ ثبت فرم تضمین معامله نیست. با تکمیل و تحویل، رضایت خود را برای این بررسی اعلام می‌کنم.',
  },
  submit: { en: 'Submit Intake Form', fa: 'ثبت فرم باشگاه تاجران' },
  submitting: { en: 'Sending…', fa: 'در حال ارسال…' },
  error: {
    en: 'Please provide your name and business telephone or email.',
    fa: 'لطفاً نام متقاضی و شماره تماس یا رایانامه کاری را وارد کنید.',
  },
  networkError: {
    en: 'Could not send your form right now. Please check your connection and try again.',
    fa: 'ارسال فرم در حال حاضر انجام نشد. لطفاً اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید.',
  },
  unconfiguredError: {
    en: 'Form submission is not connected yet. Set VITE_FORMSPREE_ENDPOINT to your Formspree URL and rebuild.',
    fa: 'نشانی Formspree هنوز تنظیم نشده است. متغیر VITE_FORMSPREE_ENDPOINT را تنظیم کرده و دوباره بیلد بگیرید.',
  },
  successTitle: {
    en: 'Your trade profile has been submitted.',
    fa: 'فرم شناسایی و نیاز تجاری شما ارسال شد.',
  },
  successBody: {
    en: "Thank you. Your submission has been sent for review and follow-up by the Joint Iran-China Traders' Chamber.",
    fa: 'سپاسگزاریم. اطلاعات شما برای بررسی و پیگیری به اتاق مشترک تاجران ایران و چین ارسال شد.',
  },
  newSubmission: { en: 'Submit another profile', fa: 'ثبت فرم جدید' },
};

export const UTILITY_COPY = {
  searchPlaceholder: {
    en: 'Search name, institution or role…',
    fa: 'جستجو در نام، نهاد یا سمت…',
  },
  guestDirectoryKicker: {
    en: '01 | Confirmed guest directory',
    fa: '۰۱ | فهرست مهمانان قطعی',
  },
  guestDirectoryTitle: {
    en: '111 confirmed guests & representatives',
    fa: 'فهرست ۱۱۱ مهمان و نماینده قطعی',
  },
  sponsorsKicker: {
    en: '01 | Guests and partners',
    fa: '۰۱ | مهمانان جشن',
  },
  sponsorsTitle: {
    en: 'Guests of the Yalda gathering',
    fa: 'مهمانان جشن',
  },
  sponsorsLead: {
    en: 'Diplomatic, academic, industrial, cultural and civil society participants bring complementary experience to cross-border cooperation among Iran, China and the wider region.',
    fa: 'حضور مدعوین از جامعه دیپلماتیک، دانشگاهی، صنعتی، فرهنگی و اجتماعی، زمینه‌ای برای پیوند همکاری‌های ایران و چین و کشورهای منطقه فراهم می‌کند.',
  },
  sponsorsSubheading: {
    en: 'Sponsors, strategic partners and invited institutions',
    fa: 'حامیان، شرکای راهبردی و نهادهای مدعو',
  },
  confirmedNote: {
    en: 'Guest attendance has been confirmed by the event organizers.',
    fa: 'حضور مهمانان جشن قطعی است.',
  },
  colNo: { en: 'No.', fa: 'ردیف' },
  colName: { en: 'Name / institution', fa: 'نام / نهاد' },
  colRole: { en: 'Role or affiliation', fa: 'حوزه فعالیت یا وابستگی' },
  colPurpose: { en: 'Purpose of invitation', fa: 'زمینه دعوت و مشارکت' },
  noResults: {
    en: 'No matching guests found.',
    fa: 'مهمانی با این جستجو یافت نشد.',
  },
  downloadPdf: {
    en: 'Download PDF Booklet',
    fa: 'دریافت نسخه PDF دفترچه',
  },
  saveContact: {
    en: 'Save Contact (.vcf)',
    fa: 'ذخیره مخاطب (.vcf)',
  },
  shareQr: {
    en: 'Share / QR',
    fa: 'اشتراک‌گذاری و QR',
  },
  copyLink: {
    en: 'Copy Link',
    fa: 'کپی لینک',
  },
  copied: {
    en: 'Copied',
    fa: 'کپی شد',
  },
  printView: {
    en: 'Print',
    fa: 'چاپ',
  },
};

export function toPersianDigits(val: number | string, lang: Language): string {
  const s = String(val);
  if (lang === 'en') return s;
  const map: Record<string, string> = {
    '0': '۰',
    '1': '۱',
    '2': '۲',
    '3': '۳',
    '4': '۴',
    '5': '۵',
    '6': '۶',
    '7': '۷',
    '8': '۸',
    '9': '۹',
  };
  return s.replace(/[0-9]/g, (d) => map[d] ?? d);
}

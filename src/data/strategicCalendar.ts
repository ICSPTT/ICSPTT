export type CalendarLang = 'en' | 'fa';
export type BiStr = Record<CalendarLang, string>;
export type QuarterId = 'q1' | 'q2' | 'q3' | 'q4';
export type MilestoneStatus = 'documented' | 'announced' | 'tbc' | 'proposed';

const ASSET_BASE = import.meta.env.BASE_URL;

export const CALENDAR_ASSETS = {
  logo: `${ASSET_BASE}assets/images/ictt_logo.png`,
  pdf: `${ASSET_BASE}assets/aistudio/Iran-China-2027-Strategic-Calendar-Yalda-Press-Edition_fbaebe98.pdf`,
};

export const CALENDAR_META = {
  orgName: {
    en: 'Iran–China Think Tank for Strategic Studies',
    fa: 'اندیشکده مطالعات راهبردی ایران و چین',
  } as BiStr,
  orgShort: {
    en: 'Iran–China Think Tank',
    fa: 'اندیشکده ایران و چین',
  } as BiStr,
  year: { en: '2027', fa: '۲۰۲۷' } as BiStr,
  editionLine: {
    en: '2027 Calendar · Yalda 1405 Press Edition',
    fa: 'تقویم ۲۰۲۷؛ ویژهٔ جشن یلدا ۱۴۰۵',
  } as BiStr,
  title: {
    en: 'Iran–China Joint Strategic Calendar',
    fa: 'تقویم مشترک راهبردی ایران و چین',
  } as BiStr,
  subtitle: {
    en: 'Culture · Economy · Trade · Finance · Banking',
    fa: 'فرهنگ، اقتصاد، تجارت، امور مالی و بانکی',
  } as BiStr,
  stats: [
    {
      value: { en: '24', fa: '۲۴' } as BiStr,
      label: { en: 'Milestones', fa: 'نقطهٔ عطف' } as BiStr,
    },
    {
      value: { en: '12', fa: '۱۲' } as BiStr,
      label: { en: 'Months', fa: 'ماه' } as BiStr,
    },
    {
      value: { en: '4', fa: '۴' } as BiStr,
      label: { en: 'Quarters', fa: 'فصل' } as BiStr,
    },
  ],
  intro: {
    en: 'A planning framework combining documented observances, announced trade exhibitions, and proposed research or cooperation activities. Numeric deliverables are targets, not confirmed commitments. Dates are given in Gregorian and Solar Hijri calendars.',
    fa: 'چارچوب برنامه‌ریزی سالانه، شامل مناسبت‌های مستند، موعدهای اعلام‌شدهٔ نمایشگاه‌ها و برنامه‌های پیشنهادی پژوهشی یا همکاری. اهداف کمی به معنای تعهد قطعی نیستند. تاریخ‌های میلادی و معادل هجری شمسی به تفکیک درج شده‌اند.',
  } as BiStr,
  revisionLabel: {
    en: 'Editorial revision · 26 December 2026',
    fa: 'بازبینی ویراستاری: ۵ دی ۱۴۰۵',
  } as BiStr,
  downloadPdf: {
    en: 'Download Calendar PDF',
    fa: 'دریافت PDF تقویم',
  } as BiStr,
  backToBrochure: {
    en: 'Think Tank Home',
    fa: 'صفحه اصلی اندیشکده',
  } as BiStr,
  eventLink: {
    en: 'Yalda 2026 Event',
    fa: 'جشن یلدا ۱۴۰۵',
  } as BiStr,
  printLabel: { en: 'Print', fa: 'چاپ' } as BiStr,
  shareLabel: { en: 'Share', fa: 'اشتراک' } as BiStr,
  shareTitle: {
    en: 'Share 2027 Strategic Calendar',
    fa: 'اشتراک‌گذاری تقویم راهبردی ۲۰۲۷',
  } as BiStr,
  shareHint: {
    en: 'Scan this code to open the Iran–China 2027 Joint Strategic Calendar on another device.',
    fa: 'برای باز کردن تقویم مشترک راهبردی ایران و چین (۲۰۲۷) روی دستگاه دیگر، این کد را اسکن کنید.',
  } as BiStr,
  searchPlaceholder: {
    en: 'Search milestones, dates, or outputs…',
    fa: 'جستجو در رویدادها، تاریخ‌ها یا دستاوردها…',
  } as BiStr,
  clearSearch: { en: 'Clear search', fa: 'پاک کردن جستجو' } as BiStr,
  allQuarters: { en: 'All Quarters (24)', fa: 'همه فصل‌ها (۲۴)' } as BiStr,
  allStatuses: { en: 'All Statuses', fa: 'همه وضعیت‌ها' } as BiStr,
  colNo: { en: 'No.', fa: 'ردیف' } as BiStr,
  colDateStatus: { en: 'Date & Status', fa: 'تاریخ و وضعیت' } as BiStr,
  colMilestone: { en: 'Milestone & Proposed Output', fa: 'رویداد و دستاورد پیشنهادی' } as BiStr,
  jalaliLabel: { en: 'Solar Hijri', fa: 'هجری شمسی' } as BiStr,
  gregorianLabel: { en: 'Gregorian', fa: 'میلادی' } as BiStr,
  noResults: {
    en: 'No milestones match your current filter.',
    fa: 'رویدادی با فیلتر فعلی یافت نشد.',
  } as BiStr,
  openMenu: { en: 'Open menu', fa: 'باز کردن منو' } as BiStr,
  closeMenu: { en: 'Close menu', fa: 'بستن منو' } as BiStr,
  sourcesTitle: {
    en: 'Sources & Implementation Notes',
    fa: 'مآخذ و ملاحظات اجرایی',
  } as BiStr,
  sourcesCutoff: {
    en: 'Verification cut-off: 26 December 2026',
    fa: 'تاریخ بازبینی: ۵ دی ۱۴۰۵',
  } as BiStr,
  sourcesDisclaimer: {
    en: 'Verified observances and announced exhibition schedules do not confirm Think Tank participation. Proposed activities and numeric targets require partner consent, resource allocation, and final approval. Autumn Canton Fair dates remain unverified.',
    fa: 'مستندبودن یک مناسبت یا اعلام موعد نمایشگاه، به معنای تأیید مشارکت اندیشکده نیست. برنامه‌ها و اهداف کمی پیشنهادی منوط به موافقت شرکا، تأمین منابع و تصویب نهایی‌اند. موعد پاییزهٔ کانتون هنوز احراز نشده است.',
  } as BiStr,
  operationalNotesLabel: {
    en: 'Operational notes',
    fa: 'ملاحظات عملیاتی',
  } as BiStr,
  operationalNotes: {
    en: 'China: New Year holiday 1–3 January; adjusted working days 31 Jan, 14 Feb, 8 May, 26 Sep, and 9 Oct. Canton Fair phases are discontinuous. Reports drafted before quarter-end are preliminary.',
    fa: 'تعطیلی سال نو میلادی چین ۱ تا ۳ ژانویه؛ روزهای کاری جبرانی: ۳۱ ژانویه، ۱۴ فوریه، ۸ مه، ۲۶ سپتامبر و ۹ اکتبر. مراحل کانتون گسسته‌اند. گزارش‌های پیش از پایان فصل مقدماتی‌اند.',
  } as BiStr,
  sourceLinkLabel: { en: 'Source', fa: 'منبع' } as BiStr,
  footerLine: {
    en: 'Yalda 1405 · 2027 Strategic Calendar',
    fa: 'تقویم راهبردی ۲۰۲۷؛ یلدا ۱۴۰۵',
  } as BiStr,
};

export const STATUS_META: Record<
  MilestoneStatus,
  { label: BiStr; bgClass: string; textClass: string; dotClass: string }
> = {
  documented: {
    label: { en: 'Documented date', fa: 'تاریخ مستند' },
    bgClass: 'bg-[#E3EFE8]',
    textClass: 'text-[#1F4A37]',
    dotClass: 'bg-[#1F4A37]',
  },
  announced: {
    label: { en: 'Announced date', fa: 'موعد اعلام‌شده' },
    bgClass: 'bg-[#F3E9D4]',
    textClass: 'text-[#7A5416]',
    dotClass: 'bg-[#A67827]',
  },
  tbc: {
    label: { en: 'To be confirmed', fa: 'نیازمند تأیید' },
    bgClass: 'bg-[#F1E8DF]',
    textClass: 'text-[#6B4A2B]',
    dotClass: 'bg-[#946B43]',
  },
  proposed: {
    label: { en: 'Proposed', fa: 'پیشنهادی' },
    bgClass: 'bg-[#F3E1E4]',
    textClass: 'text-[#7B1C24]',
    dotClass: 'bg-[#7B1C24]',
  },
};

export interface CalendarQuarter {
  id: QuarterId;
  code: BiStr;
  heading: BiStr;
  shortLabel: BiStr;
  range: BiStr;
  subtitle: BiStr;
}

export const CALENDAR_QUARTERS: CalendarQuarter[] = [
  {
    id: 'q1',
    code: { en: 'Q1', fa: 'سهماههٔ ۱' },
    heading: { en: 'Q1 | Jan–Mar 2027', fa: 'سه‌ماههٔ نخست ۲۰۲۷' },
    shortLabel: { en: 'Q1', fa: 'سه‌ماهه ۱' },
    range: { en: 'Jan–Mar 2027', fa: 'ژانویه تا مارس ۲۰۲۷' },
    subtitle: {
      en: 'Chronological roadmap · Dates and planned deliverables',
      fa: 'ژانویه تا مارس؛ تاریخ، وضعیت و دستاورد پیشنهادی',
    },
  },
  {
    id: 'q2',
    code: { en: 'Q2', fa: 'سه‌ماههٔ ۲' },
    heading: { en: 'Q2 | Apr–Jun 2027', fa: 'سه‌ماههٔ دوم ۲۰۲۷' },
    shortLabel: { en: 'Q2', fa: 'سه‌ماهه ۲' },
    range: { en: 'Apr–Jun 2027', fa: 'آوریل تا ژوئن ۲۰۲۷' },
    subtitle: {
      en: 'Chronological roadmap · Dates and planned deliverables',
      fa: 'آوریل تا ژوئن؛ تاریخ، وضعیت و دستاورد پیشنهادی',
    },
  },
  {
    id: 'q3',
    code: { en: 'Q3', fa: 'سه‌ماههٔ ۳' },
    heading: { en: 'Q3 | Jul–Sep 2027', fa: 'سه‌ماههٔ سوم ۲۰۲۷' },
    shortLabel: { en: 'Q3', fa: 'سه‌ماهه ۳' },
    range: { en: 'Jul–Sep 2027', fa: 'ژوئیه تا سپتامبر ۲۰۲۷' },
    subtitle: {
      en: 'Chronological roadmap · Dates and planned deliverables',
      fa: 'ژوئیه تا سپتامبر؛ تاریخ، وضعیت و دستاورد پیشنهادی',
    },
  },
  {
    id: 'q4',
    code: { en: 'Q4', fa: 'سه‌ماههٔ ۴' },
    heading: { en: 'Q4 | Oct–Dec 2027', fa: 'سه‌ماههٔ چهارم ۲۰۲۷' },
    shortLabel: { en: 'Q4', fa: 'سه‌ماهه ۴' },
    range: { en: 'Oct–Dec 2027', fa: 'اکتبر تا دسامبر ۲۰۲۷' },
    subtitle: {
      en: 'Chronological roadmap · Dates and planned deliverables',
      fa: 'اکتبر تا دسامبر؛ تاریخ، وضعیت و دستاورد پیشنهادی',
    },
  },
];

export interface CalendarMilestone {
  no: number;
  quarter: QuarterId;
  status: MilestoneStatus;
  jalali: string;
  gregorian: string;
  title: BiStr;
  output: BiStr;
  refs?: number[];
}

export const CALENDAR_MILESTONES: CalendarMilestone[] = [
  // ── Q1 | JAN–MAR 2027 ──
  {
    no: 1,
    quarter: 'q1',
    status: 'proposed',
    jalali: '1405/10/17',
    gregorian: '2027-01-07',
    title: {
      en: 'Iran–China financial and banking monitoring',
      fa: 'پایش مالی و بانکی ایران و چین',
    },
    output: {
      en: 'Establish a baseline dashboard and compile 20 institutional profiles.',
      fa: 'راه‌اندازی داشبورد پایه و تدوین ۲۰ پروندهٔ نهادی.',
    },
  },
  {
    no: 2,
    quarter: 'q1',
    status: 'proposed',
    jalali: '1405/11/06',
    gregorian: '2027-01-26',
    title: {
      en: 'Expert roundtable on credit decision-making in China',
      fa: 'نشست تخصصی دربارهٔ ساختار تصمیم‌گیری اعتباری در چین',
    },
    output: {
      en: 'Policy brief; target participation of 8 specialists.',
      fa: 'یادداشت سیاستی؛ مشارکت هدف‌گذاری‌شدهٔ ۸ متخصص.',
    },
  },
  {
    no: 3,
    quarter: 'q1',
    status: 'documented',
    jalali: '1405/11/16 – 1405/11/24',
    gregorian: '2027-02-05 – 2027-02-13',
    title: {
      en: "China's Spring Festival holiday (Lunar New Year)",
      fa: 'تعطیلات جشن بهار چین (سال نو قمری)',
    },
    output: {
      en: 'Lunar New Year’s Day: 6 February. Publish a cultural package and operational notice 30 days before the holiday begins.',
      fa: 'روز نخست سال نو قمری: ۶ فوریه. انتشار بستهٔ فرهنگی و اطلاعیهٔ عملیاتی ۳۰ روز پیش از آغاز تعطیلات.',
    },
    refs: [1],
  },
  {
    no: 4,
    quarter: 'q1',
    status: 'proposed',
    jalali: '1405/12/05',
    gregorian: '2027-02-24',
    title: {
      en: "Cultural dialogue on Nowruz and China's Spring Festival",
      fa: 'گفت‌وگوی فرهنگی دربارهٔ نوروز و جشن بهار چین',
    },
    output: {
      en: 'Draft a cultural exchange programme and expert roster; establish 10 targeted contacts.',
      fa: 'تدوین برنامهٔ پیشنهادی تبادل فرهنگی و فهرست متخصصان؛ برقراری ۱۰ ارتباط هدفمند.',
    },
  },
  {
    no: 5,
    quarter: 'q1',
    status: 'documented',
    jalali: '1406/01/01',
    gregorian: '2027-03-21',
    title: {
      en: 'Nowruz 1406 and International Day of Nowruz',
      fa: 'نوروز ۱۴۰۶ و روز جهانی نوروز',
    },
    output: {
      en: 'Prepare a bilingual special issue and plan two dialogues; the observance date does not confirm the programme.',
      fa: 'تدوین ویژهٔ‌نامهٔ دوزبانه و برنامه‌ریزی دو گفت‌وگو؛ تاریخ مناسبت، نه تأیید برگزاری برنامه.',
    },
    refs: [2, 3],
  },
  {
    no: 6,
    quarter: 'q1',
    status: 'proposed',
    jalali: '1406/01/10',
    gregorian: '2027-03-30',
    title: {
      en: 'Preliminary first-quarter trade and financing assessment',
      fa: 'ارزیابی مقدماتی تجارت و تأمین مالی در سه‌ماههٔ نخست',
    },
    output: {
      en: 'Eight-page report and risk chart; data update after quarter-end.',
      fa: 'گزارش ۸ صفحه‌ای و نمودار ریسک؛ تکمیل داده‌ها پس از پایان فصل.',
    },
  },

  // ── Q2 | APR–JUN 2027 ──
  {
    no: 7,
    quarter: 'q2',
    status: 'documented',
    jalali: '1406/01/14 – 1406/01/16',
    gregorian: '2027-04-03 – 2027-04-05',
    title: {
      en: 'Qingming Festival holiday (Tomb-Sweeping Day)',
      fa: 'تعطیلات چینگ‌مینگ (روز یادبود درگذشتگان)',
    },
    output: {
      en: 'Issue notice of possible institutional response delays 14 days before the holiday begins.',
      fa: 'اطلاعیهٔ تأخیر احتمالی پاسخ نهادها؛ ۱۴ روز پیش از تعطیلات.',
    },
    refs: [1],
  },
  {
    no: 8,
    quarter: 'q2',
    status: 'announced',
    jalali: '1406/01/26 – 1406/02/15',
    gregorian: '2027-04-15 – 2027-05-05',
    title: {
      en: 'Monitoring the 141st China Import and Export Fair (Canton Fair)',
      fa: 'رصد نمایشگاه واردات و صادرات چین (کانتون ۱۴۱)',
    },
    output: {
      en: 'Three phases: 15–19 Apr, 23–27 Apr, and 1–5 May. Opportunities brief and 10 verified business leads.',
      fa: 'سه مرحله: ۱۵ تا ۱۹ و ۲۳ تا ۲۷ آوریل؛ ۱ تا ۵ مه. یادداشت فرصت‌ها و شناسایی ۱۰ سرنخ تجاری راستی‌آزمایی‌شده.',
    },
    refs: [4, 5],
  },
  {
    no: 9,
    quarter: 'q2',
    status: 'documented',
    jalali: '1406/02/11 – 1406/02/15',
    gregorian: '2027-05-01 – 2027-05-05',
    title: {
      en: 'Labour Day holiday in China',
      fa: 'تعطیلات روز کارگر در چین',
    },
    output: {
      en: 'Communication schedule and one operational notice; note the Canton Fair overlap.',
      fa: 'تنظیم تقویم ارتباطات و یک اطلاعیهٔ عملیاتی؛ توجه به هم‌زمانی با نمایشگاه کانتون.',
    },
    refs: [1],
  },
  {
    no: 10,
    quarter: 'q2',
    status: 'proposed',
    jalali: '1406/02/29',
    gregorian: '2027-05-19',
    title: {
      en: 'Verification of Iran–China fintech and payment infrastructure',
      fa: 'راستی‌آزمایی زیرساخت‌های فناوری مالی و پرداخت ایران و چین',
    },
    output: {
      en: 'Regulatory risk and compliance matrix; 5 interviews; lawful mechanisms only.',
      fa: 'ماتریس ریسک‌های مقرراتی و الزامات انطباق؛ ۵ مصاحبه؛ فقط سازوکارهای قانونی.',
    },
  },
  {
    no: 11,
    quarter: 'q2',
    status: 'documented',
    jalali: '1406/03/19',
    gregorian: '2027-06-09',
    title: {
      en: 'Dragon Boat Festival (Duanwu)',
      fa: 'جشن قایق اژدها (دوان‌وو)',
    },
    output: {
      en: 'One cultural heritage article and one planned online event.',
      fa: 'یک مقاله دربارهٔ میراث فرهنگی و یک رویداد آنلاین پیشنهادی.',
    },
    refs: [1],
  },
  {
    no: 12,
    quarter: 'q2',
    status: 'proposed',
    jalali: '1406/04/02',
    gregorian: '2027-06-23',
    title: {
      en: 'Credit risk and financial compliance workshop',
      fa: 'کارگاه ریسک اعتباری و انطباق مالی',
    },
    output: {
      en: 'Financial compliance guide with 10 actionable questions.',
      fa: 'تدوین راهنمای انطباق مالی شامل ۱۰ پرسش کاربردی.',
    },
  },

  // ── Q3 | JUL–SEP 2027 ──
  {
    no: 13,
    quarter: 'q3',
    status: 'proposed',
    jalali: '1406/04/16',
    gregorian: '2027-07-07',
    title: {
      en: 'BRICS and development finance scenario workshop',
      fa: 'کارگاه سناریونویسی بریکس و تأمین مالی توسعه',
    },
    output: {
      en: 'Develop 3 scenarios and 6 early-warning indicators; this is not a BRICS summit date.',
      fa: '۳ سناریو و ۶ شاخص هشدار زودهنگام؛ این تاریخ موعد اجلاس بریکس نیست.',
    },
  },
  {
    no: 14,
    quarter: 'q3',
    status: 'proposed',
    jalali: '1406/05/05',
    gregorian: '2027-07-27',
    title: {
      en: 'Midyear assessment and supply-chain opportunities',
      fa: 'ارزیابی نیمهٔ نخست سال و فرصت‌های زنجیرهٔ تأمین',
    },
    output: {
      en: 'First-half report and opportunity map; 5 policy recommendations.',
      fa: 'گزارش نیمهٔ نخست سال و نقشهٔ فرصت‌ها؛ ۵ توصیهٔ سیاستی.',
    },
  },
  {
    no: 15,
    quarter: 'q3',
    status: 'documented',
    jalali: '1406/05/25',
    gregorian: '2027-08-16',
    title: {
      en: '56th anniversary of the establishment of Iran–China diplomatic relations',
      fa: 'پنجاه‌وششمین سالگرد برقراری روابط دیپلماتیک ایران و چین',
    },
    output: {
      en: 'Relations established on 16 August 1971. Prepare the five-chapter State of the Relationship 2027 report.',
      fa: 'برقراری روابط: ۱۶ اوت ۱۹۷۱. تدوین گزارش وضعیت روابط ایران و چین در سال ۲۰۲۷، در ۵ فصل.',
    },
    refs: [6],
  },
  {
    no: 16,
    quarter: 'q3',
    status: 'proposed',
    jalali: '1406/06/09',
    gregorian: '2027-08-31',
    title: {
      en: 'Review of the strategic stakeholder map',
      fa: 'بازنگری نقشهٔ ذی‌نفعان راهبردی',
    },
    output: {
      en: 'Map influence, interest, access, and risk; update records for 30 institutions.',
      fa: 'ترسیم نقشهٔ نفوذ، منافع، دسترسی و ریسک؛ به‌روزرسانی داده‌های ۳۰ نهاد.',
    },
  },
  {
    no: 17,
    quarter: 'q3',
    status: 'documented',
    jalali: '1406/06/24',
    gregorian: '2027-09-15',
    title: {
      en: "China's Mid-Autumn Festival (Moon Festival)",
      fa: 'جشن نیمهٔ پاییز چین (جشن ماه)',
    },
    output: {
      en: 'Iran–China arts dialogue; plan one virtual meeting and two content outputs.',
      fa: 'گفت‌وگوی هنری ایران و چین؛ یک نشست مجازی پیشنهادی و دو محصول محتوایی.',
    },
    refs: [1],
  },
  {
    no: 18,
    quarter: 'q3',
    status: 'proposed',
    jalali: '1406/07/06',
    gregorian: '2027-09-28',
    title: {
      en: 'Preliminary monitoring of trade, logistics, and foreign-exchange risks',
      fa: 'پایش مقدماتی ریسک‌های تجاری، لجستیکی و ارزی',
    },
    output: {
      en: 'Prepare a quarterly risk-monitoring dashboard with 10 indicators; update after quarter-end.',
      fa: 'تدوین داشبورد پایش فصلی ریسک با ۱۰ شاخص؛ به‌روزرسانی پس از پایان سه‌ماهه.',
    },
  },

  // ── Q4 | OCT–DEC 2027 ──
  {
    no: 19,
    quarter: 'q4',
    status: 'documented',
    jalali: '1406/07/09 – 1406/07/15',
    gregorian: '2027-10-01 – 2027-10-07',
    title: {
      en: "National Day holiday of the People's Republic of China",
      fa: 'تعطیلات روز ملی جمهوری خلق چین',
    },
    output: {
      en: 'Issue an operational scheduling notice 45 days before the holiday begins.',
      fa: 'اطلاعیهٔ زمان‌بندی همکاری‌ها؛ ۴۵ روز پیش از تعطیلات.',
    },
    refs: [1],
  },
  {
    no: 20,
    quarter: 'q4',
    status: 'tbc',
    jalali: '1406/07/23',
    gregorian: '2027-10-15',
    title: {
      en: 'Proposed start of autumn Canton Fair monitoring',
      fa: 'موعد پیشنهادی آغاز رصد نمایشگاه پاییزهٔ کانتون',
    },
    output: {
      en: 'Market brief and prospective partner list; 10 meetings subject to official dates and partner consent.',
      fa: 'یادداشت بازار و فهرست شرکای بالقوه؛ ۱۰ دیدار مشروط به تأیید موعد و موافقت طرف‌ها.',
    },
  },
  {
    no: 21,
    quarter: 'q4',
    status: 'announced',
    jalali: '1406/08/14 – 1406/08/19',
    gregorian: '2027-11-05 – 2027-11-10',
    title: {
      en: 'Monitoring the 10th China International Import Expo (CIIE)',
      fa: 'رصد دهمین نمایشگاه بین‌المللی واردات چین',
    },
    output: {
      en: 'Shanghai: atlas of import opportunities and Iranian capabilities; 10 validated opportunities.',
      fa: 'شانگهای؛ اطلس فرصت‌های واردات و ظرفیت‌های ایران؛ ۱۰ فرصت راستی‌آزمایی‌شده.',
    },
    refs: [7],
  },
  {
    no: 22,
    quarter: 'q4',
    status: 'proposed',
    jalali: '1406/09/03',
    gregorian: '2027-11-24',
    title: {
      en: 'Follow-up on BRICS opportunities and institutional cooperation',
      fa: 'پیگیری فرصت‌های بریکس و همکاری نهادی',
    },
    output: {
      en: 'Prepare a follow-up brief and document 5 institutional follow-ups.',
      fa: 'تدوین یادداشت پیگیری و مستندسازی ۵ پیگیری نهادی.',
    },
  },
  {
    no: 23,
    quarter: 'q4',
    status: 'proposed',
    jalali: '1406/09/17',
    gregorian: '2027-12-08',
    title: {
      en: 'Annual compliance and risk management review',
      fa: 'بازبینی سالانهٔ انطباق و مدیریت ریسک',
    },
    output: {
      en: 'Prepare a risk register and 2028 recommendations; identify 8 proposed actions.',
      fa: 'تدوین دفتر ثبت ریسک و توصیه‌های سال ۲۰۲۸؛ ارائهٔ ۸ اقدام پیشنهادی.',
    },
  },
  {
    no: 24,
    quarter: 'q4',
    status: 'proposed',
    jalali: '1406/10/01',
    gregorian: '2027-12-22',
    title: {
      en: 'Iran–China Strategic Outlook 2028',
      fa: 'چشم‌انداز راهبردی روابط ایران و چین در سال ۲۰۲۸',
    },
    output: {
      en: 'Prepare an annual report and a proposed 2028 roadmap.',
      fa: 'تدوین گزارش سالانه و نقشهٔ راه پیشنهادی سال ۲۰۲۸.',
    },
  },
];

export interface CalendarSource {
  id: number;
  label: BiStr;
  domain: string;
  url: string;
}

export const CALENDAR_SOURCES: CalendarSource[] = [
  {
    id: 1,
    label: {
      en: 'China State Council General Office, 2027 public holiday notice, 5 Nov 2026',
      fa: 'تعطیلات رسمی چین؛ ابلاغیهٔ دفتر شورای دولتی، ۵ نوامبر ۲۰۲۶',
    },
    domain: 'www.forestry.gov.cn',
    url: 'https://www.forestry.gov.cn',
  },
  {
    id: 2,
    label: {
      en: 'Official Iranian calendar 1406, Calendar Center document (secondary host)',
      fa: 'تقویم رسمی ۱۴۰۶، نسخهٔ منتشرشدهٔ سند مرکز تقویم مؤسسهٔ ژئوفیزیک دانشگاه تهران (میزبان ثانویه)',
    },
    domain: 'kargozin.com',
    url: 'https://kargozin.com',
  },
  {
    id: 3,
    label: {
      en: 'United Nations, International Nowruz Day (resolution 64/253)',
      fa: 'سازمان ملل متحد؛ روز جهانی نوروز (قطعنامهٔ ۶۴/۲۵۳)',
    },
    domain: 'www.un.org',
    url: 'https://www.un.org',
  },
  {
    id: 4,
    label: {
      en: 'Guangzhou Municipal Commerce Bureau, 141st Canton Fair schedule, 10 Nov 2026',
      fa: 'ادارهٔ بازرگانی گوانگ‌ژو؛ اعلام برنامهٔ دورهٔ ۱۴۱ کانتون، ۱۰ نوامبر ۲۰۲۶',
    },
    domain: 'sw.gz.gov.cn',
    url: 'https://sw.gz.gov.cn',
  },
  {
    id: 5,
    label: {
      en: 'Official Canton Fair International Pavilion schedule, 141st session',
      fa: 'وبگاه رسمی کانتون؛ برنامهٔ بخش بین‌المللی دورهٔ ۱۴۱',
    },
    domain: 'cief.cantonfair.org.cn',
    url: 'https://cief.cantonfair.org.cn',
  },
  {
    id: 6,
    label: {
      en: 'PRC Ministry of Foreign Affairs, China–Iran relations',
      fa: 'وزارت امور خارجهٔ چین؛ تاریخ برقراری روابط دیپلماتیک ایران و چین',
    },
    domain: 'www.mfa.gov.cn',
    url: 'https://www.mfa.gov.cn',
  },
  {
    id: 7,
    label: {
      en: 'Official CIIE website, 10th edition announcement',
      fa: 'وبگاه رسمی نمایشگاه بین‌المللی واردات چین؛ اعلام دورهٔ دهم',
    },
    domain: 'www.ciie.org',
    url: 'https://www.ciie.org',
  },
];

export function formatCalendarDigits(
  value: string | number,
  lang: CalendarLang
): string {
  const str = String(value);
  if (lang !== 'fa') return str;
  const faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (d) => faDigits[Number(d)]);
}

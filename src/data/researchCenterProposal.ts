export type ProposalLang = 'fa' | 'en';

export type BiText = Record<ProposalLang, string>;

const ASSET_BASE = import.meta.env.BASE_URL;

export const PROPOSAL_META = {
  logoPath: `${ASSET_BASE}assets/images/ictt_logo.png`,
  pdfPath: `${ASSET_BASE}assets/aistudio/phy_proposal_full_df7564b1.pdf`,
  domain: 'www.iranchinathinktank.com',
  url: 'https://www.iranchinathinktank.com',
  orgName: {
    fa: 'اندیشکده ایران چین',
    en: 'Iran–China Think Tank for Strategic Studies',
  } as BiText,
  orgShort: {
    fa: 'اندیشکده ایران چین',
    en: 'Iran–China Think Tank',
  } as BiText,
  docType: {
    fa: 'پروپازال رسمی',
    en: 'Official Proposal',
  } as BiText,
  title: {
    fa: 'پروپازال تشکیل مرکز پژوهش‌های مشترک ایران–چین',
    en: 'Proposal for Establishing the Iran–China Joint Research Center',
  } as BiText,
  tracksLine: {
    fa: 'محورها: فیزیک، ریاضی و علوم شناختی',
    en: 'Core Tracks: Physics, Mathematics, and Cognitive Sciences',
  } as BiText,
  dateLine: {
    fa: '۲۹ آذر ۱۴۰۵',
    en: 'December 20, 2026  |  29 Azar 1405',
  } as BiText,
  abstractHeading: {
    fa: 'چکیده',
    en: 'Abstract',
  } as BiText,
  abstractBody: {
    fa: 'این سند طرح تأسیس یک مرکز پژوهشی مشترک میان مؤسسات علمی ایران و چین را در سه محور فیزیک، ریاضی و علوم شناختی ارائه می‌کند. مرکز پیشنهادی با هدف ایجاد بستری نهادی و پایدار برای پژوهش مشترک، تربیت پژوهشگر و تبادل دانش طراحی شده است. در ادامه ضرورت، نیاز راهبردی، ظرفیت هم‌افزایی علمی، اهداف، ساختار سازمانی، برنامه‌ی زمانی، بودجه و شاخص‌های ارزیابی تشریح می‌شود.',
    en: 'This document presents a proposal to establish a joint research center between Iranian and Chinese scientific institutions across three core tracks: physics, mathematics, and cognitive sciences. The proposed center is designed to build a durable institutional platform for collaborative research, researcher training, and knowledge exchange. The sections below outline the rationale, strategic imperative, scientific synergy potential, objectives, organizational structure, timeline, budget, and evaluation indicators.',
  } as BiText,
  downloadPdf: {
    fa: 'دانلود پروپازال کامل (PDF)',
    en: 'Download Proposal (PDF)',
  } as BiText,
  copyLink: {
    fa: 'کپی لینک',
    en: 'Copy Link',
  } as BiText,
  copied: {
    fa: 'کپی شد',
    en: 'Copied',
  } as BiText,
  shareQr: {
    fa: 'اشتراک و QR',
    en: 'Share QR',
  } as BiText,
  shareTitle: {
    fa: 'اشتراک‌گذاری پروپازال',
    en: 'Share Proposal',
  } as BiText,
  shareHint: {
    fa: 'برای باز کردن نسخه دوزبانه این پروپازال روی گوشی دیگر، این کد را اسکن کنید.',
    en: 'Scan this code to open the bilingual proposal page on another phone.',
  } as BiText,
  printView: {
    fa: 'چاپ',
    en: 'Print',
  } as BiText,
  openMenu: {
    fa: 'باز کردن منو',
    en: 'Open menu',
  } as BiText,
  closeMenu: {
    fa: 'بستن منو',
    en: 'Close menu',
  } as BiText,
};

export const PROPOSAL_NAV = [
  { href: '#rationale', label: { fa: 'ضرورت', en: 'Rationale' } },
  { href: '#synergy', label: { fa: 'هم‌افزایی علمی', en: 'Synergy' } },
  { href: '#objectives', label: { fa: 'اهداف', en: 'Objectives' } },
  { href: '#structure', label: { fa: 'ساختار', en: 'Structure' } },
  { href: '#timeline', label: { fa: 'برنامه زمانی', en: 'Timeline' } },
];

export const PROPOSAL_TOC = {
  heading: { fa: 'فهرست مطالب', en: 'Table of Contents' } as BiText,
  items: [
    { num: '۱', numEn: '1', href: '#rationale', label: { fa: 'ضرورت', en: 'Rationale' } },
    { num: '۲', numEn: '2', href: '#strategic', label: { fa: 'نیاز راهبردی', en: 'Strategic Imperative' } },
    {
      num: '۳',
      numEn: '3',
      href: '#synergy',
      label: { fa: 'توان هم‌افزایی علمی', en: 'Scientific Synergy Potential' },
      sub: [
        { num: '۳.۱', numEn: '3.1', href: '#track-physics', label: { fa: 'فیزیک', en: 'Physics' } },
        { num: '۳.۲', numEn: '3.2', href: '#track-math', label: { fa: 'ریاضی', en: 'Mathematics' } },
        { num: '۳.۳', numEn: '3.3', href: '#track-cogsci', label: { fa: 'علوم شناختی', en: 'Cognitive Sciences' } },
        { num: '۳.۴', numEn: '3.4', href: '#track-cross', label: { fa: 'هم‌افزایی میان‌محوری', en: 'Cross-Disciplinary Synergy' } },
      ],
    },
    {
      num: '۴',
      numEn: '4',
      href: '#objectives',
      label: { fa: 'هدف و اهداف', en: 'Mission and Objectives' },
      sub: [
        { num: '۴.۱', numEn: '4.1', href: '#obj-overall', label: { fa: 'هدف کلی', en: 'Overall Objective' } },
        { num: '۴.۲', numEn: '4.2', href: '#obj-specific', label: { fa: 'اهداف اختصاصی', en: 'Specific Objectives' } },
        { num: '۴.۳', numEn: '4.3', href: '#obj-targets', label: { fa: 'اهداف کمی پیشنهادی', en: 'Proposed Quantitative Targets' } },
      ],
    },
    { num: '۵', numEn: '5', href: '#structure', label: { fa: 'ساختار سازمانی', en: 'Organizational Structure' } },
    { num: '۶', numEn: '6', href: '#timeline', label: { fa: 'برنامه‌ی زمانی', en: 'Implementation Timeline' } },
    { num: '۷', numEn: '7', href: '#kpis', label: { fa: 'شاخص‌های ارزیابی و پایش', en: 'Monitoring and Evaluation Indicators' } },
    { num: '۸', numEn: '8', href: '#risks', label: { fa: 'ریسک‌ها و راهکارهای مقابله', en: 'Risks and Mitigation Strategies' } },
    { num: '۹', numEn: '9', href: '#conclusion', label: { fa: 'جمع‌بندی', en: 'Conclusion' } },
  ],
};

export const RATIONALE_SECTION = {
  num: { fa: '۱', en: '1' } as BiText,
  title: { fa: 'ضرورت', en: 'Rationale' } as BiText,
  items: [
    {
      lead: { fa: 'پراکندگی همکاری‌های موجود:', en: 'Fragmentation of existing collaboration:' },
      body: {
        fa: 'همکاری علمی ایران و چین عمدتاً به‌صورت فردی و موردی (تبادل دانشجو، مقاله‌های مشترک پراکنده) انجام می‌شود و ساختار نهادی پایدار، برنامه‌ی پژوهشی مشترک و تأمین مالی مستمر ندارد. مرکز مشترک این خلأ را پر می‌کند.',
        en: 'Scientific collaboration between Iran and China currently takes place largely on an individual, ad-hoc basis—such as occasional student exchanges and scattered joint papers—without a durable institutional framework, shared research agenda, or sustained funding. A joint center fills this gap.',
      },
    },
    {
      lead: { fa: 'ماهیت میان‌رشته‌ای مسائل نوین:', en: 'Interdisciplinary nature of frontier challenges:' },
      body: {
        fa: 'پرسش‌های مهم امروز، مانند محاسبات کوانتومی، مدل‌سازی مغز، یادگیری ماشین و سامانه‌های پیچیده، در مرز فیزیک، ریاضی و علوم شناختی قرار دارند و بدون گردآوردن گروه‌های متنوع پیش نمی‌روند.',
        en: 'Major contemporary questions—including quantum computing, brain modeling, machine learning, and complex systems—sit at the intersection of physics, mathematics, and cognitive sciences and cannot advance without bringing diverse teams together.',
      },
    },
    {
      lead: { fa: 'تقویت پیوند پژوهش و آموزش:', en: 'Strengthening the research–education link:' },
      body: {
        fa: 'مرکز بستری برای پروژه‌های پسادکتری، فرصت‌های مطالعاتی، مدارس تابستانی و پایان‌نامه‌های مشترک فراهم می‌کند و به تربیت نسل جدیدی از پژوهشگران با شبکه‌ی بین‌المللی کمک می‌کند.',
        en: 'The center provides a platform for postdoctoral projects, visiting fellowships, summer schools, and co-supervised theses, helping train a new generation of researchers connected to an international network.',
      },
    },
    {
      lead: { fa: 'دسترسی به زیرساخت‌های مکمل:', en: 'Access to complementary infrastructure:' },
      body: {
        fa: 'دسترسی مشترک به امکانات آزمایشگاهی، محاسبات سنگین و پایگاه‌های داده، که هیچ‌یک از دو طرف به‌تنهایی در همه‌ی حوزه‌ها در اختیار ندارد.',
        en: 'Shared access to laboratory facilities, high-performance computing, and datasets that neither side possesses independently across every domain.',
      },
    },
  ],
};

export const STRATEGIC_SECTION = {
  num: { fa: '۲', en: '2' } as BiText,
  title: { fa: 'نیاز راهبردی', en: 'Strategic Imperative' } as BiText,
  items: [
    {
      lead: { fa: 'علم به‌عنوان دیپلماسی پایدار:', en: 'Science as sustainable diplomacy:' },
      body: {
        fa: 'همکاری علمی از کم‌هزینه‌ترین و پایدارترین شکل‌های دیپلماسی است و پیوندهای میان‌دانشگاهی آن از نوسانات کوتاه‌مدت مستقل می‌ماند.',
        en: 'Scientific cooperation is one of the most cost-effective and enduring forms of diplomacy, with inter-university ties remaining resilient to short-term fluctuations.',
      },
    },
    {
      lead: { fa: 'تنوع‌بخشی به شبکه‌ی همکاری‌های بین‌المللی:', en: 'Diversifying international research networks:' },
      body: {
        fa: 'کاهش وابستگی پژوهش به شمار محدودی از مسیرها و گسترش دسترسی به شریکی با ظرفیت علمی و صنعتی بسیار بزرگ.',
        en: 'Reducing reliance on a narrow set of research channels and expanding access to a partner with substantial scientific and industrial capacity.',
      },
    },
    {
      lead: { fa: 'انتقال و بومی‌سازی دانش:', en: 'Knowledge transfer and localization:' },
      body: {
        fa: 'حرکت از «مصرف فناوری» به «تولید دانش مشترک» در حوزه‌های بنیادی که پایه‌ی فناوری‌های آینده‌اند.',
        en: 'Shifting from "technology consumption" to "joint knowledge production" in foundational disciplines that underpin future technologies.',
      },
    },
    {
      lead: { fa: 'همسویی با اولویت‌های ملی:', en: 'Alignment with national priorities:' },
      body: {
        fa: 'محورهای انتخابی با اولویت‌های فناوری‌های نوظهور، از جمله کوانتوم، هوش مصنوعی و علوم اعصاب، هم‌خوان‌اند.',
        en: 'The selected tracks align directly with emerging technology priorities, including quantum technologies, artificial intelligence, and neuroscience.',
      },
    },
    {
      lead: { fa: 'حضور در زنجیره‌ی تولید دانش جهانی:', en: 'Participation in global knowledge production:' },
      body: {
        fa: 'مرکز مشترک امکان انتشار در نشریات برتر و مشارکت در پروژه‌های بین‌المللی بزرگ را افزایش می‌دهد.',
        en: 'A joint center strengthens the capacity to publish in leading international journals and participate in large-scale global research initiatives.',
      },
    },
  ],
};

export const SYNERGY_SECTION = {
  num: { fa: '۳', en: '3' } as BiText,
  title: { fa: 'توان هم‌افزایی علمی', en: 'Scientific Synergy Potential' } as BiText,
  physics: {
    id: 'track-physics',
    num: { fa: '۳.۱', en: '3.1' } as BiText,
    title: { fa: 'فیزیک', en: 'Physics' } as BiText,
    points: [
      {
        lead: { fa: 'طرف چینی:', en: 'Chinese strengths:' },
        body: {
          fa: 'زیرساخت‌های بزرگ آزمایشگاهی، فناوری‌های کوانتومی و فوتونیک، و سرمایه‌گذاری گسترده در پژوهش‌های تجربی.',
          en: 'Large-scale experimental facilities, quantum and photonic technologies, and substantial investment in empirical research.',
        },
      },
      {
        lead: { fa: 'طرف ایرانی:', en: 'Iranian strengths:' },
        body: {
          fa: 'سنت قوی فیزیک نظری و ماده‌ی چگال، و نیروی انسانی توانمند در مدل‌سازی و محاسبات.',
          en: 'A strong tradition in theoretical and condensed-matter physics, backed by talented researchers in modeling and computation.',
        },
      },
      {
        lead: { fa: 'هم‌افزایی:', en: 'Synergy:' },
        body: {
          fa: 'پیوند نظریه و آزمایش، به‌ویژه در اطلاعات کوانتومی، مواد نوین و اپتیک.',
          en: 'Uniting theory and experiment, particularly in quantum information, novel materials, and optics.',
        },
      },
    ],
  },
  math: {
    id: 'track-math',
    num: { fa: '۳.۲', en: '3.2' } as BiText,
    title: { fa: 'ریاضی', en: 'Mathematics' } as BiText,
    points: [
      {
        body: {
          fa: 'ریاضیات محض و کاربردی، ترکیبیات، سامانه‌های دینامیکی، بهینه‌سازی و نظریه‌ی یادگیری آماری.',
          en: 'Pure and applied mathematics, combinatorics, dynamical systems, optimization, and statistical learning theory.',
        },
      },
      {
        body: {
          fa: 'ریاضیات زبان مشترک دو محور دیگر است و در مدل‌سازی فیزیکی و تحلیل داده‌های عصبی نقش محوری دارد.',
          en: 'Mathematics serves as the shared language of the other two tracks, playing a central role in physical modeling and neural data analysis.',
        },
      },
    ],
  },
  cogsci: {
    id: 'track-cogsci',
    num: { fa: '۳.۳', en: '3.3' } as BiText,
    title: { fa: 'علوم شناختی', en: 'Cognitive Sciences' } as BiText,
    points: [
      {
        body: {
          fa: 'علوم اعصاب محاسباتی، تصویربرداری مغزی، مدل‌سازی ادراک و تصمیم‌گیری، و ارتباط با هوش مصنوعی.',
          en: 'Computational neuroscience, neuroimaging, modeling of perception and decision-making, and interfaces with artificial intelligence.',
        },
      },
      {
        body: {
          fa: 'امکان ساخت پایگاه‌های داده‌ی مشترک و مطالعات فرافرهنگی (ایران–چین) با ارزش علمی ویژه.',
          en: 'Opportunity to build shared datasets and cross-cultural (Iran–China) studies of distinctive scientific value.',
        },
      },
    ],
  },
  cross: {
    id: 'track-cross',
    num: { fa: '۳.۴', en: '3.4' } as BiText,
    title: { fa: 'هم‌افزایی میان‌محوری', en: 'Cross-Disciplinary Synergy' } as BiText,
    body: {
      fa: 'فیزیک آماری و سامانه‌های پیچیده برای مدل‌سازی مغز، ریاضیات یادگیری برای تحلیل داده‌های عصبی، و محاسبات کوانتومی در مواجهه با مسائل بهینه‌سازی شناختی، نمونه‌هایی از پروژه‌های میان‌محوری مرکزند.',
      en: 'Statistical physics and complex systems for brain modeling, the mathematics of learning for neural data analysis, and quantum computing applied to cognitive optimization are illustrative examples of the center’s cross-track research projects.',
    } as BiText,
  },
};

export const OBJECTIVES_SECTION = {
  num: { fa: '۴', en: '4' } as BiText,
  title: { fa: 'هدف و اهداف', en: 'Mission and Objectives' } as BiText,
  overallNum: { fa: '۴.۱', en: '4.1' } as BiText,
  overallTitle: { fa: 'هدف کلی', en: 'Overall Objective' } as BiText,
  overallBody: {
    fa: 'ایجاد مرکزی پژوهشی با ساختار نهادی پایدار برای انجام پژوهش‌های بنیادی و کاربردی مشترک ایران و چین در سه محور فیزیک، ریاضی و علوم شناختی.',
    en: 'To establish a research center with a sustainable institutional structure dedicated to joint fundamental and applied Iran–China research in physics, mathematics, and cognitive sciences.',
  } as BiText,
  specificNum: { fa: '۴.۲', en: '4.2' } as BiText,
  specificTitle: { fa: 'اهداف اختصاصی', en: 'Specific Objectives' } as BiText,
  specificItems: [
    {
      num: { fa: '۱', en: '1' },
      text: {
        fa: 'تدوین و اجرای برنامه‌ی پژوهشی مشترک سه‌ساله در هر محور.',
        en: 'Formulating and executing a three-year joint research program within each track.',
      },
    },
    {
      num: { fa: '۲', en: '2' },
      text: {
        fa: 'تربیت پژوهشگر از طریق پسادکتری، دانشجوی مشترک و فرصت‌های مطالعاتی.',
        en: 'Training researchers through postdoctoral fellowships, jointly supervised students, and visiting appointments.',
      },
    },
    {
      num: { fa: '۳', en: '3' },
      text: {
        fa: 'برگزاری رویدادهای علمی منظم (کارگاه، مدرسه‌ی تابستانی، سمینار).',
        en: 'Hosting regular scientific events including workshops, summer schools, and seminars.',
      },
    },
    {
      num: { fa: '۴', en: '4' },
      text: {
        fa: 'ایجاد زیرساخت مشترک داده و محاسبات.',
        en: 'Establishing shared data and computing infrastructure.',
      },
    },
    {
      num: { fa: '۵', en: '5' },
      text: {
        fa: 'انتشار نتایج در نشریات و کنفرانس‌های معتبر بین‌المللی.',
        en: 'Publishing results in respected international journals and conferences.',
      },
    },
  ],
  targetsNum: { fa: '۴.۳', en: '4.3' } as BiText,
  targetsTitle: { fa: 'اهداف کمی پیشنهادی', en: 'Proposed Quantitative Targets' } as BiText,
  targetsNote: {
    fa: 'مقادیر زیر پیشنهادی‌اند و باید با توافق طرفین نهایی شوند.',
    en: 'The figures below are indicative proposals and remain subject to final agreement by both parties.',
  } as BiText,
  colMetric: { fa: 'شاخص', en: 'Indicator' } as BiText,
  colTarget: { fa: 'هدف در پایان سال سوم', en: 'Target by End of Year 3' } as BiText,
  targets: [
    {
      value: { fa: '۳۰', en: '30' },
      label: { fa: 'مقاله‌ی مشترک داوری‌شده', en: 'Joint peer-reviewed papers' },
    },
    {
      value: { fa: '۲۰', en: '20' },
      label: { fa: 'پروژه‌ی پژوهشی مشترک فعال', en: 'Active joint research projects' },
    },
    {
      value: { fa: '۵۰', en: '50' },
      label: { fa: 'پسادکتری / دانشجوی مشترک', en: 'Postdoctoral fellows / joint students' },
    },
    {
      value: { fa: '۱۰', en: '10' },
      label: { fa: 'مدرسه یا کارگاه مشترک', en: 'Joint schools or workshops' },
    },
  ],
};

export const STRUCTURE_SECTION = {
  num: { fa: '۵', en: '5' } as BiText,
  title: { fa: 'ساختار سازمانی', en: 'Organizational Structure' } as BiText,
  bodies: [
    {
      role: { fa: 'شورای عالی', en: 'Supreme Council' },
      desc: {
        fa: 'متشکل از نمایندگان مؤسسات بنیان‌گذار دو کشور؛ تصویب سیاست‌ها، بودجه و برنامه‌ی سالانه.',
        en: 'Composed of representatives from founding institutions in both countries; approves policies, budgets, and annual programs.',
      },
    },
    {
      role: { fa: 'مدیران مشترک', en: 'Co-Directors' },
      desc: {
        fa: 'یک مدیر از هر کشور؛ مدیریت اجرایی مرکز.',
        en: 'One director appointed from each country; oversees executive management of the center.',
      },
    },
    {
      role: { fa: 'کمیته‌ی علمی', en: 'Scientific Committee' },
      desc: {
        fa: 'متشکل از سرپرستان سه محور و اعضای برجسته؛ ارزیابی و انتخاب طرح‌های پژوهشی.',
        en: 'Composed of the three track leads and distinguished scholars; evaluates and selects research proposals.',
      },
    },
    {
      role: { fa: 'گروه‌های محوری', en: 'Core Research Groups' },
      desc: {
        fa: 'گروه فیزیک، گروه ریاضی و گروه علوم شناختی، هر یک با یک سرپرست از هر طرف.',
        en: 'Physics, Mathematics, and Cognitive Sciences groups, each led jointly by one lead from each country.',
      },
    },
    {
      role: { fa: 'دبیرخانه', en: 'Secretariat' },
      desc: {
        fa: 'هماهنگی اداری، مالی و ارتباطات و پشتیبانی از تبادل پژوهشگران.',
        en: 'Handles administrative, financial, and communications coordination, as well as researcher exchange logistics.',
      },
    },
    {
      role: { fa: 'کمیته‌ی ارزیابی بیرونی', en: 'External Evaluation Committee' },
      desc: {
        fa: 'داوری مستقل سالانه‌ی عملکرد مرکز.',
        en: 'Conducts an independent annual review of the center’s performance.',
      },
    },
  ],
};

export const TIMELINE_SECTION = {
  num: { fa: '۶', en: '6' } as BiText,
  title: { fa: 'برنامه‌ی زمانی', en: 'Implementation Timeline' } as BiText,
  subtitle: {
    fa: 'نقشه‌ی راه ۳۶ماهه در ۴ مرحله',
    en: '36-month roadmap across four phases',
  } as BiText,
  colPhase: { fa: 'مرحله', en: 'Phase' } as BiText,
  colActivities: { fa: 'فعالیت‌ها', en: 'Key Activities' } as BiText,
  phases: [
    {
      phase: { fa: 'مرحله‌ی ۱', en: 'Phase 1' },
      span: { fa: 'ماه ۱ تا ۶', en: 'Months 1–6' },
      startPct: 0,
      widthPct: 16.67,
      activities: {
        fa: 'امضای تفاهم‌نامه، تشکیل شورا و کمیته‌ی علمی، تدوین آیین‌نامه‌ها، فراخوان نخست پروژه‌ها.',
        en: 'Signing the memorandum of understanding, forming the council and scientific committee, drafting bylaws, and issuing the first call for proposals.',
      },
    },
    {
      phase: { fa: 'مرحله‌ی ۲', en: 'Phase 2' },
      span: { fa: 'ماه ۷ تا ۱۸', en: 'Months 7–18' },
      startPct: 16.67,
      widthPct: 33.33,
      activities: {
        fa: 'آغاز پروژه‌های منتخب، جذب پسادکتری‌ها، برگزاری نخستین کارگاه مشترک، راه‌اندازی زیرساخت داده و محاسبات.',
        en: 'Launching selected projects, recruiting postdoctoral fellows, hosting the first joint workshop, and deploying shared data and computing infrastructure.',
      },
    },
    {
      phase: { fa: 'مرحله‌ی ۳', en: 'Phase 3' },
      span: { fa: 'ماه ۱۹ تا ۳۰', en: 'Months 19–30' },
      startPct: 50,
      widthPct: 33.33,
      activities: {
        fa: 'گسترش همکاری‌ها، برگزاری مدرسه‌ی تابستانی، پروژه‌های میان‌محوری، انتشار نخستین مقالات.',
        en: 'Expanding collaborations, holding the summer school, advancing cross-track projects, and publishing the first joint papers.',
      },
    },
    {
      phase: { fa: 'مرحله‌ی ۴', en: 'Phase 4' },
      span: { fa: 'ماه ۳۱ تا ۳۶', en: 'Months 31–36' },
      startPct: 83.33,
      widthPct: 16.67,
      activities: {
        fa: 'ارزیابی بیرونی، جمع‌بندی دستاوردها، تدوین برنامه‌ی دوره‌ی دوم و جذب منابع تکمیلی.',
        en: 'External evaluation, synthesizing outcomes, drafting the second-term plan, and securing supplemental funding.',
      },
    },
  ],
};

export const KPIS_SECTION = {
  num: { fa: '۷', en: '7' } as BiText,
  title: { fa: 'شاخص‌های ارزیابی و پایش', en: 'Monitoring and Evaluation Indicators' } as BiText,
  items: [
    {
      fa: 'تعداد و کیفیت انتشارات مشترک (نمایه‌شده در نشریات معتبر).',
      en: 'Quantity and quality of joint publications (indexed in reputable international journals).',
    },
    {
      fa: 'تعداد پژوهشگران و دانشجویان درگیر در تبادل.',
      en: 'Number of researchers and students participating in exchange programs.',
    },
    {
      fa: 'تعداد پروژه‌های مشترک تکمیل‌شده و درخواست‌های گرنت مشترک.',
      en: 'Number of completed joint projects and joint grant applications submitted.',
    },
    {
      fa: 'تعداد و میزان مشارکت در رویدادهای علمی برگزارشده.',
      en: 'Number of scientific events hosted and level of participant engagement.',
    },
    {
      fa: 'گزارش پیشرفت شش‌ماهه به شورای عالی و ارزیابی بیرونی سالانه.',
      en: 'Semi-annual progress reports to the Supreme Council and independent annual external evaluations.',
    },
  ] as BiText[],
};

export const RISKS_SECTION = {
  num: { fa: '۸', en: '8' } as BiText,
  title: { fa: 'ریسک‌ها و راهکارهای مقابله', en: 'Risks and Mitigation Strategies' } as BiText,
  colRisk: { fa: 'ریسک', en: 'Risk' } as BiText,
  colMitigation: { fa: 'راهکار', en: 'Mitigation Strategy' } as BiText,
  rows: [
    {
      risk: {
        fa: 'محدودیت‌های مالی و بانکی در انتقال منابع',
        en: 'Financial and banking constraints on transferring funds',
      },
      mitigation: {
        fa: 'طراحی سازوکارهای مالی غیرمتمرکز و هزینه‌کرد هر طرف در کشور خود.',
        en: 'Designing decentralized financial mechanisms where each side disburses funds domestically.',
      },
    },
    {
      risk: {
        fa: 'دشواری سفر و صدور روادید',
        en: 'Travel and visa difficulties',
      },
      mitigation: {
        fa: 'ترکیب تبادل حضوری با همکاری برخط و برگزاری رویدادهای ترکیبی.',
        en: 'Combining in-person exchanges with online collaboration and hybrid scientific events.',
      },
    },
    {
      risk: {
        fa: 'تفاوت زبان و فرهنگ پژوهشی',
        en: 'Differences in language and research culture',
      },
      mitigation: {
        fa: 'برگزاری دوره‌های آشناسازی و تعیین هماهنگ‌کننده‌ی ارتباطی برای هر گروه.',
        en: 'Running orientation sessions and appointing a dedicated liaison coordinator for each research group.',
      },
    },
    {
      risk: {
        fa: 'مالکیت فکری و اشتراک داده',
        en: 'Intellectual property and data sharing',
      },
      mitigation: {
        fa: 'تدوین توافق‌نامه‌ی روشن مالکیت فکری و سیاست داده پیش از آغاز پروژه‌ها.',
        en: 'Establishing clear intellectual property agreements and data-governance policies before projects begin.',
      },
    },
  ],
};

export const CONCLUSION_SECTION = {
  num: { fa: '۹', en: '9' } as BiText,
  title: { fa: 'جمع‌بندی', en: 'Conclusion' } as BiText,
  body: {
    fa: 'مرکز پژوهش‌های مشترک ایران–چین می‌تواند همکاری‌های پراکنده‌ی کنونی را به یک برنامه‌ی پژوهشی منسجم و پایدار تبدیل کند. سه محور فیزیک، ریاضی و علوم شناختی از نظر علمی مکمل یکدیگرند و ظرفیت تولید دانش مشترک در مرز فناوری‌های نوظهور را دارند. تصویب این طرح گام نخست برای ایجاد شبکه‌ای از پژوهشگران، پروژه‌ها و زیرساخت‌های مشترک است.',
    en: 'The Iran–China Joint Research Center can transform today’s fragmented scientific exchanges into a coherent and durable research program. Physics, mathematics, and cognitive sciences are scientifically complementary and offer strong potential for co-producing knowledge at the frontier of emerging technologies. Approving this proposal is the first step toward building a lasting network of shared researchers, projects, and infrastructure.',
  } as BiText,
};

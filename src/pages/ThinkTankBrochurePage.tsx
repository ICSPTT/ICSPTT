import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarRange,
  FileDown,
  Globe,
  Mail,
  MapPin,
  Menu,
  QrCode,
  X,
} from 'lucide-react';
import {
  ACADEMIA_SECTION,
  BROCHURE_ASSETS,
  BROCHURE_META,
  BROCHURE_NAV,
  BrochureLang,
  CALENDAR_BRIDGE_SECTION,
  CONTACT_SECTION,
  CULTURE_SECTION,
  EMPOWERMENT_SECTION,
  EVENT_BRIDGE_SECTION,
  VISION_SECTION,
} from '../data/thinkTankBrochure';
import { ShareModal } from '../components/ShareModal';
import { LoadingScreen } from '../components/LoadingScreen';

const STORAGE_LANG_KEY = 'ictt_brochure_lang';

function getInitialLang(): BrochureLang {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const q = params.get('lang');
  if (q === 'en' || q === 'fa') return q;
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'fa') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function ThinkTankBrochurePage() {
  const [lang, setLang] = useState<BrochureLang>(getInitialLang);
  const [isSwitching, setIsSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const rtl = lang === 'fa';
  const yaldaHref = `./yalda.html?lang=${lang}`;
  const calendarHref = `./calendar.html?lang=${lang}`;
  const shenzhenHref =
    lang === 'fa' ? BROCHURE_ASSETS.shenzhenPdfFa : BROCHURE_ASSETS.shenzhenPdfEn;
  const shenzhenDownloadName =
    lang === 'fa'
      ? 'Shenzhen-Special-Issue-Editorial-Review-FA.pdf'
      : 'Shenzhen-Special-Issue-Editorial-Review-EN.pdf';
  const shenzhenAltHref =
    lang === 'fa' ? BROCHURE_ASSETS.shenzhenPdfEn : BROCHURE_ASSETS.shenzhenPdfFa;
  const shenzhenAltDownloadName =
    lang === 'fa'
      ? 'Shenzhen-Special-Issue-Editorial-Review-EN.pdf'
      : 'Shenzhen-Special-Issue-Editorial-Review-FA.pdf';
  const ArrowIcon = rtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? `${BROCHURE_META.orgName.fa} — معرفی‌نامه و بروشور رسمی`
        : `${BROCHURE_META.orgName.en} — Official Brochure`;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, rtl]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const handleToggleLang = (next: BrochureLang) => {
    if (next === lang) return;
    setMenuOpen(false);
    setIsSwitching(true);
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
    }
    switchTimerRef.current = window.setTimeout(() => {
      setLang(next);
      window.requestAnimationFrame(() => setIsSwitching(false));
    }, 120);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F6F1E7] text-[#1F2421]">
      <LoadingScreen lang={lang} />
      {/* ── Top Bar (3-zone contract: Wordmark — 5 links — Language switch) ── */}
      <header className="sticky top-0 z-40 h-14 bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#D8CFC0] no-print">
        <div className="h-[3px] w-full bg-[#8C1822]" aria-hidden="true" />
        <div className="max-w-6xl mx-auto h-[53px] px-4 md:px-8 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="font-display text-base md:text-lg font-bold text-[#7B1C24] whitespace-nowrap shrink-0 hover:text-[#29473E] transition-colors"
          >
            {BROCHURE_META.orgShort[lang]}
          </a>

          <nav
            aria-label={BROCHURE_META.orgName[lang]}
            className="hidden md:flex items-center gap-6"
          >
            {BROCHURE_NAV.slice(0, 4).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-ui text-sm font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B08D57]"
              >
                {item.label[lang]}
              </a>
            ))}
            <a
              href={yaldaHref}
              className="font-ui text-sm font-semibold text-[#8C1822] hover:text-[#29473E] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-[#8C1822]/40 hover:border-[#29473E]"
            >
              {lang === 'fa' ? 'جشن یلدا ۱۴۰۵' : 'Yalda 2026'}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center p-0.5 rounded-xs bg-[#EBE5D9] border border-[#C2B6A3]"
            >
              <button
                type="button"
                onClick={() => handleToggleLang('en')}
                aria-pressed={lang === 'en'}
                style={{ fontFamily: 'var(--font-sans-en)' }}
                className={`min-h-[32px] md:min-h-[28px] px-3 rounded-xs text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#29473E] text-[#F6F1E7]'
                    : 'text-[#565B57] hover:text-[#1F2421]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleToggleLang('fa')}
                aria-pressed={lang === 'fa'}
                style={{ fontFamily: 'var(--font-sans-ar)' }}
                className={`min-h-[32px] md:min-h-[28px] px-3 rounded-xs text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  lang === 'fa'
                    ? 'bg-[#29473E] text-[#F6F1E7]'
                    : 'text-[#565B57] hover:text-[#1F2421]'
                }`}
              >
                فارسی
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
              aria-label={
                menuOpen
                  ? BROCHURE_META.closeMenu[lang]
                  : BROCHURE_META.openMenu[lang]
              }
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="h-[2px] bg-[#B08D57] transition-transform duration-150 ease-out"
          style={{
            transformOrigin: rtl ? 'right center' : 'left center',
            transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
          }}
        />
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-[#1F2421]/45 backdrop-blur-xs sheet-backdrop"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-x-0 top-0 bg-[#F6F1E7] border-b border-[#D8CFC0] sheet-panel">
            <div className="h-[3px] w-full bg-[#8C1822]" />
            <div className="h-14 px-5 flex items-center justify-between border-b border-[#D8CFC0]">
              <span className="font-display text-base font-bold text-[#7B1C24]">
                {BROCHURE_META.orgShort[lang]}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
                aria-label={BROCHURE_META.closeMenu[lang]}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="px-5 py-3 flex flex-col divide-y divide-[#D8CFC0]">
              {BROCHURE_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-base font-display font-semibold text-[#29473E] hover:text-[#7B1C24] transition-colors"
                >
                  {item.label[lang]}
                </a>
              ))}
              <a
                href={shenzhenHref}
                download={shenzhenDownloadName}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-display font-bold text-[#8C1822] flex items-center justify-between"
              >
                <span>{BROCHURE_META.editorialReviewCta[lang]}</span>
                <FileDown className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={calendarHref}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-display font-bold text-[#29473E] flex items-center justify-between"
              >
                <span>{BROCHURE_META.calendarCta[lang]}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>
            </nav>
          </div>
        </div>
      )}

      <main className={`lang-transition ${isSwitching ? 'lang-switching' : ''}`}>
        {/* ── 1. HERO & EDITORIAL MASTHEAD (Brochure Panel 1 Top) ── */}
        <section className="relative bg-gradient-to-b from-[#F6F1E7] via-[#F4EAE0] to-[#EFE1D2] border-b border-[#D8CFC0]">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={BROCHURE_ASSETS.logo}
                  alt={BROCHURE_META.orgName[lang]}
                  className="h-16 md:h-20 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 space-y-1">
                  <p className="font-display text-sm md:text-base font-bold text-[#7B1C24]">
                    {BROCHURE_META.orgName[lang]}
                  </p>
                  <p className="font-ui text-xs text-[#8C6E3B]">
                    {BROCHURE_META.heroKicker[lang]}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-[#1F1C1B] leading-[1.2] text-balance max-w-3xl">
                {BROCHURE_META.heroTitle[lang]}
              </h1>

              <p className="text-[15.5px] md:text-[17px] leading-[1.82] text-[#2F3531] max-w-[65ch]">
                {BROCHURE_META.heroLead[lang]}
              </p>

              {/* Action Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={shenzhenHref}
                  download={shenzhenDownloadName}
                  className="font-ui inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-[#8C1822] text-[#F6F1E7] text-sm font-semibold hover:bg-[#29473E] transition-colors rounded-xs whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>{BROCHURE_META.editorialReviewCta[lang]}</span>
                </a>

                <a
                  href={calendarHref}
                  className="font-ui inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-[#29473E] text-[#F6F1E7] text-sm font-semibold hover:bg-[#1E352E] transition-colors rounded-xs whitespace-nowrap"
                >
                  <CalendarRange className="w-4 h-4 shrink-0 text-[#D4B57B]" />
                  <span>{BROCHURE_META.calendarCta[lang]}</span>
                </a>

                <a
                  href="#vision"
                  className="font-ui inline-flex items-center justify-center min-h-[46px] px-5 border border-[#29473E] text-[#29473E] text-sm font-semibold hover:bg-[#29473E] hover:text-[#F6F1E7] transition-colors rounded-xs whitespace-nowrap"
                >
                  {BROCHURE_META.secondaryAnchorCta[lang]}
                </a>
              </div>

              {/* Clean unboxed utility metadata row */}
              <div className="pt-4 border-t border-[#D8CFC0] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#565B57] no-print">
                <a
                  href={shenzhenAltHref}
                  download={shenzhenAltDownloadName}
                  className="font-ui inline-flex items-center gap-1.5 font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{BROCHURE_META.editorialReviewOtherLang[lang]}</span>
                </a>
                <span aria-hidden="true" className="text-[#C2B6A3]">
                  ·
                </span>
                <a
                  href={BROCHURE_ASSETS.pdf}
                  download
                  className="font-ui inline-flex items-center gap-1.5 font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{BROCHURE_META.downloadPdf[lang]}</span>
                </a>
                <span aria-hidden="true" className="text-[#C2B6A3]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="font-ui inline-flex items-center gap-1.5 font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors whitespace-nowrap"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{BROCHURE_META.shareQr[lang]}</span>
                </button>
                <span aria-hidden="true" className="text-[#C2B6A3] hidden sm:inline">
                  ·
                </span>
                <span className="text-[#565B57]">
                  {BROCHURE_META.partnersIntro[lang]}:{' '}
                  {lang === 'fa'
                    ? 'بهارستان · گاما · کافه تاریخ · نونما · اندیشه معین · چهار خانه'
                    : 'Baharestan · GAMA · Café Tarikh · NouNama · Andisheh Moein · Chaharkhaneh'}
                </span>
              </div>
            </div>

            {/* Right Visual Poster Lockup echoing Page 1 of the PDF */}
            <div className="lg:col-span-4 flex items-center justify-center lg:justify-end">
              <div className="relative flex items-center gap-6 p-7 md:p-8 bg-[#8C1822] text-[#F6F1E7] border border-[#B08D57]/60 rounded-xs w-full max-w-[340px]">
                <div className="flex-1 space-y-5">
                  <div className="flex items-start justify-between gap-2">
                    <img
                      src={BROCHURE_ASSETS.pomegranateSmall}
                      alt=""
                      aria-hidden="true"
                      className="w-12 h-12 object-contain brightness-0 invert opacity-90"
                    />
                    <span
                      lang="zh"
                      className="text-[#E9D5A8] text-xs tracking-widest font-medium"
                      style={{ fontFamily: 'var(--font-serif-zh)' }}
                    >
                      {lang === 'fa' ? '۱۴۰۵' : '2026'}
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1 border-t border-[#D4B57B]/40">
                    <p
                      className="font-display text-2xl md:text-[26px] font-bold leading-[1.25] text-[#F6F1E7]"
                    >
                      {lang === 'fa'
                        ? 'جشن یلدای ایران و چین'
                        : 'Iran–China Yalda'}
                    </p>
                    <p className="text-xs leading-relaxed text-[#F6F1E7]/85">
                      {lang === 'fa'
                        ? 'پیوند فرهنگ، دانشگاه، کارآفرینی و صنعت'
                        : 'Culture, Academia, Entrepreneurship & Industry'}
                    </p>
                  </div>

                  <a
                    href={yaldaHref}
                    className="font-ui inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9D5A8] hover:text-white transition-colors pt-1"
                  >
                    <span>
                      {lang === 'fa' ? 'برنامه و فهرست مهمانان' : 'Programme & Guests'}
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Vertical Chinese calligraphy accent from the PDF cover */}
                <div
                  lang="zh"
                  aria-hidden="true"
                  className="text-[#E9D5A8]/90 text-xl md:text-2xl font-bold leading-tight tracking-widest select-none border-s border-[#D4B57B]/35 ps-4"
                  style={{
                    fontFamily: 'var(--font-serif-zh)',
                    writingMode: 'vertical-rl',
                  }}
                >
                  {BROCHURE_META.chineseVertical}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. VISION & MANDATE (Crimson Band + Inset Parchment Frame from Page 1) ── */}
        <section id="vision" className="scroll-mt-14 bg-[#8C1822] py-14 md:py-20">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <div className="bg-[#F6EBE0] border border-[#D8CFC0] p-6 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
              <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-start space-y-5">
                <p className="font-ui text-xs font-semibold text-[#8C1822]">
                  {VISION_SECTION.kicker[lang]}
                </p>
                <h2 className="font-display text-2xl md:text-[1.95rem] font-bold text-[#1E5B45] leading-[1.3] text-balance">
                  {VISION_SECTION.title[lang]}
                </h2>
                <img
                  src={BROCHURE_ASSETS.pomegranateBranch}
                  alt={
                    lang === 'fa'
                      ? 'طرح انار یلدا'
                      : 'Traditional Yalda pomegranate branch illustration'
                  }
                  className="w-40 md:w-48 h-auto object-contain opacity-95 mix-blend-multiply pt-2"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:col-span-8 space-y-4 text-[15.5px] leading-[1.88] text-[#1F1C1B] md:border-s md:border-[#C2B6A3]/70 md:ps-9">
                {VISION_SECTION.paragraphs.map((p, idx) => (
                  <p key={idx} className={idx === 4 ? 'font-semibold text-[#1F2421]' : ''}>
                    {p[lang]}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. CULTURE & MEDIA UNVEILING (Charcoal Band + Leaping Hare from Page 1) ── */}
        <section
          id="culture"
          className="scroll-mt-14 bg-[#1E1B1A] text-[#F4EAE0] py-16 md:py-22 border-b border-[#B08D57]/30"
        >
          <div className="max-w-5xl mx-auto px-5 md:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <div className="md:col-span-8 space-y-3">
                <p className="font-ui text-xs font-semibold text-[#D4B57B]">
                  {CULTURE_SECTION.kicker[lang]}
                </p>
                <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#F6ECE1] leading-[1.28] text-balance">
                  {CULTURE_SECTION.title[lang]}
                </h2>
              </div>
              <div className="md:col-span-4 flex justify-start md:justify-end">
                <img
                  src={BROCHURE_ASSETS.hare}
                  alt={
                    lang === 'fa'
                      ? 'نقش خرگوش قرمز سنتی'
                      : 'Traditional Persian crimson leaping hare illustration'
                  }
                  className="w-44 md:w-52 h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 pt-6 border-t border-[#F4EAE0]/18">
              {CULTURE_SECTION.items.map((item) => (
                <article
                  key={item.num.en}
                  className="space-y-2.5 pb-6 border-b border-[#F4EAE0]/14"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-ui text-sm font-bold text-[#D9434F] tabular-nums shrink-0">
                      {item.num[lang]}
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-bold text-[#F6ECE1] leading-snug">
                      {item.title[lang]}
                    </h3>
                  </div>
                  <p className="text-[14.5px] md:text-[15px] leading-[1.85] text-[#F4EAE0]/82 ps-7">
                    {item.body[lang]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. ACADEMIC PROJECTS UNVEILING (Warm Paper + Double-Rule Frame from Page 2) ── */}
        <section
          id="academia"
          className="scroll-mt-14 bg-gradient-to-b from-[#EBE2D5] to-[#F6F1E7] py-16 md:py-22 border-b border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <div className="bg-[#F6EDE3] border border-[#8C1822]/45 p-6 sm:p-10 md:p-12 space-y-8">
              <div className="max-w-3xl space-y-3">
                <p className="font-ui text-xs font-semibold text-[#8C1822]">
                  {ACADEMIA_SECTION.kicker[lang]}
                </p>
                <h2 className="font-display text-2xl md:text-[2.1rem] font-bold text-[#1F1C1B] leading-[1.28] text-balance">
                  {ACADEMIA_SECTION.title[lang]}
                </h2>
                <p className="text-[15px] md:text-[16px] leading-[1.85] text-[#2F3531]">
                  {ACADEMIA_SECTION.intro[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pt-6 border-t border-[#C2B6A3]">
                <div className="md:col-span-5 space-y-3">
                  <h3 className="font-display text-base md:text-lg font-bold text-[#7B1C24]">
                    {ACADEMIA_SECTION.fieldsTitle[lang]}
                  </h3>
                  <p className="text-[14.5px] md:text-[15px] leading-[1.88] text-[#2F3531]">
                    {ACADEMIA_SECTION.fieldsBody[lang]}
                  </p>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <h3 className="font-display text-base md:text-lg font-bold text-[#29473E]">
                    {ACADEMIA_SECTION.programsTitle[lang]}
                  </h3>
                  <ul className="space-y-3 text-[14.5px] md:text-[15px] leading-[1.78] text-[#2F3531]">
                    {ACADEMIA_SECTION.programs.map((prog, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-1.5 bg-[#8C1822] rotate-45 mt-2.5 shrink-0"
                        />
                        <span>{prog[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-b border-[#B08D57]/70 py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                <span className="font-display text-sm font-bold text-[#8C1822] shrink-0">
                  {ACADEMIA_SECTION.approachLabel[lang]}:
                </span>
                <p className="text-[15px] md:text-[16px] font-medium leading-[1.75] text-[#1F2421]">
                  {ACADEMIA_SECTION.approachText[lang]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. WOMEN'S EMPOWERMENT & INSTITUTIONAL HORIZON (Qajar Portrait + Crimson Panel) ── */}
        <section id="empowerment" className="scroll-mt-14 bg-[#F6F1E7] py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-5 md:px-8 space-y-14">
            {/* Qajar Portrait + Women's Empowerment */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-5 flex justify-center">
                <img
                  src={BROCHURE_ASSETS.lady}
                  alt={
                    lang === 'fa'
                      ? 'نگارگری سنتی بانوی ایرانی'
                      : 'Traditional Persian lithograph portrait of a woman'
                  }
                  className="w-60 sm:w-72 md:w-80 h-auto object-contain mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:col-span-7 space-y-4">
                <p className="font-ui text-xs font-semibold text-[#8C1822]">
                  {EMPOWERMENT_SECTION.kicker[lang]}
                </p>
                <h2 className="font-display text-2xl md:text-[2rem] font-bold text-[#7B1C24] leading-[1.32] text-balance">
                  {EMPOWERMENT_SECTION.title[lang]}
                </h2>
                <p className="font-display text-base md:text-lg font-semibold text-[#29473E] border-b border-[#D8CFC0] pb-3">
                  {EMPOWERMENT_SECTION.initiativeTag[lang]}
                </p>
                <div className="space-y-3.5 text-[15px] leading-[1.85] text-[#2F3531]">
                  {EMPOWERMENT_SECTION.paragraphs.map((p, idx) => (
                    <p key={idx}>{p[lang]}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Institutional Vision + 3 Research Pillars + 6 Goals */}
            <div className="bg-[#EBE5D9] border border-[#D8CFC0] p-6 sm:p-10 md:p-12 space-y-10">
              <div className="max-w-3xl space-y-3">
                <h3 className="font-display text-xl md:text-2xl font-bold text-[#7B1C24]">
                  {EMPOWERMENT_SECTION.institutionalTitle[lang]}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-[1.85] text-[#2F3531]">
                  {EMPOWERMENT_SECTION.institutionalBody[lang]}
                </p>
              </div>

              {/* Three Core Research Pillars */}
              <div className="space-y-4 pt-6 border-t border-[#C2B6A3]">
                <h3 className="font-display text-lg md:text-xl font-bold text-[#29473E]">
                  {EMPOWERMENT_SECTION.pillarsTitle[lang]}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {EMPOWERMENT_SECTION.pillars.map((pillar) => (
                    <div
                      key={pillar.num.en}
                      className="border-t-2 border-[#B08D57] pt-4 space-y-1.5"
                    >
                      <span className="font-ui text-xs font-bold text-[#8C1822] tabular-nums">
                        {pillar.num[lang]}
                      </span>
                      <p className="font-display text-base md:text-[17px] font-bold text-[#1F2421] leading-snug">
                        {pillar.title[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Six Organizational & National Goals */}
              <div className="space-y-4 pt-6 border-t border-[#C2B6A3]">
                <h3 className="font-display text-lg md:text-xl font-bold text-[#29473E]">
                  {EMPOWERMENT_SECTION.goalsTitle[lang]}
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5 text-[14.5px] md:text-[15px] leading-[1.78] text-[#2F3531]">
                  {EMPOWERMENT_SECTION.goals.map((goal, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 pb-3 border-b border-[#D8CFC0]"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block w-1.5 h-1.5 rounded-full bg-[#7B1C24] mt-2.5 shrink-0"
                      />
                      <span>{goal[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. EVENT PROGRAMME & 2027 STRATEGIC CALENDAR BRIDGE ── */}
        <section
          id="event-bridge"
          className="bg-[#29473E] text-[#F6F1E7] py-14 md:py-18 px-4 sm:px-8"
        >
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="border border-[#B08D57]/75 p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="font-ui text-xs font-semibold text-[#D4B57B]">
                  {EVENT_BRIDGE_SECTION.kicker[lang]}
                </p>
                <h2 className="font-display text-2xl md:text-[2.1rem] font-bold text-[#F6F1E7] leading-[1.28] text-balance">
                  {EVENT_BRIDGE_SECTION.title[lang]}
                </h2>
                <p className="text-[14.5px] md:text-[15.5px] leading-[1.82] text-[#F6F1E7]/88 max-w-[62ch]">
                  {EVENT_BRIDGE_SECTION.body[lang]}
                </p>
                <p className="font-ui text-xs text-[#D4B57B] pt-1">
                  {EVENT_BRIDGE_SECTION.detailsLine[lang]}
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={yaldaHref}
                  className="font-ui inline-flex items-center justify-center gap-2 min-h-[50px] px-6 bg-[#D4B57B] text-[#1F2421] text-sm font-bold hover:bg-[#F6F1E7] transition-colors rounded-xs whitespace-nowrap w-full sm:w-auto"
                >
                  <span>{EVENT_BRIDGE_SECTION.cta[lang]}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            <div className="border border-[#D4B57B]/45 bg-[#183933]/65 p-7 sm:p-9 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-2.5">
                <p className="font-ui text-xs font-semibold text-[#D4B57B]">
                  {CALENDAR_BRIDGE_SECTION.kicker[lang]}
                </p>
                <h3 className="font-display text-xl md:text-[1.8rem] font-bold text-[#F6F1E7] leading-[1.3] text-balance">
                  {CALENDAR_BRIDGE_SECTION.title[lang]}
                </h3>
                <p className="text-[14.5px] leading-[1.82] text-[#F6F1E7]/85 max-w-[62ch]">
                  {CALENDAR_BRIDGE_SECTION.body[lang]}
                </p>
                <p className="font-ui text-xs text-[#D4B57B] pt-1">
                  {CALENDAR_BRIDGE_SECTION.detailsLine[lang]}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
                <a
                  href={calendarHref}
                  className="font-ui inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-[#D4B57B] text-[#183933] text-sm font-bold hover:bg-[#F6F1E7] transition-colors rounded-xs whitespace-nowrap"
                >
                  <CalendarRange className="w-4 h-4 shrink-0" />
                  <span>{CALENDAR_BRIDGE_SECTION.openCta[lang]}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={BROCHURE_ASSETS.calendarPdf}
                  download="Iran-China-2027-Strategic-Calendar-Yalda-Press-Edition.pdf"
                  className="font-ui inline-flex items-center justify-center gap-2 min-h-[44px] px-5 border border-[#D4B57B]/70 text-[#F6F1E7] text-sm font-semibold hover:bg-[#D4B57B]/15 transition-colors rounded-xs whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 shrink-0 text-[#D4B57B]" />
                  <span>{CALENDAR_BRIDGE_SECTION.downloadCta[lang]}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. CONTACT, PARTNER LOGOS & CULTURAL COLOPHON (Page 2 Bottom) ── */}
        <section
          id="contact"
          className="scroll-mt-14 bg-gradient-to-b from-[#F4E6DA] to-[#F6F1E7] py-16 md:py-22 border-t border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-5 md:px-8 space-y-14">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              <div className="md:col-span-7 space-y-5">
                <img
                  src={BROCHURE_ASSETS.watermelon}
                  alt={
                    lang === 'fa'
                      ? 'طرح هندوانه شب یلدا'
                      : 'Traditional Yalda watermelon slice illustration'
                  }
                  className="w-32 md:w-40 h-auto object-contain mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
                <h2 className="font-display text-2xl md:text-[2.1rem] font-bold text-[#1E5B45] leading-[1.3] text-balance">
                  {CONTACT_SECTION.title[lang]}
                </h2>
                <p className="text-[15.5px] leading-[1.85] text-[#2F3531] max-w-[60ch]">
                  {CONTACT_SECTION.invite[lang]}
                </p>
              </div>

              <div className="md:col-span-5 space-y-5 pt-2 md:pt-8 md:border-s md:border-[#C2B6A3] md:ps-9">
                <h3 className="font-display text-lg font-bold text-[#7B1C24]">
                  {CONTACT_SECTION.heading[lang]}
                </h3>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#7B1C24] mt-1 shrink-0" />
                    <div>
                      <dt className="font-ui text-xs font-semibold text-[#8C6E3B]">
                        {CONTACT_SECTION.addressLabel[lang]}
                      </dt>
                      <dd className="text-[#1F2421] leading-relaxed mt-0.5">
                        {CONTACT_SECTION.address[lang]}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-4 h-4 text-[#7B1C24] mt-1 shrink-0" />
                    <div>
                      <dt className="font-ui text-xs font-semibold text-[#8C6E3B]">
                        {CONTACT_SECTION.websiteLabel[lang]}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={BROCHURE_META.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                          className="text-[#29473E] font-medium hover:text-[#7B1C24] transition-colors"
                        >
                          {BROCHURE_META.domain}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#7B1C24] mt-1 shrink-0" />
                    <div>
                      <dt className="font-ui text-xs font-semibold text-[#8C6E3B]">
                        {CONTACT_SECTION.emailLabel[lang]}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${BROCHURE_META.email}`}
                          dir="ltr"
                          className="text-[#29473E] font-medium hover:text-[#7B1C24] transition-colors"
                        >
                          {BROCHURE_META.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#D8CFC0] text-xs text-[#565B57]">
                    <span className="font-semibold text-[#1F2421]">
                      {CONTACT_SECTION.socialLabel[lang]}:{' '}
                    </span>
                    <span className="text-[#1E5B45] font-medium">
                      {CONTACT_SECTION.socialStatus[lang]}
                    </span>
                  </div>
                </dl>
              </div>
            </div>

            {/* Strategic Partners Official Logo Strip */}
            <div className="space-y-6 pt-10 border-t border-[#D8CFC0]">
              <div className="text-center space-y-1.5">
                <h3 className="font-display text-lg font-bold text-[#7B1C24]">
                  {CONTACT_SECTION.partnersHeading[lang]}
                </h3>
                <p className="text-xs text-[#565B57] max-w-2xl mx-auto">
                  {BROCHURE_META.partnersSummary[lang]}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 items-stretch">
                {CONTACT_SECTION.partners.map((partner) => (
                  <div
                    key={partner.name.en}
                    className={`h-24 basis-[calc(50%-0.375rem)] sm:basis-[calc(25%-0.5625rem)] lg:basis-0 lg:flex-1 p-3 flex items-center justify-center border border-[#D8CFC0] rounded-xs ${
                      partner.darkBadge ? 'bg-[#171514]' : 'bg-[#FFFFFF]'
                    }`}
                    title={partner.name[lang]}
                  >
                    <img
                      src={partner.src}
                      alt={partner.name[lang]}
                      className="max-h-16 max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Cultural Lithograph Colophon */}
            <div className="pt-6 flex justify-center">
              <img
                src={BROCHURE_ASSETS.pomegranateDiv}
                alt={
                  lang === 'fa'
                    ? 'چاپ سنگی انار و دیو سپید'
                    : 'Persian lithograph illustration holding a giant pomegranate'
                }
                className="w-52 sm:w-64 md:w-72 h-auto object-contain mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Framed Footer */}
      <footer className="bg-[#1F362F] text-[#F6F1E7] py-10 px-5 md:px-8 border-t border-[#B08D57]/60">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-center sm:text-start space-y-1">
            <p className="font-display text-sm font-bold text-[#D4B57B]">
              {BROCHURE_META.orgName[lang]}
            </p>
            <p dir="ltr" className="text-[#F6F1E7]/75">
              {BROCHURE_META.domain} · {BROCHURE_META.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 no-print">
            <a
              href={shenzhenHref}
              download={shenzhenDownloadName}
              className="font-ui inline-flex items-center gap-1.5 font-semibold text-[#D4B57B] hover:text-white transition-colors whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span>{BROCHURE_META.editorialReviewCta[lang]}</span>
            </a>
            <span aria-hidden="true" className="text-[#B08D57]/50">
              ·
            </span>
            <a
              href={calendarHref}
              className="font-ui font-semibold text-[#D4B57B] hover:text-white transition-colors whitespace-nowrap"
            >
              {BROCHURE_META.calendarCta[lang]}
            </a>
            <span aria-hidden="true" className="text-[#B08D57]/50">
              ·
            </span>
            <button
              type="button"
              onClick={() => handleToggleLang(lang === 'en' ? 'fa' : 'en')}
              className="font-ui text-[#F6F1E7]/90 hover:text-[#D4B57B] transition-colors whitespace-nowrap"
            >
              {lang === 'en' ? 'نسخه فارسی' : 'English Edition'}
            </button>
          </div>
        </div>
      </footer>

      <ShareModal
        lang={lang}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        titleOverride={BROCHURE_META.shareTitle[lang]}
        hintOverride={BROCHURE_META.shareHint[lang]}
        shareTitleOverride={BROCHURE_META.orgName[lang]}
        shareTextOverride={BROCHURE_META.heroKicker[lang]}
      />
    </div>
  );
}

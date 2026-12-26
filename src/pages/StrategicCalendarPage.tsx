import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  FileDown,
  Menu,
  Printer,
  QrCode,
  Search,
  X,
} from 'lucide-react';
import {
  CALENDAR_ASSETS,
  CALENDAR_META,
  CALENDAR_MILESTONES,
  CALENDAR_QUARTERS,
  CALENDAR_SOURCES,
  CalendarLang,
  MilestoneStatus,
  QuarterId,
  STATUS_META,
  formatCalendarDigits,
} from '../data/strategicCalendar';
import { ShareModal } from '../components/ShareModal';
import { LoadingScreen } from '../components/LoadingScreen';

const STORAGE_LANG_KEY = 'ictt_calendar_lang';

function getInitialLang(): CalendarLang {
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

const STATUS_ORDER: MilestoneStatus[] = [
  'documented',
  'announced',
  'tbc',
  'proposed',
];

export function StrategicCalendarPage() {
  const [lang, setLang] = useState<CalendarLang>(getInitialLang);
  const [isSwitching, setIsSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const [quarterFilter, setQuarterFilter] = useState<'all' | QuarterId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | MilestoneStatus>('all');
  const [query, setQuery] = useState('');

  const rtl = lang === 'fa';
  const BackArrow = rtl ? ArrowRight : ArrowLeft;
  const homeHref = `./?lang=${lang}`;
  const yaldaHref = `./yalda.html?lang=${lang}`;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? `${CALENDAR_META.title.fa} (${CALENDAR_META.year.fa}) — ${CALENDAR_META.orgShort.fa}`
        : `${CALENDAR_META.year.en} ${CALENDAR_META.title.en} — ${CALENDAR_META.orgShort.en}`;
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

  const handleToggleLang = (next: CalendarLang) => {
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

  const filteredMilestones = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CALENDAR_MILESTONES.filter((item) => {
      if (quarterFilter !== 'all' && item.quarter !== quarterFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        String(item.no),
        item.jalali,
        item.gregorian,
        item.title.en,
        item.title.fa,
        item.output.en,
        item.output.fa,
        STATUS_META[item.status].label.en,
        STATUS_META[item.status].label.fa,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [quarterFilter, statusFilter, query]);

  const visibleQuarters = useMemo(() => {
    return CALENDAR_QUARTERS.filter((quarter) => {
      if (quarterFilter !== 'all' && quarter.id !== quarterFilter) return false;
      return filteredMilestones.some((m) => m.quarter === quarter.id);
    });
  }, [quarterFilter, filteredMilestones]);

  const statusCounts = useMemo(() => {
    const counts: Record<MilestoneStatus, number> = {
      documented: 0,
      announced: 0,
      tbc: 0,
      proposed: 0,
    };
    for (const m of CALENDAR_MILESTONES) {
      counts[m.status] += 1;
    }
    return counts;
  }, []);

  const jumpToQuarter = (id: QuarterId) => {
    setMenuOpen(false);
    setQuarterFilter('all');
    setStatusFilter('all');
    setQuery('');
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F6F1E7] text-[#1F2421]">
      <LoadingScreen lang={lang} />

      {/* ── Top Bar (3-zone contract) ── */}
      <header className="sticky top-0 z-40 h-14 bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#D8CFC0] no-print">
        <div className="h-[3px] w-full bg-[#183933]" aria-hidden="true" />
        <div className="max-w-6xl mx-auto h-[53px] px-4 md:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Back / Wordmark */}
          <a
            href={homeHref}
            className="font-display inline-flex items-center gap-2 text-sm md:text-base font-bold text-[#7B1C24] hover:text-[#29473E] transition-colors whitespace-nowrap shrink-0"
          >
            <BackArrow className="w-4 h-4 shrink-0" />
            <span>{CALENDAR_META.orgShort[lang]}</span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label={lang === 'fa' ? 'ناوبری تقویم' : 'Calendar navigation'}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#2F3531]"
          >
            {CALENDAR_QUARTERS.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => jumpToQuarter(q.id)}
                className="hover:text-[#7B1C24] transition-colors whitespace-nowrap shrink-0"
              >
                {q.shortLabel[lang]}
              </button>
            ))}
            <a
              href="#sources"
              className="hover:text-[#7B1C24] transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'fa' ? 'مآخذ' : 'Sources'}
            </a>
          </nav>

          {/* Zone 3: Language Switch + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center border border-[#C2B6A3] bg-[#FFFFFF]/70 rounded-xs overflow-hidden"
            >
              {(['en', 'fa'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleToggleLang(code)}
                    aria-pressed={active}
                    className={`font-ui min-h-[34px] px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#29473E] text-[#F6F1E7]'
                        : 'text-[#2F3531] hover:text-[#7B1C24]'
                    }`}
                  >
                    {code === 'en' ? 'EN' : 'فا'}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden min-h-[40px] min-w-[40px] flex items-center justify-center text-[#29473E] -me-1"
              aria-label={
                menuOpen
                  ? CALENDAR_META.closeMenu[lang]
                  : CALENDAR_META.openMenu[lang]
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
        <div className="fixed inset-0 z-50 md:hidden no-print">
          <div
            className="absolute inset-0 bg-[#1F2421]/45 backdrop-blur-xs sheet-backdrop"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-x-0 top-0 bg-[#F6F1E7] border-b border-[#D8CFC0] sheet-panel">
            <div className="h-[3px] w-full bg-[#183933]" />
            <div className="h-14 px-5 flex items-center justify-between border-b border-[#D8CFC0]">
              <span className="font-display text-base font-bold text-[#7B1C24]">
                {CALENDAR_META.year[lang]} {CALENDAR_META.title[lang]}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
                aria-label={CALENDAR_META.closeMenu[lang]}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="px-5 py-3 flex flex-col divide-y divide-[#D8CFC0]">
              {CALENDAR_QUARTERS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => jumpToQuarter(q.id)}
                  className="py-3.5 text-start text-base font-display font-semibold text-[#29473E] hover:text-[#7B1C24] transition-colors flex items-center justify-between"
                >
                  <span>{q.heading[lang]}</span>
                  <span className="font-ui text-xs text-[#8C6E3B]">
                    {q.range[lang]}
                  </span>
                </button>
              ))}
              <a
                href="#sources"
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-display font-semibold text-[#29473E] hover:text-[#7B1C24] transition-colors"
              >
                {CALENDAR_META.sourcesTitle[lang]}
              </a>
              <a
                href={CALENDAR_ASSETS.pdf}
                download="Iran-China-2027-Strategic-Calendar-Yalda-Press-Edition.pdf"
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-display font-bold text-[#7B1C24] flex items-center justify-between"
              >
                <span>{CALENDAR_META.downloadPdf[lang]}</span>
                <FileDown className="w-4 h-4" />
              </a>
              <a
                href={homeHref}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-display font-semibold text-[#29473E] flex items-center justify-between"
              >
                <span>{CALENDAR_META.backToBrochure[lang]}</span>
                <BackArrow className="w-4 h-4" />
              </a>
            </nav>
          </div>
        </div>
      )}

      <main className={`lang-transition ${isSwitching ? 'lang-switching' : ''}`}>
        {/* ── COVER HERO (Mirrors PDF Page 1 Pine-Green Editorial Cover) ── */}
        <section className="bg-[#183933] text-[#F6F1E7] border-b border-[#B08D57]/60">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16 lg:py-20 space-y-10">
            {/* Top rule with org title */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#B08D57]/70">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={CALENDAR_ASSETS.logo}
                  alt={CALENDAR_META.orgName[lang]}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full bg-[#F6F1E7] p-0.5 object-contain shrink-0"
                />
                <span className="font-ui text-xs md:text-sm font-semibold text-[#F6F1E7]/92 tracking-wide truncate">
                  {CALENDAR_META.orgName[lang]}
                </span>
              </div>
              <span className="font-ui text-xs text-[#D4B57B] whitespace-nowrap">
                {CALENDAR_META.editionLine[lang]}
              </span>
            </div>

            {/* Centerpiece Title + Pomegranate Emblem */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-9 space-y-4">
                <p className="font-display text-[clamp(3.25rem,8vw,5.25rem)] font-bold leading-none text-[#D4B57B] tabular-nums">
                  {CALENDAR_META.year[lang]}
                </p>
                <h1 className="font-display text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.16] text-[#FFFFFF] text-balance max-w-3xl">
                  {CALENDAR_META.title[lang]}
                </h1>
                <p className="font-ui text-sm md:text-base text-[#E5CFA0] pt-1">
                  {CALENDAR_META.subtitle[lang]}
                </p>
              </div>

              {/* Clean SVG pomegranate emblem inspired by PDF Page 1 */}
              <div className="lg:col-span-3 flex lg:justify-end">
                <div
                  aria-hidden="true"
                  className="w-28 h-28 md:w-36 md:h-36 rounded-full border-2 border-[#D4B57B]/85 flex items-center justify-center bg-[#1F453E]/60"
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="w-24 h-24 md:w-30 md:h-30"
                    fill="none"
                  >
                    <path
                      d="M46 31 L40 16 L51 24 L60 12 L69 24 L80 16 L74 31 Z"
                      fill="#7B1C24"
                      stroke="#D4B57B"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="60"
                      cy="69"
                      r="39"
                      fill="#7B1C24"
                      stroke="#D4B57B"
                      strokeWidth="2.5"
                    />
                    {[
                      [47, 56],
                      [60, 52],
                      [73, 56],
                      [41, 69],
                      [54, 67],
                      [66, 67],
                      [79, 69],
                      [47, 81],
                      [60, 81],
                      [73, 81],
                      [60, 93],
                    ].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="3.6" fill="#D4B57B" />
                    ))}
                  </svg>
                </div>
              </div>
            </div>

            {/* 3 Metrics Row (24 Milestones · 12 Months · 4 Quarters) */}
            <div className="border-t border-b border-[#B08D57]/55 py-6 grid grid-cols-3 gap-4 sm:gap-8 text-center sm:text-start">
              {CALENDAR_META.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#D4B57B] tabular-nums leading-none">
                    {stat.value[lang]}
                  </p>
                  <p className="font-ui text-xs sm:text-sm font-medium text-[#F6F1E7]/90">
                    {stat.label[lang]}
                  </p>
                </div>
              ))}
            </div>

            {/* Intro Paragraph + Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-[14.5px] md:text-[15.5px] leading-[1.82] text-[#F6F1E7]/88 max-w-[65ch]">
                  {CALENDAR_META.intro[lang]}
                </p>
                <p className="font-ui text-xs text-[#D4B57B]">
                  {CALENDAR_META.revisionLabel[lang]}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2.5 no-print">
                <a
                  href={CALENDAR_ASSETS.pdf}
                  download="Iran-China-2027-Strategic-Calendar-Yalda-Press-Edition.pdf"
                  className="font-ui inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-[#D4B57B] text-[#1F2421] text-sm font-bold hover:bg-[#F6F1E7] transition-colors rounded-xs whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>{CALENDAR_META.downloadPdf[lang]}</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="font-ui inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 border border-[#D4B57B]/70 text-[#F6F1E7] text-xs font-semibold hover:bg-[#F6F1E7]/10 transition-colors rounded-xs whitespace-nowrap"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span>{CALENDAR_META.printLabel[lang]}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="font-ui inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 border border-[#D4B57B]/70 text-[#F6F1E7] text-xs font-semibold hover:bg-[#F6F1E7]/10 transition-colors rounded-xs whitespace-nowrap"
                >
                  <QrCode className="w-4 h-4 shrink-0" />
                  <span>{CALENDAR_META.shareLabel[lang]}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── INTERACTIVE FILTER BAR ── */}
        <section className="bg-[#EBE5D9]/80 border-b border-[#D8CFC0] no-print">
          <div className="max-w-6xl mx-auto px-4 md:px-8 py-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Quarter Segmented Tabs */}
              <div className="overflow-x-auto pb-1 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
                <div
                  role="tablist"
                  aria-label={lang === 'fa' ? 'فیلتر فصل' : 'Filter by quarter'}
                  className="inline-flex items-center gap-1 p-1 bg-[#F6F1E7] border border-[#D8CFC0] rounded-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={quarterFilter === 'all'}
                    onClick={() => setQuarterFilter('all')}
                    className={`font-ui min-h-[36px] px-3 text-xs font-semibold whitespace-nowrap shrink-0 rounded-xs transition-colors ${
                      quarterFilter === 'all'
                        ? 'bg-[#29473E] text-[#F6F1E7]'
                        : 'text-[#3B403C] hover:text-[#7B1C24]'
                    }`}
                  >
                    {CALENDAR_META.allQuarters[lang]}
                  </button>
                  {CALENDAR_QUARTERS.map((q) => {
                    const active = quarterFilter === q.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setQuarterFilter(q.id)}
                        className={`font-ui min-h-[36px] px-3 text-xs font-semibold whitespace-nowrap shrink-0 rounded-xs transition-colors ${
                          active
                            ? 'bg-[#29473E] text-[#F6F1E7]'
                            : 'text-[#3B403C] hover:text-[#7B1C24]'
                        }`}
                      >
                        {q.shortLabel[lang]} ({formatCalendarDigits(6, lang)})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-72 shrink-0">
                <Search
                  className={`w-4 h-4 text-[#565B57] absolute top-1/2 -translate-y-1/2 ${
                    rtl ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={CALENDAR_META.searchPlaceholder[lang]}
                  className={`w-full min-h-[42px] bg-[#FFFFFF] border border-[#C2B6A3] text-sm text-[#1F2421] placeholder:text-[#787C79] rounded-xs focus:border-[#29473E] ${
                    rtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
                  }`}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={CALENDAR_META.clearSearch[lang]}
                    className={`absolute top-1/2 -translate-y-1/2 p-1 text-[#565B57] hover:text-[#7B1C24] ${
                      rtl ? 'left-2.5' : 'right-2.5'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Status Filter Controls */}
            <div className="overflow-x-auto pb-1 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
              <div
                role="group"
                aria-label={lang === 'fa' ? 'فیلتر وضعیت' : 'Filter by status'}
                className="inline-flex items-center gap-1.5"
              >
                <button
                  type="button"
                  aria-pressed={statusFilter === 'all'}
                  onClick={() => setStatusFilter('all')}
                  className={`font-ui min-h-[34px] px-3 text-xs font-medium whitespace-nowrap shrink-0 rounded-xs border transition-colors ${
                    statusFilter === 'all'
                      ? 'bg-[#7B1C24] text-[#F6F1E7] border-[#7B1C24]'
                      : 'bg-[#F6F1E7] text-[#3B403C] border-[#D8CFC0] hover:border-[#7B1C24]'
                  }`}
                >
                  {CALENDAR_META.allStatuses[lang]}
                </button>
                {STATUS_ORDER.map((st) => {
                  const meta = STATUS_META[st];
                  const active = statusFilter === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStatusFilter(st)}
                      className={`font-ui min-h-[34px] px-3 text-xs font-medium whitespace-nowrap shrink-0 rounded-xs border transition-colors ${
                        active
                          ? `${meta.bgClass} ${meta.textClass} border-current font-semibold`
                          : 'bg-[#F6F1E7] text-[#3B403C] border-[#D8CFC0] hover:border-[#29473E]'
                      }`}
                    >
                      {meta.label[lang]} ({formatCalendarDigits(statusCounts[st], lang)})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── QUARTERLY MILESTONE TABLES (PDF Pages 2–5) ── */}
        <section className="bg-[#F6F1E7] py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 md:px-8 space-y-14 md:space-y-18">
            {visibleQuarters.length === 0 ? (
              <div className="py-16 text-center border border-[#D8CFC0] bg-[#FFFFFF]/70 rounded-xs space-y-4">
                <p className="text-sm text-[#565B57]">
                  {CALENDAR_META.noResults[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuarterFilter('all');
                    setStatusFilter('all');
                    setQuery('');
                  }}
                  className="font-ui min-h-[40px] px-5 bg-[#29473E] text-[#F6F1E7] text-xs font-semibold rounded-xs hover:bg-[#7B1C24] transition-colors"
                >
                  {CALENDAR_META.allQuarters[lang]}
                </button>
              </div>
            ) : (
              visibleQuarters.map((quarter) => {
                const items = filteredMilestones.filter(
                  (m) => m.quarter === quarter.id
                );
                return (
                  <div
                    key={quarter.id}
                    id={quarter.id}
                    className="scroll-mt-20 space-y-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#B08D57]/80">
                      <h2 className="font-display text-2xl md:text-3xl font-bold text-[#7B1C24]">
                        {quarter.heading[lang]}
                      </h2>
                      <p className="font-ui text-xs md:text-sm text-[#565B57]">
                        {quarter.subtitle[lang]}
                      </p>
                    </div>

                    <div className="border border-[#D8CFC0] rounded-xs overflow-hidden bg-[#FFFFFF]/80">
                      {/* Table Header (desktop) */}
                      <div className="hidden md:grid grid-cols-12 bg-[#183933] text-[#F6F1E7] font-ui text-xs font-semibold px-4 py-3 gap-4">
                        <div className="col-span-1 text-center">
                          {CALENDAR_META.colNo[lang]}
                        </div>
                        <div className="col-span-3">
                          {CALENDAR_META.colDateStatus[lang]}
                        </div>
                        <div className="col-span-8">
                          {CALENDAR_META.colMilestone[lang]}
                        </div>
                      </div>

                      <div className="divide-y divide-[#D8CFC0]">
                        {items.map((item, idx) => {
                          const status = STATUS_META[item.status];
                          return (
                            <article
                              key={item.no}
                              className={`grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-4 py-4 md:py-5 items-start ${
                                idx % 2 === 0
                                  ? 'bg-[#FFFFFF]/85'
                                  : 'bg-[#EBE5D9]/55'
                              }`}
                            >
                              {/* No. */}
                              <div className="hidden md:flex col-span-1 justify-center pt-0.5">
                                <span className="font-ui text-sm font-bold text-[#7B1C24] tabular-nums">
                                  {formatCalendarDigits(item.no, lang)}
                                </span>
                              </div>

                              {/* Date & Status */}
                              <div className="md:col-span-3 space-y-2">
                                <div className="flex items-center gap-2 md:hidden">
                                  <span className="font-ui text-xs font-bold text-[#7B1C24] tabular-nums">
                                    #{formatCalendarDigits(item.no, lang)}
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="text-[#C2B6A3]"
                                  >
                                    ·
                                  </span>
                                  <span
                                    className={`font-ui text-xs font-semibold px-2 py-0.5 rounded-xs ${status.bgClass} ${status.textClass}`}
                                  >
                                    {status.label[lang]}
                                  </span>
                                </div>

                                <div className="space-y-0.5 text-xs md:text-[13px] tabular-nums">
                                  <p
                                    dir="ltr"
                                    className={`font-semibold text-[#1F2421] ${
                                      rtl ? 'text-right' : 'text-left'
                                    }`}
                                  >
                                    {item.gregorian}
                                  </p>
                                  <p
                                    dir="ltr"
                                    className={`text-[#565B57] ${
                                      rtl ? 'text-right' : 'text-left'
                                    }`}
                                  >
                                    {formatCalendarDigits(item.jalali, lang)}{' '}
                                    <span className="text-[11px] text-[#8C6E3B]">
                                      ({CALENDAR_META.jalaliLabel[lang]})
                                    </span>
                                  </p>
                                </div>

                                <div className="hidden md:block">
                                  <span
                                    className={`inline-block font-ui text-[11.5px] font-semibold px-2.5 py-1 rounded-xs ${status.bgClass} ${status.textClass}`}
                                  >
                                    {status.label[lang]}
                                  </span>
                                </div>
                              </div>

                              {/* Title & Output */}
                              <div className="md:col-span-8 space-y-1.5">
                                <h3 className="font-display text-[15.5px] md:text-[16.5px] font-bold text-[#7B1C24] leading-snug">
                                  {item.title[lang]}
                                  {item.refs && item.refs.length > 0 && (
                                    <span className="ms-1.5 font-ui text-xs font-semibold text-[#29473E] whitespace-nowrap">
                                      [
                                      {item.refs.map((refId, rIdx) => (
                                        <span key={refId}>
                                          {rIdx > 0 && (rtl ? '، ' : ', ')}
                                          <a
                                            href={`#source-${refId}`}
                                            className="hover:text-[#7B1C24] underline decoration-[#B08D57] underline-offset-2"
                                          >
                                            {formatCalendarDigits(refId, lang)}
                                          </a>
                                        </span>
                                      ))}
                                      ]
                                    </span>
                                  )}
                                </h3>
                                <p className="text-sm leading-[1.72] text-[#2F3531] max-w-[70ch]">
                                  {item.output[lang]}
                                </p>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* ── SOURCES & IMPLEMENTATION NOTES (PDF Page 6) ── */}
        <section
          id="sources"
          className="scroll-mt-16 bg-[#EBE5D9]/65 border-t border-[#D8CFC0] py-14 md:py-18"
        >
          <div className="max-w-6xl mx-auto px-4 md:px-8 space-y-7">
            <div className="space-y-2 pb-4 border-b border-[#B08D57]/80">
              <p className="font-ui text-xs font-semibold text-[#8C6E3B]">
                {CALENDAR_META.sourcesCutoff[lang]}
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#7B1C24]">
                {CALENDAR_META.sourcesTitle[lang]}
              </h2>
              <p className="text-sm md:text-[15px] leading-[1.8] text-[#2F3531] max-w-[75ch] pt-1">
                {CALENDAR_META.sourcesDisclaimer[lang]}
              </p>
            </div>

            <ol className="border border-[#D8CFC0] rounded-xs divide-y divide-[#D8CFC0] bg-[#FFFFFF]/80 overflow-hidden">
              {CALENDAR_SOURCES.map((source, idx) => (
                <li
                  key={source.id}
                  id={`source-${source.id}`}
                  className={`scroll-mt-20 px-4 py-3.5 md:px-5 md:py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 ${
                    idx % 2 === 0 ? 'bg-[#FFFFFF]/85' : 'bg-[#F6F1E7]/85'
                  }`}
                >
                  <span className="font-ui text-xs font-bold text-[#7B1C24] tabular-nums shrink-0 w-8">
                    [{formatCalendarDigits(source.id, lang)}]
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-sm leading-relaxed text-[#1F2421]">
                      {source.label[lang]}
                    </p>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex items-center gap-1 font-ui text-xs font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors"
                    >
                      <span>{CALENDAR_META.sourceLinkLabel[lang]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>{source.domain}</span>
                    </a>
                  </div>
                </li>
              ))}
            </ol>

            {/* Operational Notes */}
            <div className="bg-[#EFE6D5] border border-[#D8CFC0] px-5 py-4 rounded-xs space-y-1">
              <p className="font-ui text-xs font-semibold text-[#7B1C24]">
                {CALENDAR_META.operationalNotesLabel[lang]}
              </p>
              <p className="text-sm leading-[1.75] text-[#2F3531]">
                {CALENDAR_META.operationalNotes[lang]}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-[#183933] text-[#F6F1E7] border-t border-[#B08D57]/60 py-10 px-4 md:px-8 no-print">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-[#D4B57B]">
              {CALENDAR_META.orgName[lang]}
            </p>
            <p className="font-ui text-xs text-[#F6F1E7]/75">
              {CALENDAR_META.footerLine[lang]}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={homeHref}
              className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-4 border border-[#D4B57B]/60 text-xs font-semibold text-[#F6F1E7] hover:bg-[#F6F1E7]/10 transition-colors rounded-xs whitespace-nowrap"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{CALENDAR_META.backToBrochure[lang]}</span>
            </a>
            <a
              href={yaldaHref}
              className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-4 border border-[#D4B57B]/60 text-xs font-semibold text-[#F6F1E7] hover:bg-[#F6F1E7]/10 transition-colors rounded-xs whitespace-nowrap"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>{CALENDAR_META.eventLink[lang]}</span>
            </a>
            <a
              href={CALENDAR_ASSETS.pdf}
              download="Iran-China-2027-Strategic-Calendar-Yalda-Press-Edition.pdf"
              className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-4 bg-[#D4B57B] text-[#1F2421] text-xs font-bold hover:bg-[#F6F1E7] transition-colors rounded-xs whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{CALENDAR_META.downloadPdf[lang]}</span>
            </a>
          </div>
        </div>
      </footer>

      <ShareModal
        lang={lang}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        titleOverride={CALENDAR_META.shareTitle[lang]}
        hintOverride={CALENDAR_META.shareHint[lang]}
        shareTitleOverride={`${CALENDAR_META.year[lang]} ${CALENDAR_META.title[lang]}`}
        shareTextOverride={CALENDAR_META.subtitle[lang]}
      />
    </div>
  );
}

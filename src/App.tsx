import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileDown,
  Printer,
  QrCode,
  Search,
  X,
} from 'lucide-react';
import {
  CONFIRMED_GUESTS,
  GUEST_CATEGORIES,
  GuestCategoryId,
  SUPPLEMENTARY_META,
} from './data/yaldaGuests';
import {
  LANG_META,
  LANG_ORDER,
  Language,
  formatDigits,
  isRtl,
  isValidLang,
} from './data/yaldaTypes';
import {
  ABOUT_SECTION,
  EVENT_INFO,
  INITIATIVES_SECTION,
  ORGANISERS_SECTION,
  SCHEDULE_SECTION,
  SPEAKERS_SECTION,
  SPONSORS_TIERS,
  UTILITY_COPY,
} from './data/yaldaProgramme';
import { Header } from './components/Header';
import { YaldaBackRosette, YaldaMotif } from './components/YaldaMotif';
import { ClubFormSection } from './components/ClubFormSection';
import { ShareModal } from './components/ShareModal';
import { LoadingScreen } from './components/LoadingScreen';
import { copyToClipboard, downloadVCard } from './utils/vcard';

const STORAGE_LANG_KEY = 'ictt_yalda_lang';

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (isValidLang(queryLang)) return queryLang;
  const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
  if (isValidLang(saved)) return saved;
  return 'en';
}

function formatTimeRange(range: string, lang: Language): string {
  const [start, end] = range.split('–');
  const conn = SCHEDULE_SECTION.toConnector[lang];
  const sep = isRtl(lang) ? ` ${conn} ` : conn;
  return `${formatDigits(start, lang)}${sep}${formatDigits(end, lang)}`;
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [isSwitching, setIsSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Guest directory filters
  const [guestCategory, setGuestCategory] = useState<GuestCategoryId>('all');
  const [guestQuery, setGuestQuery] = useState('');
  const [showAllGuests, setShowAllGuests] = useState(false);

  // Initiatives filter
  const [initGroup, setInitGroup] = useState<
    'all' | 'education' | 'science' | 'trade' | 'women'
  >('all');

  const [shareOpen, setShareOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = LANG_META[lang].dir;
    document.title = `${EVENT_INFO.editionTag[lang]} — ${EVENT_INFO.orgName[lang]}`;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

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
    return () => {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const handleToggleLang = (next: Language) => {
    if (next === lang) return;
    setIsSwitching(true);
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
    }
    switchTimerRef.current = window.setTimeout(() => {
      setLang(next);
      window.requestAnimationFrame(() => setIsSwitching(false));
    }, 120);
  };

  const filteredGuests = useMemo(() => {
    const q = guestQuery.trim().toLowerCase();
    return CONFIRMED_GUESTS.filter((g) => {
      if (guestCategory !== 'all' && g.category !== guestCategory) return false;
      if (!q) return true;
      if (String(g.no) === q) return true;
      return LANG_ORDER.some(
        (code) =>
          g.name[code].toLowerCase().includes(q) ||
          g.role[code].toLowerCase().includes(q)
      );
    });
  }, [guestCategory, guestQuery]);

  const visibleGuests =
    guestQuery.trim() || guestCategory !== 'all' || showAllGuests
      ? filteredGuests
      : filteredGuests.slice(0, 24);

  const filteredInitiatives = useMemo(() => {
    if (initGroup === 'all') return INITIATIVES_SECTION.items;
    return INITIATIVES_SECTION.items.filter((item) => item.group === initGroup);
  }, [initGroup]);

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(window.location.href);
    if (ok) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    }
  };

  const rtl = isRtl(lang);

  return (
    <div id="top" className="min-h-screen bg-[#F6F1E7] text-[#1F2421]">
      <LoadingScreen lang={lang} />
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        progress={scrollProgress}
      />

      <main className={`lang-transition ${isSwitching ? 'lang-switching' : ''}`}>
        {/* ── COVER PAGE (PDF Page 1 / 25 / 49 / 73 / 97) ── */}
        <section className="bg-[#F6F1E7]">
          <div className="max-w-4xl mx-auto px-5 md:px-8 pt-8 pb-7 md:pt-11 md:pb-9 text-center space-y-3.5">
            <div className="flex justify-center">
              <img
                src={EVENT_INFO.logoPath}
                alt={EVENT_INFO.orgName[lang]}
                className="h-24 md:h-28 w-auto object-contain"
              />
            </div>

            <p className="font-display text-lg md:text-2xl font-bold text-[#7B1C24]">
              {EVENT_INFO.orgName[lang]}
            </p>

            <h1 className="font-cover-title text-[clamp(3.1rem,8vw,5.25rem)] text-[#7B1C24] leading-[1.06] pt-1">
              {EVENT_INFO.title[lang]}
            </h1>

            <p className="font-display text-xl md:text-3xl font-semibold text-[#29473E] text-balance">
              {EVENT_INFO.subtitle[lang]}
            </p>

            <div className="pt-2 space-y-1 text-sm md:text-[15px] font-semibold text-[#29473E]">
              <p className="tabular-nums">{EVENT_INFO.dateLine[lang]}</p>
              <p className="tabular-nums">{EVENT_INFO.timeVenueLine[lang]}</p>
            </div>
          </div>

          {/* Pine Lattice + Persian Arch / Pomegranate / Chinese Pagoda Motif */}
          <YaldaMotif />

          {/* Invited Guests & Speakers Summary Band (New in 120-page PDF) */}
          <div className="bg-[#F6F1E7]">
            <div className="max-w-3xl mx-auto px-5 md:px-8 py-7 md:py-9 text-center space-y-2.5">
              <p className="font-display text-base md:text-lg font-bold text-[#7B1C24]">
                {EVENT_INFO.coverGuestsHeading[lang]}
              </p>
              <p className="text-sm md:text-[15px] leading-relaxed text-[#2F3531]">
                {EVENT_INFO.coverGuestsDesc[lang]}
              </p>
              <p className="text-sm md:text-[15px] font-semibold leading-relaxed text-[#1F2421] pt-0.5">
                {EVENT_INFO.coverSpeakersLine[lang]}
              </p>
            </div>
          </div>

          {/* Deep Crimson 3-Tier Sponsor Band (Includes new Event Sponsors!) */}
          <div className="bg-[#7B1C24] text-[#F6F1E7]">
            <div className="max-w-4xl mx-auto px-5 md:px-8 py-8 md:py-10 text-center space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-0 sm:divide-x sm:divide-[#D4B57B]/45 sm:rtl:divide-x-reverse">
                <div className="space-y-1 sm:px-6">
                  <p className="text-xs md:text-sm font-medium text-[#E5CFA0]">
                    {SPONSORS_TIERS.principalLabel[lang]}
                  </p>
                  <p className="font-display text-xl md:text-2xl font-bold text-[#FFFFFF]">
                    {SPONSORS_TIERS.principalName[lang]}
                  </p>
                </div>
                <div className="space-y-1 sm:px-6">
                  <p className="text-xs md:text-sm font-medium text-[#E5CFA0]">
                    {SPONSORS_TIERS.strategicSponsorLabel[lang]}
                  </p>
                  <p className="font-display text-xl md:text-2xl font-bold text-[#FFFFFF]">
                    {SPONSORS_TIERS.strategicSponsorName[lang]}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#D4B57B]/50 pt-5 space-y-2.5">
                <p className="text-xs md:text-sm font-medium text-[#E5CFA0]">
                  {SPONSORS_TIERS.strategicPartnersLabel[lang]}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs md:text-sm text-[#F6F1E7]/95 max-w-3xl mx-auto">
                  {SPONSORS_TIERS.strategicPartners.map((partner, idx) => (
                    <p key={idx}>{partner[lang]}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#D4B57B]/50 pt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
                <span className="text-xs md:text-sm font-medium text-[#E5CFA0]">
                  {SPONSORS_TIERS.eventSponsorsLabel[lang]}
                </span>
                <span className="font-display text-base md:text-lg font-bold text-[#FFFFFF]">
                  {SPONSORS_TIERS.eventSponsorsNames[lang]}
                </span>
              </div>
            </div>
          </div>

          {/* Quick NFC Table Utility Bar */}
          <div className="bg-[#EBE5D9] border-b border-[#D8CFC0] no-print">
            <div className="max-w-5xl mx-auto px-4 md:px-8 py-3.5 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={`./?lang=${lang === 'fa' ? 'fa' : 'en'}`}
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-semibold hover:border-[#29473E] hover:text-[#7B1C24] transition-colors rounded-xs whitespace-nowrap"
              >
                <span>
                  {lang === 'fa'
                    ? '→ بروشور اندیشکده'
                    : lang === 'zh'
                    ? '← 智库手册'
                    : lang === 'ur'
                    ? '→ تھنک ٹینک بروشر'
                    : lang === 'tg'
                    ? '← Брошураи марказ'
                    : '← Think Tank Brochure'}
                </span>
              </a>
              <a
                href={EVENT_INFO.fullPdfPath}
                download
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-4 bg-[#29473E] text-[#F6F1E7] text-xs font-semibold hover:bg-[#7B1C24] transition-colors rounded-xs whitespace-nowrap"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.downloadPdf[lang]}</span>
              </a>
              <button
                type="button"
                onClick={downloadVCard}
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.saveContact[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.shareQr[lang]}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#29473E]" />
                    <span>{UTILITY_COPY.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{UTILITY_COPY.copyLink[lang]}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="font-ui hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.printView[lang]}</span>
              </button>
            </div>
          </div>
        </section>

        {/* ── PAGE 02 | YALDA & INTERGENERATIONAL BONDS + CONTENTS ── */}
        <section
          id="about"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-7">
            <h2 className="font-display text-3xl md:text-[2.5rem] font-bold text-[#7B1C24] leading-tight">
              {ABOUT_SECTION.title[lang]}
            </h2>

            <div className="space-y-4 text-[15px] md:text-[16px] leading-[1.85] text-[#2F3531]">
              <p>{ABOUT_SECTION.p1[lang]}</p>
              <p>{ABOUT_SECTION.p2[lang]}</p>
            </div>

            <ul className="space-y-2.5 ps-2">
              {ABOUT_SECTION.questions.map((q, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[15px] md:text-[16px] text-[#1F2421] leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 bg-[#B08D57] rotate-45 mt-2.5 shrink-0"
                  />
                  <span>{q[lang]}</span>
                </li>
              ))}
            </ul>

            <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-4 text-sm md:text-[15px] leading-relaxed text-[#2F3531]">
              {ABOUT_SECTION.unescoNote[lang]}
            </div>

            {/* Dotted-Leader Table of Contents */}
            <div className="pt-4 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#7B1C24]">
                {ABOUT_SECTION.tocTitle[lang]}
              </h3>
              <ul className="divide-y divide-dotted divide-[#B08D57]/75 border-t border-b border-dotted border-[#B08D57]/75">
                {ABOUT_SECTION.tocItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={
                        item.pages === '18A'
                          ? (e) => {
                              e.preventDefault();
                              setGuestCategory('supplementary');
                              setGuestQuery('');
                              document
                                .getElementById('guests')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }
                          : undefined
                      }
                      className="py-3 flex items-center justify-between gap-4 group"
                    >
                      <span className="text-sm md:text-[15px] text-[#1F2421] group-hover:text-[#7B1C24] transition-colors">
                        {item.label[lang]}
                      </span>
                      <span className="font-ui text-xs md:text-sm font-bold text-[#7B1C24] tabular-nums whitespace-nowrap shrink-0">
                        {formatDigits(item.pages, lang)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── PAGE 03 | EXACT TIMED PROGRAMME SCHEDULE (17:00–19:00) ── */}
        <section
          id="schedule"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-7">
            <h2 className="font-display text-3xl md:text-[2.5rem] font-bold text-[#7B1C24] leading-tight">
              {SCHEDULE_SECTION.title[lang]}
            </h2>

            <div className="border border-[#D8CFC0] rounded-xs overflow-hidden">
              <div className="hidden md:grid grid-cols-12 bg-[#29473E] text-[#F6F1E7] font-ui text-xs font-semibold px-4 py-3 gap-4 items-center">
                <div className="col-span-1 text-center">
                  {SCHEDULE_SECTION.colRow[lang]}
                </div>
                <div className="col-span-3">{SCHEDULE_SECTION.colTime[lang]}</div>
                <div className="col-span-2 text-center">
                  {SCHEDULE_SECTION.colDuration[lang]}
                </div>
                <div className="col-span-6">
                  {SCHEDULE_SECTION.colDescription[lang]}
                </div>
              </div>

              <div className="divide-y divide-[#D8CFC0]">
                {SCHEDULE_SECTION.rows.map((item, idx) => (
                  <div
                    key={item.row}
                    className={`px-4 py-3.5 md:py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 items-center text-sm ${
                      item.highlighted
                        ? 'bg-[#F2E4E4]'
                        : idx % 2 === 0
                        ? 'bg-[#FFFFFF]/80'
                        : 'bg-[#EBE5D9]/75'
                    }`}
                  >
                    <div className="hidden md:block col-span-1 text-center font-ui text-xs font-bold text-[#7B1C24] tabular-nums">
                      {formatDigits(item.row, lang)}
                    </div>
                    <div className="md:col-span-3 flex items-center justify-between md:justify-start gap-2">
                      <span className="font-ui text-xs md:text-sm font-semibold text-[#1F2421] tabular-nums">
                        {formatTimeRange(item.timeRange, lang)}
                      </span>
                      <span className="md:hidden font-ui text-[11px] font-semibold text-[#7B1C24] tabular-nums">
                        {formatDigits(item.durationMin, lang)}{' '}
                        {lang === 'en' ? 'min' : lang === 'zh' ? '分钟' : lang === 'tg' ? 'дақ.' : 'دقیقه'}
                      </span>
                    </div>
                    <div className="hidden md:block col-span-2 text-center font-ui text-xs font-semibold text-[#565B57] tabular-nums">
                      {formatDigits(item.durationMin, lang)}
                    </div>
                    <div
                      className={`md:col-span-6 leading-relaxed ${
                        item.highlighted
                          ? 'font-semibold text-[#7B1C24]'
                          : 'text-[#2F3531]'
                      }`}
                    >
                      {item.description[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-4 text-sm leading-relaxed text-[#2F3531]">
              {SCHEDULE_SECTION.footnote[lang]}
            </div>
          </div>
        </section>

        {/* ── PAGE 04 | SPEAKERS AND SPECIAL PRESENTATIONS ── */}
        <section
          id="speakers"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-8">
            <h2 className="font-display text-3xl md:text-[2.5rem] font-bold text-[#7B1C24] leading-tight">
              {SPEAKERS_SECTION.title[lang]}
            </h2>

            <div className="border-t border-[#D8CFC0] pt-6 space-y-3">
              <h3 className="font-display text-lg md:text-xl font-bold text-[#7B1C24]">
                {SPEAKERS_SECTION.openingHeading[lang]}
              </h3>
              <ul className="space-y-2.5">
                {SPEAKERS_SECTION.speakers.map((sp, idx) => (
                  <li key={idx} className="space-y-0.5">
                    <p
                      className={`text-[15px] md:text-[16px] text-[#1F2421] ${
                        sp.highlight ? 'font-bold' : 'font-medium'
                      }`}
                    >
                      {sp.name[lang]}
                    </p>
                    {sp.role && (
                      <p className="text-sm text-[#565B57] leading-relaxed">
                        {sp.role[lang]}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#D8CFC0] pt-6 space-y-2">
              <h3 className="font-display text-lg md:text-xl font-bold text-[#7B1C24]">
                {SPEAKERS_SECTION.taiKaiTitle[lang]}
              </h3>
              <p className="text-[15px] leading-[1.85] text-[#2F3531] max-w-[70ch]">
                {SPEAKERS_SECTION.taiKaiBody[lang]}
              </p>
            </div>

            <div className="border-t border-[#D8CFC0] pt-6 space-y-2">
              <h3 className="font-display text-lg md:text-xl font-bold text-[#7B1C24]">
                {SPEAKERS_SECTION.gamaTitle[lang]}
              </h3>
              <p className="text-[15px] leading-[1.85] text-[#2F3531] max-w-[70ch]">
                {SPEAKERS_SECTION.gamaBody[lang]}
              </p>
            </div>

            <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] p-6 space-y-2">
              <h3 className="font-display text-base md:text-lg font-bold text-[#7B1C24]">
                {SPEAKERS_SECTION.privacyTitle[lang]}
              </h3>
              <p className="text-sm md:text-[15px] leading-[1.8] text-[#2F3531]">
                {SPEAKERS_SECTION.privacyBody[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* ── PAGE 05 | ORGANISERS AND HOSTS ── */}
        <section
          id="organisers"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-3xl md:text-[2.5rem] font-bold text-[#7B1C24] leading-tight">
                {ORGANISERS_SECTION.title[lang]}
              </h2>
              <p className="font-display text-base md:text-lg font-bold text-[#7B1C24] pt-1">
                {EVENT_INFO.orgName[lang]}
              </p>
              <p className="text-[15px] leading-[1.85] text-[#2F3531] max-w-[70ch]">
                {ORGANISERS_SECTION.lead[lang]}
              </p>
            </div>

            <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-4 text-sm md:text-[15px] leading-[1.8] text-[#2F3531]">
              {ORGANISERS_SECTION.hostingCallout[lang]}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-1">
              <div className="space-y-3">
                <h3 className="font-display text-base md:text-lg font-bold text-[#7B1C24] border-b border-[#D8CFC0] pb-2">
                  {ORGANISERS_SECTION.leadershipTitle[lang]}
                </h3>
                <ul className="space-y-2.5">
                  {ORGANISERS_SECTION.leadership.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline justify-between gap-4 text-sm md:text-[15px]"
                    >
                      <span className="text-[#565B57]">{item.role[lang]}</span>
                      <span className="font-semibold text-[#1F2421]">
                        {item.name[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-base md:text-lg font-bold text-[#7B1C24] border-b border-[#D8CFC0] pb-2">
                  {ORGANISERS_SECTION.departmentsTitle[lang]}
                </h3>
                <ul className="space-y-2.5">
                  {ORGANISERS_SECTION.departments.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline justify-between gap-4 text-sm md:text-[15px]"
                    >
                      <span className="text-[#565B57]">{item.role[lang]}</span>
                      <span className="font-semibold text-[#1F2421]">
                        {item.name[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-display text-base md:text-lg font-bold text-[#7B1C24] border-b border-[#D8CFC0] pb-2">
                {ORGANISERS_SECTION.workingGroupsTitle[lang]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2.5">
                {ORGANISERS_SECTION.workingGroups.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-baseline justify-between gap-4 text-sm md:text-[15px] py-1 border-b border-[#EBE5D9]"
                  >
                    <span className="text-[#565B57]">{item.group[lang]}</span>
                    <span className="font-semibold text-[#1F2421] whitespace-nowrap">
                      {item.lead[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PAGE 06 | SPONSORS, PARTNERS & INVITED INSTITUTIONS ── */}
        <section
          id="sponsors"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-6">
            <h2 className="font-display text-3xl md:text-[2.5rem] font-bold text-[#7B1C24] leading-tight">
              {SPONSORS_TIERS.title[lang]}
            </h2>

            <div className="divide-y divide-[#D8CFC0] border-t border-b border-[#D8CFC0]">
              <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                <span className="md:col-span-4 text-sm font-bold text-[#7B1C24]">
                  {SPONSORS_TIERS.principalLabel[lang]}
                </span>
                <span className="md:col-span-8 text-[15px] font-medium text-[#1F2421]">
                  {SPONSORS_TIERS.principalName[lang]}
                </span>
              </div>

              <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                <span className="md:col-span-4 text-sm font-bold text-[#7B1C24]">
                  {SPONSORS_TIERS.strategicSponsorLabel[lang]}
                </span>
                <span className="md:col-span-8 text-[15px] font-medium text-[#1F2421]">
                  {SPONSORS_TIERS.strategicSponsorName[lang]}
                </span>
              </div>

              <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                <span className="md:col-span-4 text-sm font-bold text-[#7B1C24]">
                  {SPONSORS_TIERS.eventSponsorsLabel[lang]}
                </span>
                <span className="md:col-span-8 text-[15px] font-medium text-[#1F2421]">
                  {SPONSORS_TIERS.eventSponsorsNames[lang]}
                </span>
              </div>

              <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start">
                <span className="md:col-span-4 text-sm font-bold text-[#7B1C24]">
                  {SPONSORS_TIERS.strategicPartnersLabel[lang]}
                </span>
                <ul className="md:col-span-8 space-y-1.5 text-[15px] text-[#2F3531]">
                  {SPONSORS_TIERS.strategicPartners.map((p, idx) => (
                    <li key={idx}>{p[lang]}</li>
                  ))}
                </ul>
              </div>

              <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                <span className="md:col-span-4 text-sm font-bold text-[#7B1C24]">
                  {SPONSORS_TIERS.logisticsLabel[lang]}
                </span>
                <span className="md:col-span-8 text-[15px] text-[#2F3531] leading-relaxed">
                  {SPONSORS_TIERS.logisticsValue[lang]}
                </span>
              </div>

              <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start">
                <span className="md:col-span-4 text-sm font-bold text-[#7B1C24]">
                  {SPONSORS_TIERS.invitedLabel[lang]}
                </span>
                <div className="md:col-span-8 space-y-2.5">
                  {SPONSORS_TIERS.invitedGroups.map((grp, idx) => (
                    <p
                      key={idx}
                      className="text-sm md:text-[15px] text-[#2F3531] leading-relaxed border-s-2 border-[#B08D57]/75 ps-3"
                    >
                      {grp[lang]}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PAGES 07–18 & 18A | 131 GUEST, INSTITUTION & HOST DIRECTORY (111 main + 20 supplementary) ── */}
        <section
          id="guests"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-6">
            <div className="space-y-2">
              <p className="font-ui text-xs font-semibold text-[#8C6E3B]">
                {UTILITY_COPY.guestDirectoryKicker[lang]}
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-[#7B1C24]">
                {UTILITY_COPY.guestDirectoryTitle[lang]}
              </h2>
            </div>

            {/* Search + Category Tabs */}
            <div className="space-y-3 no-print">
              <div className="relative max-w-md">
                <Search
                  className={`w-4 h-4 text-[#565B57] absolute top-1/2 -translate-y-1/2 ${
                    rtl ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type="search"
                  value={guestQuery}
                  onChange={(e) => setGuestQuery(e.target.value)}
                  placeholder={UTILITY_COPY.searchPlaceholder[lang]}
                  className={`w-full min-h-[44px] bg-[#FFFFFF] border border-[#C2B6A3] text-sm text-[#1F2421] placeholder:text-[#787C79] rounded-xs focus:border-[#29473E] ${
                    rtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
                  }`}
                />
                {guestQuery && (
                  <button
                    type="button"
                    onClick={() => setGuestQuery('')}
                    aria-label={UTILITY_COPY.clearSearch[lang]}
                    className={`absolute top-1/2 -translate-y-1/2 p-1 text-[#565B57] hover:text-[#7B1C24] ${
                      rtl ? 'left-2.5' : 'right-2.5'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0">
                <div
                  role="tablist"
                  aria-label={UTILITY_COPY.guestDirectoryKicker[lang]}
                  className="inline-flex items-center gap-1 p-1 bg-[#EBE5D9] border border-[#D8CFC0] rounded-xs"
                >
                  {GUEST_CATEGORIES.map((cat) => {
                    const active = guestCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setGuestCategory(cat.id)}
                        className={`font-ui min-h-[38px] px-3.5 text-xs font-medium whitespace-nowrap shrink-0 rounded-xs transition-colors ${
                          active
                            ? 'bg-[#29473E] text-[#F6F1E7]'
                            : 'text-[#3B403C] hover:text-[#7B1C24]'
                        }`}
                      >
                        {cat.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {guestCategory === 'supplementary' && (
              <div
                id="guests-supplementary"
                className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-4 text-xs md:text-sm leading-relaxed text-[#2F3531]"
              >
                {SUPPLEMENTARY_META.disclaimer[lang]}
              </div>
            )}

            {/* 3-Column Directory Table matching 125-page Final Reviewed PDF */}
            <div className="border border-[#D8CFC0] rounded-xs overflow-hidden">
              <div className="hidden md:grid grid-cols-12 bg-[#29473E] text-[#F6F1E7] font-ui text-xs font-semibold px-4 py-3 gap-4">
                <div className="col-span-1 text-center">
                  {UTILITY_COPY.colNo[lang]}
                </div>
                <div className="col-span-4">{UTILITY_COPY.colName[lang]}</div>
                <div className="col-span-7">{UTILITY_COPY.colRole[lang]}</div>
              </div>

              {visibleGuests.length === 0 ? (
                <div className="py-10 px-4 text-center text-sm text-[#565B57] bg-[#FFFFFF]">
                  {UTILITY_COPY.noResults[lang]}
                </div>
              ) : (
                <div className="divide-y divide-[#D8CFC0]">
                  {visibleGuests.map((guest, idx) => (
                    <div
                      key={guest.no}
                      className={`px-4 py-3 md:py-3.5 grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-4 items-baseline text-sm ${
                        guest.highlight
                          ? 'bg-[#EFE5D3]'
                          : idx % 2 === 0
                          ? 'bg-[#FFFFFF]/75'
                          : 'bg-[#EBE5D9]/75'
                      }`}
                    >
                      <div className="hidden md:block col-span-1 text-center font-ui text-xs font-bold text-[#7B1C24] tabular-nums">
                        {formatDigits(guest.no, lang)}
                      </div>
                      <div className="md:col-span-4 flex items-baseline gap-2 flex-wrap">
                        <span className="md:hidden font-ui text-xs font-bold text-[#7B1C24] tabular-nums shrink-0">
                          {formatDigits(guest.no, lang)}.
                        </span>
                        <span className="font-semibold text-[#1F2421] leading-snug">
                          {guest.name[lang]}
                        </span>
                        {guest.highlight && (
                          <span className="font-ui text-[10px] font-semibold text-[#8C6E3B] bg-[#F6F1E7] border border-[#C2B6A3] px-1.5 py-0.5 rounded-xs">
                            {UTILITY_COPY.newlyAddedBadge[lang]}
                          </span>
                        )}
                      </div>
                      <div className="md:col-span-7 text-xs md:text-[13.5px] text-[#2F3531] leading-relaxed">
                        {guest.role[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {guestCategory === 'all' &&
              !guestQuery.trim() &&
              filteredGuests.length > 24 && (
                <div className="text-center no-print">
                  <button
                    type="button"
                    onClick={() => setShowAllGuests((prev) => !prev)}
                    className="font-ui min-h-[44px] px-7 border border-[#29473E] text-[#29473E] text-xs font-semibold hover:bg-[#29473E] hover:text-[#F6F1E7] transition-colors rounded-xs"
                  >
                    {showAllGuests
                      ? UTILITY_COPY.showLess[lang]
                      : UTILITY_COPY.showAll[lang]}
                  </button>
                </div>
              )}

            <div className="space-y-3">
              {(guestCategory === 'diplomacy' || guestCategory === 'all') && (
                <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-4 text-xs md:text-sm leading-relaxed text-[#2F3531] flex flex-wrap items-center justify-between gap-3">
                  <span>{SUPPLEMENTARY_META.diplomacyFootnote[lang]}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setGuestCategory('supplementary');
                      setGuestQuery('');
                      document
                        .getElementById('guests')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="font-ui text-xs font-semibold text-[#7B1C24] underline underline-offset-4 hover:text-[#29473E] whitespace-nowrap shrink-0 no-print"
                  >
                    {SUPPLEMENTARY_META.heading[lang]} ({formatDigits('18A', lang)})
                  </button>
                </div>
              )}

              {guestCategory === 'supplementary' && (
                <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-4 text-xs md:text-sm leading-relaxed text-[#2F3531]">
                  {SUPPLEMENTARY_META.additionalOrgs[lang]}
                </div>
              )}

              {(guestCategory === 'all' || guestCategory === 'hosts') && (
                <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-4 text-xs md:text-sm leading-relaxed text-[#2F3531]">
                  {UTILITY_COPY.hostTeamFootnote[lang]}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── PAGES 19–22 | 16 PROPOSED COOPERATION INITIATIVES ── */}
        <section
          id="initiatives"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-7">
            <div className="space-y-2.5">
              <p className="font-ui text-xs font-semibold text-[#8C6E3B]">
                {INITIATIVES_SECTION.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-[2.5rem] font-bold text-[#7B1C24] leading-tight">
                {INITIATIVES_SECTION.title[lang]}
              </h2>
            </div>

            <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] px-5 py-3.5 text-sm leading-relaxed text-[#2F3531]">
              {INITIATIVES_SECTION.disclaimer[lang]}
            </div>

            <div className="overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 no-print">
              <div
                role="tablist"
                aria-label={INITIATIVES_SECTION.kicker[lang]}
                className="inline-flex items-center gap-1 p-1 bg-[#EBE5D9] border border-[#D8CFC0] rounded-xs"
              >
                {INITIATIVES_SECTION.groups.map((grp) => {
                  const active = initGroup === grp.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setInitGroup(grp.id)}
                      className={`font-ui min-h-[38px] px-3.5 text-xs font-medium whitespace-nowrap shrink-0 rounded-xs transition-colors ${
                        active
                          ? 'bg-[#7B1C24] text-[#F6F1E7]'
                          : 'text-[#3B403C] hover:text-[#29473E]'
                      }`}
                    >
                      {grp.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-[#D8CFC0] border-t border-b border-[#D8CFC0]">
              {filteredInitiatives.map((item) => (
                <article key={item.num} className="py-5 space-y-1.5">
                  <h3 className="font-display text-lg md:text-xl font-bold text-[#7B1C24] flex items-baseline gap-2.5 leading-snug">
                    <span className="font-ui text-sm md:text-base font-bold text-[#7B1C24] tabular-nums shrink-0">
                      {formatDigits(
                        item.num < 10 && !rtl ? `0${item.num}` : item.num,
                        lang
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#C2B6A3] font-normal"
                    >
                      |
                    </span>
                    <span>{item.title[lang]}</span>
                  </h3>
                  <p className="text-sm md:text-[15px] leading-[1.82] text-[#2F3531] max-w-[70ch]">
                    {item.body[lang]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── PAGE 23 | BUSINESS COOPERATION REQUEST FORM (FORMSPREE) ── */}
        <ClubFormSection lang={lang} />
      </main>

      {/* ── PAGE 24 | NEW FRAMED DEEP-PINE BACK COVER ── */}
      <footer className="bg-[#29473E] text-[#F6F1E7] p-4 sm:p-8 md:p-10">
        <div className="max-w-4xl mx-auto border border-[#B08D57]/75 px-6 py-12 sm:px-10 sm:py-16 text-center space-y-8">
          <YaldaBackRosette />

          <div className="space-y-4 max-w-xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#D4B57B]">
              {EVENT_INFO.backCoverHeading[lang]}
            </h2>
            <p className="text-sm sm:text-[15.5px] leading-[1.9] text-[#F6F1E7]/95">
              {EVENT_INFO.backCoverBody[lang]}
            </p>
          </div>

          <div className="w-24 h-px bg-[#B08D57]/80 mx-auto" aria-hidden="true" />

          <div className="space-y-6">
            <div className="space-y-1">
              <p className="font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                {EVENT_INFO.orgName[lang]}
              </p>
              <a
                href={EVENT_INFO.url}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-block text-sm sm:text-base text-[#D4B57B] hover:text-[#FFFFFF] transition-colors"
              >
                {EVENT_INFO.domain}
              </a>
            </div>

            <div className="space-y-1">
              <p className="font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                {EVENT_INFO.tradeCenterName[lang]}
              </p>
              <a
                href={EVENT_INFO.tradeUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-block text-sm sm:text-base text-[#D4B57B] hover:text-[#FFFFFF] transition-colors"
              >
                {EVENT_INFO.tradeDomain}
              </a>
            </div>
          </div>

          <div className="w-24 h-px bg-[#B08D57]/80 mx-auto" aria-hidden="true" />

          {/* Social channels row matching PDF Page 24 */}
          <div className="space-y-3">
            <div
              className="flex items-center justify-center gap-5 text-[#F6F1E7]"
              aria-label="Social media channels"
            >
              {/* X / Twitter Bird */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
              </svg>
              {/* Instagram */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
              {/* Telegram */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
              </svg>
              {/* LinkedIn */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              {/* WeChat */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8.69 4C4.99 4 2 6.53 2 9.65c0 1.78.96 3.37 2.47 4.41l-.62 1.87 2.16-1.08c.82.24 1.72.37 2.68.37.24 0 .48-.01.72-.03A4.77 4.77 0 0 1 9 13.38c0-2.85 2.75-5.16 6.14-5.16.22 0 .44.01.66.03C15.17 5.79 12.23 4 8.69 4zm-2.25 4.25a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm4.5 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zM15.14 9.5C12.3 9.5 10 11.4 10 13.75c0 2.35 2.3 4.25 5.14 4.25.73 0 1.42-.12 2.05-.34l1.64.82-.47-1.41c1.13-.79 1.84-2 1.84-3.32 0-2.35-2.3-4.25-5.06-4.25zm-1.78 3.6a.72.72 0 1 1 0-1.44.72.72 0 0 1 0 1.44zm3.56 0a.72.72 0 1 1 0-1.44.72.72 0 0 1 0 1.44z" />
              </svg>
            </div>
            <p className="text-xs text-[#E5CFA0]/90">
              {EVENT_INFO.relaunchNote[lang]}
            </p>
          </div>

          {/* 5-Language Switcher Row */}
          <div className="pt-4 border-t border-[#B08D57]/35 flex flex-wrap items-center justify-center gap-2 no-print">
            {LANG_ORDER.map((code) => {
              const meta = LANG_META[code];
              const active = code === lang;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleToggleLang(code)}
                  dir={meta.dir}
                  style={{ fontFamily: meta.fontFamily }}
                  className={`px-3 py-1.5 text-xs rounded-xs transition-colors ${
                    active
                      ? 'bg-[#D4B57B] text-[#1F362F] font-bold'
                      : 'text-[#F6F1E7]/85 hover:text-[#D4B57B]'
                  }`}
                >
                  {meta.nativeLabel}
                </button>
              );
            })}
          </div>
          <div className="no-print">
            <a
              href={`./?lang=${lang === 'fa' ? 'fa' : 'en'}`}
              className="font-ui text-xs text-[#D4B57B] hover:text-white underline underline-offset-4 transition-colors"
            >
              {lang === 'fa'
                ? 'بازگشت به بروشور اندیشکده مطالعات راهبردی ایران و چین'
                : lang === 'zh'
                ? '返回伊朗—中国战略研究智库手册'
                : lang === 'ur'
                ? 'ایران چین تھنک ٹینک بروشر پر واپس جائیں'
                : lang === 'tg'
                ? 'Бозгашт ба брошураи марказ'
                : 'Back to Iran–China Think Tank Brochure'}
            </a>
          </div>
        </div>
      </footer>

      <ShareModal
        lang={lang}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}

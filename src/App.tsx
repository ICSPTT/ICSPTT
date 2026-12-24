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
  Language,
  SPONSORS_AND_PARTNERS,
} from './data/yaldaGuests';
import {
  ABOUT_SECTION,
  CLOSING_SECTION,
  EVENT_INFO,
  HOSTING_SECTION,
  INITIATIVES_SECTION,
  ORGANIZATION_SECTION,
  PROGRAM_ITEMS,
  PROGRAM_SECTION,
  STRATEGIC_INITIATIVES,
  UTILITY_COPY,
  toPersianDigits,
} from './data/yaldaProgramme';
import { Header } from './components/Header';
import { YaldaMotif } from './components/YaldaMotif';
import { ClubFormSection } from './components/ClubFormSection';
import { ShareModal } from './components/ShareModal';
import { copyToClipboard, downloadVCard } from './utils/vcard';

const STORAGE_LANG_KEY = 'ictt_yalda_lang';

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'fa' || queryLang === 'en') return queryLang;
  const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
  if (saved === 'fa' || saved === 'en') return saved;
  return 'en';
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
    'all' | 'education' | 'science' | 'media'
  >('all');

  const [shareOpen, setShareOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? `${EVENT_INFO.title.fa} ۱۴۰۵ — ${EVENT_INFO.orgName.fa}`
        : `${EVENT_INFO.title.en} 2026 — ${EVENT_INFO.orgName.en}`;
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
      return (
        g.name.en.toLowerCase().includes(q) ||
        g.name.fa.toLowerCase().includes(q) ||
        g.role.en.toLowerCase().includes(q) ||
        g.role.fa.toLowerCase().includes(q) ||
        g.purpose.en.toLowerCase().includes(q) ||
        g.purpose.fa.toLowerCase().includes(q) ||
        String(g.no) === q
      );
    });
  }, [guestCategory, guestQuery]);

  const visibleGuests =
    guestQuery.trim() || guestCategory !== 'all' || showAllGuests
      ? filteredGuests
      : filteredGuests.slice(0, 22);

  const filteredInitiatives = useMemo(() => {
    if (initGroup === 'all') return STRATEGIC_INITIATIVES;
    return STRATEGIC_INITIATIVES.filter((item) => item.group === initGroup);
  }, [initGroup]);

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(window.location.href);
    if (ok) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    }
  };

  const pdfHref = lang === 'fa' ? EVENT_INFO.faPdfPath : EVENT_INFO.enPdfPath;

  return (
    <div id="top" className="min-h-screen bg-[#F6F1E7] text-[#1F2421]">
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        progress={scrollProgress}
      />

      <main className={`lang-transition ${isSwitching ? 'lang-switching' : ''}`}>
        {/* COVER PAGE (Matches PDF Page 1) */}
        <section className="bg-[#F6F1E7]">
          <div className="max-w-4xl mx-auto px-5 md:px-8 pt-8 pb-8 md:pt-12 md:pb-10 text-center space-y-4">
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

            <p className="text-xs md:text-sm font-semibold text-[#94743E] tracking-wide">
              {EVENT_INFO.kicker[lang]}
            </p>

            <h1 className="font-display text-[clamp(3.2rem,8vw,5.2rem)] font-bold text-[#7B1C24] leading-[1.05] tracking-wider pt-1">
              {EVENT_INFO.title[lang]}
            </h1>

            <p className="font-display text-xl md:text-3xl font-semibold text-[#29473E] text-balance">
              {EVENT_INFO.subtitle[lang]}
            </p>

            <p className="text-xs md:text-sm text-[#454A46] pt-1">
              {EVENT_INFO.editionLabel[lang]}
            </p>

            <div className="pt-2 space-y-1 text-sm md:text-[15px] font-semibold text-[#29473E]">
              <p className="tabular-nums">{EVENT_INFO.dateLine[lang]}</p>
              <p className="tabular-nums">{EVENT_INFO.timeVenueLine[lang]}</p>
            </div>
          </div>

          {/* Signature Pine Lattice + Persian Arch / Pomegranate / Chinese Pagoda Motif */}
          <YaldaMotif />

          {/* Deep Crimson Principal Sponsor Band */}
          <div className="bg-[#7B1C24] text-[#F6F1E7]">
            <div className="max-w-4xl mx-auto px-5 md:px-8 py-8 md:py-10 text-center space-y-6">
              <div className="border-t border-[#D4B57B]/60 pt-5 space-y-1.5">
                <p className="text-xs md:text-sm font-medium text-[#E5CFA0]">
                  {lang === 'en' ? 'Principal Financial Sponsor' : 'حامی مالی اصلی جشن'}
                </p>
                <p className="font-display text-2xl md:text-3xl font-bold text-[#FFFFFF]">
                  {SPONSORS_AND_PARTNERS[0].name[lang]}
                </p>
              </div>

              <div className="border-t border-[#D4B57B]/50 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="font-display text-xl font-bold text-[#FFFFFF]">
                    {SPONSORS_AND_PARTNERS[1].name[lang]}
                  </p>
                  <p className="text-xs text-[#E5CFA0]">
                    {SPONSORS_AND_PARTNERS[1].role[lang]}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-display text-xl font-bold text-[#FFFFFF]">
                    {lang === 'en' ? 'Baharestan Think Tank' : 'اندیشکده بهارستان'}
                  </p>
                  <p className="text-xs text-[#E5CFA0]">
                    {SPONSORS_AND_PARTNERS[2].role[lang]}
                  </p>
                </div>
              </div>

              <p className="text-xs md:text-sm font-medium text-[#F6F1E7]/95 pt-1">
                {SPONSORS_AND_PARTNERS[3].name[lang]} |{' '}
                <span className="text-[#E5CFA0]">
                  {SPONSORS_AND_PARTNERS[3].role[lang]}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Table Utility Bar */}
          <div className="bg-[#EBE5D9] border-b border-[#D8CFC0] no-print">
            <div className="max-w-5xl mx-auto px-4 md:px-8 py-3.5 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={pdfHref}
                download
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 bg-[#29473E] text-[#F6F1E7] text-xs font-semibold hover:bg-[#7B1C24] transition-colors rounded-xs whitespace-nowrap"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.downloadPdf[lang]}</span>
              </a>
              <button
                type="button"
                onClick={downloadVCard}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.saveContact[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.shareQr[lang]}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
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
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{UTILITY_COPY.printView[lang]}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 01 | SPONSORS, PARTNERS & 111 CONFIRMED GUESTS (Pages 2–12) */}
        <section
          id="guests"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-14">
            {/* Sponsors & Invited Institutions Grid (Page 2) */}
            <div className="space-y-6">
              <div className="space-y-2.5 max-w-3xl">
                <p className="text-xs font-semibold text-[#8C6E3B]">
                  {UTILITY_COPY.sponsorsKicker[lang]}
                </p>
                <h2 className="font-display text-3xl md:text-[2.6rem] font-bold text-[#7B1C24] leading-tight">
                  {UTILITY_COPY.sponsorsTitle[lang]}
                </h2>
                <p className="text-[15px] leading-[1.8] text-[#353A36]">
                  {UTILITY_COPY.sponsorsLead[lang]}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="font-display text-xl md:text-2xl font-bold text-[#29473E]">
                  {UTILITY_COPY.sponsorsSubheading[lang]}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                  {SPONSORS_AND_PARTNERS.map((item, idx) => (
                    <div
                      key={idx}
                      className={`px-4 py-3 border-t border-[#D8CFC0] flex flex-col justify-center ${
                        Math.floor(idx / 2) % 2 === 0
                          ? 'bg-[#EBE5D9]'
                          : 'bg-[#F0ECE3]'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#29473E] leading-snug">
                        {item.name[lang]}
                      </p>
                      <p className="text-xs text-[#565B57] mt-0.5">
                        {item.role[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#565B57] pt-1">
                  {UTILITY_COPY.confirmedNote[lang]}
                </p>
              </div>
            </div>

            {/* Interactive 111 Guest Directory (Pages 3–12) */}
            <div className="pt-10 border-t border-[#D8CFC0] space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#8C6E3B]">
                  {UTILITY_COPY.guestDirectoryKicker[lang]}
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-bold text-[#7B1C24]">
                  {UTILITY_COPY.guestDirectoryTitle[lang]}
                </h2>
              </div>

              {/* Search + Category Filter Tabs */}
              <div className="space-y-3 no-print">
                <div className="relative max-w-md">
                  <Search
                    className={`w-4 h-4 text-[#565B57] absolute top-1/2 -translate-y-1/2 ${
                      lang === 'fa' ? 'right-3.5' : 'left-3.5'
                    }`}
                  />
                  <input
                    type="search"
                    value={guestQuery}
                    onChange={(e) => setGuestQuery(e.target.value)}
                    placeholder={UTILITY_COPY.searchPlaceholder[lang]}
                    className={`w-full min-h-[44px] bg-[#FFFFFF] border border-[#C2B6A3] text-sm text-[#1F2421] placeholder:text-[#787C79] rounded-xs focus:border-[#29473E] ${
                      lang === 'fa' ? 'pr-10 pl-9' : 'pl-10 pr-9'
                    }`}
                  />
                  {guestQuery && (
                    <button
                      type="button"
                      onClick={() => setGuestQuery('')}
                      aria-label="Clear search"
                      className={`absolute top-1/2 -translate-y-1/2 p-1 text-[#565B57] hover:text-[#7B1C24] ${
                        lang === 'fa' ? 'left-2.5' : 'right-2.5'
                      }`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0">
                  <div
                    role="tablist"
                    aria-label={lang === 'en' ? 'Guest categories' : 'دسته‌بندی مهمانان'}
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
                          className={`min-h-[38px] px-3.5 text-xs font-medium whitespace-nowrap shrink-0 rounded-xs transition-colors ${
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

              {/* Directory Table (Desktop) & Clean Editorial Rows (Mobile) */}
              <div className="border border-[#D8CFC0] rounded-xs overflow-hidden">
                <div className="hidden md:grid grid-cols-12 bg-[#29473E] text-[#F6F1E7] text-xs font-semibold px-4 py-3 gap-4">
                  <div className="col-span-1">{UTILITY_COPY.colNo[lang]}</div>
                  <div className="col-span-3">{UTILITY_COPY.colName[lang]}</div>
                  <div className="col-span-4">{UTILITY_COPY.colRole[lang]}</div>
                  <div className="col-span-4">{UTILITY_COPY.colPurpose[lang]}</div>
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
                          idx % 2 === 0 ? 'bg-[#FFFFFF]/70' : 'bg-[#EBE5D9]/80'
                        }`}
                      >
                        <div className="hidden md:block col-span-1 text-xs font-semibold text-[#565B57] tabular-nums">
                          {toPersianDigits(guest.no, lang)}
                        </div>
                        <div className="md:col-span-3 flex items-baseline gap-2">
                          <span className="md:hidden text-xs font-semibold text-[#8C6E3B] tabular-nums shrink-0">
                            {toPersianDigits(guest.no, lang)}.
                          </span>
                          <span className="font-semibold text-[#7B1C24] leading-snug">
                            {guest.name[lang]}
                          </span>
                        </div>
                        <div className="md:col-span-4 text-xs md:text-[13px] text-[#2F3531] leading-relaxed">
                          {guest.role[lang]}
                        </div>
                        <div className="md:col-span-4 text-xs md:text-[13px] text-[#565B57] leading-relaxed">
                          {guest.purpose[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {guestCategory === 'all' &&
                !guestQuery.trim() &&
                filteredGuests.length > 22 && (
                  <div className="text-center no-print">
                    <button
                      type="button"
                      onClick={() => setShowAllGuests((prev) => !prev)}
                      className="min-h-[44px] px-7 border border-[#29473E] text-[#29473E] text-xs font-semibold hover:bg-[#29473E] hover:text-[#F6F1E7] transition-colors rounded-xs"
                    >
                      {showAllGuests
                        ? lang === 'en'
                          ? 'Show first 22 guests'
                          : 'نمایش ۲۲ مهمان اول'
                        : lang === 'en'
                        ? `Show all ${filteredGuests.length} guests`
                        : `مشاهده تمام ${toPersianDigits(filteredGuests.length, lang)} مهمان`}
                    </button>
                  </div>
                )}
            </div>
          </div>
        </section>

        {/* 02 | ABOUT THE GATHERING (Page 13) */}
        <section
          id="about"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-10">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#8C6E3B]">
                {ABOUT_SECTION.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-[2.6rem] font-bold text-[#7B1C24] leading-tight">
                {ABOUT_SECTION.title[lang]}
              </h2>
              <p className="text-[15.5px] leading-[1.85] text-[#2F3531]">
                {ABOUT_SECTION.lead[lang]}
              </p>
            </div>

            <blockquote className="py-4 text-center">
              <p className="font-display text-2xl md:text-4xl font-bold text-[#7B1C24] text-balance leading-snug max-w-2xl mx-auto">
                {ABOUT_SECTION.pullQuote[lang]}
              </p>
            </blockquote>

            <p className="text-[15px] leading-[1.85] text-[#353A36] max-w-[70ch]">
              {ABOUT_SECTION.body[lang]}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ABOUT_SECTION.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-6 space-y-2"
                >
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#7B1C24]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#353A36]">
                    {pillar.body[lang]}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#565B57] pt-1">
              {ABOUT_SECTION.unescoNote[lang]}
            </p>
          </div>
        </section>

        {/* 03 | HOSTING: CAFÉ TARIKH (Page 14) */}
        <section className="bg-[#F6F1E7] border-b border-[#D8CFC0]">
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-8">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#8C6E3B]">
                {HOSTING_SECTION.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-[2.6rem] font-bold text-[#7B1C24] leading-tight">
                {HOSTING_SECTION.title[lang]}
              </h2>
              <p className="text-[15.5px] leading-[1.85] text-[#2F3531]">
                {HOSTING_SECTION.lead[lang]}
              </p>
              <p className="text-[15px] leading-[1.85] text-[#454A46]">
                {HOSTING_SECTION.body[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HOSTING_SECTION.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-6 space-y-2"
                >
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#7B1C24]">
                    {card.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#353A36]">
                    {card.body[lang]}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#29473E] text-[#F6F1E7] p-6 md:p-8 space-y-2.5 border-t-2 border-[#B08D57]">
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#D4B57B]">
                {HOSTING_SECTION.coordinatorsTitle[lang]}
              </h3>
              <p className="text-sm md:text-[15px] leading-relaxed text-[#F6F1E7]">
                {HOSTING_SECTION.coordinators[lang]}
              </p>
            </div>

            <p className="text-sm text-[#454A46]">{HOSTING_SECTION.note[lang]}</p>

            <div className="pt-2 space-y-1">
              <h3 className="font-display text-2xl font-bold text-[#29473E]">
                {lang === 'en' ? 'Date and venue' : 'زمان و مکان'}
              </h3>
              <p className="text-sm md:text-[15px] text-[#2F3531] tabular-nums">
                {EVENT_INFO.dateLine[lang]} · {EVENT_INFO.timeVenueLine[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* 04 | EVENT CONCEPT & ORGANIZATION: ICTT (Page 15) */}
        <section className="bg-[#F6F1E7] border-b border-[#D8CFC0]">
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-10">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#8C6E3B]">
                {ORGANIZATION_SECTION.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-[2.6rem] font-bold text-[#7B1C24] leading-tight">
                {ORGANIZATION_SECTION.title[lang]}
              </h2>
              <p className="text-[15px] leading-[1.85] text-[#353A36]">
                {ORGANIZATION_SECTION.lead[lang]}
              </p>
            </div>

            {/* Leadership */}
            <div className="space-y-3">
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#29473E]">
                {ORGANIZATION_SECTION.leadershipTitle[lang]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ORGANIZATION_SECTION.leadership.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-5 space-y-1"
                  >
                    <p className="text-xs text-[#565B57]">{item.role[lang]}</p>
                    <p className="font-display text-xl font-bold text-[#7B1C24]">
                      {item.name[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deputy Offices */}
            <div className="space-y-3">
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#29473E]">
                {ORGANIZATION_SECTION.deputiesTitle[lang]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ORGANIZATION_SECTION.deputies.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-5 space-y-1"
                  >
                    <p className="text-xs text-[#565B57]">{item.role[lang]}</p>
                    <p className="font-display text-xl font-bold text-[#7B1C24]">
                      {item.name[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Working Groups */}
            <div className="space-y-3">
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#29473E]">
                {ORGANIZATION_SECTION.workingGroupsTitle[lang]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ORGANIZATION_SECTION.workingGroups.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#EBE5D9] px-4 py-3.5 border-t border-[#D8CFC0] flex items-center justify-between gap-4"
                  >
                    <span className="text-sm text-[#2F3531]">
                      {item.group[lang]}
                    </span>
                    <span className="text-sm font-bold text-[#29473E] whitespace-nowrap">
                      {item.lead[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Research Approach Callout */}
            <div className="bg-[#29473E] text-[#F6F1E7] p-6 md:p-8 space-y-2.5 border-t-2 border-[#B08D57]">
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#D4B57B]">
                {ORGANIZATION_SECTION.approachTitle[lang]}
              </h3>
              <p className="text-sm md:text-[15px] leading-[1.85] text-[#F6F1E7]/95 max-w-[68ch]">
                {ORGANIZATION_SECTION.approachBody[lang]}
              </p>
            </div>

            <p className="text-xs text-[#565B57]">
              {ORGANIZATION_SECTION.sourceNote[lang]}
            </p>
          </div>
        </section>

        {/* 05 | PROGRAM: 10-STEP GUEST EXPERIENCE (Pages 16–17) */}
        <section
          id="program"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-10">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#8C6E3B]">
                {PROGRAM_SECTION.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-[2.6rem] font-bold text-[#7B1C24] leading-tight">
                {PROGRAM_SECTION.title[lang]}
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#353A36]">
                {PROGRAM_SECTION.lead[lang]}
              </p>
            </div>

            <div className="divide-y divide-[#D8CFC0] border-t border-b border-[#D8CFC0]">
              {PROGRAM_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="py-5 flex items-start gap-4 md:gap-5"
                >
                  <span
                    className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#7B1C24] text-[#F6F1E7] text-xs md:text-sm font-bold inline-flex items-center justify-center shrink-0 tabular-nums mt-0.5"
                    aria-hidden="true"
                  >
                    {toPersianDigits(item.num, lang)}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#29473E] leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm md:text-[15px] leading-[1.8] text-[#353A36] max-w-[68ch]">
                      {item.body[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Guest Privacy & Media Policy */}
            <div className="bg-[#29473E] text-[#F6F1E7] p-6 md:p-8 space-y-2.5 border-t-2 border-[#B08D57]">
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#D4B57B]">
                {PROGRAM_SECTION.privacyTitle[lang]}
              </h3>
              <p className="text-sm md:text-[15px] leading-[1.85] text-[#F6F1E7]/95 max-w-[68ch]">
                {PROGRAM_SECTION.privacyBody[lang]}
              </p>
            </div>

            <p className="text-xs text-[#565B57]">
              {PROGRAM_SECTION.footnote[lang]}
            </p>
          </div>
        </section>

        {/* 06 | STRATEGIC INITIATIVES: ALL 16 PROPOSALS (Pages 18–20) */}
        <section
          id="initiatives"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-8">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#8C6E3B]">
                {INITIATIVES_SECTION.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-[2.6rem] font-bold text-[#7B1C24] leading-tight">
                {INITIATIVES_SECTION.title[lang]}
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#353A36]">
                {INITIATIVES_SECTION.lead[lang]}
              </p>
            </div>

            <div className="overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 no-print">
              <div
                role="tablist"
                aria-label={lang === 'en' ? 'Initiative categories' : 'دسته‌بندی طرح‌ها'}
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
                      className={`min-h-[38px] px-4 text-xs font-medium whitespace-nowrap shrink-0 rounded-xs transition-colors ${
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
                <div
                  key={item.num}
                  className="py-5 flex items-start gap-4 md:gap-5"
                >
                  <span
                    className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#7B1C24] text-[#F6F1E7] text-xs md:text-sm font-bold inline-flex items-center justify-center shrink-0 tabular-nums mt-0.5"
                    aria-hidden="true"
                  >
                    {toPersianDigits(item.num, lang)}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#29473E] leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm md:text-[15px] leading-[1.8] text-[#353A36] max-w-[68ch]">
                      {item.body[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#29473E] text-[#F6F1E7] p-6 md:p-8 space-y-2 border-t-2 border-[#B08D57]">
              <h3 className="font-display text-xl md:text-2xl font-bold text-[#D4B57B]">
                {INITIATIVES_SECTION.inviteTitle[lang]}
              </h3>
              <p className="text-sm md:text-[15px] leading-relaxed text-[#F6F1E7]/95">
                {INITIATIVES_SECTION.inviteBody[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* 07 | CLOSING REMARKS (Page 21) */}
        <section className="bg-[#F6F1E7] border-b border-[#D8CFC0]">
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-10">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#8C6E3B]">
                {CLOSING_SECTION.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-[2.6rem] font-bold text-[#7B1C24] leading-tight">
                {CLOSING_SECTION.title[lang]}
              </h2>
            </div>

            <blockquote className="py-3 text-center">
              <p className="font-display text-2xl md:text-4xl font-bold text-[#7B1C24] text-balance leading-snug max-w-2xl mx-auto">
                {CLOSING_SECTION.quote[lang]}
              </p>
            </blockquote>

            <div className="space-y-4 text-[15px] leading-[1.85] text-[#353A36] max-w-[70ch]">
              <p>{CLOSING_SECTION.p1[lang]}</p>
              <p>{CLOSING_SECTION.p2[lang]}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CLOSING_SECTION.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-6 space-y-2"
                >
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#7B1C24]">
                    {card.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#353A36]">
                    {card.body[lang]}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 text-center space-y-1">
              <p className="text-sm font-semibold text-[#7B1C24]">
                {CLOSING_SECTION.signoff[lang]}
              </p>
              <p className="font-display text-xl md:text-2xl font-bold text-[#7B1C24]">
                {EVENT_INFO.orgName[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* TRADERS & ECONOMIC STAKEHOLDERS CLUB FORM (Page 22) */}
        <ClubFormSection lang={lang} />
      </main>

      {/* BACK COVER FOOTER (Matches PDF Page 23) */}
      <footer className="bg-[#29473E] text-[#F6F1E7]">
        <div className="max-w-5xl mx-auto px-4 md:px-8 pt-12 pb-10 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-sm font-semibold text-[#D4B57B]">
              {EVENT_INFO.orgName[lang]}
            </p>
            <p className="font-display text-5xl md:text-6xl font-bold text-[#D4B57B] tracking-wider">
              {EVENT_INFO.title[lang]}
            </p>
            <p className="font-display text-xl md:text-2xl font-semibold text-[#FFFFFF]">
              {EVENT_INFO.subtitle[lang]}
            </p>
          </div>

          <div className="max-w-xl mx-auto rounded-xs overflow-hidden border border-[#B08D57]/35">
            <YaldaMotif compact />
          </div>

          <div className="space-y-4">
            <p className="text-center text-sm font-semibold text-[#D4B57B]">
              {UTILITY_COPY.sponsorsSubheading[lang]}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
              {SPONSORS_AND_PARTNERS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#213B33] border-t border-[#B08D57]/40 px-4 py-2.5"
                >
                  <p className="text-xs sm:text-sm font-semibold text-[#FFFFFF] leading-snug">
                    {item.name[lang]}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#D4B57B] mt-0.5">
                    {item.role[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[#B08D57]/55 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <span className="text-[#D4B57B] font-medium tabular-nums">
              {EVENT_INFO.footerLeft[lang]}
            </span>

            <button
              type="button"
              onClick={() => handleToggleLang(lang === 'en' ? 'fa' : 'en')}
              className="text-[#F6F1E7] hover:text-[#D4B57B] font-medium transition-colors no-print"
            >
              {lang === 'en' ? 'مشاهده نسخه فارسی' : 'Switch to English'}
            </button>

            <span className="text-[#D4B57B] font-medium">
              {EVENT_INFO.footerRight[lang]}
            </span>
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

import { useEffect, useRef, useState } from 'react';
import {
  Atom,
  Brain,
  Check,
  Copy,
  FileDown,
  Menu,
  Printer,
  QrCode,
  Sigma,
  X,
} from 'lucide-react';
import {
  CONCLUSION_SECTION,
  KPIS_SECTION,
  OBJECTIVES_SECTION,
  PROPOSAL_META,
  PROPOSAL_NAV,
  PROPOSAL_TOC,
  ProposalLang,
  RATIONALE_SECTION,
  RISKS_SECTION,
  STRATEGIC_SECTION,
  STRUCTURE_SECTION,
  SYNERGY_SECTION,
  TIMELINE_SECTION,
} from '../data/researchCenterProposal';
import { ResearchBannerMotif } from '../components/ResearchBannerMotif';
import { ShareModal } from '../components/ShareModal';
import { copyToClipboard } from '../utils/vcard';

const STORAGE_LANG_KEY = 'ictt_proposal_lang';

function getInitialLang(): ProposalLang {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'fa' || queryLang === 'en') return queryLang;
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'fa' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function ResearchCenterPage() {
  const [lang, setLang] = useState<ProposalLang>(getInitialLang);
  const [isSwitching, setIsSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const rtl = lang === 'fa';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = `${PROPOSAL_META.title[lang]} — ${PROPOSAL_META.orgShort[lang]}`;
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

  const handleToggleLang = (next: ProposalLang) => {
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

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(window.location.href);
    if (ok) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F6F1E7] text-[#1F2421]">
      {/* Sticky Header (Self-contained, zero links to main brochure) */}
      <header className="sticky top-0 z-40 h-14 bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#D8CFC0] no-print">
        <div className="h-[3px] w-full bg-[#7B1C24]" aria-hidden="true" />
        <div className="max-w-5xl mx-auto h-[53px] px-4 md:px-8 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-display text-base md:text-lg font-bold text-[#7B1C24] whitespace-nowrap shrink-0 hover:text-[#29473E] transition-colors"
          >
            {PROPOSAL_META.orgShort[lang]}
          </a>

          <nav
            aria-label={PROPOSAL_META.docType[lang]}
            className="hidden md:flex items-center gap-6"
          >
            {PROPOSAL_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-ui text-sm font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B08D57]"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center p-0.5 rounded-xs bg-[#EBE5D9] border border-[#C2B6A3]"
            >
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
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
              aria-label={
                menuOpen
                  ? PROPOSAL_META.closeMenu[lang]
                  : PROPOSAL_META.openMenu[lang]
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

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-[#1F2421]/45 backdrop-blur-xs sheet-backdrop"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-x-0 top-0 bg-[#F6F1E7] border-b border-[#D8CFC0] sheet-panel">
            <div className="h-[3px] w-full bg-[#7B1C24]" />
            <div className="h-14 px-5 flex items-center justify-between border-b border-[#D8CFC0]">
              <span className="font-display text-base font-bold text-[#7B1C24]">
                {PROPOSAL_META.orgShort[lang]}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
                aria-label={PROPOSAL_META.closeMenu[lang]}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="px-5 py-3 flex flex-col divide-y divide-[#D8CFC0]">
              {PROPOSAL_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-base font-display font-semibold text-[#29473E] hover:text-[#7B1C24] transition-colors"
                >
                  {item.label[lang]}
                </a>
              ))}
            </nav>
            <div className="px-5 py-4 border-t border-[#D8CFC0] bg-[#EBE5D9]/60 text-xs text-[#565B57]">
              {PROPOSAL_META.dateLine[lang]}
            </div>
          </div>
        </div>
      )}

      <main className={`lang-transition ${isSwitching ? 'lang-switching' : ''}`}>
        {/* ── COVER & ABSTRACT (PDF Page 1) ── */}
        <section className="bg-[#F6F1E7]">
          <div className="max-w-4xl mx-auto px-5 md:px-8 pt-10 pb-8 md:pt-14 md:pb-10 text-center space-y-4">
            <div className="flex justify-center">
              <img
                src={PROPOSAL_META.logoPath}
                alt={PROPOSAL_META.orgName[lang]}
                className="h-24 md:h-28 w-auto object-contain"
              />
            </div>

            <p className="font-ui text-xs md:text-sm font-semibold text-[#8C6E3B] tracking-wide">
              {PROPOSAL_META.orgName[lang]}
            </p>

            <h1 className="font-display text-[clamp(1.9rem,4.4vw,3.1rem)] font-bold text-[#7B1C24] leading-[1.3] text-balance max-w-3xl mx-auto">
              {PROPOSAL_META.title[lang]}
            </h1>

            <p className="font-display text-lg md:text-2xl font-semibold text-[#29473E]">
              {PROPOSAL_META.tracksLine[lang]}
            </p>

            <p className="font-ui text-xs md:text-sm font-semibold text-[#565B57] tabular-nums pt-1">
              {PROPOSAL_META.dateLine[lang]}
            </p>
          </div>

          <ResearchBannerMotif />

          {/* Abstract Band */}
          <div className="bg-[#F6F1E7] border-b border-[#D8CFC0]">
            <div className="max-w-3xl mx-auto px-5 md:px-8 py-9 md:py-11 space-y-3 text-center">
              <h2 className="font-display text-lg md:text-xl font-bold text-[#7B1C24]">
                {PROPOSAL_META.abstractHeading[lang]}
              </h2>
              <p className="text-[15px] md:text-[16px] leading-[1.9] text-[#2F3531]">
                {PROPOSAL_META.abstractBody[lang]}
              </p>
            </div>
          </div>

          {/* Utility Bar */}
          <div className="bg-[#EBE5D9] border-b border-[#D8CFC0] no-print">
            <div className="max-w-5xl mx-auto px-4 md:px-8 py-3.5 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={PROPOSAL_META.pdfPath}
                download
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-4 bg-[#29473E] text-[#F6F1E7] text-xs font-semibold hover:bg-[#7B1C24] transition-colors rounded-xs whitespace-nowrap"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{PROPOSAL_META.downloadPdf[lang]}</span>
              </a>
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>{PROPOSAL_META.shareQr[lang]}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="font-ui inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#29473E]" />
                    <span>{PROPOSAL_META.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{PROPOSAL_META.copyLink[lang]}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="font-ui hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 bg-[#F6F1E7] text-[#29473E] border border-[#C2B6A3] text-xs font-medium hover:border-[#29473E] transition-colors rounded-xs whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{PROPOSAL_META.printView[lang]}</span>
              </button>
            </div>
          </div>
        </section>

        {/* ── TABLE OF CONTENTS (PDF Page 2) ── */}
        <section className="bg-[#F6F1E7] border-b border-[#D8CFC0]">
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16 space-y-5">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#7B1C24]">
              {PROPOSAL_TOC.heading[lang]}
            </h2>
            <ul className="divide-y divide-dotted divide-[#B08D57]/75 border-t border-b border-dotted border-[#B08D57]/75">
              {PROPOSAL_TOC.items.map((item) => (
                <li key={item.href} className="py-2.5 space-y-1.5">
                  <a
                    href={item.href}
                    className="flex items-center justify-between gap-4 group"
                  >
                    <span className="flex items-baseline gap-2.5 text-sm md:text-[15.5px] font-semibold text-[#1F2421] group-hover:text-[#7B1C24] transition-colors">
                      <span className="font-ui text-xs md:text-sm font-bold text-[#7B1C24] tabular-nums w-6 shrink-0">
                        {lang === 'fa' ? item.num : item.numEn}
                      </span>
                      <span>{item.label[lang]}</span>
                    </span>
                  </a>
                  {'sub' in item && item.sub && (
                    <ul className="ps-8 space-y-1 pt-0.5">
                      {item.sub.map((sub) => (
                        <li key={sub.href}>
                          <a
                            href={sub.href}
                            className="inline-flex items-baseline gap-2 text-xs md:text-sm text-[#565B57] hover:text-[#7B1C24] transition-colors"
                          >
                            <span className="font-ui font-semibold text-[#8C6E3B] tabular-nums">
                              {lang === 'fa' ? sub.num : sub.numEn}
                            </span>
                            <span>{sub.label[lang]}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 1. RATIONALE (PDF Page 3) ── */}
        <section
          id="rationale"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-18 space-y-7">
            <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
              <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                {RATIONALE_SECTION.num[lang]}
              </span>
              <span>{RATIONALE_SECTION.title[lang]}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RATIONALE_SECTION.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-5 md:p-6 space-y-2"
                >
                  <h3 className="font-display text-base md:text-lg font-bold text-[#29473E]">
                    {item.lead[lang]}
                  </h3>
                  <p className="text-sm md:text-[15px] leading-[1.82] text-[#2F3531]">
                    {item.body[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. STRATEGIC IMPERATIVE (PDF Page 3) ── */}
        <section
          id="strategic"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-18 space-y-7">
            <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
              <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                {STRATEGIC_SECTION.num[lang]}
              </span>
              <span>{STRATEGIC_SECTION.title[lang]}</span>
            </h2>

            <ul className="divide-y divide-[#D8CFC0] border-t border-b border-[#D8CFC0]">
              {STRATEGIC_SECTION.items.map((item, idx) => (
                <li
                  key={idx}
                  className="py-4 flex items-start gap-3.5 text-[15px] leading-[1.82]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 bg-[#7B1C24] rotate-45 mt-2.5 shrink-0"
                  />
                  <p className="text-[#2F3531]">
                    <strong className="font-bold text-[#1F2421] me-1.5">
                      {item.lead[lang]}
                    </strong>
                    {item.body[lang]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 3. SCIENTIFIC SYNERGY POTENTIAL (PDF Page 4) ── */}
        <section
          id="synergy"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
                <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                  {SYNERGY_SECTION.num[lang]}
                </span>
                <span>{SYNERGY_SECTION.title[lang]}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* 3.1 Physics */}
              <article
                id={SYNERGY_SECTION.physics.id}
                className="scroll-mt-20 bg-[#EBE5D9] border-t-2 border-[#7B1C24] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="font-ui text-xs font-bold text-[#8C6E3B] tabular-nums">
                      {SYNERGY_SECTION.physics.num[lang]}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#7B1C24]">
                      {SYNERGY_SECTION.physics.title[lang]}
                    </h3>
                  </div>
                  <Atom className="w-6 h-6 text-[#29473E] shrink-0" />
                </div>
                <ul className="space-y-3 text-sm leading-[1.8] text-[#2F3531]">
                  {SYNERGY_SECTION.physics.points.map((pt, idx) => (
                    <li key={idx}>
                      <strong className="font-bold text-[#1F2421] me-1">
                        {pt.lead[lang]}
                      </strong>
                      {pt.body[lang]}
                    </li>
                  ))}
                </ul>
              </article>

              {/* 3.2 Mathematics */}
              <article
                id={SYNERGY_SECTION.math.id}
                className="scroll-mt-20 bg-[#EBE5D9] border-t-2 border-[#29473E] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="font-ui text-xs font-bold text-[#8C6E3B] tabular-nums">
                      {SYNERGY_SECTION.math.num[lang]}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#29473E]">
                      {SYNERGY_SECTION.math.title[lang]}
                    </h3>
                  </div>
                  <Sigma className="w-6 h-6 text-[#7B1C24] shrink-0" />
                </div>
                <ul className="space-y-3 text-sm leading-[1.8] text-[#2F3531]">
                  {SYNERGY_SECTION.math.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block w-1.5 h-1.5 rounded-full bg-[#B08D57] mt-2.5 shrink-0"
                      />
                      <span>{pt.body[lang]}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 3.3 Cognitive Sciences */}
              <article
                id={SYNERGY_SECTION.cogsci.id}
                className="scroll-mt-20 bg-[#EBE5D9] border-t-2 border-[#B08D57] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="font-ui text-xs font-bold text-[#8C6E3B] tabular-nums">
                      {SYNERGY_SECTION.cogsci.num[lang]}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#7B1C24]">
                      {SYNERGY_SECTION.cogsci.title[lang]}
                    </h3>
                  </div>
                  <Brain className="w-6 h-6 text-[#29473E] shrink-0" />
                </div>
                <ul className="space-y-3 text-sm leading-[1.8] text-[#2F3531]">
                  {SYNERGY_SECTION.cogsci.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block w-1.5 h-1.5 rounded-full bg-[#B08D57] mt-2.5 shrink-0"
                      />
                      <span>{pt.body[lang]}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            {/* 3.4 Cross-Disciplinary Synergy Callout */}
            <div
              id={SYNERGY_SECTION.cross.id}
              className="scroll-mt-20 max-w-4xl mx-auto bg-[#29473E] text-[#F6F1E7] border-s-2 border-[#D4B57B] p-6 md:p-7 space-y-2"
            >
              <p className="font-ui text-xs font-bold text-[#D4B57B] tabular-nums">
                {SYNERGY_SECTION.cross.num[lang]} —{' '}
                {SYNERGY_SECTION.cross.title[lang]}
              </p>
              <p className="text-sm md:text-[15.5px] leading-[1.85] text-[#F6F1E7]/95">
                {SYNERGY_SECTION.cross.body[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* ── 4. MISSION AND OBJECTIVES (PDF Pages 4–5) ── */}
        <section
          id="objectives"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-10">
            <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
              <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                {OBJECTIVES_SECTION.num[lang]}
              </span>
              <span>{OBJECTIVES_SECTION.title[lang]}</span>
            </h2>

            {/* 4.1 Overall Objective */}
            <div
              id="obj-overall"
              className="scroll-mt-20 bg-[#EFE6D5] border-s-2 border-[#B08D57] p-6 space-y-2"
            >
              <h3 className="font-display text-lg font-bold text-[#7B1C24]">
                <span className="font-ui text-sm font-bold text-[#8C6E3B] tabular-nums me-2">
                  {OBJECTIVES_SECTION.overallNum[lang]}
                </span>
                {OBJECTIVES_SECTION.overallTitle[lang]}
              </h3>
              <p className="text-[15px] md:text-[16px] leading-[1.85] text-[#1F2421]">
                {OBJECTIVES_SECTION.overallBody[lang]}
              </p>
            </div>

            {/* 4.2 Specific Objectives */}
            <div id="obj-specific" className="scroll-mt-20 space-y-4">
              <h3 className="font-display text-lg md:text-xl font-bold text-[#29473E]">
                <span className="font-ui text-sm font-bold text-[#8C6E3B] tabular-nums me-2">
                  {OBJECTIVES_SECTION.specificNum[lang]}
                </span>
                {OBJECTIVES_SECTION.specificTitle[lang]}
              </h3>
              <ol className="divide-y divide-[#D8CFC0] border-t border-b border-[#D8CFC0]">
                {OBJECTIVES_SECTION.specificItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 flex items-baseline gap-3.5 text-[15px] leading-[1.8] text-[#2F3531]"
                  >
                    <span className="font-ui text-sm font-bold text-[#7B1C24] tabular-nums w-6 shrink-0">
                      {item.num[lang]}
                    </span>
                    <span>{item.text[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 4.3 Proposed Quantitative Targets */}
            <div id="obj-targets" className="scroll-mt-20 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg md:text-xl font-bold text-[#29473E]">
                  <span className="font-ui text-sm font-bold text-[#8C6E3B] tabular-nums me-2">
                    {OBJECTIVES_SECTION.targetsNum[lang]}
                  </span>
                  {OBJECTIVES_SECTION.targetsTitle[lang]}
                </h3>
                <p className="text-xs md:text-sm text-[#565B57]">
                  {OBJECTIVES_SECTION.targetsNote[lang]}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {OBJECTIVES_SECTION.targets.map((target, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FFFFFF]/85 border border-[#D8CFC0] border-t-2 border-t-[#7B1C24] p-5 text-center space-y-1.5"
                  >
                    <p className="font-ui text-3xl md:text-4xl font-bold text-[#7B1C24] tabular-nums">
                      {target.value[lang]}
                    </p>
                    <p className="text-xs md:text-sm font-medium text-[#2F3531] leading-snug">
                      {target.label[lang]}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#565B57] text-center">
                {OBJECTIVES_SECTION.colTarget[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* ── 5. ORGANIZATIONAL STRUCTURE (PDF Page 5) ── */}
        <section
          id="structure"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-7">
            <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
              <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                {STRUCTURE_SECTION.num[lang]}
              </span>
              <span>{STRUCTURE_SECTION.title[lang]}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STRUCTURE_SECTION.bodies.map((body, idx) => (
                <div
                  key={idx}
                  className="bg-[#EBE5D9] border-t-2 border-[#B08D57] p-5 space-y-1.5"
                >
                  <h3 className="font-display text-lg font-bold text-[#29473E]">
                    {body.role[lang]}
                  </h3>
                  <p className="text-sm leading-[1.8] text-[#2F3531]">
                    {body.desc[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. IMPLEMENTATION TIMELINE (PDF Pages 5–6) ── */}
        <section
          id="timeline"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-7">
            <div className="space-y-1">
              <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
                <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                  {TIMELINE_SECTION.num[lang]}
                </span>
                <span>{TIMELINE_SECTION.title[lang]}</span>
              </h2>
              <p className="text-sm text-[#565B57]">
                {TIMELINE_SECTION.subtitle[lang]}
              </p>
            </div>

            {/* Proportional 36-month visual bar */}
            <div className="hidden sm:block space-y-2" aria-hidden="true">
              <div className="flex w-full h-3 rounded-xs overflow-hidden bg-[#EBE5D9] border border-[#D8CFC0]">
                <div className="h-full bg-[#B08D57]" style={{ width: '16.67%' }} />
                <div className="h-full bg-[#29473E]" style={{ width: '33.33%' }} />
                <div className="h-full bg-[#7B1C24]" style={{ width: '33.33%' }} />
                <div className="h-full bg-[#8C6E3B]" style={{ width: '16.67%' }} />
              </div>
              <div className="flex justify-between font-ui text-[11px] text-[#565B57] tabular-nums">
                <span>{lang === 'fa' ? 'ماه ۱' : 'Month 1'}</span>
                <span>{lang === 'fa' ? 'ماه ۱۸' : 'Month 18'}</span>
                <span>{lang === 'fa' ? 'ماه ۳۶' : 'Month 36'}</span>
              </div>
            </div>

            <div className="border border-[#D8CFC0] rounded-xs overflow-hidden">
              <div className="hidden md:grid grid-cols-12 bg-[#29473E] text-[#F6F1E7] font-ui text-xs font-semibold px-4 py-3 gap-4">
                <div className="col-span-3">{TIMELINE_SECTION.colPhase[lang]}</div>
                <div className="col-span-9">
                  {TIMELINE_SECTION.colActivities[lang]}
                </div>
              </div>
              <div className="divide-y divide-[#D8CFC0]">
                {TIMELINE_SECTION.phases.map((p, idx) => (
                  <div
                    key={idx}
                    className={`px-4 py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 items-baseline text-sm ${
                      idx % 2 === 0 ? 'bg-[#FFFFFF]/80' : 'bg-[#EBE5D9]/75'
                    }`}
                  >
                    <div className="md:col-span-3 flex md:flex-col items-baseline gap-2 md:gap-0.5">
                      <span className="font-display font-bold text-[#7B1C24]">
                        {p.phase[lang]}
                      </span>
                      <span className="font-ui text-xs font-medium text-[#8C6E3B] tabular-nums">
                        {p.span[lang]}
                      </span>
                    </div>
                    <div className="md:col-span-9 text-sm md:text-[15px] leading-[1.8] text-[#2F3531]">
                      {p.activities[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. MONITORING & EVALUATION INDICATORS (PDF Page 6) ── */}
        <section
          id="kpis"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-18 space-y-6">
            <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
              <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                {KPIS_SECTION.num[lang]}
              </span>
              <span>{KPIS_SECTION.title[lang]}</span>
            </h2>

            <ul className="space-y-3">
              {KPIS_SECTION.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[15px] leading-[1.8] text-[#2F3531]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 bg-[#B08D57] rotate-45 mt-2.5 shrink-0"
                  />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 8. RISKS & MITIGATION STRATEGIES (PDF Pages 6–7) ── */}
        <section
          id="risks"
          className="scroll-mt-16 bg-[#F6F1E7] border-b border-[#D8CFC0]"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-7">
            <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
              <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                {RISKS_SECTION.num[lang]}
              </span>
              <span>{RISKS_SECTION.title[lang]}</span>
            </h2>

            <div className="border border-[#D8CFC0] rounded-xs overflow-hidden">
              <div className="hidden md:grid grid-cols-12 bg-[#29473E] text-[#F6F1E7] font-ui text-xs font-semibold px-4 py-3 gap-4">
                <div className="col-span-5">{RISKS_SECTION.colRisk[lang]}</div>
                <div className="col-span-7">
                  {RISKS_SECTION.colMitigation[lang]}
                </div>
              </div>
              <div className="divide-y divide-[#D8CFC0]">
                {RISKS_SECTION.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className={`px-4 py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 items-baseline text-sm ${
                      idx % 2 === 0 ? 'bg-[#FFFFFF]/80' : 'bg-[#EBE5D9]/75'
                    }`}
                  >
                    <div className="md:col-span-5 font-semibold text-[#7B1C24]">
                      {row.risk[lang]}
                    </div>
                    <div className="md:col-span-7 text-sm md:text-[15px] leading-[1.8] text-[#2F3531]">
                      {row.mitigation[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. CONCLUSION (PDF Page 7) ── */}
        <section id="conclusion" className="scroll-mt-16 bg-[#F6F1E7]">
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 md:py-20 space-y-6">
            <h2 className="font-display text-2xl md:text-[2.2rem] font-bold text-[#7B1C24] flex items-baseline gap-3">
              <span className="font-ui text-lg md:text-2xl font-bold text-[#8C6E3B] tabular-nums">
                {CONCLUSION_SECTION.num[lang]}
              </span>
              <span>{CONCLUSION_SECTION.title[lang]}</span>
            </h2>

            <div className="bg-[#EFE6D5] border-s-2 border-[#B08D57] p-6 md:p-8">
              <p className="text-[15.5px] md:text-[17px] leading-[1.9] text-[#1F2421]">
                {CONCLUSION_SECTION.body[lang]}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Framed Deep-Pine Footer (Self-contained, matching brochure visual language) */}
      <footer className="bg-[#29473E] text-[#F6F1E7] p-4 sm:p-8">
        <div className="max-w-4xl mx-auto border border-[#B08D57]/75 px-6 py-10 sm:px-10 sm:py-12 text-center space-y-5">
          <p className="font-display text-lg sm:text-xl font-bold text-[#D4B57B]">
            {PROPOSAL_META.orgName[lang]}
          </p>
          <p className="text-xs sm:text-sm text-[#F6F1E7]/90">
            {PROPOSAL_META.title[lang]} · {PROPOSAL_META.dateLine[lang]}
          </p>
          <a
            href={PROPOSAL_META.url}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="inline-block text-sm text-[#D4B57B] hover:text-[#FFFFFF] transition-colors"
          >
            {PROPOSAL_META.domain}
          </a>
          <div className="pt-3 border-t border-[#B08D57]/35 flex justify-center gap-2 no-print">
            <button
              type="button"
              onClick={() => handleToggleLang(lang === 'fa' ? 'en' : 'fa')}
              className="font-ui px-4 py-1.5 text-xs font-medium text-[#F6F1E7] hover:text-[#D4B57B] transition-colors"
            >
              {lang === 'fa' ? 'View in English' : 'مشاهده نسخه فارسی'}
            </button>
          </div>
        </div>
      </footer>

      <ShareModal
        lang={lang}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        titleOverride={PROPOSAL_META.shareTitle[lang]}
        hintOverride={PROPOSAL_META.shareHint[lang]}
        shareTitleOverride={`${PROPOSAL_META.title[lang]} — ${PROPOSAL_META.orgShort[lang]}`}
        shareTextOverride={PROPOSAL_META.tracksLine[lang]}
      />
    </div>
  );
}

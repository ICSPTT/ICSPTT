import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { LANG_META, LANG_ORDER, Language, isRtl } from '../data/yaldaTypes';
import { EVENT_INFO, NAV_COPY } from '../data/yaldaProgramme';

interface HeaderProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  progress: number;
}

export function Header({ lang, onToggleLang, progress }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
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
    if (!langOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [langOpen]);

  const navItems = [
    { href: '#schedule', label: NAV_COPY.schedule[lang] },
    { href: '#speakers', label: NAV_COPY.speakers[lang] },
    { href: '#guests', label: NAV_COPY.guests[lang] },
    { href: '#initiatives', label: NAV_COPY.initiatives[lang] },
    { href: '#cooperation', label: NAV_COPY.form[lang] },
  ];

  const handleSelectLang = (next: Language) => {
    setLangOpen(false);
    setMenuOpen(false);
    onToggleLang(next);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#D8CFC0] no-print">
        <div className="h-[3px] w-full bg-[#7B1C24]" aria-hidden="true" />

        <div className="max-w-6xl mx-auto h-[53px] px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Title */}
          <a
            href="#top"
            className="font-display text-base md:text-lg font-bold text-[#7B1C24] whitespace-nowrap shrink-0 hover:text-[#29473E] transition-colors"
          >
            {EVENT_INFO.orgShort[lang]}
          </a>

          {/* Zone 2: 5 concise single-line nav links (desktop) */}
          <nav
            aria-label={EVENT_INFO.orgName[lang]}
            className="hidden md:flex items-center gap-6"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-ui text-sm font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B08D57]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 5-language dropdown + mobile menu trigger */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                aria-haspopup="menu"
                aria-label={NAV_COPY.languageLabel[lang]}
                className="font-ui inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xs bg-[#EBE5D9] border border-[#C2B6A3] text-xs font-semibold text-[#29473E] hover:border-[#29473E] transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5 text-[#7B1C24]" />
                <span>{LANG_META[lang].nativeLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#565B57] transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langOpen && (
                <div
                  role="menu"
                  aria-label={NAV_COPY.languageLabel[lang]}
                  className={`absolute top-full mt-1.5 w-44 bg-[#F6F1E7] border border-[#C2B6A3] shadow-md rounded-xs py-1 z-50 ${
                    isRtl(lang) ? 'left-0' : 'right-0'
                  }`}
                >
                  {LANG_ORDER.map((code) => {
                    const meta = LANG_META[code];
                    const active = code === lang;
                    return (
                      <button
                        key={code}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectLang(code)}
                        dir={meta.dir}
                        style={{ fontFamily: meta.fontFamily }}
                        className={`w-full px-3.5 py-2.5 text-sm flex items-center justify-between transition-colors ${
                          active
                            ? 'bg-[#29473E] text-[#F6F1E7] font-semibold'
                            : 'text-[#1F2421] hover:bg-[#EBE5D9]'
                        }`}
                      >
                        <span>{meta.nativeLabel}</span>
                        <span
                          className={`text-[11px] uppercase tracking-wider ${
                            active ? 'text-[#D4B57B]' : 'text-[#565B57]'
                          }`}
                        >
                          {meta.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
              aria-label={
                menuOpen ? NAV_COPY.closeMenu[lang] : NAV_COPY.openMenu[lang]
              }
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Hairline gold reading progress line */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#B08D57] transition-transform duration-150 ease-out"
          style={{
            transformOrigin: isRtl(lang) ? 'right center' : 'left center',
            transform: `scaleX(${Math.min(1, Math.max(0, progress))})`,
          }}
        />
      </header>

      {/* Mobile drawer */}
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
                {EVENT_INFO.orgShort[lang]}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
                aria-label={NAV_COPY.closeMenu[lang]}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="px-5 py-3 flex flex-col divide-y divide-[#D8CFC0]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-base font-display font-semibold text-[#29473E] hover:text-[#7B1C24] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="px-5 py-4 border-t border-[#D8CFC0] bg-[#EBE5D9]/60 space-y-2.5">
              <p className="text-[11px] font-semibold text-[#8C6E3B]">
                {NAV_COPY.languageLabel[lang]}
              </p>
              <div className="flex flex-wrap gap-2">
                {LANG_ORDER.map((code) => {
                  const meta = LANG_META[code];
                  const active = code === lang;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleSelectLang(code)}
                      dir={meta.dir}
                      style={{ fontFamily: meta.fontFamily }}
                      className={`min-h-[38px] px-3.5 rounded-xs text-xs font-medium border transition-colors ${
                        active
                          ? 'bg-[#29473E] text-[#F6F1E7] border-[#29473E]'
                          : 'bg-[#F6F1E7] text-[#29473E] border-[#C2B6A3]'
                      }`}
                    >
                      {meta.nativeLabel}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#565B57] pt-1">
                {EVENT_INFO.dateLine[lang]} · {EVENT_INFO.timeVenueLine[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

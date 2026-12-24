import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language } from '../data/yaldaGuests';
import { EVENT_INFO, NAV_COPY } from '../data/yaldaProgramme';

interface HeaderProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  progress: number;
}

export function Header({ lang, onToggleLang, progress }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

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

  const navItems = [
    { href: '#guests', label: NAV_COPY.guests[lang] },
    { href: '#about', label: NAV_COPY.about[lang] },
    { href: '#program', label: NAV_COPY.program[lang] },
    { href: '#initiatives', label: NAV_COPY.initiatives[lang] },
    { href: '#club', label: NAV_COPY.club[lang] },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 h-14 bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#D8CFC0] no-print">
        {/* Top thin crimson bar matching PDF interior page headers */}
        <div className="h-[3px] w-full bg-[#7B1C24]" aria-hidden="true" />

        <div className="max-w-6xl mx-auto h-[53px] px-4 md:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Title */}
          <a
            href="#top"
            className="font-display text-lg md:text-xl font-bold text-[#7B1C24] whitespace-nowrap shrink-0 hover:text-[#29473E] transition-colors"
          >
            {EVENT_INFO.orgShort[lang]}
          </a>

          {/* Zone 2: 5 concise single-line nav links (desktop) */}
          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'منوی اصلی'}
            className="hidden md:flex items-center gap-6"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#29473E] hover:text-[#7B1C24] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B08D57]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language toggle + mobile menu */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={lang === 'en' ? 'Language selector' : 'انتخاب زبان'}
              className="inline-flex items-center p-0.5 rounded-full bg-[#EBE5D9] border border-[#D8CFC0]"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`min-h-[34px] md:min-h-[28px] px-3 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  lang === 'en'
                    ? 'bg-[#29473E] text-[#F6F1E7]'
                    : 'text-[#565B57] hover:text-[#1F2421]'
                }`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('fa')}
                className={`min-h-[34px] md:min-h-[28px] px-3 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  lang === 'fa'
                    ? 'bg-[#29473E] text-[#F6F1E7]'
                    : 'text-[#565B57] hover:text-[#1F2421]'
                }`}
                aria-pressed={lang === 'fa'}
                style={{ fontFamily: 'var(--font-fa)' }}
              >
                فارسی
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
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
            transformOrigin: lang === 'fa' ? 'right center' : 'left center',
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
              <span className="font-display text-lg font-bold text-[#7B1C24]">
                {EVENT_INFO.orgShort[lang]}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#29473E] -me-2"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="px-5 py-4 flex flex-col divide-y divide-[#D8CFC0]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-4 text-lg font-display font-semibold text-[#29473E] hover:text-[#7B1C24] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="px-5 pb-6 pt-2 text-xs text-[#565B57]">
              {EVENT_INFO.dateLine[lang]} · {EVENT_INFO.timeVenueLine[lang]}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

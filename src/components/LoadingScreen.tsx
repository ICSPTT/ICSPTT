import { useEffect, useState } from 'react';
import { Language } from '../data/yaldaTypes';

const ASSET_BASE = import.meta.env.BASE_URL;
const MIN_DURATION_MS = 1000;
const ASSET_SAFETY_TIMEOUT_MS = 3500;
const FADE_DURATION_MS = 380;

const FARSI_LOGO = `${ASSET_BASE}assets/aistudio/18851-1__1__df32261e.jpg`;
const TAVAZO_LOGO = `${ASSET_BASE}assets/aistudio/shop_logo_5d1809f7.png`;
const ICTT_LOGO = `${ASSET_BASE}assets/images/ictt_logo.png`;

const COPY: Record<
  Language,
  { org: string; caption: string; loading: string; farsiAlt: string; tavazoAlt: string }
> = {
  en: {
    org: 'Iran-China Think Tank for Strategic Studies',
    caption: 'With the support of',
    loading: 'Loading',
    farsiAlt: 'Farsi Food Industries Group',
    tavazoAlt: 'Tavazo Nuts and Dried Fruit — Since 1915',
  },
  fa: {
    org: 'اندیشکده مطالعات راهبردی ایران و چین',
    caption: 'با همراهی',
    loading: 'در حال بارگذاری',
    farsiAlt: 'گروه صنایع غذایی فارسی',
    tavazoAlt: 'آجیل و خشکبار تواضع اصل',
  },
  zh: {
    org: '伊朗—中国战略研究智库',
    caption: '支持单位',
    loading: '正在加载',
    farsiAlt: 'Farsi 食品工业集团',
    tavazoAlt: 'Tavazo 坚果及干果',
  },
  ur: {
    org: 'ایران چین ادارہ برائے تزویراتی مطالعات',
    caption: 'تعاون کے ساتھ',
    loading: 'لوڈ ہو رہا ہے',
    farsiAlt: 'فارسی فوڈ انڈسٹریز گروپ',
    tavazoAlt: 'تواضع نٹس اینڈ ڈرائی فروٹ',
  },
  tg: {
    org: 'Маркази таҳқиқоти стратегии Эрон ва Чин',
    caption: 'Бо дастгирии',
    loading: 'Боргирӣ',
    farsiAlt: 'Гурӯҳи саноати хӯроквории «Форсӣ»',
    tavazoAlt: 'Маҷмӯаи «Тавозуъ»',
  },
};

interface LoadingScreenProps {
  lang?: Language;
}

export function LoadingScreen({ lang = 'en' }: LoadingScreenProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');
  const [farsiFailed, setFarsiFailed] = useState(false);
  const [tavazoFailed, setTavazoFailed] = useState(false);
  const [icttFailed, setIcttFailed] = useState(false);

  const text = COPY[lang] ?? COPY.en;
  const rtl = lang === 'fa' || lang === 'ur';

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let minElapsed = false;
    let pageLoaded = document.readyState === 'complete';
    let farsiSettled = false;
    let tavazoSettled = false;
    let finished = false;
    let doneTimer: number | null = null;

    const tryFinish = () => {
      if (finished) return;
      if (minElapsed && pageLoaded && farsiSettled && tavazoSettled) {
        finished = true;
        setPhase('fading');
        doneTimer = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          setPhase('done');
        }, FADE_DURATION_MS);
      }
    };

    const preload = (src: string, onDone: () => void) => {
      const img = new Image();
      img.onload = onDone;
      img.onerror = onDone;
      img.src = src;
      if (img.complete) onDone();
    };

    preload(FARSI_LOGO, () => {
      farsiSettled = true;
      tryFinish();
    });
    preload(TAVAZO_LOGO, () => {
      tavazoSettled = true;
      tryFinish();
    });

    const onWindowLoad = () => {
      pageLoaded = true;
      tryFinish();
    };
    if (!pageLoaded) {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryFinish();
    }, MIN_DURATION_MS);

    const safetyTimer = window.setTimeout(() => {
      pageLoaded = true;
      farsiSettled = true;
      tavazoSettled = true;
      tryFinish();
    }, ASSET_SAFETY_TIMEOUT_MS);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('load', onWindowLoad);
      window.clearTimeout(minTimer);
      window.clearTimeout(safetyTimer);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={text.loading}
      dir={rtl ? 'rtl' : 'ltr'}
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F6F1E7] px-6 py-10 transition-opacity duration-[360ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle archival top & bottom framing rules */}
      <div
        aria-hidden="true"
        className="w-full max-w-md border-t border-[#D8CFC0] mb-8 sm:mb-10"
      />

      {/* Brand header */}
      <div className="flex flex-col items-center text-center gap-3 mb-9 sm:mb-11">
        {!icttFailed && (
          <img
            src={ICTT_LOGO}
            alt={text.org}
            referrerPolicy="no-referrer"
            onError={() => setIcttFailed(true)}
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
          />
        )}
        <p className="font-display text-sm sm:text-base font-semibold text-[#29473E] tracking-tight">
          {text.org}
        </p>
      </div>

      {/* Requested Sponsor Logos */}
      <div className="flex flex-col items-center gap-5 sm:gap-6 w-full max-w-lg">
        <p className="font-ui text-xs text-[#8C6E3B] tracking-wide">
          {text.caption}
        </p>

        <div className="loader-logos flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 w-full">
          {/* Farsi Food Industries Group */}
          <div className="flex items-center justify-center w-48 h-24 sm:w-52 sm:h-28 overflow-hidden shrink-0">
            {farsiFailed ? (
              <span className="font-display text-lg font-bold text-[#7B1C24] text-center">
                {text.farsiAlt}
              </span>
            ) : (
              <img
                src={FARSI_LOGO}
                alt={text.farsiAlt}
                referrerPolicy="no-referrer"
                onError={() => setFarsiFailed(true)}
                className="w-full h-full object-contain scale-[1.45] mix-blend-multiply"
              />
            )}
          </div>

          {/* Hairline divider */}
          <div
            aria-hidden="true"
            className="w-20 h-px sm:w-px sm:h-16 bg-[#D8CFC0] shrink-0"
          />

          {/* Tavazo */}
          <div className="flex items-center justify-center w-44 h-24 sm:w-48 sm:h-28 shrink-0">
            {tavazoFailed ? (
              <span className="font-display text-lg font-bold text-[#29473E] text-center">
                {text.tavazoAlt}
              </span>
            ) : (
              <img
                src={TAVAZO_LOGO}
                alt={text.tavazoAlt}
                referrerPolicy="no-referrer"
                onError={() => setTavazoFailed(true)}
                className="w-full h-full object-contain"
              />
            )}
          </div>
        </div>
      </div>

      {/* Hairline progress rail */}
      <div className="w-full max-w-xs mt-10 sm:mt-12 space-y-2.5 text-center">
        <div className="w-full h-[2px] bg-[#D8CFC0] overflow-hidden">
          <div
            className={`loader-progress h-full w-full bg-[#7B1C24] ${
              rtl ? 'origin-right' : 'origin-left'
            }`}
          />
        </div>
        <p className="font-ui text-xs text-[#565B57]">{text.loading}</p>
      </div>

      <div
        aria-hidden="true"
        className="w-full max-w-md border-b border-[#D8CFC0] mt-8 sm:mt-10"
      />
    </div>
  );
}

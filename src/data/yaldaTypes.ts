export type Language = 'fa' | 'en' | 'zh' | 'ur' | 'tg';

export type LocalizedText = Record<Language, string>;

export interface LangMeta {
  code: Language;
  shortLabel: string;
  nativeLabel: string;
  englishName: string;
  dir: 'rtl' | 'ltr';
  fontFamily: string;
  useEasternDigits: boolean;
}

export const LANG_ORDER: Language[] = ['fa', 'en', 'zh', 'ur', 'tg'];

export const LANG_META: Record<Language, LangMeta> = {
  fa: {
    code: 'fa',
    shortLabel: 'FA',
    nativeLabel: 'فارسی',
    englishName: 'Persian',
    dir: 'rtl',
    fontFamily: 'var(--font-sans-ar)',
    useEasternDigits: true,
  },
  en: {
    code: 'en',
    shortLabel: 'EN',
    nativeLabel: 'English',
    englishName: 'English',
    dir: 'ltr',
    fontFamily: 'var(--font-sans-en)',
    useEasternDigits: false,
  },
  zh: {
    code: 'zh',
    shortLabel: '中文',
    nativeLabel: '中文',
    englishName: 'Chinese',
    dir: 'ltr',
    fontFamily: 'var(--font-sans-zh)',
    useEasternDigits: false,
  },
  ur: {
    code: 'ur',
    shortLabel: 'UR',
    nativeLabel: 'اردو',
    englishName: 'Urdu',
    dir: 'rtl',
    fontFamily: 'var(--font-sans-ar)',
    useEasternDigits: true,
  },
  tg: {
    code: 'tg',
    shortLabel: 'TG',
    nativeLabel: 'Тоҷикӣ',
    englishName: 'Tajik',
    dir: 'ltr',
    fontFamily: 'var(--font-sans-tg)',
    useEasternDigits: false,
  },
};

export function isRtl(lang: Language): boolean {
  return LANG_META[lang].dir === 'rtl';
}

export function isValidLang(value: string | null): value is Language {
  return (
    value === 'fa' ||
    value === 'en' ||
    value === 'zh' ||
    value === 'ur' ||
    value === 'tg'
  );
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function formatDigits(value: string | number, lang: Language): string {
  const str = String(value);
  if (!LANG_META[lang].useEasternDigits) return str;
  return str.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

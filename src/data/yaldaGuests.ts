import { LocalizedText } from './yaldaTypes';
import { GUESTS_PART_1, GuestCategoryId, GuestEntry } from './guestsPart1';
import { GUESTS_PART_2 } from './guestsPart2';
import { GUESTS_PART_3 } from './guestsPart3';

export type { Language, LocalizedText } from './yaldaTypes';
export type { GuestCategoryId, GuestEntry } from './guestsPart1';

export const GUEST_CATEGORIES: Array<{
  id: GuestCategoryId;
  label: LocalizedText;
}> = [
  {
    id: 'all',
    label: {
      fa: 'همه (۱۱۳)',
      en: 'All (113)',
      zh: '全部 (113)',
      ur: 'تمام (۱۱۳)',
      tg: 'Ҳама (113)',
    },
  },
  {
    id: 'diplomacy',
    label: {
      fa: 'دیپلماسی و همکاری منطقه‌ای',
      en: 'Diplomacy & Region',
      zh: '外交与区域合作',
      ur: 'سفارت کاری و علاقائی تعاون',
      tg: 'Дипломатия ва минтақа',
    },
  },
  {
    id: 'policy',
    label: {
      fa: 'سیاست‌پژوهی',
      en: 'Policy Research',
      zh: '政策研究与国际关系',
      ur: 'پالیسی تحقیق',
      tg: 'Таҳқиқи сиёсат',
    },
  },
  {
    id: 'academia',
    label: {
      fa: 'دانشگاه و علوم پایه',
      en: 'Academia & Sciences',
      zh: '高等教育与基础科学',
      ur: 'جامعات و بنیادی علوم',
      tg: 'Донишгоҳ ва илм',
    },
  },
  {
    id: 'industry',
    label: {
      fa: 'صنعت و تجارت',
      en: 'Industry & Trade',
      zh: '工业、科技与贸易',
      ur: 'صنعت و تجارت',
      tg: 'Саноат ва тиҷорат',
    },
  },
  {
    id: 'women',
    label: {
      fa: 'زنان، هنر و جامعه',
      en: 'Women, Art & Society',
      zh: '女性、艺术与社会',
      ur: 'خواتین، فن اور معاشرہ',
      tg: 'Занон, ҳунар ва ҷомеа',
    },
  },
  {
    id: 'hosts',
    label: {
      fa: 'میزبانان و همکاران',
      en: 'Hosts & Collaborators',
      zh: '主办方与协作人员',
      ur: 'میزبان اور معاونین',
      tg: 'Мизбонон ва ҳамкорон',
    },
  },
];

export const CONFIRMED_GUESTS: GuestEntry[] = [
  ...GUESTS_PART_1,
  ...GUESTS_PART_2,
  ...GUESTS_PART_3,
];

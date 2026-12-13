export const Colors = {
  // Festive Deep Indigo-Purple & Electric Magenta palette
  heroTop: '#170936',
  heroMid: '#24105B',
  heroBottom: '#3A168B',
  heroTabActive: '#3C1792',
  heroTabBorder: 'rgba(255,255,255,0.34)',
  magentaStart: '#F400DC',
  magentaMid: '#B800F5',
  magentaEnd: '#8E00FF',
  navyPill: '#1C1678',

  // Brand primary
  ind: '#4532A9',
  indLight: '#EEF2FF',
  pur: '#8135AF',
  lav: '#B097D0',
  mag: '#E100D6',
  vio: '#6E23CE',

  // Clean high-contrast lower surface & typography
  bg: '#FFFFFF',
  bgSoft: '#F7F6FC',
  white: '#FFFFFF',
  soft: '#F4F2FA',
  li: '#F1EFF8',
  line: '#EAE7F2',
  lineSoft: '#F3F1F9',
  ink: '#111827',
  grey: '#6B7280',
  greyLight: '#9CA3AF',

  // Semantic & multi-color accents
  lg: '#DCFCE7',
  okText: '#15803D',
  okAccent: '#16A34A',
  ly: '#FEF3C7',
  auText: '#B45309',
  lp: '#FFE4E6',
  roseText: '#BE123C',
  hl: '#FACC15',
  orange: '#EA580C',
  verifiedBlue: '#2563EB',
  tealBg: '#CCFBF1',
  tealText: '#0F766E',
  blueBg: '#DBEAFE',
  blueText: '#1D4ED8',
  slateDark: '#0F172A',
  slateMid: '#1E293B',
  heroEnd: '#FFFFFF',
  darkInd: '#1B0C4B',
} as const;

export const Shadows = {
  search: {
    shadowColor: '#0D0528',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
  },
  promo: {
    shadowColor: '#B800F5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 14,
    elevation: 6,
  },
  pill: {
    shadowColor: '#1B0C4B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  card: {
    shadowColor: '#170B3B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 14,
    elevation: 4,
  },
  nav: {
    shadowColor: '#170B3B',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 12,
  },
} as const;

export const CATEGORY_THEMES: Record<
  string,
  { bg: string; fg: string; dot: string }
> = {
  Hackathon: { bg: '#EEF2FF', fg: '#4532A9', dot: '#4532A9' },
  Technical: { bg: '#DBEAFE', fg: '#1D4ED8', dot: '#2563EB' },
  Technology: { bg: '#DBEAFE', fg: '#1D4ED8', dot: '#2563EB' },
  Workshop: { bg: '#FEF3C7', fg: '#B45309', dot: '#D97706' },
  Cultural: { bg: '#FFE4E6', fg: '#BE123C', dot: '#E11D48' },
  Quiz: { bg: '#CCFBF1', fg: '#0F766E', dot: '#0D9488' },
  'Case Competition': { bg: '#E0E7FF', fg: '#3730A3', dot: '#4F46E5' },
  'Strategy & Planning': { bg: '#E0E7FF', fg: '#3730A3', dot: '#4F46E5' },
  Sports: { bg: '#DCFCE7', fg: '#15803D', dot: '#16A34A' },
};

export const IconColors = {
  coral: '#E85B3F',
  sky: '#5AB9E3',
  gold: '#E5B73B',
  lavender: '#9F7ED4',
  green: '#68B855',
  blue: '#5271B8',
  charcoal: '#3C3D42',
} as const;

export const AVATAR_GRADIENTS: readonly [string, string][] = [
  ['#2563EB', '#3B82F6'],
  ['#E11D48', '#FB7185'],
  ['#0D9488', '#2DD4BF'],
  ['#D97706', '#FBBF24'],
  ['#4532A9', '#7C3AED'],
];

export const ORG_COLORS: readonly { bg: string; fg: string }[] = [
  { bg: '#0F172A', fg: '#38BDF8' },
  { bg: '#EA580C', fg: '#FFFFFF' },
  { bg: '#BE123C', fg: '#FFE4E6' },
  { bg: '#0F766E', fg: '#CCFBF1' },
  { bg: '#1E3A8A', fg: '#FDE68A' },
  { bg: '#15803D', fg: '#FFFFFF' },
];

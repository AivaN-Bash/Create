export type EntryType = 'BLOCK' | 'FARM' | 'BUILD';

export type EntryCategory =
  | 'FLIGHT'
  | 'PHYSICS'
  | 'SENSORS'
  | 'OFFROAD'
  | 'STARTER_FARM'
  | 'STARTER_BUILD';

export type Locale = 'en' | 'th';

export type AccentTone = 'vermilion' | 'brass' | 'cyan' | 'amber' | 'emerald';

export interface StepItem {
  en: string;
  th: string;
}

export interface IngredientItem {
  nameEn: string;
  nameTh: string;
  qty: string;
}

export interface WikiEntry {
  id: number;
  slug: string;
  type: EntryType;
  category: EntryCategory;
  titleEn: string;
  titleTh: string;
  taglineEn: string;
  taglineTh: string;
  eli5En: string;
  eli5Th: string;
  funFactEn: string | null;
  funFactTh: string | null;
  steps: StepItem[];
  ingredients: IngredientItem[];
  mediaUrl: string | null;
  visualKey: string;
  accentTone: string;
  sortOrder: number;
  updatedAt: string;
}

export interface WikiEntryPayload {
  slug?: string;
  type: EntryType;
  category: EntryCategory;
  titleEn: string;
  titleTh: string;
  taglineEn: string;
  taglineTh: string;
  eli5En: string;
  eli5Th: string;
  funFactEn?: string | null;
  funFactTh?: string | null;
  steps: StepItem[];
  ingredients: IngredientItem[];
  mediaUrl?: string | null;
  visualKey?: string;
  accentTone?: string;
  sortOrder?: number;
}

export interface EntryFilterParams {
  type?: EntryType;
  category?: EntryCategory;
  q?: string;
}

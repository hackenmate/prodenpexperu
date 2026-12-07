export type TeaLineId = 'te-verde' | 'te-negro' | 'te-rojo';

export interface HistoricalProduct {
  id: string;
  lineId: TeaLineId;
  name: string;
  image: string;
  description: string;
  characteristics: string[];
  presentations: string[];
  commercialInfo: string;
  availabilityLabel: string;
}

export interface ProductLineMeta {
  id: TeaLineId;
  slug: string;
  numberLabel: string;
  name: string;
  description: string;
}

interface ProductionTeaMode {
  id: TeaLineId;
  label: string;
  summary: string;
  powderImage: string;
  powderAlt: string;
  cupImage: string;
  cupAlt: string;
}

export interface ProductionArea {
  number: string;
  id: string;
  title: string;
  description: string;
  photoSlotLabel: string;
  image?: string;
  video?: string;
  videoPoster?: string;
  isPortraitVideo?: boolean;
  isPortraitImage?: boolean;
  objectPositionClass?: string;
  isBrandPlaceholder?: boolean;
  videoTitle?: string;
  secondaryVideo?: string;
  secondaryVideoPoster?: string;
  secondaryVideoLabel?: string;
  teaModes?: ProductionTeaMode[];
}

type BlogCategory = 'Té Verde' | 'Té Negro' | 'Origen y Tradición';

export interface BlogArticle {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  content: string[];
  author: string;
  publishedAt: string;
  readMinutes: number;
  image: string;
  seoKeywords: string[];
}

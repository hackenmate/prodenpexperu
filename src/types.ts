export type TeaLineId = 'te-verde' | 'te-negro' | 'infusiones';

export type AvailabilityStatus = 'por_confirmar' | 'vigente';

export interface HistoricalProduct {
  id: string;
  lineId: TeaLineId;
  name: string;
  image: string;
  description: string;
  characteristics: string[];
  presentations: string[];
  commercialInfo: string;
  availabilityStatus: AvailabilityStatus;
  availabilityLabel: string;
}

export interface ProductLineMeta {
  id: TeaLineId;
  slug: string;
  numberLabel: string;
  name: string;
  subtitle: string;
  description: string;
  coverImage: string;
}

export interface ProductionArea {
  number: string;
  id: string;
  title: string;
  description: string;
  photoSlotLabel: string;
  image?: string;
}

export type BlogCategory =
  | 'Té Verde'
  | 'Té Negro'
  | 'Infusiones'
  | 'Origen y Tradición';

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

export type InquiryPurpose =
  | 'Solicitar cotización'
  | 'Consultar por ventas mayoristas'
  | 'Consultar por distribución'
  | 'Contacto comercial';

export interface ContactInquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  market: string;
  purpose: InquiryPurpose;
  productInterest: string;
  message: string;
  createdAt: string;
}

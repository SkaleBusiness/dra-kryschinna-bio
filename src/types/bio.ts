export interface ProcedureItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  duration: string;
}

export type ResultCategory = 'labial' | 'botox' | 'outros';

export interface ResultItem {
  id: string;
  title: string;
  note: string;
  imageUrl: string;
  category?: ResultCategory;
}

export interface BioConfig {
  doctorName: string;
  credentials: string;
  specialtyLine: string;
  bioIntro: string;
  logoUrl: string;
  portraitUrl: string;
  whatsappNumber: string;
  whatsappMessage: string;
  instagramHandle: string;
  procedures: ProcedureItem[];
  results: ResultItem[];
}

export type PageId = 'home' | 'about' | 'services' | 'products' | 'research' | 'gallery' | 'careers' | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  badge: string;
  fullDesc: string;
  benefits: {
    title: string;
    description: string;
  }[];
  delivery: {
    title: string;
    description: string;
  }[];
  whyItMatters: {
    title: string;
    description: string;
  }[];
  keyHighlights: string[];
}

export interface ApproachStep {
  step: number;
  label: string;
  shortDesc: string;
  details: string;
  deliverables: string[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  publication: string;
  year: string;
  doi?: string;
  publisher: string;
  abstract: string;
  category: 'journal' | 'ieee_conference' | 'under_publication' | 'in_progress';
  tags: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  fullBio?: string;
  expertise: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
}


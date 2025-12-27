
export enum ProjectSector {
  Corporate = 'Corporate',
  Residential = 'Residential',
  Hospitality = 'Hospitality',
  Education = 'Education',
  Healthcare = 'Healthcare'
}

export enum ProjectStyle {
  Minimalist = 'Minimalist',
  Industrial = 'Industrial',
  Biophilic = 'Biophilic',
  Modern = 'Modern',
  AvantGarde = 'Avant-Garde'
}

export interface Hotspot {
  x: number;
  y: number;
  label: string;
  brand: string;
  price?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  sector: ProjectSector;
  style: ProjectStyle;
  size: number; // in sq ft
  location: string;
  year: number;
  architect: string;
  contractor: string;
  thumbnail: string;
  images: string[];
  hotspots?: Hotspot[];
  narrative: string;
  brands: string[];
}

export interface JournalEntry {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export type LeadStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'PROPOSAL' | 'CLOSED_WON' | 'CLOSED_LOST';
export type UserRole = 'ADMIN' | 'EDITOR';
export type InvoiceStatus = 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  status: LeadStatus;
  source?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  challenge?: string;
  solution?: string;
  results?: string;
  client?: string;
  timeline?: string;
  liveUrl?: string;
  githubUrl?: string;
  coverImage?: string;
  images: string[];
  category: string;
  tags: string[];
  technologies: string[];
  featured: boolean;
  order: number;
  published: boolean;
  createdAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  category?: string;
  tags: string[];
  author: string;
  published: boolean;
  metaTitle?: string;
  metaDescription?: string;
  views: number;
  createdAt: Date;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  features: string[];
  technologies: string[];
  startingPrice?: string;
  icon?: string;
  order: number;
  active: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole?: string;
  company?: string;
  avatar?: string;
  rating: number;
  content: string;
  videoUrl?: string;
  service?: string;
  published: boolean;
  createdAt: Date;
}

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

export type Locale = 'en' | 'fr' | 'ar';
export type ThemeId = 'dently' | 'smile' | 'prestige' | 'familia' | 'apex' | 'nordic';
export type LayoutVariant = 'A' | 'B' | 'C';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  description: string;
  preview: { primary: string; secondary: string; accent: string; bg: string };
  fonts: { heading: string; body: string };
  motion: { type: 'spring' | 'tween'; stiffness?: number; damping?: number; duration?: number; ease?: string | number[] };
  defaultHeroVariant: LayoutVariant;
  defaultServicesVariant: LayoutVariant;
  defaultAboutVariant: LayoutVariant;
  defaultTeamVariant: LayoutVariant;
  defaultReviewsVariant: LayoutVariant;
}

export interface ClinicProfile {
  id: string;
  slug: string;
  name: Record<Locale, string>;
  tagline: Record<Locale, string>;
  defaultTheme: ThemeId;
  defaultLocale: Locale;
  contact: ClinicContact;
  doctors: Doctor[];
  services: Service[];
  reviews: Review[];
  gallery: GalleryImage[];
  faqs: FAQ[];
  blogPosts: BlogPost[];
  stats: ClinicStats;
}

export interface ClinicContact {
  address: Record<Locale, string>;
  phone: string;
  email: string;
  whatsapp: string;
  website?: string;
  googleMapsUrl: string;
  googleMapsEmbed: string;
  facebookUrl: string;
  instagramUrl: string;
  lat: number;
  lng: number;
  hours: Record<Locale, string>;
  fridayClosed?: boolean;
  currency: string;
  currencySymbol: string;
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  title: Record<Locale, string>;
  specialty: Record<Locale, string>;
  bio: Record<Locale, string>;
  image: string;
  credentials: string[];
  languages: string[];
  yearsExp: number;
  socialLinks?: { linkedin?: string; twitter?: string };
}

export interface Service {
  id: string;
  slug: string;
  icon: string;
  name: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
  fullDesc: Record<Locale, string>;
  duration: string;
  priceRange: Record<string, string>;
  category: 'preventive' | 'cosmetic' | 'restorative' | 'orthodontics' | 'emergency' | 'pediatric';
  image: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: Record<Locale, string>;
  date: string;
  source: 'Google' | 'Facebook';
  avatar?: string;
}

export interface GalleryImage {
  id: string;
  before: string;
  after: string;
  treatment: Record<Locale, string>;
  category: string;
}

export interface FAQ {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
  category: 'general' | 'services' | 'insurance' | 'booking' | 'emergency';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  content: Record<Locale, string>;
  author: string;
  date: string;
  readTime: number;
  image: string;
  tags: string[];
}

export interface ClinicStats {
  patients: number;
  rating: number;
  reviewsCount: number;
  yearsInBusiness: number;
}

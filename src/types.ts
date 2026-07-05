export type MainTab = 'home' | 'who-we-are' | 'our-programs' | 'get-involved' | 'news' | 'resources' | 'contact' | 'donate';

export type SubTab =
  // Who we are
  | 'presentation'
  | 'history'
  | 'awards'
  | 'partners'
  | 'transparency'
  // Our programs
  | 'child-welfare'
  | 'deaf-blind'
  | 'cultural'
  // Get involved
  | 'become-partner'
  | 'volunteer'
  | 'jobs'
  | 'books'
  // Resources
  | 'reports'
  | 'media'
  | 'words-pictures'
  // Contact
  | 'cambodia'
  | 'france' | 'singapore' | 'switzerland'
  | 'none';

export interface RouteState {
  mainTab: MainTab;
  subTab: SubTab;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: 'Event' | 'Announcement' | 'Press Release' | 'Impact Story';
  excerpt: string;
  content: string;
  imageUrl: string;
  author?: string;
  readTime?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  price: string;
  description: string;
  coverUrl: string;
  details: string[];
}

export interface PartnerType {
  id: string;
  name: string;
  logoUrl: string;
  category: 'Corporate' | 'Institutional' | 'Educational' | 'NGO';
  description: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  authority: string;
  description: string;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
}

export interface JobOpportunity {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

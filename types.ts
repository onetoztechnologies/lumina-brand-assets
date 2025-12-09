export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  width?: string; // class for grid span
}

export interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
  features: string[];
  gradient: string;
}

export interface NavItem {
  label: string;
  href: string;
}
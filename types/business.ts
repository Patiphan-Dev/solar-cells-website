export type SystemType = "on-grid" | "off-grid" | "hybrid";

/** Who uses the power — drives how much solar output is consumed on site. */
export type CustomerSegment = "home" | "business" | "factory";

export interface ServicePackage {
  id: string;
  name: string;
  kw: number;
  systemType: SystemType;
  segment: CustomerSegment;
  suitableFor: string;
  monthlyBillRange: string;
  priceFrom: number;
  panelSpec: string;
  inverterSpec: string;
  warranty: string;
  highlights: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  duration: string;
  description: string;
}

export type ProductCategory = "panel" | "inverter" | "battery" | "mounting" | "kit";

export interface Product {
  id: string;
  category: ProductCategory;
  name: string;
  spec: string;
  warranty: string;
  price: number;
  priceUnit: string;
}

export type ProjectType = "residential" | "factory" | "office" | "agriculture";

export interface PortfolioProject {
  id: string;
  imageId: string;
  title: string;
  type: ProjectType;
  location: string;
  completedAt: string;
  systemKw: number;
  systemType: SystemType;
  savingsPerMonth: string;
  description: string;
}

export interface Article {
  slug: string;
  imageId: string;
  title: string;
  excerpt: string;
  content: string[];
  publishedAt: string;
  readMinutes: number;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  result: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BusinessHours {
  label: string;
  value: string;
}

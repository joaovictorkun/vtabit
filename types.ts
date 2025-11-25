export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  deliveryTime: string;
  features: string[];
  iconType: 'chart' | 'code' | 'brain' | 'funnel';
  maintenance?: string;
  // Propriedades para o modal de detalhes
  fullDescription?: string;
  benefits?: string[];
  process?: string[];
  ctaMessage?: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  description: string;
  price: string;
  highlight?: boolean;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  stars: number;
}
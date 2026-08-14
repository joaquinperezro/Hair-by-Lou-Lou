export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'Shampoo' | 'Conditioner' | 'Treatments' | 'Styling' | 'Scalp Care';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  description: string;
  benefits: string[];
  howToUse: string;
  hairType: string;
  size: string;
  isBestseller?: boolean;
  isLouLousPick?: boolean;
  louLouNote?: string;
  imageAspect?: string;
  badge?: string;
  imageUrl?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  count: number;
  tagline: string;
  aspectRatio: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
}

export interface Review {
  id: string;
  author: string;
  verified: boolean;
  hairType: string;
  rating: number;
  title: string;
  comment: string;
  productName: string;
}

export interface QuizState {
  step: number;
  hairGoal: string;
  hairTexture: string;
  colourTreated: string;
}

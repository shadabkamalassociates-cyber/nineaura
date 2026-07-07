export type ProductCategory = "soap" | "cream" | "scrub";

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: ProductCategory;
  benefits: string[];
  ingredients: string[];
  popularity: number;
  isFeatured: boolean;
  isNew: boolean;
  reviews: Review[];
  faq: { question: string; answer: string }[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

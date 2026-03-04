export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  currency: string;
  images: string[];
  categoryId: string;
  categoryName: string;
  brand: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  sku: string;
  tags: string[];
  views: number;
  purchases: number;
  createdAt: string;
  description: string;
  specs: Record<string, string>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface AnalyticsData {
  viewsOverTime: { date: string; views: number }[];
  purchasesOverTime: { date: string; purchases: number }[];
  categoryDistribution: { name: string; value: number }[];
}

export type ProductShape =
  | 'earbuds'
  | 'tumbler'
  | 'watch'
  | 'speaker'
  | 'perfume'
  | 'powerbank';

export type CategoryId =
  | 'all'
  | 'flash'
  | 'audio'
  | 'casa'
  | 'smartwatches'
  | 'energia'
  | 'perfumaria';

export type SortOption =
  | 'relevance'
  | 'price_asc'
  | 'price_desc'
  | 'discount'
  | 'best_sellers';

export interface Category {
  id: CategoryId;
  name: string;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  date: string;
  rating: number;
  text: string;
  verified: boolean;
}

export interface ProductQuestion {
  id: string;
  question: string;
  answer?: string;
  askedAt: string;
  answeredAt?: string;
}

export interface GallerySlide {
  type: 'image' | 'video';
  title: string;
  caption: string;
  angleIndex: number;
  imageUrl?: string;
  videoId?: string;
}

export interface Product {
  id: string;
  sku: string;
  brand: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all' | 'flash'>;
  categoryLabel: string;
  isFlash: boolean;
  freeShipping: boolean;
  installments: number;
  oldPrice: number;
  price: number;
  stock: number;
  soldCount: number;
  rating: number;
  reviewsCount: number;
  ratingBreakdown: [number, number, number, number, number];
  mlUrl: string;
  videoId: string;
  videoTitle: string;
  shape: ProductShape;
  primaryImage?: string;
  highlights: string[];
  colorOptions: string[];
  warranty: string;
  datasheet: [string, string][];
  reviews: Review[];
  questions: ProductQuestion[];
  gallery: GallerySlide[];
}

export interface CartItem {
  id: string;
  color: string;
  qty: number;
}

export interface ShippingQuote {
  cep: string;
  regionLabel: string;
  cityHint: string;
  daysMin: number;
  daysMax: number;
  price: number;
  isFree: boolean;
}

export interface StoreConfig {
  pixKey: string;
  whatsapp: string;
}

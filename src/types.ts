export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  isFeatured: boolean;
  emoji: string;
}

export interface StoreSettings {
  id: string;
  logoUrl: string;
  storeName: string;
  tagline: string;
  whatsappNumber: string;
  instagramUrl: string;
  tiktokUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

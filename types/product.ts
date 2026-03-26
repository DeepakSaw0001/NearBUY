import type { ProductCategory } from "@/lib/constants";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  imageUrl: string | null;
  createdAt: Date;
}

// Product as shown in search results (includes store + price info)
export interface ProductWithStores extends Product {
  stores: StoreProductEntry[];
}

export interface StoreProductEntry {
  storeId: string;
  storeName: string;
  price: number;
  inStock: boolean;
  distanceKm?: number;
  storeRating?: number;
}

// For creating a product (retailer)
export interface CreateProductInput {
  name: string;
  category: ProductCategory;
  imageUrl?: string;
  price: number;        // price at this retailer's store
  inStock?: boolean;
}

// For updating price/stock at a store
export interface UpdateStoreProductInput {
  price?: number;
  inStock?: boolean;
}

// Query params for product search
export interface ProductSearchParams {
  query?: string;
  category?: ProductCategory;
  sortBy?: "price_asc" | "price_desc" | "distance_asc" | "rating_desc";
  lat?: number;
  lng?: number;
  radiusKm?: number;
  page?: number;
  pageSize?: number;
}
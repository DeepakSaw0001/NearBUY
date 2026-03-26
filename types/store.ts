export interface Store {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address: string | null;
  phone: string | null;
  ownerId: string;
  createdAt: Date;
}

// Store with extra computed fields
export interface StoreWithDetails extends Store {
  rating: number;       // average from reviews
  reviewCount: number;
  distanceKm?: number;  // calculated from user location
  productCount?: number;
}

// For creating / updating a store (retailer)
export interface CreateStoreInput {
  name: string;
  lat: number;
  lng: number;
  address?: string;
  phone?: string;
}

export interface UpdateStoreInput extends Partial<CreateStoreInput> {}

// Map pin data (lightweight — only what the map needs)
export interface StoreMapPin {
  id: string;
  name: string;
  lat: number;
  lng: number;
  rating?: number;
  distanceKm?: number;
}
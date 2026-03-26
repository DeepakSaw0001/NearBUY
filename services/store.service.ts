import { db } from "@/lib/db";
import { getDistanceKm, sortByDistance, filterByRadius } from "@/lib/geo";
import type { CreateStoreInput, UpdateStoreInput } from "@/types/store";
import { DEFAULT_RADIUS_KM } from "@/lib/constants";

export async function getNearbyStores(
  userLat: number,
  userLng: number,
  radiusKm = DEFAULT_RADIUS_KM
) {
  const stores = await db.store.findMany({
    include: {
      reviews: { select: { rating: true } },
      _count:  { select: { products: true } },
    },
  });

  const withDistance = filterByRadius(stores, userLat, userLng, radiusKm).map(
    (store) => ({
      ...store,
      distanceKm:   getDistanceKm(userLat, userLng, store.lat, store.lng),
      rating:
        store.reviews.length
          ? store.reviews.reduce((s, r) => s + r.rating, 0) / store.reviews.length
          : 0,
      reviewCount:  store.reviews.length,
      productCount: store._count.products,
    })
  );

  return sortByDistance(withDistance, userLat, userLng);
}

export async function getStoreById(id: string, userLat?: number, userLng?: number) {
  const store = await db.store.findUnique({
    where: { id },
    include: {
      reviews: {
        include: { user: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
      products: {
        include: { product: true },
        orderBy: { price: "asc" },
      },
    },
  });

  if (!store) return null;

  const avgRating =
    store.reviews.length
      ? store.reviews.reduce((s, r) => s + r.rating, 0) / store.reviews.length
      : 0;

  return {
    ...store,
    rating:      avgRating,
    reviewCount: store.reviews.length,
    distanceKm:
      userLat && userLng
        ? getDistanceKm(userLat, userLng, store.lat, store.lng)
        : undefined,
  };
}

export async function createStore(ownerId: string, input: CreateStoreInput) {
  return db.store.create({
    data: { ...input, ownerId },
  });
}

export async function updateStore(id: string, input: UpdateStoreInput) {
  return db.store.update({
    where: { id },
    data: input,
  });
}

export async function getStoreByOwner(ownerId: string) {
  return db.store.findFirst({
    where: { ownerId },
    include: {
      _count: { select: { products: true, reviews: true } },
    },
  });
}
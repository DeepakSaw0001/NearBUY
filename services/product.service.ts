import { db } from "@/lib/db";
import { getDistanceKm } from "@/lib/geo";
import type { ProductSearchParams, CreateProductInput, UpdateStoreProductInput } from "@/types/product";
import { DEFAULT_PAGE_SIZE, DEFAULT_RADIUS_KM } from "@/lib/constants";

export async function searchProducts(params: ProductSearchParams) {
  const {
    query,
    category,
    lat,
    lng,
    radiusKm = DEFAULT_RADIUS_KM,
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE,
  } = params;

  const products = await db.product.findMany({
    where: {
      ...(query    && { name:     { contains: query,    mode: "insensitive" } }),
      ...(category && { category: { equals:   category, mode: "insensitive" } }),
    },
    include: {
      stores: {
        where: { inStock: true },
        include: {
          store: {
            select: { id: true, name: true, lat: true, lng: true },
          },
        },
      },
    },
    skip:  (page - 1) * pageSize,
    take:  pageSize,
  });

  // Attach distance if user location provided
  return products.map((product: any) => ({
    ...product,
    stores: product.stores
      .map((sp: any) => ({
        storeId:   sp.storeId,
        storeName: sp.store.name,
        price:     sp.price,
        inStock:   sp.inStock,
        distanceKm:
          lat && lng
            ? getDistanceKm(lat, lng, sp.store.lat, sp.store.lng)
            : undefined,
      }))
      .filter((sp: any) =>
        lat && lng && sp.distanceKm !== undefined
          ? sp.distanceKm <= radiusKm
          : true
      ),
  }));
}

export async function getProductById(id: string, userLat?: number, userLng?: number) {
  const product = await db.product.findUnique({
    where: { id },
    include: {
      stores: {
        include: {
          store: true,
        },
      },
    },
  });

  if (!product) return null;

  return {
    ...product,
    stores: product.stores.map((sp: any) => ({
      storeId:    sp.storeId,
      storeName:  sp.store.name,
      price:      sp.price,
      inStock:    sp.inStock,
      distanceKm:
        userLat && userLng
          ? getDistanceKm(userLat, userLng, sp.store.lat, sp.store.lng)
          : undefined,
    })),
  };
}

export async function createProduct(storeId: string, input: CreateProductInput) {
  // Create product if it doesn't exist, then link to store
  const product = await db.product.create({
    data: {
      name:     input.name,
      category: input.category,
      imageUrl: input.imageUrl,
    },
  });

  await db.storeProduct.create({
    data: {
      storeId,
      productId: product.id,
      price:     input.price,
      inStock:   input.inStock ?? true,
    },
  });

  return product;
}

export async function updateStoreProduct(
  storeId: string,
  productId: string,
  input: UpdateStoreProductInput
) {
  return db.storeProduct.update({
    where: { storeId_productId: { storeId, productId } },
    data: input,
  });
}

export async function getTrendingProducts(limit = 8) {
  // Products listed in most stores = trending
  return db.product.findMany({
    take: limit,
    orderBy: { stores: { _count: "desc" } },
    include: {
      stores: {
        select: { price: true },
        take: 1,
        orderBy: { price: "asc" },
      },
    },
  });
}
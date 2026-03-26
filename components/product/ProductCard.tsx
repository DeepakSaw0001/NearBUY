"use client";

import Link             from "next/link";
import { Card }         from "@/components/ui/Card";
import { useApp }       from "@/context/AppContext";
import { formatPrice, formatDistance } from "@/lib/utils";
import type { ProductWithStores }      from "@/types/product";

interface ProductCardProps {
  product: ProductWithStores;
  userLat?: number;
  userLng?: number;
}

export function ProductCard({ product, userLat, userLng }: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useApp();

  // Cheapest store
  const cheapest = product.stores
    .filter((s) => s.inStock)
    .sort((a, b) => a.price - b.price)[0];

  const nearest = product.stores
    .filter((s) => s.distanceKm !== undefined)
    .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0))[0];

  return (
    <Card hoverable className="flex flex-col gap-3">
      <Link href={`/products/${product.id}`}>
        {/* Image */}
        <div className="relative mb-2 h-40 w-full overflow-hidden rounded-xl bg-slate-100">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl text-slate-300">
              📦
            </div>
          )}
          <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-600 shadow-sm">
            {product.category}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-semibold text-slate-800 line-clamp-2">{product.name}</h3>

        {/* Price */}
        {cheapest && (
          <p className="text-lg font-bold text-blue-600">
            From {formatPrice(cheapest.price)}
          </p>
        )}

        {/* Store count + distance */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{product.stores.length} store{product.stores.length !== 1 ? "s" : ""}</span>
          {nearest?.distanceKm !== undefined && (
            <span>📍 {formatDistance(nearest.distanceKm)}</span>
          )}
        </div>
      </Link>

      {/* Favorite button */}
      <button
        onClick={() => toggleFavorite(product.id)}
        className="mt-auto w-full rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-500 transition hover:border-red-300 hover:text-red-500"
      >
        {isFavorite(product.id) ? "❤️ Saved" : "🤍 Save"}
      </button>
    </Card>
  );
}
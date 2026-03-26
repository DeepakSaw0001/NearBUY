"use client";

import { useParams }      from "next/navigation";
import { useProduct }     from "@/hooks/useProducts";
import { useLocation }    from "@/hooks/useLocation";
import { useApp }         from "@/context/AppContext";
import { formatPrice, formatDistance } from "@/lib/utils";

export default function ProductDetailPage() {
  const { id }       = useParams<{ id: string }>();
  const { lat, lng } = useLocation();
  const { isFavorite, toggleFavorite } = useApp();

  const { data, isLoading, isError } = useProduct(id, lat, lng);
  const product = data?.data;

  if (isLoading) return <div className="p-8 text-slate-500">Loading…</div>;
  if (isError || !product) return <div className="p-8 text-red-500">Product not found.</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 flex gap-6">
        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-40 w-40 rounded-xl object-cover"
          />
        )}
        <div>
          <p className="text-sm text-blue-600">{product.category}</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-800">{product.name}</h1>
          <button
            onClick={() => toggleFavorite(product.id)}
            className="mt-3 text-sm text-slate-500 hover:text-red-500"
          >
            {isFavorite(product.id) ? "❤️ Saved" : "🤍 Save to Favorites"}
          </button>
        </div>
      </div>

      <h2 className="mb-4 text-xl font-semibold text-slate-800">
        Available at {product.stores.length} store{product.stores.length !== 1 ? "s" : ""}
      </h2>

      <div className="space-y-3">
        {product.stores
          .sort((a: any, b: any) => a.price - b.price)
          .map((sp: any) => (
            <div
              key={sp.storeId}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div>
                <p className="font-medium text-slate-800">{sp.storeName}</p>
                {sp.distanceKm !== undefined && (
                  <p className="text-sm text-slate-500">{formatDistance(sp.distanceKm)} away</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-blue-600">{formatPrice(sp.price)}</p>
                <p className={`text-xs ${sp.inStock ? "text-green-600" : "text-red-500"}`}>
                  {sp.inStock ? "In Stock" : "Out of Stock"}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
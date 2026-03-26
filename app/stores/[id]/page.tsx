"use client";

import { useParams }   from "next/navigation";
import { useStore }    from "@/hooks/useStores";
import { useLocation } from "@/hooks/useLocation";
import { ReviewCard }  from "@/components/review/ReviewCard";
import { ReviewForm }  from "@/components/review/ReviewForm";
import { formatPrice, formatDistance } from "@/lib/utils";

export default function StoreDetailPage() {
  const { id }       = useParams<{ id: string }>();
  const { lat, lng } = useLocation();

  const { data, isLoading, isError, refetch } = useStore(id, lat, lng);
  const store = data?.data;

  if (isLoading) return <div className="p-8 text-slate-500">Loading…</div>;
  if (isError || !store) return <div className="p-8 text-red-500">Store not found.</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Store Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">{store.name}</h1>
        {store.address && <p className="mt-1 text-slate-500">{store.address}</p>}
        <div className="mt-2 flex gap-4 text-sm text-slate-600">
          <span>⭐ {store.rating.toFixed(1)} ({store.reviewCount} reviews)</span>
          {store.distanceKm !== undefined && (
            <span>📍 {formatDistance(store.distanceKm)} away</span>
          )}
          {store.phone && <span>📞 {store.phone}</span>}
        </div>
      </div>

      {/* Products */}
      <h2 className="mb-4 text-xl font-semibold text-slate-800">Products at this store</h2>
      <div className="mb-8 grid gap-3 sm:grid-cols-2">
        {store.products.map((sp: any) => (
          <div key={sp.productId} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="font-medium text-slate-800">{sp.product.name}</p>
            <p className="text-sm text-slate-500">{sp.product.category}</p>
            <p className="mt-2 text-lg font-bold text-blue-600">{formatPrice(sp.price)}</p>
          </div>
        ))}
      </div>

      {/* Reviews */}
      <h2 className="mb-4 text-xl font-semibold text-slate-800">Reviews</h2>
      <ReviewForm storeId={id} onSuccess={refetch} />
      <div className="mt-6 space-y-4">
        {store.reviews.map((review: any) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
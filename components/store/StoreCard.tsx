"use client";

import Link            from "next/link";
import { Card }        from "@/components/ui/Card";
import { formatDistance } from "@/lib/utils";
import type { StoreWithDetails } from "@/types/store";

interface StoreCardProps {
  store: StoreWithDetails;
}

export function StoreCard({ store }: StoreCardProps) {
  return (
    <Card hoverable>
      <Link href={`/stores/${store.id}`} className="flex flex-col gap-2">
        {/* Name + rating */}
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-slate-800">{store.name}</h3>
          <span className="ml-2 shrink-0 rounded-full bg-yellow-50 px-2 py-0.5 text-xs font-semibold text-yellow-700">
            ⭐ {store.rating.toFixed(1)}
          </span>
        </div>

        {/* Address */}
        {store.address && (
          <p className="text-sm text-slate-500 line-clamp-1">{store.address}</p>
        )}

        {/* Footer row */}
        <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
          <span>{store.reviewCount} review{store.reviewCount !== 1 ? "s" : ""}</span>
          {store.distanceKm !== undefined && (
            <span className="font-medium text-blue-600">
              📍 {formatDistance(store.distanceKm)}
            </span>
          )}
        </div>

        {store.productCount !== undefined && (
          <p className="text-xs text-slate-400">{store.productCount} products listed</p>
        )}
      </Link>
    </Card>
  );
}
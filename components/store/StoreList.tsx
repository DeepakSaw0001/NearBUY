import { StoreCard }           from "./StoreCard";
import type { StoreWithDetails } from "@/types/store";

interface StoreListProps {
  stores: StoreWithDetails[];
}

export function StoreList({ stores }: StoreListProps) {
  if (!stores.length) {
    return (
      <div className="flex flex-col items-center py-16 text-slate-400">
        <span className="mb-2 text-5xl">🏪</span>
        <p className="text-lg font-medium">No stores found nearby</p>
        <p className="text-sm">Try increasing your search radius</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stores.map((store) => (
        <StoreCard key={store.id} store={store} />
      ))}
    </div>
  );
}
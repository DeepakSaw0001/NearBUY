"use client";

import { useSearchParams }  from "next/navigation";
import { useProducts }      from "@/hooks/useProducts";
import { useLocation }      from "@/hooks/useLocation";
import { useApp }           from "@/context/AppContext";
import { ProductList }      from "@/components/product/ProductList";
import { SearchBar }        from "@/components/ui/SearchBar";
import { SORT_OPTIONS, PRODUCT_CATEGORIES } from "@/lib/constants";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const { lat, lng } = useLocation();
  const { sortBy, setSortBy, selectedCategory, setSelectedCategory, radiusKm } = useApp();

  const query    = searchParams.get("query")    ?? "";
  const category = searchParams.get("category") ?? selectedCategory ?? undefined;

  const { data, isLoading, isError } = useProducts({
    query,
    category:  category as any,
    sortBy,
    lat,
    lng,
    radiusKm,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <SearchBar defaultValue={query} />
      </div>

      {/* Filters row */}
      <div className="mb-6 flex flex-wrap gap-3">
        {/* Category */}
        <select
          value={selectedCategory ?? ""}
          onChange={(e) => setSelectedCategory((e.target.value as any) || null)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Results */}
      {isLoading && <p className="text-slate-500">Searching…</p>}
      {isError   && <p className="text-red-500">Something went wrong. Please try again.</p>}
      {data      && <ProductList products={data.data} userLat={lat} userLng={lng} />}
      {data?.data?.length === 0 && (
        <p className="text-slate-500">No products found. Try a different search.</p>
      )}
    </div>
  );
}
import { ProductCard }         from "./ProductCard";
import type { ProductWithStores } from "@/types/product";

interface ProductListProps {
  products: ProductWithStores[];
  userLat?: number;
  userLng?: number;
}

export function ProductList({ products, userLat, userLng }: ProductListProps) {
  if (!products.length) {
    return (
      <div className="flex flex-col items-center py-16 text-slate-400">
        <span className="mb-2 text-5xl">🔍</span>
        <p className="text-lg font-medium">No products found</p>
        <p className="text-sm">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          userLat={userLat}
          userLng={userLng}
        />
      ))}
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import { useAuth }             from "@/hooks/useAuth";
import { formatPrice }         from "@/lib/utils";

export default function DashboardProductsPage() {
  const { isAuthed } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!isAuthed) return;
    fetch("/api/dashboard/products")
      .then((r) => r.json())
      .then((d) => { setProducts(d.data ?? []); setLoading(false); });
  }, [isAuthed]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">My Products</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
          + Add Product
        </button>
      </div>

      {loading ? (
        <p className="text-slate-500">Loading…</p>
      ) : products.length === 0 ? (
        <p className="text-slate-500">No products listed yet.</p>
      ) : (
        <div className="space-y-3">
          {products.map((p: any) => (
            <div key={p.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
              <div>
                <p className="font-medium text-slate-800">{p.product.name}</p>
                <p className="text-sm text-slate-500">{p.product.category}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-blue-600">{formatPrice(p.price)}</p>
                <p className={`text-xs ${p.inStock ? "text-green-600" : "text-red-500"}`}>
                  {p.inStock ? "In Stock" : "Out of Stock"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
"use client";

import { useQuery } from "@tanstack/react-query";
import type { ProductSearchParams } from "@/types/product";

async function fetchProducts(params: ProductSearchParams) {
  const query = new URLSearchParams();

  if (params.query)     query.set("query",    params.query);
  if (params.category)  query.set("category", params.category);
  if (params.sortBy)    query.set("sortBy",   params.sortBy);
  if (params.lat)       query.set("lat",      String(params.lat));
  if (params.lng)       query.set("lng",      String(params.lng));
  if (params.radiusKm)  query.set("radiusKm", String(params.radiusKm));
  if (params.page)      query.set("page",     String(params.page));

  const res = await fetch(`/api/products?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

async function fetchProductById(id: string, lat?: number, lng?: number) {
  const query = new URLSearchParams();
  if (lat) query.set("lat", String(lat));
  if (lng) query.set("lng", String(lng));

  const res = await fetch(`/api/products/${id}?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

// Search/list products
export function useProducts(params: ProductSearchParams) {
  return useQuery({
    queryKey: ["products", params],
    queryFn:  () => fetchProducts(params),
    enabled:  !!params.query || !!params.category, // only fetch when there's input
  });
}

// Single product detail
export function useProduct(id: string, lat?: number, lng?: number) {
  return useQuery({
    queryKey: ["product", id, lat, lng],
    queryFn:  () => fetchProductById(id, lat, lng),
    enabled:  !!id,
  });
}
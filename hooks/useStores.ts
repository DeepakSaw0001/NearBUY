"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchNearbyStores(lat: number, lng: number, radiusKm?: number) {
  const query = new URLSearchParams({
    lat:      String(lat),
    lng:      String(lng),
    ...(radiusKm && { radiusKm: String(radiusKm) }),
  });

  const res = await fetch(`/api/stores?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch stores");
  return res.json();
}

async function fetchStoreById(id: string, lat?: number, lng?: number) {
  const query = new URLSearchParams();
  if (lat) query.set("lat", String(lat));
  if (lng) query.set("lng", String(lng));

  const res = await fetch(`/api/stores/${id}?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch store");
  return res.json();
}

// Nearby stores list
export function useNearbyStores(lat?: number, lng?: number, radiusKm?: number) {
  return useQuery({
    queryKey: ["stores", "nearby", lat, lng, radiusKm],
    queryFn:  () => fetchNearbyStores(lat!, lng!, radiusKm),
    enabled:  !!lat && !!lng,
  });
}

// Single store detail
export function useStore(id: string, lat?: number, lng?: number) {
  return useQuery({
    queryKey: ["store", id, lat, lng],
    queryFn:  () => fetchStoreById(id, lat, lng),
    enabled:  !!id,
  });
}
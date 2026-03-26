// ── Haversine formula ──────────────────────────────────

export function getDistanceKm(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R    = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a    =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

export function sortByDistance<T extends { lat: number; lng: number }>(
  items: T[],
  userLat: number,
  userLng: number
): (T & { distanceKm: number })[] {
  return items
    .map((item) => ({
      ...item,
      distanceKm: getDistanceKm(userLat, userLng, item.lat, item.lng),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

export function filterByRadius<T extends { lat: number; lng: number }>(
  items: T[],
  userLat: number,
  userLng: number,
  radiusKm = 10
): T[] {
  return items.filter(
    (item) => getDistanceKm(userLat, userLng, item.lat, item.lng) <= radiusKm
  );
}

// ── Geoapify Geocoding ─────────────────────────────────

export interface GeocodingResult {
  lat:          number;
  lng:          number;
  formatted:    string;
  city:         string;
  state:        string;
  country:      string;
}

// Convert address string → lat/lng using Geoapify
export async function geocodeAddress(
  address: string
): Promise<GeocodingResult | null> {
  const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
  if (!apiKey) throw new Error("Geoapify API key missing");

  const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=${apiKey}&limit=1`;

  const res  = await fetch(url);
  const data = await res.json();

  const feature = data.features?.[0];
  if (!feature) return null;

  const { lat, lon, formatted, city, state, country } = feature.properties;
  return { lat, lng: lon, formatted, city, state, country };
}

// Reverse geocode: lat/lng → address
export async function reverseGeocode(
  lat: number,
  lng: number
): Promise<string | null> {
  const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
  if (!apiKey) return null;

  const url = `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lng}&apiKey=${apiKey}`;

  const res  = await fetch(url);
  const data = await res.json();

  return data.features?.[0]?.properties?.formatted ?? null;
}

// Autocomplete suggestions for address input
export async function getAddressSuggestions(
  text: string
): Promise<{ label: string; lat: number; lng: number }[]> {
  const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
  if (!apiKey || text.length < 3) return [];

  const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(text)}&apiKey=${apiKey}&limit=5&filter=countrycode:in`;

  const res  = await fetch(url);
  const data = await res.json();

  return (data.features ?? []).map((f: any) => ({
    label: f.properties.formatted,
    lat:   f.properties.lat,
    lng:   f.properties.lon,
  }));
}
// Haversine formula — calculates distance between two lat/lng points

export function getDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

// Format distance for display: "1.2 km" or "800 m"
export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

// Sort stores by distance from user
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

// Filter stores within a radius (default 10km)
export function filterByRadius<T extends { lat: number; lng: number }>(
  items: T[],
  userLat: number,
  userLng: number,
  radiusKm = 10
): T[] {
  return items.filter(
    (item) =>
      getDistanceKm(userLat, userLng, item.lat, item.lng) <= radiusKm
  );
}
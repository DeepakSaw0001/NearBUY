// ── Product categories (excluded: groceries, medicine, fashion) ──
export const PRODUCT_CATEGORIES = [
  // Home Appliances
  "Refrigerators",
  "Washing Machines",
  "Air Conditioners",
  "Microwave Ovens",
  "Water Purifiers",
  "Kitchen Appliances",
  "Vacuum Cleaners",
  "Water Heaters & Geysers",
  "Electric Fans",
  "Televisions & Smart TVs",
  // Hardware
  "Computer Hardware",
  "Hand Tools & Power Tools",
  "Locks & Fittings",
  "Electrical Hardware",
  "Paints & Coatings",
  // Electronics
  "Smartphones & Tablets",
  "Laptops & Desktops",
  "Audio Devices",
  "Cameras & Photography",
  "Networking & Smart Home",
  "Personal Care Electronics",
  // Sports
  "Cricket",
  "Football",
  "Badminton",
  "Tennis & Table Tennis",
  "Hockey",
  "Running & Athletics",
  "Gym & Workout",
  "Swimming",
  "Cycling",
  "Indoor Games & Yoga",
  // Personal Accessories
  "Watches & Sunglasses",
  "Bags & Luggage",
  "Tech Accessories",
  "Stationery & Essentials",
  "Fitness Accessories",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

// ── Sort options ───────────────────────────────────────
export const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Nearest First",      value: "distance_asc" },
  { label: "Best Rated",         value: "rating_desc" },
] as const;

// ── Defaults ───────────────────────────────────────────
export const DEFAULT_RADIUS_KM   = 10;
export const MAX_RADIUS_KM       = 50;
export const DEFAULT_PAGE_SIZE   = 12;
export const MAX_REVIEW_RATING   = 5;
export const MIN_REVIEW_RATING   = 1;

// ── Auth ───────────────────────────────────────────────
export const ROLES = {
  CUSTOMER: "customer",
  RETAILER: "retailer",
} as const;

// ── Map ────────────────────────────────────────────────
export const DEFAULT_MAP_ZOOM    = 13;
export const DEFAULT_MAP_CENTER  = { lat: 19.076, lng: 72.8777 }; // Mumbai
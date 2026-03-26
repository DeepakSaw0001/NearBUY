export const PRODUCT_CATEGORIES = [
  "Refrigerators", "Washing Machines", "Air Conditioners",
  "Microwave Ovens", "Water Purifiers", "Kitchen Appliances",
  "Vacuum Cleaners", "Water Heaters & Geysers", "Electric Fans",
  "Televisions & Smart TVs", "Computer Hardware",
  "Hand Tools & Power Tools", "Locks & Fittings",
  "Electrical Hardware", "Paints & Coatings",
  "Smartphones & Tablets", "Laptops & Desktops",
  "Audio Devices", "Cameras & Photography",
  "Networking & Smart Home", "Personal Care Electronics",
  "Cricket", "Football", "Badminton", "Tennis & Table Tennis",
  "Hockey", "Running & Athletics", "Gym & Workout",
  "Swimming", "Cycling", "Indoor Games & Yoga",
  "Watches & Sunglasses", "Bags & Luggage",
  "Tech Accessories", "Stationery & Essentials",
  "Fitness Accessories",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc"    },
  { label: "Price: High to Low", value: "price_desc"   },
  { label: "Nearest First",      value: "distance_asc" },
  { label: "Best Rated",         value: "rating_desc"  },
] as const;

export const DEFAULT_RADIUS_KM  = 10;
export const MAX_RADIUS_KM      = 50;
export const DEFAULT_PAGE_SIZE  = 12;
export const MAX_REVIEW_RATING  = 5;
export const MIN_REVIEW_RATING  = 1;
export const DEFAULT_MAP_ZOOM   = 13;

export const ROLES = {
  CUSTOMER: "customer",
  RETAILER: "retailer",
} as const;

// ── Default map center (Mumbai) ────────────────────────
export const DEFAULT_MAP_CENTER = { lat: 19.076, lng: 72.8777 };

// ── Geoapify tile styles ───────────────────────────────
export const MAP_STYLES = [
  { label: "Bright",  value: "osm-bright"  },
  { label: "Dark",    value: "dark-matter" },
  { label: "Minimal", value: "klokantech-basic" },
] as const;
"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import type { ProductCategory } from "@/lib/constants";
import { DEFAULT_RADIUS_KM, SORT_OPTIONS } from "@/lib/constants";

// ── Types ──────────────────────────────────────────────

type SortOption = (typeof SORT_OPTIONS)[number]["value"];

interface AppState {
  // Search
  searchQuery:    string;
  selectedCategory: ProductCategory | null;
  sortBy:         SortOption;
  radiusKm:       number;

  // Favorites (cached locally)
  favoriteIds:    string[];

  // UI state
  mapVisible:     boolean;
}

interface AppContextType extends AppState {
  setSearchQuery:      (q: string) => void;
  setSelectedCategory: (c: ProductCategory | null) => void;
  setSortBy:           (s: SortOption) => void;
  setRadiusKm:         (r: number) => void;
  toggleMapVisible:    () => void;
  toggleFavorite:      (productId: string) => void;
  isFavorite:          (productId: string) => boolean;
  resetFilters:        () => void;
}

// ── Defaults ───────────────────────────────────────────

const DEFAULT_STATE: AppState = {
  searchQuery:      "",
  selectedCategory: null,
  sortBy:           "distance_asc",
  radiusKm:         DEFAULT_RADIUS_KM,
  favoriteIds:      [],
  mapVisible:       false,
};

// ── Context ────────────────────────────────────────────

export const AppContext = createContext<AppContextType | null>(null);

// ── Provider ───────────────────────────────────────────

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("favoriteIds");
    if (stored) {
      setState((prev) => ({ ...prev, favoriteIds: JSON.parse(stored) }));
    }
  }, []);

  // Persist favorites to localStorage on change
  useEffect(() => {
    localStorage.setItem("favoriteIds", JSON.stringify(state.favoriteIds));
  }, [state.favoriteIds]);

  // ── Actions ──────────────────────────────────────────

  const setSearchQuery = useCallback((q: string) => {
    setState((prev) => ({ ...prev, searchQuery: q }));
  }, []);

  const setSelectedCategory = useCallback((c: ProductCategory | null) => {
    setState((prev) => ({ ...prev, selectedCategory: c }));
  }, []);

  const setSortBy = useCallback((s: SortOption) => {
    setState((prev) => ({ ...prev, sortBy: s }));
  }, []);

  const setRadiusKm = useCallback((r: number) => {
    setState((prev) => ({ ...prev, radiusKm: r }));
  }, []);

  const toggleMapVisible = useCallback(() => {
    setState((prev) => ({ ...prev, mapVisible: !prev.mapVisible }));
  }, []);

  const toggleFavorite = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      favoriteIds: prev.favoriteIds.includes(productId)
        ? prev.favoriteIds.filter((id) => id !== productId)
        : [...prev.favoriteIds, productId],
    }));
  }, []);

  const isFavorite = useCallback(
    (productId: string) => state.favoriteIds.includes(productId),
    [state.favoriteIds]
  );

  const resetFilters = useCallback(() => {
    setState((prev) => ({
      ...prev,
      searchQuery:      "",
      selectedCategory: null,
      sortBy:           "distance_asc",
      radiusKm:         DEFAULT_RADIUS_KM,
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        setSearchQuery,
        setSelectedCategory,
        setSortBy,
        setRadiusKm,
        toggleMapVisible,
        toggleFavorite,
        isFavorite,
        resetFilters,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ── Consumer hook ──────────────────────────────────────

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
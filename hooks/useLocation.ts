"use client";

import { useState, useEffect } from "react";
import { DEFAULT_MAP_CENTER } from "@/lib/constants";

interface LocationState {
  lat: number;
  lng: number;
  loading: boolean;
  error: string | null;
  isDefault: boolean; // true if falling back to default location
}

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    lat:       DEFAULT_MAP_CENTER.lat,
    lng:       DEFAULT_MAP_CENTER.lng,
    loading:   true,
    error:     null,
    isDefault: true,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error:   "Geolocation is not supported by your browser.",
      }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          lat:       position.coords.latitude,
          lng:       position.coords.longitude,
          loading:   false,
          error:     null,
          isDefault: false,
        });
      },
      (err) => {
        setState((prev) => ({
          ...prev,
          loading:   false,
          error:     err.message,
          isDefault: true, // fallback to Mumbai default
        }));
      },
      {
        enableHighAccuracy: true,
        timeout:            10_000,
        maximumAge:         60_000,
      }
    );
  }, []);

  return state;
}
"use client";

import { useEffect, useRef } from "react";
import type { StoreMapPin } from "@/types/store";

interface StoreMapProps {
  pins:    StoreMapPin[];
  userLat: number;
  userLng: number;
  height?: string;
}

export function StoreMap({ pins, userLat, userLng, height = "400px" }: StoreMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamically load Geoapify
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/@geoapify/leaflet-address-search-plugin/dist/L.Control.GeoapifyAddressSearch.min.css";
    document.head.appendChild(link);

    const leafletCSS = document.createElement("link");
    leafletCSS.rel = "stylesheet";
    leafletCSS.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(leafletCSS);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => initMap();
    document.head.appendChild(script);

    function initMap() {
      if (!mapRef.current || !(window as any).L) return;
      const L = (window as any).L;

      // Destroy existing map
      if ((mapRef.current as any)._leaflet_id) {
        (mapRef.current as any)._leaflet_id = null;
      }

      const map = L.map(mapRef.current).setView([userLat, userLng], 13);

      // Geoapify tile layer
      L.tileLayer(
        `https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY}`,
        { attribution: "© Geoapify | © OpenStreetMap" }
      ).addTo(map);

      // User location pin
      L.circleMarker([userLat, userLng], {
        radius:      8,
        fillColor:   "#2563eb",
        color:       "#ffffff",
        weight:      2,
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup("📍 Your Location");

      // Store pins
      pins.forEach((pin) => {
        L.marker([pin.lat, pin.lng])
          .addTo(map)
          .bindPopup(`
            <strong>${pin.name}</strong>
            ${pin.rating ? `<br/>⭐ ${pin.rating.toFixed(1)}` : ""}
            ${pin.distanceKm !== undefined
              ? `<br/>📍 ${pin.distanceKm.toFixed(1)} km away`
              : ""}
          `);
      });
    }

    return () => {
      // cleanup
    };
  }, [pins, userLat, userLng]);

  return (
    <div
      ref={mapRef}
      style={{ height }}
      className="w-full rounded-2xl border border-slate-200"
    />
  );
}
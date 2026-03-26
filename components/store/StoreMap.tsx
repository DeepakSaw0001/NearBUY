"use client";

import { useEffect, useRef, useState } from "react";
import type { StoreMapPin } from "@/types/store";

interface StoreMapProps {
  pins:    StoreMapPin[];
  userLat: number;
  userLng: number;
  height?: string;
}

export function StoreMap({ pins, userLat, userLng, height = "400px" }: StoreMapProps) {
  const mapRef       = useRef<HTMLDivElement>(null);
  const mapInstance  = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);

  // Load Leaflet CSS + JS once
  useEffect(() => {
    if (document.getElementById("leaflet-css")) {
      setLoaded(true);
      return;
    }

    const css    = document.createElement("link");
    css.id       = "leaflet-css";
    css.rel      = "stylesheet";
    css.href     = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src   = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => setLoaded(true);
    document.head.appendChild(script);
  }, []);

  // Init map after Leaflet loads
  useEffect(() => {
    if (!loaded || !mapRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    // Destroy previous map instance
    if (mapInstance.current) {
      mapInstance.current.remove();
      mapInstance.current = null;
    }

    // Create map
    const map = L.map(mapRef.current, {
      center: [userLat, userLng],
      zoom:   13,
    });

    mapInstance.current = map;

    // Geoapify tile layer
    L.tileLayer(
      `https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY}`,
      {
        attribution: '© <a href="https://geoapify.com">Geoapify</a> | © <a href="https://openstreetmap.org">OpenStreetMap</a>',
        maxZoom: 20,
      }
    ).addTo(map);

    // ── User location marker ───────────────────────────
    L.circleMarker([userLat, userLng], {
      radius:      10,
      fillColor:   "#2563eb",
      color:       "#ffffff",
      weight:      3,
      fillOpacity: 1,
    })
      .addTo(map)
      .bindPopup("<strong>📍 Your Location</strong>");

    // ── Store markers ──────────────────────────────────
    pins.forEach((pin) => {
      const icon = L.divIcon({
        html: `
          <div style="
            background:#2563eb;
            color:white;
            border-radius:50% 50% 50% 0;
            width:32px;height:32px;
            display:flex;align-items:center;justify-content:center;
            font-size:16px;
            transform:rotate(-45deg);
            border:2px solid white;
            box-shadow:0 2px 6px rgba(0,0,0,0.3)
          ">
            <span style="transform:rotate(45deg)">🏪</span>
          </div>
        `,
        iconSize:   [32, 32],
        iconAnchor: [16, 32],
        className:  "",
      });

      L.marker([pin.lat, pin.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="min-width:140px;padding:4px">
            <strong style="color:#1e293b">${pin.name}</strong>
            ${pin.rating
              ? `<br/><span style="color:#f59e0b">⭐ ${pin.rating.toFixed(1)}</span>`
              : ""}
            ${pin.distanceKm !== undefined
              ? `<br/><span style="color:#2563eb">📍 ${pin.distanceKm.toFixed(1)} km away</span>`
              : ""}
          </div>
        `);
    });

    // Fit map to show all pins
    if (pins.length > 0) {
      const allPoints = [
        [userLat, userLng],
        ...pins.map((p) => [p.lat, p.lng]),
      ];
      map.fitBounds(allPoints as any, { padding: [40, 40] });
    }

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [loaded, pins, userLat, userLng]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200">
      {!loaded && (
        <div
          style={{ height }}
          className="flex items-center justify-center bg-slate-100 text-slate-400"
        >
          Loading map…
        </div>
      )}
      <div
        ref={mapRef}
        style={{ height, display: loaded ? "block" : "none" }}
        className="w-full"
      />
    </div>
  );
}
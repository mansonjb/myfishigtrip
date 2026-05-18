"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { Map as MLMap, LngLatLike, GeoJSONSource } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";
const OSM_DATA_URL = "/data/osm-spots.geojson";
const NEARBY_RADIUS_KM = 80;

type OsmFeature = {
  type: "Feature";
  geometry: { type: "Point"; coordinates: [number, number] };
  properties: {
    id: string;
    name: string | null;
    country: string | null;
    source: "osm";
  };
};

type FeatureCollection = {
  type: "FeatureCollection";
  features: OsmFeature[];
};

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export function SpotMiniMap({
  lat,
  lng,
  label,
}: {
  lat: number;
  lng: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const [ready, setReady] = useState(false);
  const [nearbyCount, setNearbyCount] = useState<number>(0);

  const center: LngLatLike = useMemo(() => [lng, lat], [lat, lng]);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    let cancelled = false;

    const map = new maplibregl.Map({
      container: ref.current,
      style: STYLE_URL,
      center,
      zoom: 9,
      minZoom: 6,
      maxZoom: 15,
      attributionControl: { compact: true },
      cooperativeGestures: false,
    });
    mapRef.current = map;
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    map.on("load", () => {
      // Main spot marker
      map.addSource("main", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              geometry: { type: "Point", coordinates: [lng, lat] },
              properties: { label },
            },
          ],
        } as any,
      });
      map.addLayer({
        id: "main-point",
        type: "circle",
        source: "main",
        paint: {
          "circle-color": "#D98C3A",
          "circle-radius": 10,
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 3,
        },
      });

      // Empty source for nearby
      map.addSource("nearby", {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] } as any,
      });
      map.addLayer({
        id: "nearby-points",
        type: "circle",
        source: "nearby",
        paint: {
          "circle-color": "#1E6091",
          "circle-radius": 5,
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 1.5,
          "circle-opacity": 0.85,
        },
      });

      // Tooltip for nearby
      map.on("click", "nearby-points", (e) => {
        const f = e.features?.[0];
        if (!f) return;
        const coords = (f.geometry as any).coordinates.slice();
        const props = f.properties as any;
        const html = `
          <div style="font-family:Inter,system-ui,sans-serif;padding:2px;min-width:140px">
            <div style="font-weight:600;color:#102A43;font-size:12px">${escapeHtml(String(props.name || "OSM fishing spot"))}</div>
            <div style="margin-top:4px;color:#102A4380;font-size:10px;font-style:italic">OpenStreetMap</div>
          </div>`;
        new maplibregl.Popup({ closeButton: true, maxWidth: "220px" })
          .setLngLat(coords)
          .setHTML(html)
          .addTo(map);
      });

      const setPointer = () => (map.getCanvas().style.cursor = "pointer");
      const resetCursor = () => (map.getCanvas().style.cursor = "");
      map.on("mouseenter", "nearby-points", setPointer);
      map.on("mouseleave", "nearby-points", resetCursor);

      // Add a popup on the main marker
      new maplibregl.Popup({ closeButton: false, offset: 14 })
        .setLngLat([lng, lat])
        .setHTML(
          `<div style="font-family:Inter,system-ui,sans-serif;padding:2px;font-weight:600;color:#102A43;font-size:12px">${escapeHtml(label)}</div>`
        )
        .addTo(map);

      setReady(true);
    });

    return () => {
      cancelled = true;
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [nearbyFeatures, setNearbyFeatures] = useState<OsmFeature[]>([]);

  // Fetch nearby OSM spots in parallel with map init
  useEffect(() => {
    let cancelled = false;
    fetch(OSM_DATA_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((osm: FeatureCollection) => {
        if (cancelled) return;
        const near = osm.features.filter((f) => {
          const [flng, flat] = f.geometry.coordinates;
          return haversineKm(lat, lng, flat, flng) <= NEARBY_RADIUS_KM;
        });
        setNearbyFeatures(near);
        setNearbyCount(near.length);
      })
      .catch((err) => console.error("OSM fetch failed:", err));
    return () => {
      cancelled = true;
    };
  }, [lat, lng]);

  // Push nearby to the map source once both features and map are ready
  useEffect(() => {
    if (!ready || !mapRef.current) return;
    try {
      const src = mapRef.current.getSource("nearby") as GeoJSONSource | undefined;
      if (src) src.setData({ type: "FeatureCollection", features: nearbyFeatures } as any);
    } catch {}
  }, [ready, nearbyFeatures]);

  return (
    <div className="relative w-full h-[360px] md:h-[420px] rounded-2xl overflow-hidden border border-navy/10 bg-sand">
      <div ref={ref} style={{ width: "100%", height: "100%" }} />
      <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur rounded-xl border border-navy/10 shadow px-3 py-2 text-xs">
        <div className="flex items-center gap-2 text-navy">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent border border-white shadow" />
          <span className="font-medium">{label}</span>
        </div>
        {nearbyCount > 0 ? (
          <div className="flex items-center gap-2 text-navy/70 mt-1">
            <span className="inline-block w-2 h-2 rounded-full bg-river border border-white shadow" />
            <span>{nearbyCount} nearby OSM spots</span>
          </div>
        ) : null}
      </div>
      {!ready ? (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-white/90 rounded-xl px-3 py-1.5 text-xs text-navy/70 shadow">
            Loading…
          </div>
        </div>
      ) : null}
    </div>
  );
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

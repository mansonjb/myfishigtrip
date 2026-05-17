"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl, { Map as MLMap, GeoJSONSource, LngLatLike } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Locale, getDict } from "@/lib/i18n";

type FeatureCollection = {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    geometry: { type: "Point"; coordinates: [number, number] };
    properties: {
      id: string;
      name: string | null;
      country: string | null;
      source: "curated" | "osm";
      href?: string;
    };
  }>;
};

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";
const OSM_DATA_URL = "/data/osm-spots.geojson";
const INITIAL_CENTER: LngLatLike = [-10, 40];

export function SpotMap({
  curated,
  locale,
}: {
  curated: FeatureCollection;
  locale: Locale;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const [ready, setReady] = useState(false);
  const [total, setTotal] = useState<number>(curated.features.length);
  const dict = getDict(locale);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: ref.current,
      style: STYLE_URL,
      center: INITIAL_CENTER,
      zoom: 2.4,
      minZoom: 1,
      maxZoom: 17,
      attributionControl: { compact: true },
      cooperativeGestures: false,
    });
    mapRef.current = map;

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");

    map.on("load", () => {
      map.addSource("spots", {
        type: "geojson",
        data: curated as any,
        cluster: true,
        clusterMaxZoom: 12,
        clusterRadius: 50,
      });

      map.addLayer({
        id: "clusters",
        type: "circle",
        source: "spots",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": [
            "step",
            ["get", "point_count"],
            "#1E6091",
            25,
            "#3A5A40",
            150,
            "#D98C3A",
          ],
          "circle-radius": [
            "step",
            ["get", "point_count"],
            16,
            25,
            22,
            150,
            30,
          ],
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 2,
          "circle-opacity": 0.92,
        },
      });

      map.addLayer({
        id: "cluster-count",
        type: "symbol",
        source: "spots",
        filter: ["has", "point_count"],
        layout: {
          "text-field": "{point_count_abbreviated}",
          "text-font": ["Noto Sans Regular"],
          "text-size": 12,
        },
        paint: { "text-color": "#ffffff" },
      });

      map.addLayer({
        id: "spot-points-osm",
        type: "circle",
        source: "spots",
        filter: ["all", ["!", ["has", "point_count"]], ["==", ["get", "source"], "osm"]],
        paint: {
          "circle-color": "#1E6091",
          "circle-radius": 5,
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 1.5,
        },
      });

      map.addLayer({
        id: "spot-points-curated",
        type: "circle",
        source: "spots",
        filter: ["all", ["!", ["has", "point_count"]], ["==", ["get", "source"], "curated"]],
        paint: {
          "circle-color": "#D98C3A",
          "circle-radius": 8,
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 2,
        },
      });

      map.on("click", "clusters", (e) => {
        const features = map.queryRenderedFeatures(e.point, { layers: ["clusters"] });
        const clusterId = features[0]?.properties?.cluster_id;
        if (clusterId == null) return;
        const src = map.getSource("spots") as GeoJSONSource;
        src.getClusterExpansionZoom(clusterId).then((zoom) => {
          map.easeTo({
            center: (features[0].geometry as any).coordinates,
            zoom,
            duration: 500,
          });
        });
      });

      const showPopup = (
        e: maplibregl.MapMouseEvent & { features?: maplibregl.MapGeoJSONFeature[] }
      ) => {
        const f = e.features?.[0];
        if (!f) return;
        const props = f.properties as any;
        const coords = (f.geometry as any).coordinates.slice() as [number, number];
        const name = props.name || (props.source === "osm" ? "OSM fishing spot" : "Spot");
        const country = props.country
          ? `<div style="color:#102A43cc;font-size:11px;margin-top:2px">${escapeHtml(props.country)}</div>`
          : "";
        const link = props.href
          ? `<a href="${escapeHtml(props.href)}" style="display:inline-block;margin-top:8px;color:#D98C3A;font-weight:500;font-size:12px">→ ${escapeHtml(dict.readMore)}</a>`
          : `<div style="margin-top:6px;color:#102A4380;font-size:11px;font-style:italic">OpenStreetMap</div>`;
        const html = `
          <div style="font-family:Inter,system-ui,sans-serif;padding:4px 2px;min-width:160px">
            <div style="font-weight:600;color:#102A43;font-size:13px">${escapeHtml(name)}</div>
            ${country}
            ${link}
          </div>`;
        new maplibregl.Popup({ closeButton: true, maxWidth: "240px" })
          .setLngLat(coords)
          .setHTML(html)
          .addTo(map);
      };

      map.on("click", "spot-points-osm", showPopup);
      map.on("click", "spot-points-curated", showPopup);

      const setPointer = () => (map.getCanvas().style.cursor = "pointer");
      const resetCursor = () => (map.getCanvas().style.cursor = "");
      for (const layer of ["clusters", "spot-points-osm", "spot-points-curated"]) {
        map.on("mouseenter", layer, setPointer);
        map.on("mouseleave", layer, resetCursor);
      }

      setReady(true);

      // Lazy-load OSM data after the map is rendered.
      fetch(OSM_DATA_URL)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((osm: FeatureCollection) => {
          if (!mapRef.current) return;
          const merged: FeatureCollection = {
            type: "FeatureCollection",
            features: [...curated.features, ...osm.features],
          };
          const src = map.getSource("spots") as GeoJSONSource;
          src.setData(merged as any);
          setTotal(merged.features.length);
        })
        .catch((err) => console.error("Failed to load OSM spots:", err));
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] min-h-[520px] bg-sand">
      <div ref={ref} style={{ width: "100%", height: "100%" }} />
      <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur rounded-2xl border border-navy/10 shadow-lg px-4 py-3 max-w-[calc(100vw-2rem)] md:max-w-sm">
        <div className="font-display font-semibold text-navy text-lg leading-tight">
          {dict.fishingSpots}
        </div>
        <div className="text-navy/70 text-xs mt-1">{total.toLocaleString(locale)} spots</div>
        <div className="mt-2 flex items-center gap-3 text-[11px] text-navy/70">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent border border-white shadow" />
            Curated
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-river border border-white shadow" />
            OpenStreetMap
          </span>
        </div>
      </div>
      {!ready ? (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-white/90 rounded-xl px-4 py-2 text-sm text-navy/70 shadow">
            Loading map…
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

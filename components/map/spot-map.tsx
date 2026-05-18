"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { Map as MLMap, GeoJSONSource, LngLatLike } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Locale, getDict } from "@/lib/i18n";
import { FILTER_COUNTRIES } from "@/lib/map-data";

type SpotFeature = {
  type: "Feature";
  geometry: { type: "Point"; coordinates: [number, number] };
  properties: {
    id: string;
    name: string | null;
    country: string | null;
    countryCode: string | null;
    source: "curated" | "osm";
    href?: string;
  };
};

type FeatureCollection = {
  type: "FeatureCollection";
  features: SpotFeature[];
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
  const allRef = useRef<SpotFeature[]>(curated.features);
  const [ready, setReady] = useState(false);
  const [allFeatures, setAllFeatures] = useState<SpotFeature[]>(curated.features);
  const [selectedCountries, setSelectedCountries] = useState<Set<string>>(new Set());
  const [showCurated, setShowCurated] = useState(true);
  const [showOsm, setShowOsm] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);
  const dict = getDict(locale);

  // Available countries with counts
  const counts = useMemo(() => {
    const byCountry: Record<string, number> = {};
    let curatedN = 0;
    let osmN = 0;
    for (const f of allFeatures) {
      const cc = f.properties.countryCode ?? "??";
      byCountry[cc] = (byCountry[cc] ?? 0) + 1;
      if (f.properties.source === "curated") curatedN++;
      else osmN++;
    }
    return { byCountry, curated: curatedN, osm: osmN, total: allFeatures.length };
  }, [allFeatures]);

  // Filtered features computed from filter state
  const filtered = useMemo(() => {
    return allFeatures.filter((f) => {
      const src = f.properties.source;
      if (src === "curated" && !showCurated) return false;
      if (src === "osm" && !showOsm) return false;
      if (selectedCountries.size > 0) {
        const cc = f.properties.countryCode ?? "";
        if (!selectedCountries.has(cc)) return false;
      }
      return true;
    });
  }, [allFeatures, selectedCountries, showCurated, showOsm]);

  // Init the map once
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
          ? `<div style="color:#102A43cc;font-size:11px;margin-top:2px">${escapeHtml(String(props.country))}</div>`
          : "";
        const link = props.href
          ? `<a href="${escapeHtml(String(props.href))}" style="display:inline-block;margin-top:8px;color:#D98C3A;font-weight:500;font-size:12px">→ ${escapeHtml(dict.readMore)}</a>`
          : `<div style="margin-top:6px;color:#102A4380;font-size:11px;font-style:italic">OpenStreetMap</div>`;
        const html = `
          <div style="font-family:Inter,system-ui,sans-serif;padding:4px 2px;min-width:160px">
            <div style="font-weight:600;color:#102A43;font-size:13px">${escapeHtml(String(name))}</div>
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
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Separate effect: fetch OSM data in parallel with map init
  useEffect(() => {
    let cancelled = false;
    fetch(OSM_DATA_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((osm: FeatureCollection) => {
        if (cancelled) return;
        const merged = [...curated.features, ...osm.features];
        allRef.current = merged;
        setAllFeatures(merged);
      })
      .catch((err) => console.error("Failed to load OSM spots:", err));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update source data when filter changes
  useEffect(() => {
    if (!ready || !mapRef.current) return;
    const src = mapRef.current.getSource("spots") as GeoJSONSource | undefined;
    if (!src) return;
    src.setData({
      type: "FeatureCollection",
      features: filtered,
    } as any);
  }, [filtered, ready]);

  function toggleCountry(code: string) {
    setSelectedCountries((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  }

  function clearCountries() {
    setSelectedCountries(new Set());
  }

  const filteredTotal = filtered.length;

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] min-h-[520px] bg-sand">
      <div ref={ref} style={{ width: "100%", height: "100%" }} />

      {/* Floating panel */}
      <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur rounded-2xl border border-navy/10 shadow-lg max-w-[calc(100vw-2rem)] md:max-w-xs">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-display font-semibold text-navy text-lg leading-tight">
                {dict.fishingSpots}
              </div>
              <div className="text-navy/70 text-xs mt-0.5">
                {filteredTotal.toLocaleString(locale)} / {counts.total.toLocaleString(locale)} spots
              </div>
            </div>
            <button
              onClick={() => setPanelOpen((v) => !v)}
              className="text-navy/60 hover:text-accent text-xs font-medium px-2 py-1 rounded-lg hover:bg-sand"
              aria-expanded={panelOpen}
            >
              {panelOpen ? "−" : "+"}
            </button>
          </div>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-navy/70">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent border border-white shadow" />
              Curated ({counts.curated})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-river border border-white shadow" />
              OSM ({counts.osm.toLocaleString(locale)})
            </span>
          </div>
        </div>

        {panelOpen ? (
          <div className="border-t border-navy/10 px-4 py-3 max-h-[60vh] overflow-y-auto">
            <div className="text-[11px] uppercase tracking-wide text-navy/50 font-medium mb-2">
              Source
            </div>
            <div className="flex flex-col gap-1.5 mb-3">
              <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showCurated}
                  onChange={() => setShowCurated((v) => !v)}
                  className="accent-accent"
                />
                <span className="text-navy">Curated</span>
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showOsm}
                  onChange={() => setShowOsm((v) => !v)}
                  className="accent-accent"
                />
                <span className="text-navy">OpenStreetMap</span>
              </label>
            </div>

            <div className="flex items-center justify-between mb-2">
              <div className="text-[11px] uppercase tracking-wide text-navy/50 font-medium">
                Country
              </div>
              {selectedCountries.size > 0 ? (
                <button
                  onClick={clearCountries}
                  className="text-[11px] text-accent hover:underline"
                >
                  clear
                </button>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FILTER_COUNTRIES.map((c) => {
                const n = counts.byCountry[c.code] ?? 0;
                const active = selectedCountries.has(c.code);
                return (
                  <button
                    key={c.code}
                    onClick={() => toggleCountry(c.code)}
                    disabled={n === 0}
                    className={
                      "inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium border transition-colors " +
                      (active
                        ? "bg-accent text-white border-accent"
                        : n === 0
                        ? "bg-sand/60 text-navy/30 border-navy/10 cursor-not-allowed"
                        : "bg-white text-navy border-navy/15 hover:border-accent")
                    }
                  >
                    <span>{c.flag}</span>
                    <span>{c.code}</span>
                    <span className={active ? "opacity-80" : "text-navy/40"}>
                      {n.toLocaleString(locale)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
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

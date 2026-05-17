#!/usr/bin/env node
/**
 * Fetch fishing-tagged spots from OpenStreetMap via Overpass API
 * for selected countries, normalize them, and write to data/generated/osm-spots.json
 *
 * Usage:  node scripts/fetch-osm-spots.mjs
 *
 * Output: data/generated/osm-spots.json
 *   [{ id, lat, lng, name, country, water, type }]
 */

import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const OVERPASS = "https://overpass-api.de/api/interpreter";
const UA = "YourFishingTrip/1.0 (+https://yourfishingtrip.com)";

// Country buckets — countryCode used both for Overpass ISO area and our own data.
const TARGETS = [
  { code: "US", label: "United States" },
  { code: "FR", label: "France" },
  { code: "PT", label: "Portugal" },
  { code: "ES", label: "Spain" },
  { code: "MA", label: "Morocco" },
  { code: "NO", label: "Norway" },
  { code: "GB", label: "United Kingdom" },
  { code: "IE", label: "Ireland" },
  { code: "DE", label: "Germany" },
  { code: "IT", label: "Italy" },
];

function buildQuery(iso) {
  return `[out:json][timeout:120];
area["ISO3166-1"="${iso}"][admin_level=2]->.c;
(
  node["leisure"="fishing"](area.c);
  node["sport"="fishing"](area.c);
  node["amenity"="fishing"](area.c);
  node["man_made"="pier"]["fishing"!="no"](area.c);
);
out center;`;
}

async function fetchOne(iso, label) {
  const body = new URLSearchParams({ data: buildQuery(iso) });
  const res = await fetch(OVERPASS, {
    method: "POST",
    headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) {
    console.error(`[${iso}] HTTP ${res.status}`);
    return [];
  }
  const json = await res.json();
  const elements = json.elements ?? [];
  const spots = [];
  for (const e of elements) {
    const lat = e.lat ?? e.center?.lat;
    const lng = e.lon ?? e.center?.lon;
    if (typeof lat !== "number" || typeof lng !== "number") continue;
    const tags = e.tags ?? {};
    spots.push({
      id: `osm-${e.type}-${e.id}`,
      lat,
      lng,
      name: tags.name ?? tags["name:en"] ?? tags["name:fr"] ?? null,
      country: iso,
      water: tags.water ?? (tags["seamark:type"] ? "sea" : null),
      type: tags.leisure ?? tags.sport ?? tags.amenity ?? tags.man_made ?? "fishing",
    });
  }
  console.log(`[${iso}] ${spots.length} spots (${label})`);
  return spots;
}

async function main() {
  const all = [];
  for (const t of TARGETS) {
    try {
      const spots = await fetchOne(t.code, t.label);
      all.push(...spots);
      // be polite to Overpass — wait between requests
      await new Promise((r) => setTimeout(r, 1500));
    } catch (e) {
      console.error(`[${t.code}] failed:`, e.message);
    }
  }
  const outDir = path.resolve("data/generated");
  await mkdir(outDir, { recursive: true });
  const out = path.join(outDir, "osm-spots.json");
  await writeFile(out, JSON.stringify(all));
  console.log(`\nTotal: ${all.length} spots → ${out}`);

  // Also emit a slimmed GeoJSON to /public for client-side fetch on the map page.
  const publicDir = path.resolve("public/data");
  await mkdir(publicDir, { recursive: true });
  const geojson = {
    type: "FeatureCollection",
    features: all.map((s) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [s.lng, s.lat] },
      properties: {
        id: s.id,
        name: s.name,
        country: s.country,
        source: "osm",
      },
    })),
  };
  const pub = path.join(publicDir, "osm-spots.geojson");
  await writeFile(pub, JSON.stringify(geojson));
  const sizeKB = Math.round(Buffer.byteLength(JSON.stringify(geojson)) / 1024);
  console.log(`Public GeoJSON → ${pub} (${sizeKB} KB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

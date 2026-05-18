#!/usr/bin/env node
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const ISO_TO_LABEL = {
  US: "United States",
  FR: "France",
  PT: "Portugal",
  ES: "Spain",
  MA: "Morocco",
  NO: "Norway",
  GB: "United Kingdom",
  IE: "Ireland",
  DE: "Germany",
  IT: "Italy",
};

const raw = JSON.parse(await readFile("data/generated/osm-spots.json", "utf8"));

const geojson = {
  type: "FeatureCollection",
  features: raw.map((s) => ({
    type: "Feature",
    geometry: { type: "Point", coordinates: [s.lng, s.lat] },
    properties: {
      id: s.id,
      name: s.name,
      country: s.country ? ISO_TO_LABEL[s.country] ?? s.country : null,
      countryCode: s.country ?? null,
      source: "osm",
    },
  })),
};
await mkdir("public/data", { recursive: true });
const out = path.resolve("public/data/osm-spots.geojson");
await writeFile(out, JSON.stringify(geojson));
const sizeKB = Math.round(Buffer.byteLength(JSON.stringify(geojson)) / 1024);
console.log(`Wrote ${raw.length} spots → ${out} (${sizeKB} KB)`);

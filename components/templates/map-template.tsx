import dynamic from "next/dynamic";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Locale } from "@/lib/i18n";
import { buildCuratedMarkers, curatedAsGeoJSON } from "@/lib/map-data";

const SpotMap = dynamic(
  () => import("@/components/map/spot-map").then((m) => m.SpotMap),
  { ssr: false }
);

export function MapTemplate({
  locale,
  path,
}: {
  locale: Locale;
  path: string;
}) {
  const curated = curatedAsGeoJSON(buildCuratedMarkers(locale));
  return (
    <>
      <Header locale={locale} currentPath={path} />
      <main className="flex-1">
        <SpotMap curated={curated} locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

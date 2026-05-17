import { Locale, getDict } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { homeUrl } from "@/lib/routes";

export function StaticTemplate({
  locale,
  title,
  path,
  children,
}: {
  locale: Locale;
  title: string;
  path: string;
  children: React.ReactNode;
}) {
  const dict = getDict(locale);
  return (
    <>
      <Header locale={locale} currentPath={path} />
      <main className="container-tight py-10">
        <Breadcrumbs
          items={[
            { name: dict.home, href: homeUrl(locale) },
            { name: title, href: path },
          ]}
        />
        <SectionHeader title={title} />
        <div className="prose-fishing">{children}</div>
      </main>
      <Footer locale={locale} />
    </>
  );
}

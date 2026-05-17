import { GearPage } from "@/types";
import { Locale, getDict, t, getSlug } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { GearChecklistBlock } from "@/components/affiliate/gear-checklist-block";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { AffiliateDisclosureNote } from "@/components/affiliate/affiliate-disclosure-note";
import { homeUrl, gearListUrl, gearUrl } from "@/lib/routes";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export function GearTemplate({
  gear,
  locale,
}: {
  gear: GearPage;
  locale: Locale;
}) {
  const dict = getDict(locale);
  const slug = getSlug(gear.slug, locale);
  const path = gearUrl(locale, slug);

  const crumbs = [
    { name: dict.home, href: homeUrl(locale) },
    { name: dict.fishingGear, href: gearListUrl(locale) },
    { name: t(gear.title, locale), href: path },
  ];

  return (
    <>
      <Header locale={locale} currentPath={path} />
      <main className="container-wide py-10">
        <Breadcrumbs items={crumbs} />

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-3">
            {t(gear.title, locale)}
          </h1>
          <p className="text-navy/75 max-w-2xl">{t(gear.intro, locale)}</p>
        </header>

        {gear.essential.length ? (
          <section className="mb-10">
            <SectionHeader title={dict.essential} />
            <GearChecklistBlock items={gear.essential} locale={locale} />
          </section>
        ) : null}

        {gear.recommended.length ? (
          <section className="mb-10">
            <SectionHeader title={dict.recommended} />
            <GearChecklistBlock items={gear.recommended} locale={locale} />
          </section>
        ) : null}

        {gear.optional.length ? (
          <section className="mb-10">
            <SectionHeader title={dict.optional} />
            <GearChecklistBlock items={gear.optional} locale={locale} />
          </section>
        ) : null}

        {gear.faqs.length ? (
          <section className="mb-10">
            <SectionHeader title={dict.faq} />
            <FAQAccordion faqs={gear.faqs} locale={locale} />
          </section>
        ) : null}

        <AffiliateDisclosureNote locale={locale} />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: c.href }))),
            faqSchema(gear.faqs, locale),
          ]),
        }}
      />

      <Footer locale={locale} />
    </>
  );
}

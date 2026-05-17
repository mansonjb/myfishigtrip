import { FAQ } from "@/types";
import { Locale, t } from "@/lib/i18n";

export function FAQAccordion({ faqs, locale }: { faqs: FAQ[]; locale: Locale }) {
  return (
    <div className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white">
      {faqs.map((f, i) => (
        <details key={i} className="group p-5 open:bg-sand/30">
          <summary className="cursor-pointer list-none flex items-center justify-between font-medium text-navy">
            <span>{t(f.question, locale)}</span>
            <span className="ml-4 transition-transform group-open:rotate-45 text-accent text-2xl leading-none">
              +
            </span>
          </summary>
          <p className="mt-3 text-navy/80 leading-relaxed">
            {t(f.answer, locale)}
          </p>
        </details>
      ))}
    </div>
  );
}

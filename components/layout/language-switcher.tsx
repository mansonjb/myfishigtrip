"use client";

import Link from "next/link";
import { useState } from "react";
import { Globe, Check } from "lucide-react";
import { Locale, LOCALES } from "@/lib/i18n";

const LANG_LABEL: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
};

export function LanguageSwitcher({
  locale,
  currentPath,
}: {
  locale: Locale;
  currentPath: string;
}) {
  const [open, setOpen] = useState(false);

  // For the MVP, we always link to the home of the target locale.
  // A more advanced version would route to the same-page localized URL.
  const linkFor = (l: Locale) => (l === "en" ? "/" : `/${l}`);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-sm text-navy/80 hover:text-accent transition-colors px-2 py-1.5 rounded-lg"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Globe className="w-4 h-4" />
        <span className="uppercase">{locale}</span>
      </button>
      {open ? (
        <div className="absolute right-0 mt-2 w-44 rounded-xl border border-navy/10 bg-white shadow-lg p-1 z-40">
          {LOCALES.map((l) => (
            <Link
              key={l}
              href={linkFor(l)}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-navy hover:bg-sand"
            >
              {LANG_LABEL[l]}
              {l === locale ? <Check className="w-4 h-4 text-accent" /> : null}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

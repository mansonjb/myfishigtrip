import { Locale } from "@/lib/i18n";

const CONTENT: Record<Locale, { title: string; body: string[] }> = {
  en: {
    title: "Affiliate disclosure",
    body: [
      "This website contains affiliate links. When you click and book or buy through these links, we may earn a commission at no extra cost to you. This helps us keep the site free.",
      "We participate in the Amazon Associates Program, which allows us to earn commissions by linking to Amazon products. We also work with Stay22 for accommodation bookings.",
      "We only recommend products and services we believe are useful for fishing trips. We do not display fake prices, fake reviews or fake availability. Always verify current details on the partner site before booking or buying.",
    ],
  },
  fr: {
    title: "Divulgation d'affiliation",
    body: [
      "Ce site contient des liens affiliés. Lorsque vous réservez ou achetez via ces liens, nous pouvons toucher une commission sans coût supplémentaire pour vous. Cela nous permet de garder le site gratuit.",
      "Nous participons au programme Amazon Associates et travaillons avec Stay22 pour les hébergements.",
      "Nous ne recommandons que des produits et services qui nous semblent utiles pour les voyages de pêche. Pas de fausses notes, faux prix ou fausse disponibilité.",
    ],
  },
  de: {
    title: "Affiliate-Offenlegung",
    body: [
      "Diese Website enthält Affiliate-Links. Wenn du über diese Links buchst oder kaufst, erhalten wir möglicherweise eine Provision ohne zusätzliche Kosten für dich.",
      "Wir nehmen am Amazon-Associates-Programm teil und arbeiten mit Stay22 für Unterkünfte zusammen.",
      "Wir empfehlen nur Produkte und Dienste, die wir für Angelreisen für nützlich halten.",
    ],
  },
  es: {
    title: "Divulgación de afiliación",
    body: [
      "Este sitio contiene enlaces de afiliado. Cuando reservas o compras a través de ellos, podemos recibir una comisión sin coste adicional.",
      "Participamos en el programa Amazon Associates y trabajamos con Stay22 para alojamientos.",
      "Solo recomendamos productos y servicios que consideramos útiles para viajes de pesca.",
    ],
  },
};

export function DisclosureContent({ locale }: { locale: Locale }) {
  const c = CONTENT[locale];
  return (
    <>
      {c.body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

export const disclosureTitle = (locale: Locale) => CONTENT[locale].title;

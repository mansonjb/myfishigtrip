import { Locale } from "@/lib/i18n";

const CONTENT: Record<Locale, { title: string; body: string[] }> = {
  en: {
    title: "Privacy policy",
    body: [
      "We respect your privacy. This site does not require you to create an account. We use minimal analytics to understand which pages are useful and how to improve them.",
      "Affiliate links are tagged so that our partners can attribute referrals. We do not share personal information with third parties beyond what is required to operate the site.",
      "Email submissions through the newsletter form are only used to send fishing trip ideas. You can unsubscribe at any time.",
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    body: [
      "Nous respectons votre vie privée. Ce site ne demande pas la création de compte. Nous utilisons une analytique minimale pour améliorer les pages.",
      "Les liens affiliés sont tagués afin que nos partenaires puissent attribuer les achats. Nous ne partageons pas vos informations personnelles au-delà de ce qui est nécessaire.",
      "Les adresses email saisies via le formulaire newsletter ne sont utilisées que pour envoyer des idées de voyage. Désinscription possible à tout moment.",
    ],
  },
  de: {
    title: "Datenschutz",
    body: [
      "Wir respektieren deine Privatsphäre. Diese Seite verlangt keine Anmeldung. Wir nutzen minimale Analytics.",
      "Affiliate-Links sind getaggt, damit Partner Verweise zuordnen können.",
      "Newsletter-E-Mails werden nur für Reiseideen verwendet. Abmeldung jederzeit möglich.",
    ],
  },
  es: {
    title: "Política de privacidad",
    body: [
      "Respetamos tu privacidad. No es necesario crear cuenta. Usamos analítica mínima.",
      "Los enlaces de afiliado están etiquetados para atribución.",
      "Los correos del boletín solo se usan para enviar ideas de viaje. Puedes darte de baja en cualquier momento.",
    ],
  },
};

export function PrivacyContent({ locale }: { locale: Locale }) {
  const c = CONTENT[locale];
  return (
    <>
      {c.body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

export const privacyTitle = (locale: Locale) => CONTENT[locale].title;

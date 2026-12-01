import Link from "next/link";

export type LocalCityContent = {
  city: string;
  department: string;
  postalCode?: string;
  heroBadge: string;
  title: string;
  subtitle: string;
  introParagraphs: string[];
  services: {
    title: string;
    description: string;
  }[];
  localBenefits: {
    title: string;
    description: string;
  }[];
  nearbyLinks: {
    label: string;
    href: string;
  }[];
  faq?: {
    question: string;
    answer: string;
  }[];
};

export default function LocalCityPage({
  city,
  department,
  postalCode,
  heroBadge,
  title,
  subtitle,
  introParagraphs,
  services,
  localBenefits,
  nearbyLinks,
  faq,
}: LocalCityContent) {
  const defaultFaq = [
    {
      question: `Quels sont les 3 pôles proposés par CoproSolutions à ${city} ?`,
      answer: `À ${city} (${department}), CoproSolutions intervient avec un interlocuteur unique autour de 3 pôles spécialisés : le Pôle Gardiens (remplacement sous 24–48h et recrutement 100 % gratuit*), le Pôle Entretien régulier (petites, moyennes copropriétés et IGH) et le Pôle Travaux exceptionnels (nettoyage parkings, shampoing moquettes, débarras).`,
    },
    {
      question: `En combien de temps pouvez-vous remplacer un gardien d'immeuble à ${city} ?`,
      answer: `Basée à Boulogne-Billancourt (92), notre équipe met en place un gardien remplaçant qualifié sous 24 à 48h à ${city} (arrêt maladie, congés d'été, fêtes ou transition), sans sous-traitance.`,
    },
    {
      question: `Proposez-vous des devis comparatifs pour les Assemblées Générales à ${city} ?`,
      answer: `Oui. Nous visitons gratuitement votre copropriété à ${city} et remettons sous 48h un devis détaillé prêt pour l'Assemblée Générale, accompagné de notre dossier administratif complet (RC Pro, attestation URSSAF à jour, Kbis).`,
    },
  ];

  const faqList = faq && faq.length > 0 ? faq : defaultFaq;

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Entretien de copropriété et remplacement de gardien à ${city}`,
        description: subtitle,
        provider: {
          "@id": "https://www.coprosolutions.net/#organization",
        },
        areaServed: {
          "@type": "City",
          name: city,
          ...(postalCode ? { postalCode } : {}),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqList.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      {/* HERO */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-green-400">
            {heroBadge} • {department}
          </p>

          <h1 className="mb-6 text-4xl font-black leading-tight md:text-5xl">
            {title}
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="tel:+33658876579"
              className="rounded-xl bg-black px-7 py-3.5 font-black text-white shadow-lg transition hover:bg-slate-800"
            >
              📞 Ligne directe : 06 58 87 65 79
            </a>

            <Link
              href="/contact"
              className="rounded-xl bg-green-600 px-7 py-3.5 font-black text-white shadow-lg transition hover:bg-green-700"
            >
              Demander un devis sous 24h
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-6 text-3xl font-black text-slate-900">
          3 pôles spécialisés et un interlocuteur unique pour vos copropriétés à {city}
        </h2>

        <div className="space-y-5 text-lg leading-8 text-gray-600">
          {introParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
          <p>
            Au départ de notre agence de <strong>Boulogne-Billancourt (92)</strong>,
            nous accompagnons les syndics et conseils syndicaux à <strong>{city}</strong>{" "}
            sans sous-traitance, autour de 3 pôles dédiés : <strong>Pôle Gardiens</strong>{" "}
            (remplacement sous 24–48h et recrutement 100 % gratuit*),{" "}
            <strong>Pôle Entretien régulier</strong> (petites, moyennes copropriétés
            et IGH) et <strong>Pôle Travaux exceptionnels</strong>.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-black text-slate-900">
            Nos prestations pour copropriétés et immeubles à {city}
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-gray-600">
            Des interventions régulières ou ponctuelles adaptées aux petites
            copropriétés, résidences moyennes et IGH à {city}.
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="mb-3 text-xl font-bold text-blue-700">
                  {service.title}
                </h3>
                <p className="leading-7 text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-black text-slate-900">
          Pourquoi les syndics de {city} choisissent CoproSolutions ?
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {localBenefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <h3 className="mb-2 text-lg font-bold text-slate-900">
                ✓ {benefit.title}
              </h3>
              <p className="leading-7 text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ LOCALE */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-3xl font-black text-slate-900">
            Questions fréquentes — Entretien & gardiennage à {city}
          </h2>

          <div className="space-y-4">
            {faqList.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <summary className="cursor-pointer text-lg font-bold text-blue-900">
                  {item.question}
                </summary>
                <p className="mt-3 leading-7 text-gray-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* MAILLAGE INTERNE */}
      <section className="border-t border-slate-200 bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-black text-slate-900">
            Nos 3 pôles et secteurs voisins de {city}
          </h2>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/remplacement-gardien"
              className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-800 hover:bg-blue-100"
            >
              Pôle 1 : Remplacement gardien 48h
            </Link>
            <Link
              href="/recrutement-gardien"
              className="rounded-full border border-green-200 bg-green-50 px-5 py-2.5 text-sm font-bold text-green-800 hover:bg-green-100"
            >
              Pôle 1 : Recrutement gardien 100 % gratuit*
            </Link>
            <Link
              href="/nettoyage-copropriete-paris"
              className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-800 hover:bg-blue-100"
            >
              Pôle 2 : Entretien copropriétés & IGH
            </Link>
            <Link
              href="/travaux-exceptionnels"
              className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-800 hover:bg-blue-100"
            >
              Pôle 3 : Parkings, moquettes & débarras
            </Link>
            {nearbyLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <p className="mt-6 text-xs text-gray-500">
            * Recrutement de gardien d’immeuble offert dans le cadre d’un partenariat
            avec CoproSolutions (modalités précisées sur simple demande).
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 text-3xl font-black">
            Besoin d&apos;un devis pour une copropriété à {city} ?
          </h2>
          <p className="mb-8 text-lg leading-8 text-blue-100">
            Dossier administratif complet prêt (RC Pro, URSSAF, Kbis) — Réponse
            chiffrée sous 24 à 48h par votre interlocuteur unique.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-xl bg-green-600 px-7 py-3.5 font-black text-white hover:bg-green-700"
            >
              Demander un devis gratuit
            </Link>
            <a
              href="tel:+33658876579"
              className="rounded-xl bg-black px-7 py-3.5 font-black text-white hover:bg-slate-800"
            >
              📞 06 58 87 65 79
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

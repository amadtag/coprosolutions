import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nos 3 pôles : Gardiens (recrutement gratuit*), Entretien & Travaux exceptionnels",
  description:
    "Découvrez les 3 pôles spécialisés CoproSolutions avec interlocuteur unique à Paris et en Île-de-France : Pôle Gardiens (remplacement & recrutement 100% gratuit*), Pôle Entretien (petites, moyennes copropriétés & IGH) et Pôle Exceptionnel.",
  alternates: {
    canonical: "/services",
  },
};

const faqItems = [
  {
    question: "Comment est organisée l'offre de CoproSolutions pour les syndics ?",
    answer:
      "Nous avons structuré notre activité autour de 3 pôles spécialisés pilotés par un interlocuteur unique : le Pôle Gardiens (remplacement sous 24–48h et recrutement 100 % gratuit*), le Pôle Entretien régulier (petites, moyennes copropriétés et IGH) et le Pôle Travaux exceptionnels (parkings, moquettes, débarras).",
  },
  {
    question: "Le recrutement de gardien d'immeuble est-il réellement gratuit* ?",
    answer:
      "Oui, notre Pôle Gardiens assure la recherche et la présentation de candidats qualifiés (catégories A et B) à 100 % gratuitement* dans le cadre d'un partenariat avec CoproSolutions. Contactez-nous pour connaître les modalités simples.",
  },
  {
    question: "Proposez-vous des devis comparatifs pour les Assemblées Générales de copropriété ?",
    answer:
      "Oui. Après visite technique sur site, nous remettons sous 48h un devis détaillé par poste et fréquence, accompagné de notre dossier administratif complet (RC Pro, attestation URSSAF, Kbis).",
  },
];

const servicesCatalogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Les 3 pôles spécialisés CoproSolutions pour copropriétés et syndics",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Pôle 1 : Gardiens d'immeuble (Remplacement & Recrutement 100% gratuit*)",
          url: "https://www.coprosolutions.net/remplacement-gardien",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Pôle 2 : Entretien régulier de copropriétés (Petites, moyennes résidences & IGH)",
          url: "https://www.coprosolutions.net/nettoyage-copropriete-paris",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Pôle 3 : Travaux exceptionnels (Nettoyage parkings, shampoing moquettes & débarras)",
          url: "https://www.coprosolutions.net/travaux-exceptionnels",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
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

export default function ServicesPage() {
  return (
    <div className="bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesCatalogSchema) }}
      />

      {/* HERO */}
      <section className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-green-400">
            COPROSOLUTIONS • 3 PÔLES SPÉCIALISÉS • INTERLOCUTEUR UNIQUE
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            Nos 3 pôles d’expertise au service des copropriétés
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200">
            Implantée à Boulogne-Billancourt (92), CoproSolutions accompagne les
            syndics et conseils syndicaux à Paris (75), dans les Hauts-de-Seine (92)
            et les Yvelines (78) avec un interlocuteur unique et zéro sous-traitance.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="tel:+33658876579"
              className="rounded-xl bg-black px-6 py-3 font-bold text-white hover:bg-slate-800"
            >
              📞 06 58 87 65 79
            </a>

            <Link
              href="/contact"
              className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              Demander un devis sous 24h
            </Link>
          </div>
        </div>
      </section>

      {/* LES 3 PÔLES */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold">
            Une organisation claire autour de 3 pôles dédiés
          </h2>

          <p className="mx-auto mb-12 max-w-3xl text-center text-gray-600">
            Chaque pôle dispose de ses propres équipes spécialisées, coordonnées
            par votre interlocuteur unique.
          </p>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Pôle 1 */}
            <article className="flex flex-col justify-between rounded-2xl border-2 border-green-500/40 bg-white p-8 shadow-md">
              <div>
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-black uppercase text-green-800">
                  Pôle 1 • Gardiens
                </span>
                <h3 className="mt-4 mb-4 text-2xl font-bold text-slate-900">
                  Remplacement & Recrutement de gardiens (100 % gratuit*)
                </h3>
                <p className="mb-5 leading-7 text-gray-600">
                  Continuité de service garantie sur vos immeubles avec un
                  interlocuteur unique :
                </p>
                <ul className="list-disc space-y-2 pl-6 text-gray-600">
                  <li>Remplacement sous 24 à 48h (arrêt maladie, congés, transition)</li>
                  <li><strong>Recrutement de gardien 100 % gratuit*</strong> (catégories A et B)</li>
                  <li>Tenue de loge, courrier/colis, ménage et poubelles</li>
                  <li>Formule allégée possible selon le budget de la copropriété</li>
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href="/remplacement-gardien"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Remplacement de gardien →
                </Link>
                <Link
                  href="/recrutement-gardien"
                  className="font-semibold text-green-700 hover:underline"
                >
                  Recrutement de gardien 100 % gratuit* →
                </Link>
              </div>
            </article>

            {/* Pôle 2 */}
            <article className="flex flex-col justify-between rounded-2xl border bg-white p-8 shadow-sm">
              <div>
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-black uppercase text-blue-800">
                  Pôle 2 • Entretien régulier
                </span>
                <h3 className="mt-4 mb-4 text-2xl font-bold text-slate-900">
                  Entretien de copropriétés (petites, moyennes & IGH)
                </h3>
                <p className="mb-5 leading-7 text-gray-600">
                  Contrats annuels d’entretien calibrés selon la taille et le
                  standing de chaque immeuble :
                </p>
                <ul className="list-disc space-y-2 pl-6 text-gray-600">
                  <li>Petites copropriétés, résidences moyennes et IGH</li>
                  <li>Halls haussmanniens, marbres, tapis, escaliers et paliers</li>
                  <li>Cabines d’ascenseurs, cours et locaux communs</li>
                  <li>Sortie, rentrée et désinfection des locaux poubelles</li>
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href="/nettoyage-copropriete-paris"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Nettoyage copropriété Paris (75) →
                </Link>
                <Link
                  href="/entretien-copropriété-idf"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Entretien copropriété Île-de-France →
                </Link>
              </div>
            </article>

            {/* Pôle 3 */}
            <article className="flex flex-col justify-between rounded-2xl border bg-white p-8 shadow-sm">
              <div>
                <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-black uppercase text-orange-800">
                  Pôle 3 • Exceptionnel
                </span>
                <h3 className="mt-4 mb-4 text-2xl font-bold text-slate-900">
                  Nettoyage parkings, shampoing moquettes & débarras
                </h3>
                <p className="mb-5 leading-7 text-gray-600">
                  Interventions ponctuelles à la carte sous 24 à 72h avec
                  compte-rendu photo avant/après :
                </p>
                <ul className="list-disc space-y-2 pl-6 text-gray-600">
                  <li>Lavage mécanisé des parkings souterrains et rampes</li>
                  <li>Shampouinage des moquettes et tapis d’escalier</li>
                  <li>Débarras de caves, encombrants et locaux poubelles</li>
                  <li>Remise en état après sinistre, dégât des eaux ou travaux</li>
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href="/travaux-exceptionnels"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Découvrir les travaux exceptionnels →
                </Link>
                <Link
                  href="/entretien-bureau-immeuble"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Entretien de bureaux & cabinets →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-bold">
          Questions fréquentes des syndics et conseils syndicaux
        </h2>

        <div className="space-y-4">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <summary className="cursor-pointer text-lg font-bold text-blue-900">
                {item.question}
              </summary>
              <p className="mt-3 leading-7 text-gray-600">{item.answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-xs text-gray-500">
          * Recrutement de gardien d’immeuble offert dans le cadre d’un partenariat
          avec CoproSolutions (modalités précisées sur simple demande).
        </p>
      </section>

      {/* ZONES */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-4 text-3xl font-bold">
            Nos zones d’intervention en Île-de-France
          </h2>

          <p className="mx-auto mb-8 max-w-3xl leading-7 text-gray-600">
            Basée au 73 rue du Château à Boulogne-Billancourt (92100), notre
            équipe couvre Paris, les Hauts-de-Seine, les Yvelines et le
            Val-de-Marne.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/zones/paris-75"
              className="rounded-xl border bg-white px-5 py-3 font-semibold text-blue-700 hover:shadow-md"
            >
              Paris (75) →
            </Link>

            <Link
              href="/zones/hauts-de-seine"
              className="rounded-xl border bg-white px-5 py-3 font-semibold text-blue-700 hover:shadow-md"
            >
              Hauts-de-Seine (92) →
            </Link>

            <Link
              href="/zones/boulogne-billancourt"
              className="rounded-xl border bg-white px-5 py-3 font-semibold text-blue-700 hover:shadow-md"
            >
              Boulogne-Billancourt →
            </Link>

            <Link
              href="/zones/yvelines"
              className="rounded-xl border bg-white px-5 py-3 font-semibold text-blue-700 hover:shadow-md"
            >
              Yvelines (78) →
            </Link>

            <Link
              href="/zones/val-de-marne"
              className="rounded-xl border bg-white px-5 py-3 font-semibold text-blue-700 hover:shadow-md"
            >
              Val-de-Marne (94) →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 text-3xl font-bold">
            Échangez avec votre interlocuteur unique CoproSolutions
          </h2>

          <p className="mb-8 text-lg leading-8 text-blue-100">
            Dossier administratif complet prêt (RC Pro, URSSAF, Kbis) — réponse
            chiffrée sous 24 à 48h.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-xl bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700"
            >
              Demander un devis gratuit
            </Link>

            <a
              href="tel:+33658876579"
              className="rounded-xl bg-black px-6 py-3 font-bold text-white hover:bg-slate-900"
            >
              📞 06 58 87 65 79
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

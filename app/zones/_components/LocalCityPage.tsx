import type { ReactNode } from "react";
import Link from "next/link";

export type LocalCityContent = {
  city: string;
  postalCode?: string;
  department?: string;
  title: string;
  description: string;
  intro?: ReactNode;
  nearbyCities?: {
    name: string;
    href: string;
  }[];
  faq?: {
    question: string;
    answer: string;
  }[];
};

export default function LocalCityPage({
  city,
  postalCode,
  department,
  title,
  description,
  intro,
  nearbyCities = [],
  faq,
}: LocalCityContent) {
  const defaultFaq = [
    {
      question: `Quels sont les 3 pôles proposés par CoproSolutions à ${city} ?`,
      answer: `À ${city}, CoproSolutions intervient avec un interlocuteur unique autour de 3 pôles spécialisés : le Pôle Gardiens (remplacement sous 24–48h et recrutement 100 % gratuit* de l'agent d'entretien au régisseur), le Pôle Entretien régulier (petites, moyennes copropriétés et IGH) et le Pôle Travaux exceptionnels (nettoyage parkings, shampoing moquettes, débarras).`,
    },
    {
      question: `En combien de temps pouvez-vous remplacer un gardien d'immeuble à ${city} ?`,
      answer: `Basée à Boulogne-Billancourt (92), notre équipe met en place un remplaçant qualifié sous 24 à 48h à ${city} (arrêt maladie, congés d'été, fêtes ou transition), sans sous-traitance.`,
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
        name: title,
        description,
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
            SPÉCIALISTE MULTISERVICES COPROPRIÉTÉ • {city.toUpperCase()}
            {postalCode ? ` (${postalCode})` : ""}
            {department ? ` • ${department}` : ""}
          </p>

          <h1 className="mb-6 text-4xl font-black leading-tight md:text-5xl">
            {title}
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200">
            {description}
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
          {intro}
          <p>
            Au départ de notre agence de <strong>Boulogne-Billancourt (92)</strong>,
            nous accompagnons les syndics et conseils syndicaux à{" "}
            <strong>{city}</strong> sans sous-traitance, autour de 3 pôles dédiés :{" "}
            <strong>Pôle Gardiens & Régisseurs</strong> (remplacement sous 24–48h et
            recrutement 100 % gratuit*), <strong>Pôle Entretien régulier</strong>{" "}
            (petites, moyennes copropriétés et IGH) et{" "}
            <strong>Pôle Travaux exceptionnels</strong>.
          </p>
        </div>
      </section>

      {/* LES 3 PÔLES */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-black text-slate-900">
            Nos 3 pôles dédiés aux copropriétés à {city}
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-gray-600">
            Des intervenants qualifiés ou formés en interne aux exigences de la
            copropriété, du simple agent d&apos;entretien jusqu&apos;au régisseur.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border-2 border-green-500/30 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-black uppercase text-green-800">
                Pôle 1 • Gardiens & Régisseurs
              </span>
              <h3 className="mt-3 mb-3 text-xl font-bold text-slate-900">
                Remplacement 48h & Recrutement 100 % gratuit*
              </h3>
              <p className="leading-7 text-gray-600">
                Remplacement sous 24 à 48h (congés, arrêt maladie, transition) et
                recrutement 100 % gratuit* de l&apos;employé d&apos;immeuble au régisseur
                avec un interlocuteur unique.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-black uppercase text-blue-800">
                Pôle 2 • Entretien régulier
              </span>
              <h3 className="mt-3 mb-3 text-xl font-bold text-slate-900">
                Petites, moyennes copropriétés & IGH
              </h3>
              <p className="leading-7 text-gray-600">
                Entretien annuel des parties communes (halls, escaliers, paliers,
                ascenseurs, locaux poubelles) et rotation des conteneurs à {city}.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-black uppercase text-orange-800">
                Pôle 3 • Exceptionnel
              </span>
              <h3 className="mt-3 mb-3 text-xl font-bold text-slate-900">
                Parkings, moquettes & débarras
              </h3>
              <p className="leading-7 text-gray-600">
                Lavage mécanisé des parkings souterrains, shampouinage des
                moquettes, débarras de caves et remise en état après sinistre ou
                travaux.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-black text-slate-900">
          Pourquoi les syndics de {city} choisissent CoproSolutions ?
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="mb-2 text-lg font-bold text-slate-900">
              ✓ 100 % dédié à la copropriété
            </h3>
            <p className="leading-7 text-gray-600">
              Pas une société de nettoyage généraliste : des agents qualifiés et
              formés aux exigences de l&apos;immeuble, du simple agent d&apos;entretien au
              régisseur.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="mb-2 text-lg font-bold text-slate-900">
              ✓ Interlocuteur unique & zéro sous-traitance
            </h3>
            <p className="leading-7 text-gray-600">
              Un seul contact dédié pour coordonner vos remplacements de gardiens,
              vos contrats d&apos;entretien et vos interventions ponctuelles à {city}.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="mb-2 text-lg font-bold text-slate-900">
              ✓ Réactivité sous 24 à 48h
            </h3>
            <p className="leading-7 text-gray-600">
              Devis comparatif AG remis sous 48h et mobilisation d&apos;urgence en cas
              d&apos;absence imprévue de gardien.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="mb-2 text-lg font-bold text-slate-900">
              ✓ Dossier administratif complet prêt
            </h3>
            <p className="leading-7 text-gray-600">
              Attestation URSSAF à jour, assurance RC Pro et extrait Kbis transmis
              immédiatement avec chaque proposition.
            </p>
          </div>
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
            Nos 3 pôles et communes voisines de {city}
          </h2>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/remplacement-gardien"
              className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-800 hover:bg-blue-100"
            >
              Pôle 1 : Remplacement gardien & régisseur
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
            {nearbyCities.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {item.name}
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

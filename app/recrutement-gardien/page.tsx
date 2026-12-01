import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pôle Gardiens : Recrutement de gardien d'immeuble 100 % gratuit* (Paris, 92, 78)",
  description:
    "Pôle Gardiens CoproSolutions : recrutement de gardien d'immeuble 100 % gratuit* et remplacement sous 24 à 48h avec un interlocuteur unique à Paris et en Île-de-France.",
  alternates: {
    canonical: "/recrutement-gardien",
  },
};

const faqItems = [
  {
    question: "Pourquoi le recrutement de gardien d'immeuble est-il 100 % gratuit* chez CoproSolutions ?",
    answer:
      "Notre Pôle Gardiens accompagne les syndics et conseils syndicaux sans aucun honoraire de cabinet de recrutement dans le cadre d'un partenariat avec CoproSolutions (remplacement pendant la transition ou contrat d'entretien associé). Contactez votre interlocuteur dédié pour connaître les modalités exactes.",
  },
  {
    question: "Avons-nous un interlocuteur unique pour le remplacement et le recrutement ?",
    answer:
      "Oui. Votre interlocuteur unique au sein de notre Pôle Gardiens assure la continuité de service sur l'immeuble dès 24 à 48h tout en pilotant la sélection des candidats jusqu'à la prise de poste du nouveau titulaire.",
  },
  {
    question: "Recrutez-vous aussi bien des employés d'immeuble (catégorie A) que des gardiens logés (catégorie B) ?",
    answer:
      "Oui, nous présentons des profils qualifiés adaptés à chaque typologie d'immeuble : petite ou moyenne copropriété, résidence avec loge ou Immeuble de Grande Hauteur (IGH).",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Pôle Gardiens — Recrutement de gardien d'immeuble 100 % gratuit*",
      description:
        "Sélection et présentation de gardiens d'immeuble qualifiés (catégories A et B) sans frais pour les syndics et copropriétés à Paris et en Île-de-France.",
      provider: {
        "@id": "https://www.coprosolutions.net/#organization",
      },
      areaServed: ["Paris", "Hauts-de-Seine", "Yvelines", "Val-de-Marne", "Île-de-France"],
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

export default function RecrutementGardienPage() {
  return (
    <div className="bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* HERO */}
      <section className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-green-400">
            PÔLE 1 • GARDIENS D’IMMEUBLE • INTERLOCUTEUR UNIQUE
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            Recrutement de gardien d’immeuble 100 % gratuit*
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200">
            Départ à la retraite, création de poste ou remplacement définitif :
            notre Pôle Gardiens accompagne les syndics et conseils syndicaux à Paris
            et en Île-de-France avec un <strong>recrutement 100 % gratuit*</strong> et
            un interlocuteur unique.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-xl bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700"
            >
              Confier une recherche gratuite*
            </Link>

            <a
              href="tel:+33658876579"
              className="rounded-xl bg-black px-6 py-3 font-bold text-white hover:bg-slate-800"
            >
              📞 06 58 87 65 79
            </a>
          </div>
        </div>
      </section>

      {/* AVANTAGES PÔLE GARDIENS */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-6 text-3xl font-bold">
          Pourquoi confier votre recrutement au Pôle Gardiens CoproSolutions ?
        </h2>

        <div className="space-y-5 text-lg leading-8 text-gray-600">
          <p>
            Trouver un gardien d’immeuble fiable, ponctuel et doté d’un excellent
            sens du service demande du temps et une connaissance fine des métiers
            de la copropriété.
          </p>

          <p>
            Avec le <strong>Pôle Gardiens de CoproSolutions</strong>, vous bénéficiez
            d’un <strong>interlocuteur unique</strong> qui gère à la fois la continuité
            immédiate sur votre immeuble (via notre service de{" "}
            <Link href="/remplacement-gardien" className="font-bold text-blue-700 underline">
              remplacement de gardien sous 24 à 48h
            </Link>
            ) et la recherche de votre futur salarié <strong>100 % gratuitement*</strong>.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-green-200 bg-green-50/50 p-6">
            <h3 className="mb-3 text-xl font-bold text-green-800">
              100 % Gratuit* pour la copropriété
            </h3>
            <p className="leading-7 text-gray-600">
              Aucun honoraire de cabinet de recrutement à supporter par le budget
              de la copropriété*.
            </p>
          </article>

          <article className="rounded-2xl border p-6">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Un interlocuteur unique
            </h3>
            <p className="leading-7 text-gray-600">
              Un seul contact dédié pour piloter le remplacement temporaire et le
              recrutement définitif sans rupture de service.
            </p>
          </article>

          <article className="rounded-2xl border p-6">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Catégories A & B • Toutes résidences
            </h3>
            <p className="leading-7 text-gray-600">
              Profils sélectionnés pour les petites et moyennes copropriétés,
              résidences avec loge ou Immeubles de Grande Hauteur (IGH).
            </p>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-3xl font-bold">
            Questions fréquentes — Recrutement de gardien gratuit*
          </h2>

          <div className="space-y-4">
            {faqItems.map((item) => (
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

      {/* ZONES */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-6 text-3xl font-bold">
          Secteurs couverts en Île-de-France
        </h2>

        <div className="flex flex-wrap gap-3">
          <Link href="/zones/paris-75" className="rounded-xl border px-5 py-3 font-semibold text-blue-700 hover:shadow-md">
            Paris (75) →
          </Link>
          <Link href="/zones/hauts-de-seine" className="rounded-xl border px-5 py-3 font-semibold text-blue-700 hover:shadow-md">
            Hauts-de-Seine (92) →
          </Link>
          <Link href="/zones/boulogne-billancourt" className="rounded-xl border px-5 py-3 font-semibold text-blue-700 hover:shadow-md">
            Boulogne-Billancourt →
          </Link>
          <Link href="/zones/yvelines" className="rounded-xl border px-5 py-3 font-semibold text-blue-700 hover:shadow-md">
            Yvelines (78) →
          </Link>
          <Link href="/zones/val-de-marne" className="rounded-xl border px-5 py-3 font-semibold text-blue-700 hover:shadow-md">
            Val-de-Marne (94) →
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-500">
          * Recrutement de gardien d’immeuble offert dans le cadre d’un partenariat
          avec CoproSolutions (conditions détaillées sur simple demande auprès de
          votre interlocuteur dédié).
        </p>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 text-3xl font-bold">
            Besoin de recruter ou remplacer un gardien d’immeuble ?
          </h2>

          <p className="mb-8 text-lg leading-8 text-blue-100">
            Échangez directement avec votre interlocuteur dédié Pôle Gardiens :
            réponse sous 24h.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-xl bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700"
            >
              Contacter le Pôle Gardiens
            </Link>

            <a
              href="tel:+33658876579"
              className="rounded-xl bg-black px-6 py-3 font-bold text-white hover:bg-slate-800"
            >
              📞 06 58 87 65 79
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

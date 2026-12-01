import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "./_data";

export const metadata: Metadata = {
  title: "Guides pratiques syndics & conseils syndicaux : entretien, gardiens & AG",
  description:
    "Guides pratiques rédigés pour les gestionnaires de copropriété et conseils syndicaux (92, 75, 78) : cahier des charges nettoyage, remplacement de gardien sous 48h et changement de prestataire en AG.",
  alternates: {
    canonical: "/guides",
  },
};

const guidesListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Guides pratiques CoproSolutions pour syndics et conseils syndicaux",
  itemListElement: GUIDES.map((guide, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: guide.title,
    url: `https://www.coprosolutions.net/guides/${guide.slug}`,
  })),
};

export default function GuidesIndexPage() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guidesListSchema) }}
      />

      {/* HERO */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-green-400">
            RESSOURCES & CONSEILS MÉTIER COPROPRIÉTÉ
          </p>

          <h1 className="mb-6 text-4xl font-black leading-tight md:text-5xl">
            Guides pratiques pour syndics et conseils syndicaux
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200">
            Cahier des charges d’entretien d’immeuble, remplacement de gardien
            en urgence, recrutement 100 % gratuit* ou vote en Assemblée Générale :
            nos fiches pratiques pour sécuriser la gestion de vos copropriétés à
            Paris (75), dans le 92 et le 78.
          </p>
        </div>
      </section>

      {/* LISTE DES GUIDES */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-black uppercase text-blue-800">
                    {guide.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {guide.readTime}
                  </span>
                </div>

                <h2 className="mb-3 text-xl font-black leading-snug text-slate-900">
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="hover:text-blue-700"
                  >
                    {guide.title}
                  </Link>
                </h2>

                <p className="mb-5 text-sm leading-7 text-gray-600">
                  {guide.excerpt}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="mb-3 text-xs font-semibold text-slate-500">
                  Public : {guide.targetAudience}
                </p>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-block font-bold text-blue-700 hover:underline"
                >
                  Lire le guide complet →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 text-3xl font-black">
            Un appel d’offres AG ou un remplacement de gardien à chiffrer ?
          </h2>
          <p className="mb-8 text-lg leading-8 text-blue-100">
            Échangez avec votre interlocuteur unique CoproSolutions : devis
            comparatif sous 24 à 48h et dossier administratif complet prêt (RC Pro,
            URSSAF, Kbis).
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

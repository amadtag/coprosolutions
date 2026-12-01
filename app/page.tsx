import type { Metadata } from "next";
import Link from "next/link";
import HomeContactForm from "./_components/HomeContactForm";

export const metadata: Metadata = {
  title:
    "CoproSolutions | Spécialiste multiservices de la copropriété : Entretien, Gardiens & Régisseurs (92, 75, 78)",
  description:
    "CoproSolutions n'est pas une société de nettoyage généraliste, mais le spécialiste multiservices de la copropriété (92, 75, 78) : agents d'entretien, gardiens (recrutement 100% gratuit*) et régisseurs qualifiés.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 px-6 py-24 text-white md:py-32">
        <div className="pointer-events-none absolute -right-16 top-10 h-40 w-40 rounded-full bg-green-400/20 blur-2xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-52 w-52 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-md">
            <span className="text-xl">🏢</span>
            <span className="text-sm font-bold uppercase tracking-widest text-green-300">
              SPÉCIALISTE MULTISERVICES DE LA COPROPRIÉTÉ • 92 • 75 • 78
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-black leading-tight drop-shadow-lg md:text-6xl">
            100 % dédié aux copropriétés : de l&apos;agent d&apos;entretien au régisseur
            <span className="block text-green-300">
              3 pôles spécialisés • Interlocuteur unique.
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-slate-100 md:text-xl">
            À la différence des sociétés de nettoyage généralistes,{" "}
            <strong>CoproSolutions</strong> est une entreprise{" "}
            <strong>multiservices exclusivement dédiée à l&apos;entretien de copropriétés</strong>{" "}
            : des équipes qualifiées et formées en interne aux exigences de l&apos;immeuble,
            du simple agent de nettoyage au régisseur, avec un{" "}
            <strong>recrutement de gardien 100 % gratuit*</strong>.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="tel:+33658876579"
              className="rounded-2xl bg-black px-7 py-4 font-black text-white shadow-xl transition hover:-translate-y-1 hover:bg-slate-800"
            >
              📞 Ligne directe : 06 58 87 65 79
            </a>

            <a
              href="#contact"
              className="rounded-2xl bg-green-500 px-7 py-4 font-black text-white shadow-xl transition hover:-translate-y-1 hover:bg-green-600"
            >
              💬 Devis comparatif sous 24h
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm font-semibold">
            <span className="rounded-full bg-white/10 px-4 py-2">
              ✓ De l&apos;agent d&apos;entretien au régisseur d&apos;immeuble
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              ✓ Recrutement de gardien 100 % gratuit*
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              ✓ Petites, moyennes copropriétés & IGH
            </span>
          </div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0 h-12 rounded-t-[50%] bg-slate-50" />
      </section>

      {/* DIFFÉRENCIATEUR MÉTIER — SPÉCIALISTE COPROPRIÉTÉ */}
      <section className="bg-slate-50 px-6 py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 rounded-3xl bg-white p-7 shadow-sm md:flex-row md:p-10">
          <div className="shrink-0">
            <img
              src="/images/immeuble-paris.jpg"
              alt="Immeuble en copropriété géré avec CoproSolutions à Paris et dans le 92"
              width={190}
              height={265}
              loading="eager"
              className="mx-auto h-auto w-[190px] max-w-full rounded-xl object-contain shadow-md"
            />
          </div>

          <div className="max-w-2xl text-center md:text-left">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-green-700">
              NOTRE DIFFÉRENCE : LA COPROPRIÉTÉ EST NOTRE UNIQUE MÉTIER
            </p>

            <h2 className="mb-4 text-2xl font-black text-slate-900 md:text-3xl">
              Pas une société de nettoyage généraliste, mais le spécialiste multiservices de l&apos;immeuble
            </h2>

            <p className="leading-8 text-gray-600">
              Entretenir une copropriété ne s&apos;improvise pas comme un local commercial
              ou industriel. Implantée au <strong>73 rue du Château à Boulogne-Billancourt</strong>,{" "}
              <strong>CoproSolutions</strong>{" "}déploie uniquement des intervenants
              qualifiés ou formés en interne à nos standards d&apos;exigence,{" "}
              <strong>du simple agent d&apos;entretien jusqu&apos;au régisseur</strong>,
              pilotés par un <strong>interlocuteur unique</strong> et sans sous-traitance.
            </p>

            <p className="mt-4 text-base font-black text-blue-800">
              Testez notre expertise métier sur un remplacement, un débarras ou un devis comparatif AG →
            </p>
          </div>
        </div>
      </section>

      {/* LES 3 PÔLES SPÉCIALISÉS COPROSOLUTIONS */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
            NOS 3 PÔLES SPÉCIALISÉS COPROPRIÉTÉ
          </span>

          <h2 className="mt-4 text-3xl font-black md:text-4xl">
            Une réponse métier pour chaque niveau d&apos;exigence de vos immeubles
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
            Trois pôles complémentaires pilotés par un interlocuteur unique pour
            couvrir l&apos;ensemble des besoins de votre portefeuille d&apos;immeubles.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {/* PÔLE 1 — GARDIENS & RÉGISSEURS */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-green-500/40 bg-white p-7 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-4xl">
                  👷
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-black uppercase text-green-800">
                  Recrutement 100 % gratuit*
                </span>
              </div>

              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-green-700">
                PÔLE 1 • GARDIENS & RÉGISSEURS
              </p>

              <h3 className="mb-3 text-xl font-black text-slate-900">
                Remplacement & Recrutement 100 % gratuit* (de l&apos;employé au régisseur)
              </h3>

              <p className="leading-7 text-gray-600">
                Un interlocuteur unique pour assurer vos remplacements sous 24 à 48h
                (congés, arrêt maladie, transition) et le{" "}
                <strong>recrutement 100 % gratuit*</strong> de vos profils qualifiés :
                employé d&apos;immeuble, gardien logé ou régisseur.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <Link
                href="/remplacement-gardien"
                className="font-bold text-blue-700 hover:underline"
              >
                Découvrir le remplacement de gardien & régisseur →
              </Link>
              <Link
                href="/recrutement-gardien"
                className="font-bold text-green-700 hover:underline"
              >
                En savoir plus sur le recrutement gratuit* →
              </Link>
            </div>
          </div>

          {/* PÔLE 2 — ENTRETIEN RÉGULIER */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-4xl">
                  🧹
                </div>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-black uppercase text-blue-800">
                  Petite, moyenne & IGH
                </span>
              </div>

              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-blue-600">
                PÔLE 2 • ENTRETIEN RÉGULIER
              </p>

              <h3 className="mb-3 text-xl font-black text-slate-900">
                Entretien de copropriétés (petites, moyennes résidences & IGH)
              </h3>

              <p className="leading-7 text-gray-600">
                Agents qualifiés et formés aux codes de la copropriété : entretien
                annuel des parties communes (halls haussmanniens, marbres, tapis,
                ascenseurs, IGH) et gestion rigoureuse des poubelles.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/nettoyage-copropriete-paris"
                className="font-bold text-blue-700 hover:underline"
              >
                Découvrir le pôle entretien copropriété →
              </Link>
            </div>
          </div>

          {/* PÔLE 3 — EXCEPTIONNEL */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-4xl">
                  🚛
                </div>
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black uppercase text-orange-800">
                  À la carte 24–72h
                </span>
              </div>

              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-orange-700">
                PÔLE 3 • TRAVAUX EXCEPTIONNELS
              </p>

              <h3 className="mb-3 text-xl font-black text-slate-900">
                Nettoyage parkings, shampoing moquettes & débarras
              </h3>

              <p className="leading-7 text-gray-600">
                Interventions ponctuelles spécialisées immeubles : lavage mécanisé
                des parkings, shampouinage des moquettes et tapis, débarras de caves
                et d&apos;encombrants, remise en état après sinistre ou travaux.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/travaux-exceptionnels"
                className="font-bold text-blue-700 hover:underline"
              >
                Découvrir le pôle exceptionnel →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LES 4 GARANTIES COPROSOLUTIONS */}
      <section className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-green-500/20 px-4 py-2 text-sm font-bold text-green-300">
              NOS ENGAGEMENTS SYNDICS
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              4 garanties d&apos;un spécialiste dédié à la copropriété
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-300">
              Une expertise métier pure, sans dispersion industrielle ni
              sous-traitance.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 text-3xl font-black text-green-400">01</div>
              <h3 className="mb-2 text-lg font-black">
                Équipes formées au métier
              </h3>
              <p className="text-sm leading-6 text-slate-300">
                Intervenants qualifiés ou formés en interne aux spécificités de
                l&apos;immeuble, de l&apos;agent d&apos;entretien jusqu&apos;au régisseur.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 text-3xl font-black text-green-400">02</div>
              <h3 className="mb-2 text-lg font-black">
                Interlocuteur unique dédié
              </h3>
              <p className="text-sm leading-6 text-slate-300">
                Un responsable unique pour coordonner vos remplacements de gardiens,
                vos contrats d&apos;entretien et vos interventions ponctuelles.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 text-3xl font-black text-green-400">03</div>
              <h3 className="mb-2 text-lg font-black">
                Toutes tailles d&apos;immeubles
              </h3>
              <p className="text-sm leading-6 text-slate-300">
                Savoir-faire adapté aussi bien aux petites copropriétés qu&apos;aux
                grandes résidences et Immeubles de Grande Hauteur (IGH).
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 text-3xl font-black text-green-400">04</div>
              <h3 className="mb-2 text-lg font-black">
                Réactivité 24–48h & zéro sous-traitance
              </h3>
              <p className="text-sm leading-6 text-slate-300">
                Chiffrage AG rapide, déploiement d&apos;urgence et dossier administratif
                complet prêt (RC Pro, URSSAF, Kbis).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRESTATIONS COMPLÉMENTAIRES */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black md:text-4xl">
              Prestations complémentaires pour vos immeubles et cabinets
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
              À la carte ou en complément d&apos;un contrat d&apos;entretien annuel.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/sortie-et-rentrée-poubelle"
              className="rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">♻️</div>

              <h3 className="mb-3 text-xl font-black text-blue-700">
                Sortie, rentrée & lavage des poubelles
              </h3>

              <p className="leading-7 text-gray-600">
                Sortie et rentrée des bacs selon les jours de collecte,
                désinfection des locaux poubelles et gestion des surplus de cartons.
              </p>
            </Link>

            <Link
              href="/travaux-exceptionnels"
              className="rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">✨</div>

              <h3 className="mb-3 text-xl font-black text-blue-700">
                Vitrerie, parkings & moquettes
              </h3>

              <p className="leading-7 text-gray-600">
                Nettoyage de printemps et d&apos;automne : vitrerie d&apos;accès difficile,
                lavage mécanisé des parkings souterrains et traitement des sols.
              </p>
            </Link>

            <Link
              href="/entretien-bureau-immeuble"
              className="rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">🏢</div>

              <h3 className="mb-3 text-xl font-black text-blue-700">
                Entretien de cabinets de syndics & bureaux
              </h3>

              <p className="leading-7 text-gray-600">
                Entretien régulier ou ponctuel des cabinets d&apos;administration de
                biens, agences immobilières et locaux professionnels.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* BANDEAU DE CONTACT */}
      <section className="px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-3xl bg-blue-700 px-7 py-8 text-white shadow-xl md:flex-row md:px-10">
          <div className="flex items-center gap-4">
            <div className="text-4xl">⚡</div>
            <div>
              <h2 className="text-xl font-black">
                Un remplacement urgent, un recrutement gratuit* ou un immeuble à chiffrer ?
              </h2>
              <p className="mt-1 text-blue-100">
                Dossier administratif complet prêt (RC Pro, URSSAF, Kbis) — Devis sous 24h.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="shrink-0 rounded-2xl bg-white px-6 py-3 font-black text-blue-700 shadow-lg transition hover:-translate-y-1"
          >
            Demander un devis →
          </a>
        </div>
      </section>

      {/* ZONES D'INTERVENTION */}
      <section id="zones" className="relative overflow-hidden bg-slate-100 px-6 py-20 md:py-24">
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
              📍 PROXIMITÉ & RÉACTIVITÉ TERRAIN
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              Nos secteurs d&apos;intervention depuis Boulogne-Billancourt
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
              Implantée au <strong>73 rue du Château à Boulogne-Billancourt (92100)</strong>,
              notre équipe intervient rapidement sur tout l&apos;axe Ouest parisien,
              les Hauts-de-Seine et les Yvelines.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/zones/hauts-de-seine"
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-2 text-3xl">🏙️</div>
              <strong className="block text-lg text-blue-800 underline-offset-4 hover:underline">
                Hauts-de-Seine (92) →
              </strong>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Boulogne-Billancourt, Issy-les-Moulineaux, Neuilly-sur-Seine,
                Levallois-Perret, Courbevoie, Saint-Cloud, Sèvres, Antony.
              </p>
            </Link>

            <Link
              href="/zones/paris-75"
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-2 text-3xl">🗼</div>
              <strong className="block text-lg text-blue-800 underline-offset-4 hover:underline">
                Paris (75) →
              </strong>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Intervention sur tous les arrondissements parisiens, notamment
                Paris 15e, 16e, 17e, 7e, 8e et 14e.
              </p>
            </Link>

            <Link
              href="/zones/yvelines"
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-2 text-3xl">🌳</div>
              <strong className="block text-lg text-blue-800 underline-offset-4 hover:underline">
                Yvelines (78) →
              </strong>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Versailles, Le Chesnay, Viroflay, Vélizy-Villacoublay,
                Saint-Germain-en-Laye, Chatou, Le Vésinet.
              </p>
            </Link>

            <Link
              href="/zones/val-de-marne"
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-2 text-3xl">🏘️</div>
              <strong className="block text-lg text-blue-800 underline-offset-4 hover:underline">
                Val-de-Marne (94) →
              </strong>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Interventions ciblées sur Créteil, le Val-de-Marne (94) et les communes
                limitrophes sur étude de votre besoin.
              </p>
            </Link>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/zones"
              className="inline-block font-bold text-blue-700 hover:underline"
            >
              Voir toutes nos villes d&apos;intervention en Île-de-France →
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden bg-blue-950 px-6 py-20 text-white md:py-24"
      >
        <div className="relative mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <div className="mb-4 text-5xl">📩</div>

            <h2 className="text-3xl font-black md:text-4xl">
              Demandez votre devis sous 24h
            </h2>

            <p className="mt-4 text-lg leading-8 text-blue-100">
              Indiquez l&apos;adresse de la copropriété et le pôle concerné :
              nous vous répondons sous 24h avec un chiffrage clair.
            </p>
          </div>

          <HomeContactForm />

          {/* COORDONNÉES */}
          <div className="mt-10 text-center">
            <p className="mb-3 text-blue-100">
              Ligne directe interlocuteur unique (urgences & renseignements) :
            </p>

            <a
              href="tel:+33658876579"
              className="inline-block text-2xl font-black transition hover:text-green-300"
            >
              📞 06 58 87 65 79
            </a>

            <p className="mt-4">
              <a
                href="mailto:coprosolutions@coprosolutions.net"
                className="text-blue-200 transition hover:text-white hover:underline"
              >
                coprosolutions@coprosolutions.net
              </a>
            </p>

            <address className="mt-5 not-italic leading-7 text-blue-100">
              Siège social : 73 rue du Château, 92100 Boulogne-Billancourt
            </address>

            <p className="mt-4 text-xs text-blue-300">
              * Recrutement de gardien d&apos;immeuble offert dans le cadre d&apos;un partenariat
              avec CoproSolutions (modalités précisées sur simple demande).
            </p>
          </div>
        </div>
      </section>

      {/* BOUTONS FIXES */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href="tel:+33658876579"
          aria-label="Appeler CoproSolutions"
          className="group flex items-center gap-2 rounded-full bg-black px-5 py-3 font-black text-white shadow-2xl transition duration-300 hover:-translate-y-1 hover:bg-slate-900"
        >
          <span className="text-xl transition group-hover:rotate-12">📞</span>
          <span className="hidden sm:inline">06 58 87 65 79</span>
        </a>

        <a
          href="https://wa.me/33658876579"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter CoproSolutions sur WhatsApp"
          className="flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 font-black text-white shadow-2xl transition duration-300 hover:-translate-y-1 hover:bg-green-600"
        >
          <span className="text-xl">💬</span>
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}


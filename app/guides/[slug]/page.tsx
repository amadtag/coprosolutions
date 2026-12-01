import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES } from "../_data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return {
      title: "Guide introuvable",
    };
  }

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuideArticlePage({ params }: Props) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        datePublished: guide.publishedAt,
        author: {
          "@id": "https://www.coprosolutions.net/#organization",
        },
        publisher: {
          "@id": "https://www.coprosolutions.net/#organization",
        },
        mainEntityOfPage: `https://www.coprosolutions.net/guides/${guide.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faq.map((item) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* HERO ARTICLE */}
      <section className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
            <Link href="/guides" className="text-slate-300 hover:text-white">
              ← Tous les guides
            </Link>
            <span className="text-slate-500">•</span>
            <span className="text-green-400">{guide.badge}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">{guide.readTime}</span>
          </div>

          <h1 className="mb-6 text-3xl font-black leading-tight md:text-5xl">
            {guide.title}
          </h1>

          <p className="text-lg leading-8 text-slate-200">{guide.excerpt}</p>
        </div>
      </section>

      {/* CONTENU DE L'ARTICLE */}
      <article className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-12">
          {guide.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="mb-4 text-2xl font-black text-slate-900 md:text-3xl">
                {sec.heading}
              </h2>

              <div className="space-y-4 text-lg leading-8 text-gray-600">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {sec.bullets && (
                <ul className="mt-5 list-disc space-y-3 pl-6 text-lg leading-8 text-gray-700">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.callout && (
                <div className="mt-6 rounded-2xl border-l-4 border-green-600 bg-green-50 p-6">
                  <p className="font-semibold leading-7 text-slate-900">
                    {sec.callout}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href="/contact"
                      className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700"
                    >
                      Demander un devis sous 24–48h
                    </Link>
                    <a
                      href="tel:+33658876579"
                      className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                    >
                      📞 06 58 87 65 79
                    </a>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FAQ DE L'ARTICLE */}
        <section className="mt-16 rounded-3xl bg-slate-50 p-8">
          <h2 className="mb-6 text-2xl font-black text-slate-900">
            Questions fréquentes des syndics & conseils syndicaux
          </h2>

          <div className="space-y-4">
            {guide.faq.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <summary className="cursor-pointer text-lg font-bold text-blue-900">
                  {item.question}
                </summary>
                <p className="mt-3 leading-7 text-gray-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* SERVICES ASSOCIÉS */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="mb-5 text-2xl font-black text-slate-900">
            Nos pôles spécialisés associés à ce guide
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {guide.relatedServices.map((srv) => (
              <Link
                key={srv.href}
                href={srv.href}
                className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 font-bold text-blue-800 transition hover:bg-blue-100"
              >
                {srv.label} →
              </Link>
            ))}
          </div>

          <p className="mt-6 text-xs text-gray-500">
            * Recrutement de gardien d’immeuble offert dans le cadre d’un partenariat
            avec CoproSolutions (modalités précisées sur simple demande).
          </p>
        </section>
      </article>
    </div>
  );
}

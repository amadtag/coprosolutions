import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const siteUrl = "https://www.coprosolutions.net";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "CoproSolutions | Spécialiste multiservices de la copropriété (92, 75, 78)",
    template: "%s | CoproSolutions",
  },

  description:
    "Spécialiste multiservices de la copropriété à Paris (75), Hauts-de-Seine (92) et Yvelines (78) : Pôle Gardiens & Régisseurs (recrutement 100 % gratuit*), Pôle Entretien (petites, moyennes copropriétés & IGH) et Pôle Exceptionnel.",

  keywords: [
    "entretien copropriété",
    "nettoyage copropriété",
    "remplacement gardien immeuble",
    "recrutement gardien gratuit",
    "régisseur immeuble",
    "entretien copropriété IGH",
    "nettoyage copropriété Paris",
    "nettoyage copropriété Hauts-de-Seine",
    "nettoyage copropriété Yvelines",
    "entretien copropriété Boulogne-Billancourt",
    "débarras encombrants copropriété",
    "nettoyage parking copropriété",
    "CoproSolutions",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "CoproSolutions",
    title:
      "CoproSolutions | Spécialiste multiservices de la copropriété (92, 75, 78)",
    description:
      "De l'agent d'entretien au régisseur : Pôle Gardiens (recrutement 100 % gratuit*), Pôle Entretien (petites, moyennes résidences & IGH) et Pôle Exceptionnel.",
    images: [
      {
        url: "/images/logo.png",
        width: 1024,
        height: 1536,
        alt: "Logo CoproSolutions - Entretien copropriétés & bureaux",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "CoproSolutions | Spécialiste multiservices de la copropriété",
    description:
      "3 pôles dédiés aux syndics et copropriétés : Gardiens & Régisseurs, Entretien régulier (IGH) et Travaux exceptionnels à Paris et Île-de-France.",
    images: ["/images/logo.png"],
  },

  category: "business",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: "CoproSolutions",
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/logo.png`,
  telephone: "+33658876579",
  email: "coprosolutions@coprosolutions.net",
  address: {
    "@type": "PostalAddress",
    streetAddress: "73 rue du Château",
    addressLocality: "Boulogne-Billancourt",
    postalCode: "92100",
    addressCountry: "FR",
  },
  description:
    "Spécialiste multiservices de la copropriété en Île-de-France : Pôle Gardiens & Régisseurs (remplacement 24-48h et recrutement 100% gratuit*), Pôle Entretien régulier (petites, moyennes copropriétés et IGH) et Pôle Travaux exceptionnels.",
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Île-de-France",
    },
    {
      "@type": "City",
      name: "Paris",
    },
    {
      "@type": "City",
      name: "Boulogne-Billancourt",
    },
    {
      "@type": "AdministrativeArea",
      name: "Hauts-de-Seine",
    },
    {
      "@type": "AdministrativeArea",
      name: "Yvelines",
    },
    {
      "@type": "AdministrativeArea",
      name: "Val-de-Marne",
    },
  ],
  serviceType: [
    "Remplacement de gardiens d'immeuble et régisseurs",
    "Recrutement de gardiens d'immeuble 100% gratuit",
    "Entretien régulier de copropriétés (petites, moyennes résidences et IGH)",
    "Débarras d'encombrants, nettoyage de parkings et shampouinage de moquettes",
    "Sortie et rentrée des poubelles en copropriété",
    "Entretien de cabinets de syndics et bureaux",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>

      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {/* HEADER RESPONSIVE */}
        <header className="site-header">
          <Link
            href="/"
            aria-label="Accueil CoproSolutions"
            className="logo-badge"
          >
            <img
              src="/images/logo.png"
              alt="CoproSolutions - Entretien copropriétés & bureaux"
              width={1024}
              height={1536}
              className="logo-img-header"
            />
          </Link>

          <a
            href="tel:+33658876579"
            style={{
              color: "#4ade80",
              fontWeight: "bold",
              textDecoration: "none",
              fontSize: "15px",
            }}
          >
            📞 06 58 87 65 79
          </a>

          <div className="header-actions">
            <nav className="header-nav">
              <Link href="/" style={{ color: "white", textDecoration: "none" }}>
                Accueil
              </Link>

              <Link href="/services" style={{ color: "white", textDecoration: "none" }}>
                Nos 3 pôles
              </Link>

              <Link href="/zones" style={{ color: "white", textDecoration: "none" }}>
                Zones
              </Link>

              <Link href="/guides" style={{ color: "white", textDecoration: "none" }}>
                Guides syndics
              </Link>

              <Link
                href="/contact"
                style={{
                  color: "white",
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                Devis 24h
              </Link>
            </nav>
          </div>
        </header>

        {/* CONTENU */}
        <main style={{ minHeight: "80vh" }}>{children}</main>

        {/* FOOTER */}
        <footer
          style={{
            padding: "32px 20px",
            background: "#111827",
            color: "white",
            textAlign: "center",
            fontSize: "14px",
          }}
        >
          <div style={{ marginBottom: 16 }}>
            <Link href="/" className="logo-badge">
              <img
                src="/images/logo.png"
                alt="CoproSolutions"
                width={1024}
                height={1536}
                className="logo-img-footer"
              />
            </Link>
          </div>

          <div style={{ marginBottom: 14, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18 }}>
            <Link href="/remplacement-gardien" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Remplacement gardien & régisseur
            </Link>
            <Link href="/recrutement-gardien" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Recrutement gardien 100 % gratuit*
            </Link>
            <Link href="/nettoyage-copropriete-paris" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Entretien copropriété & IGH
            </Link>
            <Link href="/travaux-exceptionnels" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Travaux exceptionnels
            </Link>
            <Link href="/guides" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Guides pratiques
            </Link>
          </div>

          <div>
            © COPROSOLUTIONS — 73 rue du Château, 92100 Boulogne-Billancourt • Spécialiste multiservices de la copropriété en Île-de-France
          </div>
        </footer>
      </body>
    </html>
  );
}

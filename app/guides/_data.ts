export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
};

export type GuideArticle = {
  slug: string;
  badge: string;
  readTime: string;
  publishedAt: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  targetAudience: string;
  sections: GuideSection[];
  faq: {
    question: string;
    answer: string;
  }[];
  relatedServices: {
    label: string;
    href: string;
  }[];
};

export const GUIDES: GuideArticle[] = [
  {
    slug: "cahier-des-charges-nettoyage-copropriete",
    badge: "PÔLE 2 • ENTRETIEN RÉGULIER",
    readTime: "6 min de lecture",
    publishedAt: "2026-12-01",
    title: "Cahier des charges nettoyage de copropriété : le guide complet pour syndics et conseils syndicaux",
    metaTitle: "Cahier des charges nettoyage copropriété : modèle & checklist AG",
    metaDescription:
      "Comment rédiger un cahier des charges de nettoyage de copropriété précis pour comparer les devis en AG (petites résidences, haussmannien, IGH) à Paris et en Île-de-France.",
    excerpt:
      "Les postes indispensables à intégrer dans votre appel d'offres (fréquences par zone, matériaux haussmanniens, rotation des poubelles, IGH) pour obtenir des devis comparables et éviter les prestations au rabais.",
    targetAudience: "Gestionnaires de copropriété & Conseils syndicaux",
    sections: [
      {
        heading: "1. Pourquoi un cahier des charges précis évite les litiges après l'Assemblée Générale",
        paragraphs: [
          "Lors d'une mise en concurrence en Assemblée Générale, comparer uniquement le montant annuel TTC de deux devis mène souvent à de mauvaises surprises : temps de passage sous-estimé, prestations essentielles exclues (vitrerie, locaux poubelles, parkings) ou recours à de la sous-traitance non déclarée.",
          "Un cahier des charges structuré permet d'imposer la même base de chiffrage à tous les candidats et de vérifier que le prestataire maîtrise réellement les spécificités de la copropriété (petite résidence parisienne, immeuble haussmannien ou Immeuble de Grande Hauteur — IGH).",
        ],
      },
      {
        heading: "2. Les zones et fréquences minimales à détailler par typologie d'immeuble",
        paragraphs: [
          "La fréquence hebdomadaire dépend directement du nombre de lots, de la présence éventuelle de professions libérales et de l'existence ou non d'un gardien sur site :",
        ],
        bullets: [
          "Hall d'entrée & sas vitré (2 à 6 fois/semaine) : balayage, lavage au produit neutre, nettoyage des portes vitrées, miroirs, interphones, boîtes aux lettres et lustrage des cuivres.",
          "Escaliers, paliers & ascenseurs (1 à 3 fois/semaine) : aspiration des tapis d'escalier, lavage des marches et plinthes, dépoussiérage des rampes, nettoyage des cabines et aspiration des rails paliers.",
          "Locaux poubelles & rotation des bacs (selon calendrier municipal) : sortie et rentrée des conteneurs (ordures ménagères, tri sélectif, verre) aux créneaux réglementaires, lavage et désinfection des locaux.",
          "Cours intérieures, locaux vélos & parkings (mensuel à trimestriel) : balayage des accès, enlèvement des feuilles, dépoussiérage des gaines et tuyauteries accessibles.",
        ],
      },
      {
        heading: "3. Les clauses indispensables à exiger des entreprises candidates",
        paragraphs: [
          "Au-delà de la liste des tâches, le syndic et le conseil syndical doivent sécuriser juridiquement et opérationnellement le contrat :",
        ],
        bullets: [
          "Interdiction de sous-traitance : garantir que les agents intervenants sont salariés de l'entreprise titulaire et formés aux codes de la copropriété.",
          "Interlocuteur unique dédié : identifier un responsable opérationnel joignable directement par le gestionnaire et le président du conseil syndical.",
          "Continuité de service : prévoir le remplacement systématique de l'agent d'entretien en cas de congés ou d'arrêt maladie sans surcoût.",
          "Conformité administrative : joindre au devis l'attestation de vigilance URSSAF de moins de 6 mois, l'attestation d'assurance RC Pro et l'extrait Kbis.",
        ],
        callout:
          "Besoin d'un devis comparatif calibré pour votre prochaine AG à Paris, dans le 92 ou le 78 ? CoproSolutions réalise la visite technique et remet un chiffrage détaillé poste par poste sous 48h.",
      },
    ],
    faq: [
      {
        question: "Combien de passages par semaine faut-il prévoir pour un immeuble de 20 à 30 lots ?",
        answer:
          "Pour une copropriété de 20 à 30 lots sans gardien, on recommande généralement 2 passages par semaine pour l'entretien des parties communes, complétés par la rotation des poubelles selon les jours de collecte de la commune.",
      },
      {
        question: "Faut-il un contrat spécifique pour un Immeuble de Grande Hauteur (IGH) ?",
        answer:
          "Oui. Les IGH exigent des équipes dédiées habituées aux contraintes de sécurité incendie, aux multiples batteries d'ascenseurs et à un entretien quotidien des circulations et locaux techniques.",
      },
    ],
    relatedServices: [
      { label: "Pôle 2 : Entretien de copropriétés à Paris (75)", href: "/nettoyage-copropriete-paris" },
      { label: "Pôle 2 : Entretien copropriété Île-de-France", href: "/entretien-copropriété-idf" },
      { label: "Pôle 3 : Lavage parkings & shampoing moquettes", href: "/travaux-exceptionnels" },
    ],
  },
  {
    slug: "remplacement-gardien-immeuble-arret-conges",
    badge: "PÔLE 1 • GARDIENS & RÉGISSEURS",
    readTime: "5 min de lecture",
    publishedAt: "2026-12-01",
    title: "Remplacement de gardien d'immeuble (arrêt maladie, congés, départ) : comment assurer la continuité sous 48h ?",
    metaTitle: "Remplacement de gardien d'immeuble : guide syndic (24–48h)",
    metaDescription:
      "Arrêt maladie imprévu, congés d'été ou départ à la retraite d'un gardien d'immeuble : comment organiser le remplacement sous 48h et le recrutement 100% gratuit* en copropriété.",
    excerpt:
      "De l'arrêt maladie au pied levé jusqu'au départ à la retraite : les réflexes pour éviter la rupture de service (poubelles, courrier, loge) et sécuriser le recrutement du futur titulaire.",
    targetAudience: "Syndics de copropriété & Conseils syndicaux",
    sections: [
      {
        heading: "1. Les 3 urgences immédiates dès l'absence du gardien",
        paragraphs: [
          "Lorsque le gardien d'immeuble est placé en arrêt maladie du jour au lendemain ou part en congés, trois points critiques doivent être sécurisés dans les 24 heures pour éviter les plaintes des résidents et les amendes de voirie :",
        ],
        bullets: [
          "La sortie et la rentrée des conteneurs d'ordures ménagères et de tri sélectif aux heures autorisées par la municipalité.",
          "La récupération des doubles de clés, badges Vigik, codes techniques et consignes spécifiques de l'immeuble.",
          "La continuité de l'entretien des halls, ascenseurs et de la distribution du courrier ou réception des colis (pour les postes en catégorie B).",
        ],
      },
      {
        heading: "2. Choisir la bonne formule de remplacement selon le budget de la copropriété",
        paragraphs: [
          "Toutes les absences ne nécessitent pas le même dispositif. Un spécialiste dédié à la copropriété permet d'adapter le périmètre à la durée de l'absence et au budget voté :",
        ],
        bullets: [
          "Remplacement intégral (catégorie A ou B) : reprise de l'ensemble des horaires et missions du titulaire (loge, courrier, surveillance, ménage et bacs), idéal pour les congés d'été, les grandes résidences et les IGH.",
          "Formule allégée (poubelles + entretien des parties communes) : solution économique pour les courtes absences permettant de garantir l'hygiène et la sortie des bacs à moindre coût.",
          "Remplacement de régisseur : mise à disposition d'un profil expérimenté capable d'assurer le suivi technique des entreprises intervenantes et la relation avec le syndic.",
        ],
      },
      {
        heading: "3. Anticiper le départ définitif : combiner intérim et recrutement 100 % gratuit*",
        paragraphs: [
          "En cas de départ à la retraite ou de démission d'un gardien, la période de recrutement dure souvent plusieurs semaines. Faire appel à un interlocuteur unique qui gère à la fois le remplacement immédiat sur site et la sélection du futur salarié évite toute rupture dans l'immeuble.",
          "Chez CoproSolutions, notre Pôle Gardiens & Régisseurs mobilise un remplaçant sous 24 à 48h et prend en charge le recrutement de votre futur gardien 100 % gratuitement* dans le cadre d'un partenariat.",
        ],
        callout:
          "Un gardien absent dès demain sur Paris, les Hauts-de-Seine (92) ou les Yvelines (78) ? Contactez directement notre Pôle Gardiens au 06 58 87 65 79 pour un chiffrage et une mise en place sous 24 à 48h.",
      },
    ],
    faq: [
      {
        question: "Le syndic peut-il commander un remplacement de gardien sans vote préalable en AG ?",
        answer:
          "Oui. En vertu de l'article 18 de la loi du 10 juillet 1965, le syndic est chargé d'assurer l'exécution des dispositions du règlement de copropriété et l'administration de l'immeuble : le remplacement d'un gardien absent relève de la gestion courante.",
      },
      {
        question: "Comment fonctionne le recrutement de gardien 100 % gratuit* ?",
        answer:
          "Notre Pôle Gardiens sélectionne et présente au syndic et au conseil syndical des profils qualifiés (de l'employé d'immeuble au régisseur) sans aucun honoraire de cabinet de recrutement dans le cadre d'un partenariat avec CoproSolutions.",
      },
    ],
    relatedServices: [
      { label: "Pôle 1 : Remplacement de gardien & régisseur (24–48h)", href: "/remplacement-gardien" },
      { label: "Pôle 1 : Recrutement de gardien 100 % gratuit*", href: "/recrutement-gardien" },
      { label: "Pôle 2 : Entretien régulier de copropriétés", href: "/nettoyage-copropriete-paris" },
    ],
  },
  {
    slug: "changer-entreprise-nettoyage-copropriete-ag",
    badge: "CONSEIL SYNDICAL & SYNDIC",
    readTime: "5 min de lecture",
    publishedAt: "2026-12-01",
    title: "Changer d'entreprise de nettoyage en copropriété : étapes, délais et vote en Assemblée Générale",
    metaTitle: "Changer d'entreprise de nettoyage copropriété en AG : mode d'emploi",
    metaDescription:
      "Comment résilier un contrat d'entretien d'immeuble insatisfaisant et faire voter un nouveau prestataire en Assemblée Générale (majorité article 24, délais de préavis, devis comparatifs).",
    excerpt:
      "Passages bâclés, sous-traitance non maîtrisée, absences non remplacées : la marche à suivre étape par étape pour résilier proprement l'ancien contrat et faire voter un partenaire fiable en AG.",
    targetAudience: "Présidents de conseil syndical & Gestionnaires",
    sections: [
      {
        heading: "1. Vérifier la date d'échéance et le préavis de résiliation du contrat actuel",
        paragraphs: [
          "Avant d'inscrire le changement de prestataire à l'ordre du jour de l'Assemblée Générale, le conseil syndical et le gestionnaire doivent vérifier deux éléments dans le contrat en cours :",
        ],
        bullets: [
          "La date anniversaire de reconduction tacite : la plupart des contrats d'entretien d'immeuble prévoient un préavis de résiliation de 2 à 3 mois par lettre recommandée avec accusé de réception.",
          "La loi Chatel / Code de la consommation : lorsqu'une copropriété est assimilée à un non-professionnel, le prestataire doit informer le syndic de la possibilité de ne pas reconduire le contrat entre 3 mois et 1 mois avant la limite de résiliation.",
        ],
      },
      {
        heading: "2. Mettre en concurrence des spécialistes de la copropriété (et non des généralistes)",
        paragraphs: [
          "Pour que l'Assemblée Générale dispose d'un choix éclairé, il est recommandé de présenter au moins deux devis comparatifs bâtis sur le même cahier des charges. Privilégiez une entreprise spécialisée exclusivement dans l'entretien de copropriétés :",
        ],
        bullets: [
          "Une équipe dédiée aux immeubles : des agents qualifiés ou formés en interne aux spécificités des parties communes, de l'agent d'entretien jusqu'au régisseur.",
          "Un interlocuteur unique : un responsable dédié qui assure le suivi régulier auprès du gestionnaire et du conseil syndical.",
          "La capacité à absorber tous les besoins : entretien régulier (petite résidence, moyenne copropriété ou IGH), remplacement de gardien et travaux exceptionnels (parkings, moquettes, débarras).",
        ],
      },
      {
        heading: "3. Quelle majorité en Assemblée Générale pour voter le nouveau contrat ?",
        paragraphs: [
          "Le choix ou le renouvellement d'une entreprise de nettoyage des parties communes relève de la gestion courante de l'immeuble. La résolution est donc votée à la majorité simple de l'article 24 de la loi du 10 juillet 1965 (majorité des voix exprimées des copropriétaires présents ou représentés).",
          "Pour maximiser les chances d'adoption le jour de l'AG, joignez à la convocation le devis détaillé du nouveau prestataire ainsi que son dossier administratif complet (RC Pro, URSSAF, Kbis).",
        ],
        callout:
          "Vous préparez votre prochaine convocation d'AG à Paris, dans les Hauts-de-Seine (92) ou les Yvelines (78) ? Demandez votre devis comparatif gratuit sous 48h auprès de CoproSolutions.",
      },
    ],
    faq: [
      {
        question: "Peut-on résilier un contrat de nettoyage en cours d'année pour manquement grave ?",
        answer:
          "Oui, en cas d'inexécution répétée des prestations prévues au contrat (passages non effectués, locaux poubelles abandonnés), le syndic peut adresser une mise en demeure par LRAR laissant un délai raisonnable pour remédier aux manquements, avant de prononcer la résiliation pour faute.",
      },
      {
        question: "Faut-il voter séparément les travaux exceptionnels (parking, moquettes, débarras) ?",
        answer:
          "Les prestations ponctuelles (lavage annuel du parking, shampouinage des moquettes ou débarras d'encombrants) peuvent soit être intégrées en option dans le contrat annuel, soit commandées à la carte par le syndic dans le cadre de son budget d'entretien courant.",
      },
    ],
    relatedServices: [
      { label: "Nos 3 pôles spécialisés copropriété", href: "/services" },
      { label: "Pôle 2 : Nettoyage de copropriétés à Paris (75)", href: "/nettoyage-copropriete-paris" },
      { label: "Pôle 3 : Travaux exceptionnels & débarras", href: "/travaux-exceptionnels" },
    ],
  },
];

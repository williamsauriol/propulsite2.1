/**
 * Pages de secteur desservi.
 *
 * ÉCRIRE À L'ENTREPRENEUR, JAMAIS AU PROPRIÉTAIRE. Mesuré dans Search
 * Console : cette page génère des centaines d'impressions sur « couvreur
 * saint-eustache », « entrepreneur général saint-eustache » et leurs
 * variantes. Ce sont des propriétaires qui veulent ENGAGER un entrepreneur,
 * pas des entrepreneurs qui cherchent du marketing. Zéro clic, et c'est tant
 * mieux : ces gens-là n'ont rien à faire ici.
 *
 * PREMIÈRE TENTATIVE, RATÉE — gardée ici pour qu'on ne la refasse pas. On
 * avait cru que la cause était un paragraphe écrit du point de vue du client
 * final, et on a tout réécrit à la deuxième personne. Le volume est passé de
 * 543 à 665 impressions. Réécrire le corps du texte ne déplace rien.
 *
 * VRAIE CAUSE : deux signaux bien plus lourds que la prose.
 *   1. Le `metaTitle` disait « Site web entrepreneur construction
 *      Saint-Eustache ». C'est un quasi-doublon de la requête « entrepreneur
 *      construction saint-eustache ». Google faisait la correspondance sur le
 *      titre, pas sur le corps.
 *   2. Le JSON-LD déclarait un `ProfessionalService` avec dix villes dans
 *      `areaServed`, sans jamais dire QUEL service ni À QUI. Un commerce local
 *      + un rayon de villes + « entrepreneur » dans le titre se lit comme la
 *      fiche d'un entrepreneur local.
 *
 * Le titre nomme donc le service en premier (« agence web »), et le JSON-LD
 * porte `serviceType`, `audience` et `makesOffer` : voir la route SECTEURS
 * dans scripts/prerender.ts. Le mot « entrepreneur » reste partout dans le
 * corps du texte — c'est le lecteur, pas l'identité de l'entreprise.
 *
 * Attention au piège des « doorway pages » : dupliquer la même page en
 * changeant le nom de ville est explicitement pénalisé par Google. Chaque
 * entrée doit décrire une réalité locale propre — villes réellement
 * couvertes, contexte du marché, exemples de métiers du coin.
 *
 * Mieux vaut une seule page fouillée que dix pages creuses.
 */

export interface SecteurData {
  slug: string;
  region: string;
  villePrincipale: string;
  villes: string[];
  metaTitle: string;
  metaDescription: string;
  titrePart1: string;
  titreHighlight: string;
  intro: string;
  contexte: { titre: string; paragraphes: string[] };
  blocs: {
    titre: string;
    paragraphes?: string[];
    items?: { bold?: string; text: string }[];
    lien?: { texte: string; to: string };
  }[];
}

export const SECTEURS: SecteurData[] = [
  {
    slug: 'rive-nord-saint-eustache',
    region: 'Rive-Nord de Montréal',
    villePrincipale: 'Saint-Eustache',
    villes: [
      'Saint-Eustache',
      'Deux-Montagnes',
      'Boisbriand',
      'Sainte-Thérèse',
      'Blainville',
      'Rosemère',
      'Lorraine',
      'Mirabel',
      'Saint-Jérôme',
      'Laval',
    ],
    // Le service d'abord, la ville ensuite. « Site web entrepreneur
    // construction Saint-Eustache » rendait la page interchangeable avec la
    // fiche d'un entrepreneur du coin.
    //
    // Search Console, 3 mois au 25 déc. 2026 : la page est 14e à 16e sur
    // « conception site internet rive-nord » et « creation site internet
    // rive-nord », sans un clic. Ni « conception » ni « création » n'étaient
    // sur la page. « Entrepreneur » reste hors du titre, pour la raison
    // expliquée en haut du fichier.
    metaTitle: 'Conception de site web Rive-Nord et Saint-Eustache',
    metaDescription:
      "Création de site internet et fiche Google sur la Rive-Nord, pour les entreprises de construction. Agence web à Saint-Eustache. Soumission gratuite.",
    titrePart1: 'Conception de site web sur la ',
    titreHighlight: 'Rive-Nord, pour la construction',
    intro:
      "Vous êtes entrepreneur en construction sur la Rive-Nord et vous voulez plus d'appels ? Propulsite est une agence web de Saint-Eustache. On s'occupe de la création de votre site internet, de votre fiche Google et de votre publicité locale, pour les entrepreneurs de Saint-Eustache, Deux-Montagnes, Boisbriand, Blainville, Mirabel et Laval.",
    contexte: {
      titre: 'Pourquoi le local change tout ici',
      paragraphes: [
        "La Rive-Nord n'est pas un seul marché, c'est une dizaine de petites villes collées les unes sur les autres. Vos clients ne cherchent jamais à l'échelle de la province : ils tapent votre métier suivi du nom de LEUR ville, et Google leur répond avec une carte de trois entreprises situées à quelques kilomètres. Votre travail, c'est d'être une des trois.",
        "C'est ce qui rend le référencement local si décisif pour vous. Vous n'êtes pas en compétition avec toute la province — vous l'êtes avec les six autres entrepreneurs de votre coin. Et celui qui gagne, ce n'est pas toujours le meilleur sur le chantier : c'est celui que Google montre en premier.",
        "La couronne nord a aussi son rythme : beaucoup de construction neuve à Mirabel et Blainville, beaucoup de rénovation dans les quartiers plus anciens de Saint-Eustache et de Sainte-Thérèse. Le message qui fonctionne n'est pas le même dans les deux cas.",
      ],
    },
    blocs: [
      {
        titre: 'Ce qu\'on met en place, concrètement',
        items: [
          {
            bold: 'Un site web pensé pour le téléphone :',
            text: " la majorité de vos visiteurs vous cherchent depuis un chantier ou un stationnement. Le numéro doit être cliquable sans avoir à défiler.",
          },
          {
            bold: 'Une fiche Google optimisée pour votre ville :',
            text: " catégories exactes, secteur desservi bien défini, photos de vos vrais chantiers, et une cadence de publication qui garde la fiche vivante.",
          },
          {
            bold: 'Des pages par service :',
            text: " une page « toiture », une page « revêtement », une page « agrandissement ». Une seule page fourre-tout ne se classe sur rien.",
          },
          {
            bold: 'De la publicité locale quand ça vaut la peine :',
            text: " Google Ads et Local Services Ads, ciblés sur votre rayon réel de déplacement — pas sur toute la région métropolitaine.",
          },
        ],
        lien: {
          texte: 'Voir notre service de conception de site web',
          to: '/services/conception-site-web',
        },
      },
      {
        titre: 'La création de votre site internet, étape par étape',
        items: [
          {
            bold: 'On se parle.',
            text: " On choisit les travaux que vous voulez vendre et les villes où vous voulez aller.",
          },
          {
            bold: 'Vous envoyez vos photos.',
            text: " Celles de votre téléphone font l'affaire. On écrit les textes à partir de ce que vous nous racontez.",
          },
          {
            bold: 'On monte le site.',
            text: " Pour le cellulaire d'abord. Comptez de 2 à 4 semaines selon le nombre de pages.",
          },
          {
            bold: 'Vous l\'approuvez, puis on le met en ligne.',
            text: " On envoie les pages à Google et on relie le site à votre fiche Google.",
          },
        ],
        lien: {
          texte: 'Lire le guide : ce que doit contenir le site d’un entrepreneur',
          to: '/blog/conception-site-web-construction',
        },
      },
      {
        titre: 'Combien ça coûte',
        paragraphes: [
          "Le prix dépend du nombre de pages, des textes et des photos. On vous remet une soumission gratuite et écrite avant de commencer. Pour vous faire une idée du marché, on a écrit un article avec les fourchettes de prix au Québec.",
        ],
        lien: {
          texte: "Lire : le prix d'un site web pour un entrepreneur",
          to: '/blog/prix-site-web-entrepreneur-construction',
        },
      },
      {
        titre: 'Les villes qu\'on couvre',
        paragraphes: [
          "On dessert l'ensemble de la couronne nord et le nord de Laval. Si votre municipalité n'est pas dans la liste mais que vous êtes dans le secteur, écrivez-nous quand même — on travaille aussi avec des entrepreneurs qui se déplacent sur un large territoire.",
        ],
      },
      {
        titre: 'Pourquoi nous',
        paragraphes: [
          "Propulsite a été fondée par quelqu'un qui a porté les bottes avant de toucher à un clavier. On ne vous demandera pas ce qu'est une membrane élastomère, et on ne vous vendra pas une refonte complète si votre fiche Google suffit à vous remplir l'été.",
          "On dit non quand c'est non. C'est plus rare qu'on pense, et c'est probablement la meilleure raison de nous appeler.",
        ],
      },
    ],
  },
];

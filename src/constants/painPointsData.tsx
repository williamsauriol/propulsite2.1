export interface PainPointArticleData {
  slug: string;
  tag: string;
  datePublished?: string; // format YYYY-MM-DD
  dateModified?: string; // format YYYY-MM-DD
  titlePart1: string;
  titleHighlight: string;
  titlePart3?: string;
  intro: string;
  /**
   * Versions courtes réservées aux résultats de recherche. Le titre affiché
   * dans l'article peut être long et narratif ; Google tronque au-delà de
   * ~65 caractères pour le titre et ~160 pour la description.
   * Optionnels : sans eux, le titre complet et l'intro (tronquée
   * automatiquement) sont utilisés.
   */
  metaTitle?: string;
  metaDescription?: string;
  blocks: {
    title: string;
    paragraphs?: string[];
    listItems?: { text: string; bold?: string }[];
    solutionBox?: { label: string; text: string };
    /**
     * Lien interne vers un autre article. Les paragraphes sont rendus en
     * texte brut : sans ce champ, impossible de tisser un maillage entre
     * les articles, alors que c'est justement ce qui fait monter une page.
     */
    internalLink?: { text: string; to: string };
  }[];
  cta: {
    title: string;
    desc: string;
    btnText: string;
    btnLink: string;
  };
}

export const PAIN_POINTS_ARTICLES: PainPointArticleData[] = [
  {
    slug: 'pas-assez-contrats',
    tag: 'Problème 01',
    datePublished: '2026-03-10',
    titlePart1: "Comment trouver des ",
    titleHighlight: "contrats en construction",
    titlePart3: " au Québec",
    metaTitle: "Trouver des contrats en construction au Québec",
    metaDescription:
      "D'où viennent vraiment les contrats en construction au Québec, et ce qui fait qu'un entrepreneur est appelé plutôt qu'un autre.",
    intro: 'Votre expertise est réelle, mais votre téléphone reste silencieux. Voici pourquoi — et comment y remédier.',
    blocks: [
      {
        title: 'Pourquoi votre carnet se vide',
        paragraphs: [
          "La plupart des entrepreneurs en construction excellent sur le chantier mais sont invisibles en ligne. Le problème n'est pas la qualité de votre travail — c'est que les clients potentiels ne peuvent tout simplement pas vous trouver quand ils cherchent.",
          "Aujourd'hui, plus de 80% des propriétaires commencent leur recherche d'entrepreneur sur Google. Si vous n'apparaissez pas dans les premiers résultats, vous n'existez pas pour eux."
        ],
        listItems: [
          { bold: 'Bouche-à-oreille seul :', text: ' Efficace mais imprévisible — vous dépendez du bon vouloir de vos anciens clients.' },
          { bold: 'Pas de présence en ligne :', text: ' Votre concurrent qui a un site optimisé capte tous les leads que vous manquez.' },
          { bold: 'Aucune stratégie de génération de leads :', text: ' Sans système, vous attendez que le téléphone sonne.' }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "On transforme votre site web en machine à leads — optimisé pour Google, conçu pour convertir les visiteurs en appels. Google Ads ciblés, SEO local, et pages de destination conçues pour les entrepreneurs. Votre téléphone recommence à sonner, même quand vous êtes sur le chantier."
        }
      },
      {
        title: "Les signaux d'alarme à reconnaître",
        listItems: [
          { text: "Vous avez terminé un projet mais le prochain n'est pas encore confirmé" },
          { text: "Vos seuls clients viennent de références de proches" },
          { text: "Vous n'avez jamais reçu un appel via votre site web" },
          { text: "Vous ne savez pas combien de personnes cherchent vos services chaque mois sur Google" },
          { text: "Vous baissez vos prix pour décrocher des contrats" }
        ]
      },
      {
        title: "Ce qu'un système de génération de leads change concrètement",
        paragraphs: ["Un entrepreneur avec un système marketing bien rodé ne chasse plus les contrats — ce sont les contrats qui viennent à lui. Voici ce que ça ressemble en pratique :"],
        listItems: [
          { bold: "3 à 5 demandes de soumissions par semaine", text: " provenant de Google et Facebook" },
          { bold: "Des leads qualifiés", text: " — des gens qui cherchent activement votre type de service dans votre région" },
          { bold: "Un carnet de commandes planifié", text: " sur 2 à 3 mois à l'avance" },
          { bold: "La liberté de choisir", text: " vos projets plutôt que d'accepter n'importe quoi" }
        ],
        internalLink: {
          text: "Pourquoi votre entreprise n'apparaît pas sur Google",
          to: '/blog/invisible-google',
        },
      }
    ],
    cta: {
      title: "Votre prochain contrat commence ici",
      desc: "Une stratégie numérique sur mesure pour votre entreprise de construction. Consultation gratuite, sans engagement.",
      btnText: "Obtenir plus de contrats →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'image-marque-datee',
    tag: 'Problème 02',
    datePublished: '2026-03-10',
    titlePart1: "Refaire l'image de ",
    titleHighlight: "marque",
    titlePart3: " d'une entreprise de construction",
    metaTitle: "Refaire l'image de marque en construction",
    metaDescription:
      "Quand une image de marque coûte des contrats à un entrepreneur, et ce qu'il faut refaire en premier quand le budget est limité.",
    intro: 'Votre travail sur le terrain est impeccable. Mais votre image en ligne raconte une autre histoire.',
    blocks: [
      {
        title: "Pourquoi l'image de marque fait ou défait un contrat",
        paragraphs: [
          "Avant même de vous appeler, un client potentiel visite votre site, regarde votre logo, et se fait une opinion en moins de 7 secondes. Si votre image visuelle est dépassée, il associe automatiquement ça à un travail de moindre qualité — même si c'est faux.",
          "Dans la construction, la confiance est tout. Une image professionnelle et cohérente signale sérieux, stabilité et compétence avant même que vous ayez dit un mot."
        ],
        listItems: [
          { bold: 'Logo générique ou vieillissant :', text: " Donne l'impression d'une entreprise peu établie." },
          { bold: 'Couleurs et polices incohérentes :', text: " Crée de la méfiance sans que le client sache pourquoi." },
          { bold: 'Photos de mauvaise qualité :', text: " Sous-valorise un travail pourtant excellent." }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "On crée une identité visuelle complète qui reflète la vraie qualité de votre travail — logo, couleurs, typographie, et site web cohérents. Résultat : vous justifiez vos prix et vous attirez des clients qui valorisent la qualité."
        }
      },
      {
        title: "Les signes que votre image vous coûte des contrats",
        listItems: [
          { text: "Votre logo date de plus de 5 ans et n'a jamais été revu" },
          { text: "Votre site web n'est pas responsive sur mobile" },
          { text: "Vos photos de réalisations sont floues ou mal éclairées" },
          { text: "Vous avez du mal à justifier vos tarifs face à la concurrence" },
          { text: "Les clients hésitent à vous recommander à leurs proches" }
        ]
      },
      {
        title: "Ce qu'une image modernisée change pour vous",
        listItems: [
          { bold: "Crédibilité immédiate :", text: " Les clients vous font confiance avant même le premier appel" },
          { bold: "Tarification justifiée :", text: " Une image haut de gamme permet de facturer à sa juste valeur" },
          { bold: "Différenciation claire :", text: " Vous sortez du lot face aux concurrents génériques" },
          { bold: "Fierté de partager :", text: " Vous et votre équipe êtes fiers de montrer votre carte d'affaires" }
        ],
        internalLink: {
          text: "Ce que doit vraiment faire un site web d'entrepreneur",
          to: '/blog/conception-site-web-construction',
        },
      }
    ],
    cta: {
      title: "Votre image mérite de refléter votre talent",
      desc: "On redesigne votre identité visuelle pour qu'elle inspire confiance dès le premier regard. Consultation gratuite.",
      btnText: "Moderniser mon image →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'invisible-google',
    tag: 'Problème 03',
    datePublished: '2026-03-10',
    titlePart1: "Mon entreprise de construction ",
    titleHighlight: "n'apparaît pas sur Google",
    metaTitle: "Mon entreprise de construction n'est pas sur Google",
    metaDescription:
      "Les raisons pour lesquelles une entreprise de construction n'apparaît pas dans Google, et par laquelle commencer pour y changer quelque chose.",
    intro: "Vos concurrents apparaissent en premier. Vos clients potentiels ne vous trouvent jamais. Voici comment inverser ça.",
    blocks: [
      {
        title: "Pourquoi Google est votre meilleur vendeur",
        paragraphs: [
          "Quand un propriétaire a besoin d'un entrepreneur, son premier réflexe est de taper 'entrepreneur général près de moi' sur Google. Celui qui apparaît en premier décroche le contrat. C'est aussi simple que ça.",
          "Le SEO local pour la construction n'est pas mystérieux — c'est une combinaison de techniques précises qui font remonter votre entreprise dans les résultats. Mais sans stratégie, vous restez invisible pendant que vos concurrents récoltent tous les appels."
        ],
        listItems: [
          { bold: 'Fiche Google non optimisée :', text: " Votre entreprise n'apparaît pas sur Google Maps." },
          { bold: 'Site sans mots-clés locaux :', text: " Google ne sait pas que vous servez votre région." },
          { bold: 'Aucun avis Google :', text: " Les entreprises avec des avis passent devant vous systématiquement." }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "On optimise votre présence Google de A à Z — fiche Google Business, SEO local ciblé sur vos services et votre région, et stratégie de mots-clés pour les requêtes que vos clients tapent vraiment. Vous remontez, ils vous trouvent, ils appellent."
        }
      },
      {
        title: "Comment savoir si vous êtes invisible en ligne",
        listItems: [
          { text: "Tapez 'entrepreneur général [votre ville]' — apparaissez-vous dans les 3 premiers résultats?" },
          { text: "Votre fiche Google Business est incomplète ou inexistante" },
          { text: "Vous avez moins de 10 avis Google" },
          { text: "Votre site n'a pas été mis à jour depuis plus d'un an" },
          { text: "Vous ne recevez aucun appel provenant de Google" }
        ]
      },
      {
        title: "Ce que le SEO local change concrètement",
        listItems: [
          { bold: "Apparaître dans le top 3 local :", text: " 75% des clics vont aux 3 premiers résultats" },
          { bold: "Leads gratuits et récurrents :", text: " Contrairement aux pubs, le SEO travaille 24/7 sans frais par clic" },
          { bold: "Crédibilité accrue :", text: " Apparaître en premier inspire confiance automatiquement" },
          { bold: "Ciblage précis :", text: " Vous attirez des clients dans votre zone de service exacte" }
        ],
        internalLink: {
          text: "Fiche Google ou site web : par quoi commencer",
          to: '/blog/fiche-google-ou-site-web',
        },
      }
    ],
    cta: {
      title: "Propulsez-vous en tête de Google",
      desc: "On vous place là où vos clients vous cherchent. Audit SEO gratuit pour votre entreprise de construction.",
      btnText: "Apparaître sur Google →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'se-demarquer-concurrence',
    tag: 'Problème 04',
    datePublished: '2026-03-10',
    titlePart1: "Se démarquer de la ",
    titleHighlight: "concurrence en construction",
    metaTitle: "Se démarquer de la concurrence en construction",
    metaDescription:
      "Comment un entrepreneur en construction se distingue autrement que par le prix, quand tous les concurrents disent la même chose.",
    intro: "Quand tout le monde offre les mêmes services au même prix, comment gagner? En étant différent — stratégiquement.",
    blocks: [
      {
        title: "Le piège du prix comme seul argument",
        paragraphs: [
          "Quand votre positionnement n'est pas clair, les clients comparent uniquement les prix. Vous vous retrouvez à baisser vos marges pour décrocher des contrats que vous auriez pu avoir à meilleur tarif avec le bon positionnement.",
          "La différenciation n'est pas une question de prix — c'est une question de perception. Les entreprises qui se démarquent clairement n'ont pas à se battre sur le prix parce que les clients perçoivent une valeur supérieure."
        ],
        listItems: [
          { bold: 'Spécialisation :', text: " Être reconnu pour un type de projet précis vaut plus que d'être générique." },
          { bold: 'Histoire de marque :', text: " Les clients achètent de l'humain — votre histoire compte." },
          { bold: 'Preuves sociales :', text: " Réalisations, témoignages, avant/après — montrer plutôt que dire." }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "On définit votre positionnement unique et on le communique clairement sur tous vos canaux — site web, réseaux sociaux, publicités. Vous cessez d'être un entrepreneur parmi d'autres pour devenir LA référence dans votre spécialité."
        }
      },
      {
        title: "Êtes-vous en train de vous fondre dans la masse?",
        listItems: [
          { text: "Votre slogan pourrait appartenir à n'importe quelle autre entreprise" },
          { text: "Vous répondez à tous les types de projets sans spécialité claire" },
          { text: "Vos clients ne savent pas vraiment ce qui vous distingue" },
          { text: "Vous perdez des soumissions face à des concurrents moins expérimentés" },
          { text: "Vous n'avez pas de section 'réalisations' convaincante sur votre site" }
        ]
      },
      {
        title: "Ce qu'un positionnement clair vous apporte",
        listItems: [
          { bold: "Attirer les bons clients :", text: " Ceux qui cherchent exactement ce que vous faites le mieux" },
          { bold: "Justifier vos prix :", text: " La spécialisation commande des tarifs plus élevés" },
          { bold: "Notoriété locale :", text: " Devenir la référence dans votre niche géographique" },
          { bold: "Moins de compétition directe :", text: " Plus votre niche est précise, moins vous avez de rivaux directs" }
        ],
        internalLink: {
          text: "Refaire son image de marque en construction",
          to: '/blog/image-marque-datee',
        },
      }
    ],
    cta: {
      title: "Devenez LA référence dans votre domaine",
      desc: "On vous aide à définir et communiquer ce qui vous rend unique. Votre positionnement, votre force.",
      btnText: "Me démarquer maintenant →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'reseaux-sociaux',
    tag: 'Problème 05',
    datePublished: '2026-03-10',
    titlePart1: "Les ",
    titleHighlight: "réseaux sociaux",
    titlePart3: " pour un entrepreneur en construction",
    metaTitle: "Réseaux sociaux pour entrepreneur en construction",
    metaDescription:
      "Quels réseaux sociaux valent le temps d'un entrepreneur en construction, quoi y publier, et lesquels ne servent à rien dans ce métier.",
    intro: "Vos chantiers sont impressionnants. Mais si personne ne les voit en ligne, vous passez à côté d'une vitrine gratuite et puissante.",
    blocks: [
      {
        title: "Pourquoi les réseaux sociaux sont essentiels en construction",
        paragraphs: [
          "Facebook et Instagram ne sont pas juste pour les restaurants et les boutiques. Dans la construction, les transformations visuelles — avant/après, avancement de chantier, finitions — génèrent un engagement énorme et créent une preuve concrète de votre expertise.",
          "Un propriétaire qui voit vos réalisations défiler dans son fil d'actualité pense à vous en premier quand il a un projet. C'est de la notoriété gratuite que vous laissez sur la table chaque jour sans présence active."
        ],
        listItems: [
          { bold: 'Avant/après :', text: " Le contenu qui performe le mieux dans la construction — fort impact visuel." },
          { bold: 'Avancement de chantier :', text: " Crée de l'anticipation et montre votre processus sérieux." },
          { bold: 'Équipe en action :', text: " Humanise votre entreprise et bâtit la confiance." }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "On crée et gère votre présence sur Facebook et Instagram — contenu régulier, photos professionnelles de vos réalisations, stories d'avancement. Votre communauté grossit, votre notoriété augmente, et les demandes entrent."
        }
      },
      {
        title: "Les signes que vous manquez des opportunités",
        listItems: [
          { text: "Votre dernière publication remonte à plus de 3 mois" },
          { text: "Vous n'avez jamais reçu un message direct d'un client potentiel via Instagram" },
          { text: "Vous n'avez pas de photos professionnelles de vos réalisations" },
          { text: "Votre page Facebook a moins de 200 abonnés" },
          { text: "Vous ne faites jamais de contenu avant/après" }
        ]
      },
      {
        title: "Ce qu'une présence active sur les réseaux vous apporte",
        listItems: [
          { bold: "Notoriété locale :", text: " Vous devenez reconnaissable dans votre communauté" },
          { bold: "Preuve sociale en temps réel :", text: " Chaque post est une démonstration de votre savoir-faire" },
          { bold: "Leads entrants organiques :", text: " Des clients qui viennent à vous via vos publications" },
          { bold: "Référencement boosté :", text: " Une présence sociale active aide votre SEO Google" }
        ],
        internalLink: {
          text: "Les avis Google, l'autre chose que vos clients regardent",
          to: '/blog/reputation-en-ligne',
        },
      }
    ],
    cta: {
      title: "Montrez votre travail au monde",
      desc: "On gère vos réseaux sociaux pour que vos réalisations travaillent pour vous, même le soir et les fins de semaine.",
      btnText: "Activer mes réseaux sociaux →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'reputation-en-ligne',
    tag: 'Problème 06',
    datePublished: '2026-03-10',
    titlePart1: "Les ",
    titleHighlight: "avis Google",
    titlePart3: " pour un entrepreneur en construction",
    metaTitle: "Avis Google pour entrepreneur en construction",
    metaDescription:
      "Comment demander des avis Google sans quêter, quoi faire d'un mauvais avis, et pourquoi ça pèse autant dans la recherche locale.",
    intro: "Vos clients sont satisfaits mais silencieux en ligne. Pendant ce temps, un avis négatif peut faire fuir 10 clients potentiels.",
    blocks: [
      {
        title: "Pourquoi les avis Google sont votre meilleur outil de vente",
        paragraphs: [
          "Plus de 90% des consommateurs lisent les avis en ligne avant de choisir un entrepreneur. Un profil avec 50 avis 5 étoiles écrase systématiquement un concurrent sans avis, même si ce concurrent est meilleur sur le terrain.",
          "Le problème c'est que les clients satisfaits ne pensent pas spontanément à laisser un avis. Ceux qui ont eu un problème, eux, n'oublient pas. Sans stratégie proactive, votre réputation en ligne ne reflète pas la réalité de votre travail."
        ],
        listItems: [
          { bold: 'Collecte automatisée :', text: " Un système simple qui rappelle aux clients satisfaits de laisser un avis." },
          { bold: 'Gestion des avis négatifs :', text: " Répondre correctement transforme un problème en preuve de professionnalisme." },
          { bold: 'Réputation sur plusieurs plateformes :', text: " Google, Facebook, et autres annuaires locaux." }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "On met en place un système de collecte d'avis automatisé et on gère vos réponses aux commentaires. Votre réputation en ligne devient un actif qui travaille pour vous, générant confiance et nouveaux contrats en continu."
        }
      },
      {
        title: "Évaluez votre réputation en ligne maintenant",
        listItems: [
          { text: "Vous avez moins de 20 avis Google" },
          { text: "Votre note moyenne est en dessous de 4.5 étoiles" },
          { text: "Vous ne répondez jamais aux avis — bons ou mauvais" },
          { text: "Vous n'avez aucun processus pour demander des avis après un projet" },
          { text: "Vos concurrents ont plus d'avis que vous malgré moins d'années d'expérience" }
        ]
      },
      {
        title: "Ce qu'une bonne réputation en ligne génère",
        listItems: [
          { bold: "Confiance instantanée :", text: " 50+ avis 5 étoiles et les clients appellent sans hésiter" },
          { bold: "Meilleur classement Google :", text: " Les avis influencent directement votre position locale" },
          { bold: "Bouche-à-oreille numérique :", text: " Chaque avis est une recommandation publique permanente" },
          { bold: "Avantage concurrentiel durable :", text: " Difficile à rattraper pour vos concurrents une fois établi" }
        ],
        internalLink: {
          text: "Pourquoi votre entreprise n'apparaît pas sur Google",
          to: '/blog/invisible-google',
        },
      }
    ],
    cta: {
      title: "Bâtissez une réputation qui vend pour vous",
      desc: "On met en place votre stratégie de réputation en ligne. Vos clients satisfaits deviennent votre meilleure publicité.",
      btnText: "Gérer ma réputation →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'site-mobile',
    tag: 'Problème 07',
    datePublished: '2026-03-10',
    titlePart1: "Un ",
    titleHighlight: "site web mobile",
    titlePart3: " pour un entrepreneur en construction",
    metaTitle: "Site web mobile pour entrepreneur en construction",
    metaDescription:
      "La majorité des clients cherchent un entrepreneur sur leur téléphone. Ce qu'un site doit faire sur mobile pour ne pas les perdre.",
    intro: "70% de vos clients potentiels cherchent sur leur téléphone. Si votre site ne fonctionne pas sur mobile, vous perdez ces clients avant même qu'ils vous appellent.",
    blocks: [
      {
        title: "Le mobile d'abord — la réalité de 2025",
        paragraphs: [
          "Aujourd'hui, la majorité des recherches 'entrepreneur près de moi' se font depuis un téléphone intelligent. Si votre site est lent, difficile à naviguer, ou impossible à lire sans zoomer, le visiteur quitte en moins de 3 secondes pour aller chez votre concurrent.",
          "Google pénalise aussi les sites non-mobiles dans ses résultats de recherche. Un site inadapté vous fait donc perdre sur deux fronts : vous perdez les visiteurs ET vous descendez dans Google."
        ],
        listItems: [
          { bold: 'Vitesse de chargement :', text: " Chaque seconde de délai coûte 20% de conversions supplémentaires." },
          { bold: 'Design responsif :', text: " Le site doit s'adapter parfaitement à toutes les tailles d'écran." },
          { bold: 'Bouton d\'appel direct :', text: " Sur mobile, le client doit pouvoir vous appeler en un clic." }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "On conçoit ou refontes votre site web pour qu'il soit ultra-rapide, parfaitement lisible sur mobile, et optimisé pour convertir les visiteurs en appels. Un bouton d'appel bien placé sur mobile peut doubler vos demandes de soumissions."
        }
      },
      {
        title: "Testez votre site mobile maintenant",
        listItems: [
          { text: "Ouvrez votre site sur votre téléphone — est-ce facile à lire sans zoomer?" },
          { text: "Votre numéro de téléphone est-il cliquable directement?" },
          { text: "Le site se charge-t-il en moins de 3 secondes sur mobile?" },
          { text: "Les boutons sont-ils assez grands pour être cliqués facilement?" },
          { text: "Google PageSpeed indique-t-il un score en dessous de 70?" }
        ]
      },
      {
        title: "Ce qu'un site mobile-first change pour vous",
        listItems: [
          { bold: "Zéro client perdu à cause du site :", text: " Chaque visiteur reste et trouve ce qu'il cherche" },
          { bold: "Plus de demandes de soumissions :", text: " Un parcours fluide = plus de conversions" },
          { bold: "Meilleur classement Google :", text: " Google favorise les sites rapides et mobiles" },
          { bold: "Image professionnelle :", text: " Un site moderne inspire confiance instantanément" }
        ],
        internalLink: {
          text: "Ce que doit vraiment faire un site web d'entrepreneur",
          to: '/blog/conception-site-web-construction',
        },
      }
    ],
    cta: {
      title: "Un site qui performe sur tous les écrans",
      desc: "On refait votre site web pour qu'il soit rapide, moderne, et optimisé mobile. Vos clients vous trouvent et vous appellent.",
      btnText: "Refaire mon site web →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'google-ads-construction',
    tag: 'Stratégie Avancée',
    datePublished: '2026-03-26',
    dateModified: '2026-12-27',
    titlePart1: 'Google Ads pour entrepreneurs en construction : ',
    titleHighlight: 'ça vaut-il vraiment la peine',
    titlePart3: '?',
    metaTitle: 'Google Ads en construction : est-ce rentable ?',
    metaDescription: "Google Ads vaut-il la peine pour un entrepreneur en construction ? Le calcul à faire avec vos chiffres, et les erreurs qui brûlent le budget.",
    intro: "Vous avez entendu parler de Google Ads mais vous ne savez pas si c'est fait pour votre business de construction ? Voici le calcul à faire avant de dépenser un dollar.",
    blocks: [
      {
        title: "Pourquoi Google Ads est l'outil le plus puissant en construction",
        paragraphs: [
          "Contrairement aux réseaux sociaux où vous interrompez des gens qui ne cherchent pas votre service, Google Ads vous place devant des personnes qui cherchent EXACTEMENT ce que vous faites — en ce moment précis. Quelqu'un tape 'entrepreneur général Saint-Eustache' ? Votre publicité peut apparaître au-dessus des résultats normaux.",
          "En construction, un seul contrat vaut souvent des milliers de dollars. C'est ce qui rend la publicité au clic possible : la valeur d'un client peut absorber ce qu'il a coûté à trouver. Encore faut-il faire le calcul avec vos propres chiffres."
        ],
        listItems: [
          { bold: 'Intention d\'achat maximale :', text: " Les gens cherchent activement un entrepreneur — ils sont prêts à signer." },
          { bold: 'Géociblage précis :', text: " Vous payez uniquement quand quelqu'un dans votre zone cherche vos services." },
          { bold: 'Résultats immédiats :', text: " Contrairement au SEO qui prend des mois, vos annonces peuvent s'afficher dès que la campagne est approuvée." }
        ],
        solutionBox: {
          label: 'Comment Propulsite gère vos Google Ads',
          text: "On crée et optimise vos campagnes Google Ads de A à Z — choix des mots-clés, rédaction des annonces, pages de destination optimisées et suivi des conversions. Chaque dollar investi est tracké pour maximiser votre retour."
        },
        internalLink: {
          text: 'Notre service de publicité Google pour la construction au Québec',
          to: '/services/google-ads',
        },
      },
      {
        title: "Les erreurs qui font brûler votre budget publicitaire",
        paragraphs: [
          "La plupart des entrepreneurs qui ont 'essayé Google Ads et trouvé que ça ne marche pas' ont commis des erreurs évitables. Sans les bonnes configurations, vous payez des clics inutiles qui ne convertissent jamais."
        ],
        listItems: [
          { bold: 'Mots-clés trop génériques :', text: " 'construction' attire des gens qui cherchent n'importe quoi — et vous coûte une fortune." },
          { bold: 'Pas de mots-clés négatifs :', text: " Sans liste d'exclusions, vous payez pour des clics hors-cible (emploi, DIY, etc.)." },
          { bold: 'Page de destination inefficace :', text: " Envoyer les visiteurs sur votre page d'accueil oblige les gens à chercher. Beaucoup repartent." },
          { bold: 'Pas de suivi des appels :', text: " Sans tracking, impossible de savoir quelles annonces génèrent de vrais contrats." }
        ]
      },
      {
        title: "Le calcul à faire avant de dépenser un dollar",
        paragraphs: [
          "Prenez trois nombres : la valeur moyenne d'un de vos contrats, votre marge sur ce contrat, et la part des soumissions que vous décrochez.",
          "Un exemple, à refaire avec vos chiffres. Un contrat de 15 000 $ avec une marge de 25 % laisse 3 750 $. Si vous décrochez une soumission sur quatre, il faut quatre demandes pour un contrat. À 8 $ le clic et 30 clics par demande, une demande coûte 240 $, et un contrat 960 $ de publicité.",
          "Personne ne peut vous promettre ces chiffres d'avance. On commence avec un budget de test, on compte les demandes, puis on garde ou on arrête."
        ],
        solutionBox: {
          label: 'Conseil de pro',
          text: "Combinez Google Ads (résultats immédiats) et SEO local (résultats durables) pour une stratégie complète. La publicité amène des demandes pendant que votre site monte tranquillement dans Google."
        }
      },
      {
        title: "Google Ads vs autres canaux : le comparatif honnête",
        listItems: [
          { bold: 'Google Ads :', text: " Résultats immédiats, coût par clic, intention d'achat maximale. Idéal pour générer des leads rapidement." },
          { bold: 'SEO local :', text: " Gratuit à long terme, prend 3 à 6 mois à bâtir, durable et cumulatif." },
          { bold: 'Facebook/Instagram Ads :', text: " Bonne notoriété, intention d'achat plus faible, idéal pour le branding et le remarketing." },
          { bold: 'Bouche-à-oreille :', text: " Gratuit mais imprévisible — ne peut pas être votre seule source de leads." }
        ],
        internalLink: {
          text: "Local Services Ads : payer à l'appel plutôt qu'au clic",
          to: '/blog/local-services-ads-construction',
        },
      }
    ],
    cta: {
      title: "On fait le calcul avec vos chiffres ?",
      desc: "On regarde votre métier, votre territoire et vos marges. Si Google Ads n'est pas rentable pour vous, on vous le dit.",
      btnText: "Lancer mes Google Ads →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'geo-chatgpt-construction',
    tag: 'Nouveauté 2026',
    datePublished: '2026-06-25',
    titlePart1: 'Le ',
    titleHighlight: 'GEO',
    titlePart3: " : comment l'IA peut recommander votre entreprise de construction",
    metaTitle: "GEO : faire recommander son entreprise par l'IA",
    metaDescription:
      "Comment faire citer votre entreprise de construction par ChatGPT, Perplexity et l'IA de Google — et prendre l'avance sur vos concurrents.",
    intro: "Le GEO (Generative Engine Optimization) consiste à optimiser votre présence en ligne pour que les intelligences artificielles — ChatGPT, l'IA de Google (AI Overviews), Perplexity, Gemini — citent et recommandent votre entreprise quand un client leur pose une question. Voici pourquoi c'est en train de changer la game pour les entrepreneurs en construction au Québec — et comment en profiter avant vos concurrents.",
    blocks: [
      {
        title: 'Le GEO en clair (et pourquoi ce n\'est pas juste un buzzword)',
        paragraphs: [
          "De plus en plus de propriétaires ne tapent plus seulement « entrepreneur rénovation Laval » dans Google. Ils ouvrent ChatGPT ou l'IA de Google et demandent, en pleine phrase : « Quel entrepreneur fiable pour refaire ma toiture dans la région de Saint-Eustache ? » Et l'IA leur répond avec quelques noms, directement.",
          "Le GEO, c'est tout ce qu'on met en place pour que CE soit votre nom qui sorte de la bouche de l'IA. Là où le SEO vise à apparaître dans la liste des liens bleus, le GEO vise à être la réponse — la recommandation citée par l'intelligence artificielle."
        ],
        solutionBox: {
          label: 'À retenir',
          text: "Le SEO vous fait apparaître dans les résultats de recherche. Le GEO vous fait recommander directement par l'IA. Les deux se bâtissent ensemble, et celui qui s'y met en premier prend une longueur d'avance difficile à rattraper."
        }
      },
      {
        title: 'Pourquoi ça explose maintenant',
        paragraphs: [
          "Google a déployé ses « AI Overviews » (les réponses générées par IA tout en haut des résultats) à grande échelle, et des centaines de millions de personnes utilisent ChatGPT chaque semaine. Une part grandissante des recherches passe désormais par une réponse générée par une IA, AVANT même que la personne clique sur un site.",
          "Concrètement : si l'IA résume « les meilleurs entrepreneurs de votre région » sans jamais vous nommer, vous perdez le client avant même qu'il visite un seul site web. L'enjeu n'est plus seulement d'être bien classé — c'est d'être cité."
        ]
      },
      {
        title: 'SEO et GEO : la différence en une image',
        listItems: [
          { bold: 'SEO :', text: " votre site grimpe dans la liste des résultats Google. Le client doit cliquer, comparer, choisir." },
          { bold: 'GEO :', text: " l'IA lit le web, fait le tri, et nomme directement quelques entreprises. Le client reçoit une recommandation, pas une liste." },
          { bold: 'Le point commun :', text: " les deux récompensent un site clair, crédible, bien structuré et reconnu. C'est pour ça qu'on les bâtit ensemble." }
        ]
      },
      {
        title: 'Comment faire pour que l\'IA vous recommande',
        paragraphs: [
          "Bonne nouvelle : se faire citer par l'IA repose sur des fondations concrètes et atteignables, surtout dans un marché local comme la construction au Québec."
        ],
        listItems: [
          { bold: 'Répondre clairement aux vraies questions :', text: " des pages et un blogue qui répondent directement aux questions que vos clients posent (« combien coûte une rénovation de salle de bain ? », « comment choisir un couvreur ? »)." },
          { bold: 'Des informations structurées et cohérentes :', text: " nom, services, territoire, coordonnées identiques partout (site, fiche Google, annuaires). L'IA fait confiance à ce qui est cohérent." },
          { bold: 'Une vraie preuve de crédibilité :', text: " avis clients, réalisations, années d'expérience — les signaux que l'IA utilise pour décider qui recommander." },
          { bold: 'Laisser les robots IA lire votre site :', text: " une configuration technique qui autorise les moteurs d'IA à explorer et comprendre votre contenu." }
        ],
        solutionBox: {
          label: 'Comment Propulsite règle ce problème',
          text: "Avec notre service Domination Google, on bâtit votre SEO ET votre GEO en même temps : contenu qui répond aux vraies questions, données structurées, fiche Google optimisée, avis clients et configuration technique pour les moteurs d'IA. Objectif : être le nom que Google classe en premier ET celui que l'IA recommande."
        },
        internalLink: {
          text: "Être visible sur Google avant de l'être dans l'IA",
          to: '/blog/invisible-google',
        },
      }
    ],
    cta: {
      title: "Soyez le nom que l'IA recommande",
      desc: "Pendant que vos concurrents ignorent encore le GEO, prenez l'avance. On vous rend visible sur Google et dans les réponses des intelligences artificielles. Consultation gratuite, sans engagement.",
      btnText: "Parler de ma visibilité IA →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'local-services-ads-construction',
    tag: 'Google Garantie',
    datePublished: '2026-06-26',
    titlePart1: '',
    titleHighlight: 'Local Services Ads',
    titlePart3: " : payez quand un client appelle, pas au clic",
    metaTitle: "Local Services Ads : payer à l'appel, pas au clic",
    metaDescription:
      "Les Local Services Ads placent votre entreprise au-dessus des annonces Google, et vous ne payez que si un vrai client vous contacte. Comment ça marche.",
    intro: "Les Local Services Ads (le badge « Garanti par Google ») placent votre entreprise tout en haut de Google, au-dessus des publicités classiques — et vous ne payez que lorsqu'un vrai client vous contacte, jamais au simple clic. Voici comment ça fonctionne pour un entrepreneur en construction au Québec, et pourquoi c'est souvent le levier le plus rentable pour démarrer.",
    blocks: [
      {
        title: "C'est quoi, au juste, les Local Services Ads ?",
        paragraphs: [
          "Les Local Services Ads (LSA) sont un format publicitaire spécial de Google, conçu pour les entreprises de services locales comme la construction et la rénovation. Elles s'affichent tout en haut des résultats — au-dessus même des annonces Google Ads habituelles — avec votre nom, votre note d'avis et le fameux badge vert « Garanti par Google ».",
          "La grande différence : au lieu de payer chaque fois que quelqu'un clique, vous payez seulement quand un client vous contacte réellement (appel ou message). Pas de clic curieux facturé pour rien."
        ],
        solutionBox: {
          label: 'Comment Propulsite gère vos Local Services Ads',
          text: "On vérifie d'abord votre éligibilité, on complète la vérification Google (licences, assurances), on configure votre profil et vos zones de service, puis on gère vos campagnes pour maximiser les appels qualifiés — et on conteste les leads non valides pour ne pas payer pour rien."
        }
      },
      {
        title: 'Payer au lead, pas au clic : la grande différence',
        paragraphs: [
          "C'est ce qui rend les Local Services Ads si rentables pour un entrepreneur : votre budget ne sert qu'à générer de vraies demandes."
        ],
        listItems: [
          { bold: 'Google Ads (au clic) :', text: " vous payez chaque clic, même si la personne ne vous appelle jamais." },
          { bold: 'Local Services Ads (au lead) :', text: " vous payez seulement quand un client vous contacte pour un vrai projet." },
          { bold: 'Position :', text: " les LSA s'affichent tout en haut, avant les autres publicités et les résultats naturels." },
          { bold: 'Risque :', text: " faible — vous ne dépensez pas pour de la simple curiosité." }
        ]
      },
      {
        title: 'Le badge « Garanti par Google » : pourquoi il change tout',
        paragraphs: [
          "Pour être accepté, vous passez une vérification de Google : licences, assurances et antécédents. Une fois validé, vous obtenez le badge vert « Garanti par Google » à côté de votre nom.",
          "Pour un propriétaire qui hésite entre plusieurs entrepreneurs, ce badge est un signal de confiance immédiat — c'est Google lui-même qui vous présente comme une entreprise vérifiée. Dans la construction, où la confiance fait ou défait un contrat, c'est un avantage énorme."
        ]
      },
      {
        title: 'Êtes-vous éligible au Québec ?',
        paragraphs: [
          "Google a ouvert les Local Services Ads à plusieurs métiers de la construction et de la rénovation au Canada. L'éligibilité exacte dépend de votre type de travaux et de votre région."
        ],
        listItems: [
          { bold: 'Métiers souvent admissibles :', text: " entrepreneur général, toiture, rénovation, plomberie, électricité, excavation, et plusieurs autres." },
          { bold: 'Documents à prévoir :', text: " licence (RBQ le cas échéant), preuve d'assurance et vérification d'antécédents." },
          { bold: 'On valide avant de lancer :', text: " on confirme votre éligibilité dès le départ pour ne pas vous faire perdre de temps." }
        ],
        solutionBox: {
          label: 'Le bon point de départ',
          text: "Comme vous payez au lead, les Local Services Ads sont un excellent moyen de tester Google à faible risque — souvent pendant que votre référencement (SEO) et votre GEO se construisent en arrière-plan. C'est la combinaison qu'on bâtit avec le service Domination Google."
        },
        internalLink: {
          text: "Google Ads en construction : est-ce rentable ?",
          to: '/blog/google-ads-construction',
        },
      }
    ],
    cta: {
      title: "Apparaissez en haut, payez au résultat",
      desc: "On vérifie votre éligibilité aux Local Services Ads et on configure tout pour vous. Vous payez seulement quand un vrai client vous contacte. Consultation gratuite, sans engagement.",
      btnText: "Vérifier mon éligibilité →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'conception-site-web-construction',
    tag: 'Site web',
    datePublished: '2026-08-07',
    dateModified: '2026-12-27',
    // Search Console, 28 jours au 25 déc. 2026 : cet article est 14e sur
    // « conception site web construction » ; la page de service est 49e. Le
    // mot « conception » manquait à son titre. C'est donc lui qu'on pousse.
    titlePart1: 'Conception de ',
    titleHighlight: 'site web pour entreprise de construction',
    titlePart3: " : le guide",
    metaTitle: 'Conception de site web construction : le guide',
    metaDescription:
      "Conception de site internet pour une entreprise de construction : les pages à prévoir selon votre métier, les étapes et les erreurs à éviter.",
    intro: "Un site web de construction n’est pas une carte d’affaires en ligne. C’est l’outil qui transforme une recherche Google en appel téléphonique. Voici ce qu’il doit absolument contenir pour décrocher des contrats au Québec — et les erreurs qui font fuir les clients avant même qu’ils vous appellent.",
    blocks: [
      {
        title: "Votre site a un seul travail : faire sonner le téléphone",
        paragraphs: [
          "Beaucoup d’entrepreneurs en construction pensent leur site comme une vitrine : le logo, quelques photos, une page « à propos ». Mais un propriétaire qui cherche un entrepreneur ne visite pas votre site pour vous admirer. Il veut répondre à trois questions en moins d’une minute : est-ce que vous faites ce dont j’ai besoin, est-ce que vous travaillez dans ma région, et est-ce que je peux vous faire confiance ?",
          "Si votre site répond clairement à ces trois questions dès la première section, il travaille pour vous. Sinon, le visiteur retourne sur Google et appelle votre concurrent."
        ]
      },
      {
        title: "Ce qu’un client cherche en premier",
        listItems: [
          { bold: 'Votre téléphone, cliquable et visible :', text: " affiché en haut de chaque page. Sur un cellulaire, un numéro qu’on ne peut pas toucher pour appeler, c’est un contrat perdu." },
          { bold: 'Vos vraies photos de chantier :', text: " des projets que vous avez réellement livrés, avec des avant/après quand c’est possible. Les photos de banque d’images se reconnaissent, et elles font douter." },
          { bold: 'Vos zones de service, nommées :', text: " écrivez les villes que vous desservez. « Rive-Nord » est trop vague — « Saint-Eustache, Blainville, Deux-Montagnes » correspond à ce que les gens tapent dans Google." },
          { bold: 'Vos preuves de légitimité :', text: " licence RBQ le cas échéant, numéro d’entreprise, preuve d’assurance. Dans la construction, la confiance se gagne avant le premier appel." },
          { bold: 'Vos avis clients :', text: " visibles directement sur le site, pas seulement sur votre fiche Google. C’est souvent le dernier élément qui fait pencher la décision." }
        ],
        solutionBox: {
          label: 'Le test des cinq secondes',
          text: "Ouvrez votre site sur votre cellulaire et demandez-vous : en cinq secondes, est-ce qu’on voit ce que vous faites, où vous le faites, et comment vous joindre ? Si la réponse est non, c’est exactement là qu’il faut commencer."
        }
      },
      {
        title: "Les pages à prévoir, selon votre métier",
        paragraphs: [
          "Un client ne cherche pas « entreprise de construction ». Il cherche « réparer une toiture qui coule » ou « refaire une salle de bain ». Il faut donc une page par travail que vous voulez vendre, pas une seule liste de services."
        ],
        listItems: [
          { bold: 'Couvreur :', text: " réfection de toiture, réparation d’urgence, toit plat, déneigement de toiture." },
          { bold: 'Plombier :', text: " urgence, chauffe-eau, salle de bain, drain et égout." },
          { bold: 'Électricien :', text: " panneau électrique, borne de recharge, rénovation, urgence." },
          { bold: 'Paysagiste :', text: " pavé uni, muret, terrassement, entretien." },
          { bold: 'Rénovateur ou entrepreneur général :', text: " cuisine, salle de bain, sous-sol, agrandissement." }
        ],
        solutionBox: {
          label: 'Par où commencer',
          text: "Commencez par les deux ou trois travaux qui vous rapportent le plus. Mettez sur chaque page ce que vous faites, les villes où vous allez, trois à cinq photos de vos chantiers et votre numéro. Vous ajouterez les autres pages plus tard."
        }
      },
      {
        title: "La création du site, étape par étape",
        listItems: [
          { bold: '1. Choisir les travaux à vendre.', text: " C’est ce qui décide des pages du site." },
          { bold: '2. Ramasser vos photos.', text: " Celles de votre téléphone font l’affaire si elles sont nettes et prises de jour." },
          { bold: '3. Écrire les textes.', text: " Avec vos mots de chantier, pas du langage d’agence." },
          { bold: '4. Monter les pages pour le cellulaire d’abord.', text: " L’ordinateur vient ensuite, pas l’inverse." },
          { bold: '5. Mettre en ligne et avertir Google.', text: " On envoie la liste des pages à Google et on relie le site à votre fiche Google." }
        ],
        paragraphs: [
          "Comptez de 2 à 4 semaines pour un site vitrine. Ce qui retarde le plus souvent, ce sont les photos : ramassez-les avant de commencer."
        ],
        internalLink: {
          text: "Voir notre service de conception de site web pour la construction",
          to: '/services/conception-site-web',
        },
      },
      {
        title: "Le mobile n’est pas une option",
        paragraphs: [
          "Un propriétaire qui découvre une infiltration d’eau ne s’assoit pas devant un ordinateur. Il sort son téléphone. La grande majorité des recherches pour trouver un entrepreneur se font sur mobile — souvent debout dans le sous-sol, au moment où le problème vient d’apparaître.",
          "Un site qui charge lentement, dont le texte est trop petit ou dont le formulaire est impossible à remplir au pouce, perd ces clients-là. Même s’il est magnifique sur un écran d’ordinateur."
        ]
      },
      {
        title: "Ce que Google — et maintenant l’IA — doivent pouvoir lire",
        paragraphs: [
          "Votre site ne sert pas seulement aux visiteurs humains. Google le lit pour décider où vous classer, et les moteurs de réponse comme ChatGPT ou l’IA de Google le lisent pour décider s’ils vous recommandent à quelqu’un.",
          "Concrètement : des pages distinctes pour chacun de vos principaux services, du vrai texte plutôt que des images de texte, des coordonnées identiques partout, et des données structurées qui expliquent aux robots ce que vous faites et où vous le faites."
        ],
        solutionBox: {
          label: 'Le nouveau réflexe : le GEO',
          text: "De plus en plus de propriétaires demandent directement à une intelligence artificielle quel entrepreneur engager, et reçoivent deux ou trois noms sans jamais ouvrir Google. Apparaître dans ces réponses demande une préparation différente du référencement classique — c’est ce qu’on appelle le GEO. Un site pensé uniquement pour le Google de 2020 n’est plus suffisant."
        }
      },
      {
        title: "Les erreurs qui coûtent des contrats",
        listItems: [
          { bold: 'Un formulaire trop long :', text: " le nom, le téléphone et une courte description du projet suffisent. Chaque champ supplémentaire fait abandonner des gens." },
          { bold: 'Aucun repère de prix :', text: " vous n’êtes pas obligé d’afficher des tarifs, mais donner un ordre de grandeur ou expliquer votre processus rassure et filtre les mauvais appels." },
          { bold: 'Un site jamais mis à jour :', text: " une dernière réalisation qui date de trois ans donne l’impression d’une entreprise inactive." },
          { bold: 'Une incohérence avec votre fiche Google :', text: " votre site et votre fiche Google Business doivent afficher le même nom, la même adresse et le même téléphone. Une différence affaiblit les deux." }
        ],
        internalLink: {
          text: "Combien coûte un site web pour un entrepreneur",
          to: '/blog/prix-site-web-entrepreneur-construction',
        },
      }
    ],
    cta: {
      title: "Un site qui travaille pour vous, pas juste une vitrine",
      desc: "On conçoit des sites web pour les entrepreneurs en construction du Québec : pensés pour le mobile, optimisés pour Google et pour les moteurs de réponse IA. Soumission gratuite, sans engagement.",
      btnText: "Obtenir ma soumission →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'fiche-google-ou-site-web',
    tag: 'Petit budget',
    datePublished: '2026-08-17',
    titlePart1: 'Fiche Google ou ',
    titleHighlight: 'site web',
    titlePart3: " : par quoi commencer quand le budget est serré ?",
    intro: "C'est la question qu'on nous pose le plus souvent. Voici une réponse honnête, avec les cas où elle ne s'applique pas.",
    metaTitle: 'Fiche Google ou site web : par quoi commencer ?',
    metaDescription: "Petit budget ? Voici par quoi commencer entre la fiche Google et le site web, pourquoi, et les cas où c'est l'inverse. Pour entrepreneurs en construction du Québec.",
    blocks: [
      {
        title: 'La réponse courte : la fiche Google, presque toujours',
        paragraphs: [
          "Quand un entrepreneur nous dit qu'il a 500 $ et pas 5 000 $, on ne lui vend pas un site web. On lui dit de commencer par sa fiche Google Business, parce que c'est gratuit et que c'est ce que les gens voient en premier.",
          "Quelqu'un qui cherche « couvreur Saint-Eustache » sur son téléphone voit d'abord une carte avec trois entreprises. Pas des sites web : des fiches. Si vous n'êtes pas dans ces trois-là, votre site peut être magnifique, personne ne s'y rendra."
        ],
        listItems: [
          { bold: 'Elle est gratuite :', text: " zéro dollar, seulement du temps. C'est le seul actif marketing dont on peut dire ça." },
          { bold: 'Elle pèse lourd :', text: " les analyses du secteur situent les signaux de fiche autour du tiers du classement local. Rien d'autre n'a ce poids pour ce prix." },
          { bold: 'Elle donne des appels directs :', text: " le bouton « Appeler » est sur la fiche. Le client n'a même pas besoin d'ouvrir un site." }
        ],
        solutionBox: {
          label: 'Le minimum qui change tout',
          text: "Des catégories exactes, la liste complète des services, les vraies heures, et surtout des photos récentes de vos chantiers. Une fiche sans photo se fait dépasser par une fiche qui en a vingt, même si l'entreprise est moins bonne. C'est injuste, mais c'est comme ça que ça marche."
        }
      },
      {
        title: 'Les trois cas où le site passe en premier',
        paragraphs: [
          "On serait malhonnête de dire que la fiche gagne toujours. Il y a des situations claires où c'est l'inverse."
        ],
        listItems: [
          { bold: 'Vous vendez à des entreprises, pas à des particuliers :', text: " un donneur d'ouvrage ou un gestionnaire d'immeubles ne vous cherche pas dans Maps. Il regarde votre site, vos réalisations et votre licence RBQ avant de vous appeler." },
          { bold: 'Vous travaillez sur un large territoire :', text: " la fiche Google vous ancre à une adresse. Si vous couvrez trois régions, un site avec une page par secteur vous rejoint là où la fiche ne va pas." },
          { bold: 'Votre métier est très spécialisé :', text: " pour du béton architectural ou de la restauration patrimoniale, les gens veulent voir vos réalisations en détail. Une fiche ne montre pas ça." }
        ]
      },
      {
        title: 'Ce qui arrive quand les deux se parlent',
        paragraphs: [
          "Le vrai gain n'est ni dans l'un ni dans l'autre : il est dans la cohérence entre les deux. Google compare ce que dit votre fiche et ce que dit votre site. Quand les deux racontent la même chose, il vous fait confiance. Quand ils se contredisent, il vous fait descendre.",
          "Le piège le plus fréquent, c'est le numéro de téléphone. Un vieux cellulaire sur la fiche, le nouveau sur le site, et Google ne sait plus lequel est le bon. Même chose pour le nom d'entreprise : « Constructions Tremblay » sur l'un et « Constructions Tremblay inc. » sur l'autre, c'est déjà une incohérence."
        ],
        listItems: [
          { bold: 'Même nom, même adresse, même téléphone', text: " partout — sur la fiche, sur le site, dans les annuaires." },
          { bold: 'Les mêmes services nommés pareil :', text: " si la fiche dit « toiture », le site ne devrait pas dire seulement « couverture »." },
          { bold: 'Un lien de la fiche vers le site', text: " et des coordonnées visibles sur chaque page du site." }
        ],
        solutionBox: {
          label: 'Et si vous partez de zéro ?',
          text: "Faites la fiche en premier, ce mois-ci. Gardez le budget du site pour quand elle vous amène déjà des appels — vous saurez alors exactement quelles pages construire, parce que vous connaîtrez les vraies questions de vos clients."
        }
      },
      {
        title: "L'ordre qu'on recommande, dans le vrai monde",
        listItems: [
          { text: "Réclamer et compléter la fiche Google Business — gratuit, une soirée de travail" },
          { text: "Ajouter des photos de chantier et en remettre chaque mois" },
          { text: "Demander des avis à vos trois derniers clients satisfaits" },
          { text: "Construire un site simple mais solide, pensé pour le mobile" },
          { text: "Rendre le site et la fiche parfaitement cohérents" },
          { text: "Seulement là, envisager la publicité payante" }
        ],
        paragraphs: [
          "Les entrepreneurs qui sautent les trois premières étapes pour aller directement à la publicité paient pour envoyer du monde vers une présence qui n'inspire pas confiance. C'est l'erreur la plus chère qu'on voit.",
          "Si vous en êtes à l'étape du site, on a détaillé ce qu'il doit absolument contenir dans un autre article."
        ],
        internalLink: {
          text: "Lire : ce que doit contenir un site web pour entrepreneur en construction",
          to: '/blog/conception-site-web-construction'
        }
      }
    ],
    cta: {
      title: "On regarde votre fiche avec vous, gratuitement",
      desc: "Quinze minutes pour voir ce qui manque à votre fiche Google et ce que ça vous coûte en appels. Sans engagement, et on vous dit franchement si vous n'avez pas besoin de nous.",
      btnText: "Demander mon analyse gratuite →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'prix-site-web-entrepreneur-construction',
    tag: 'Budget',
    datePublished: '2026-08-24',
    dateModified: '2026-12-27',
    titlePart1: 'Combien coûte un ',
    titleHighlight: 'site web',
    titlePart3: " pour un entrepreneur en construction au Québec ?",
    intro: "Personne ne répond franchement à cette question. Voici les vraies fourchettes, ce qui fait monter la facture, et les cas où ça ne vaut pas la peine.",
    metaTitle: 'Prix d\u2019un site web pour entrepreneur en construction',
    metaDescription: "Combien coûte vraiment un site web pour un entrepreneur en construction au Québec ? Les fourchettes, ce qui fait monter le prix et quand attendre.",
    blocks: [
      {
        title: 'Pourquoi personne ne vous donne de prix',
        paragraphs: [
          "Cherchez « prix site web » et vous tomberez sur des pages qui parlent de « solutions sur mesure » et vous invitent à demander une soumission. C'est frustrant, et c'est en partie justifié : un site de cinq pages pour un couvreur et une plateforme avec soumissionnement en ligne n'ont rien à voir.",
          "Mais l'absence totale de repère sert surtout celui qui vend. Alors voici des ordres de grandeur observés au Québec. Ce ne sont pas des soumissions — c'est ce à quoi vous attendre selon ce que vous achetez."
        ]
      },
      {
        title: 'Les quatre fourchettes',
        listItems: [
          { bold: 'Vous le faites vous-même : 300 à 700 $ par année.', text: " Wix, Squarespace, WordPress avec un thème. Vous payez l'hébergement et votre temps. Réaliste si vous êtes patient et que votre besoin est une simple carte de visite en ligne." },
          { bold: 'Pigiste, site de base : 1 500 à 3 500 $.', text: " Quatre ou cinq pages, un formulaire, une mise en page correcte. Le référencement est souvent minimal et le contenu, c'est vous qui l'écrivez." },
          { bold: 'Agence, site conçu pour convertir : 3 500 à 8 000 $.', text: " Textes rédigés pour vous, pages par service, structure pensée pour Google, mobile soigné, données structurées. C'est la zone où un site commence à rapporter plutôt qu'à exister." },
          { bold: 'Site plus ambitieux : 8 000 $ et plus.', text: " Beaucoup de pages, portfolio de réalisations, réservation en ligne, contenu continu. Rarement nécessaire pour un entrepreneur de moins de dix employés." }
        ],
        solutionBox: {
          label: 'Le piège des deux extrêmes',
          text: "En bas de 1 500 $, vous obtenez généralement un gabarit rempli à la hâte : joli sur l'écran du vendeur, invisible sur Google. Au-dessus de 10 000 $, vérifiez que vous payez pour du travail et non pour une structure d'agence. Entre les deux, la vraie question n'est pas le prix mais ce qui est inclus."
        }
      },
      {
        title: 'Ce qui fait vraiment monter la facture',
        paragraphs: [
          "Le nombre de pages compte moins qu'on le croit. Ce qui coûte cher, c'est le travail qu'on ne voit pas :"
        ],
        listItems: [
          { bold: 'Les textes.', text: " Écrire une page qui convertit prend plus de temps que la construire. Si l'agence vous demande de fournir vos textes, la facture baisse — et le résultat aussi, dans la plupart des cas." },
          { bold: 'Les photos.', text: " De vraies photos de vos chantiers valent plus que n'importe quel gabarit. Si vous n'en avez pas, quelqu'un devra les prendre." },
          { bold: 'Le référencement de départ.', text: " Structure des pages, balises, données structurées, sitemap soumis à Google. Invisible sur la maquette, décisif sur le résultat." },
          { bold: 'Le suivi après la mise en ligne.', text: " Un site qu'on ne touche plus perd du terrain. Demandez ce qui est prévu après le lancement — beaucoup de soumissions s'arrêtent au jour un." }
        ]
      },
      {
        title: "Le coût qui revient chaque année",
        paragraphs: [
          "Un site n’est pas un achat unique. Prévoyez l’hébergement et le nom de domaine, et les mises à jour de sécurité si le site tourne sur WordPress. Demandez le montant par écrit avant de signer.",
          "Si vous voulez que le site amène des demandes en continu, il faut aussi prévoir du référencement ou de la publicité. Un site sans visiteurs est une brochure qu’on n’a distribuée à personne."
        ]
      },
      {
        title: "Les trois cas où ça ne vaut pas la peine",
        paragraphs: [
          "On vous vendra rarement le fait de ne pas acheter. Pourtant :"
        ],
        listItems: [
          { bold: 'Votre fiche Google est vide.', text: " Commencez par elle. C'est gratuit, et c'est ce que les gens voient en premier dans Maps. Un site derrière une fiche dormante ne sera pas trouvé." },
          { bold: 'Votre carnet est plein pour un an.', text: " Un site est un investissement de visibilité. Si vous refusez déjà des contrats, l'argent est mieux placé ailleurs — outillage, main-d'œuvre, ou une simple fiche bien tenue." },
          { bold: "Vous ne savez pas encore ce que vous vendez.", text: " Un entrepreneur qui fait « un peu de tout » aura un site qui parle à personne. Décidez d'abord vos deux ou trois services principaux." }
        ],
        internalLink: {
          text: "Lire : par quoi commencer entre la fiche Google et le site web",
          to: '/blog/fiche-google-ou-site-web'
        }
      },
      {
        title: 'Les questions à poser avant de signer',
        listItems: [
          { text: "Qui écrit les textes, et est-ce inclus dans le prix ?" },
          { text: "Le site sera-t-il à moi, ou loué tant que je paie ?" },
          { text: "Qui possède le nom de domaine et l'hébergement ?" },
          { text: "Qu'est-ce qui est prévu après la mise en ligne, et à quel coût ?" },
          { text: "Puis-je voir un site que vous avez livré et son classement actuel sur Google ?" }
        ],
        paragraphs: [
          "La deuxième question est la plus importante. Certaines offres à faible mensualité sont des locations : le jour où vous arrêtez de payer, le site disparaît, et vous repartez de zéro.",
          "Si vous voulez savoir ce que doit contenir le site lui-même, on l'a détaillé ailleurs."
        ],
        internalLink: {
          text: "Lire : ce que doit contenir un site web pour entrepreneur en construction",
          to: '/blog/conception-site-web-construction'
        }
      }
    ],
    cta: {
      title: "Un prix clair, avant de commencer",
      desc: "On regarde votre situation, on vous dit ce dont vous avez besoin — et ce dont vous n'avez pas besoin. Soumission détaillée, sans engagement, et on vous le dit franchement si un site n'est pas votre priorité.",
      btnText: "Obtenir ma soumission →",
      btnLink: "/funnel"
    }
  },
  {
    slug: 'agence-marketing-construction',
    tag: 'Stratégie',
    datePublished: '2026-09-08',
    titlePart1: 'Agence marketing ',
    titleHighlight: 'construction',
    titlePart3: " : ce qu'elle fait vraiment, et quand vous n'en avez pas besoin",
    intro: "Ce qu'une agence de marketing spécialisée en construction fait de ses journées, comment reconnaître celle qui connaît votre métier, et les trois cas où vous feriez mieux de garder votre argent.",
    metaTitle: 'Agence marketing construction au Québec',
    metaDescription: "Ce qu'une agence marketing pour la construction fait vraiment, comment en choisir une qui connaît le métier, et les cas où vous feriez mieux de vous en passer.",
    blocks: [
      {
        title: 'Une agence généraliste vous vendra ce qu\'elle vend à tout le monde',
        paragraphs: [
          "La plupart des agences web appliquent la même recette à un restaurant, à un dentiste et à un couvreur. Un site propre, quelques publications, un rapport mensuel. Ça n'est pas malhonnête, c'est juste à côté de la question.",
          "La construction ne se comporte pas comme les autres commerces. Vos clients ne magasinent pas pendant des semaines : leur toiture coule aujourd'hui. Ils cherchent sur un téléphone, souvent debout dehors, et ils appellent les deux ou trois premiers noms qui sortent. Votre marché fait quelques kilomètres de rayon, pas toute la province. Et votre année n'est pas plate : mars et avril décident de votre été.",
          "Une agence qui connaît la construction bâtit autour de ces quatre faits. Une agence généraliste bâtit autour de son gabarit."
        ]
      },
      {
        title: 'Les cinq choses qu\'une agence fait réellement pour un entrepreneur',
        paragraphs: [
          "Sous le vocabulaire, le travail se résume à peu de choses. Les voici, dans l'ordre où elles rapportent :"
        ],
        listItems: [
          { bold: 'Votre fiche Google.', text: " C'est le premier résultat que voit quelqu'un qui cherche votre métier dans votre ville, et c'est gratuit. Catégories exactes, secteur desservi, photos de vrais chantiers, publications régulières. Une agence qui ne commence pas par là commence par la mauvaise porte." },
          { bold: 'Un site qui prend l\'appel.', text: " Pas un catalogue. Une page qui charge vite sur un téléphone, avec votre numéro cliquable avant même qu'on défile, et vos réalisations en photos." },
          { bold: 'Une page par service.', text: " Une page toiture, une page agrandissement, une page revêtement. Une seule page fourre-tout ne se classe sur rien, parce que Google ne sait pas de quoi elle parle." },
          { bold: 'De la publicité au bon moment.', text: " Google Ads et Local Services Ads ont du sens en avril, beaucoup moins en décembre. Une agence qui dépense votre budget à la même vitesse toute l'année ne regarde pas votre métier." },
          { bold: 'Vos avis clients.', text: " Le nombre et la fraîcheur des avis pèsent dans le classement local, et surtout dans la décision. Demander un avis après chaque chantier coûte zéro dollar." }
        ],
        solutionBox: {
          label: 'Ce que vous pouvez faire aujourd\'hui, gratuitement',
          text: "Ouvrez votre fiche Google Business. Vérifiez trois choses : la catégorie principale correspond-elle vraiment à votre métier, le secteur desservi couvre-t-il vos villes, et y a-t-il au moins dix photos de vos chantiers ? Ces trois corrections prennent vingt minutes et n'ont besoin de personne."
        }
      },
      {
        title: 'Combien ça coûte, honnêtement',
        paragraphs: [
          "Personne n'affiche ses prix, alors voici des ordres de grandeur observés au Québec. Un accompagnement mensuel sérieux pour un entrepreneur de moins de dix employés se situe généralement entre 500 et 2 000 $ par mois, sans compter le budget publicitaire qui va directement à Google.",
          "En bas de 500 $, il ne reste pas assez d'heures pour faire autre chose qu'un rapport. Au-dessus de 2 000 $, vérifiez que vous payez du travail et non une structure. Le site, lui, se paie une fois."
        ],
        internalLink: {
          text: "Lire : combien coûte vraiment un site web pour un entrepreneur",
          to: '/blog/prix-site-web-entrepreneur-construction'
        }
      },
      {
        title: 'Quatre questions qui règlent le cas en dix minutes',
        listItems: [
          { text: "Montrez-moi un entrepreneur que vous avez classé, et sa position aujourd'hui." },
          { text: "Qu'est-ce que vous feriez pour moi en janvier, et qu'est-ce qui changerait en avril ?" },
          { text: "Par quoi commencez-vous : ma fiche Google ou mon site ?" },
          { text: "Le site sera-t-il à moi, ou loué tant que je paie ?" }
        ],
        paragraphs: [
          "La deuxième question est la plus révélatrice. Si la réponse est la même dans les deux cas, l'agence ne connaît pas la saison. La troisième trie aussi vite : celui qui propose une refonte complète avant d'avoir regardé votre fiche Google vend un produit, pas une solution."
        ]
      },
      {
        title: "Les trois cas où vous n'avez pas besoin d'agence",
        paragraphs: [
          "On vous vendra rarement le fait de ne pas acheter. Pourtant :"
        ],
        listItems: [
          { bold: 'Votre carnet est plein pour un an.', text: " Le marketing sert à remplir un calendrier, pas à le faire déborder. Cet argent travaille mieux en outillage ou en main-d'œuvre." },
          { bold: 'Votre fiche Google est vide.', text: " Remplissez-la d'abord. C'est gratuit, ça prend une heure, et ça change souvent plus de choses que trois mois de publicité." },
          { bold: "Vous faites « un peu de tout ».", text: " Un entrepreneur sans spécialité aura un site qui ne parle à personne. Décidez vos deux ou trois services principaux avant de payer quelqu'un pour les annoncer." }
        ],
        internalLink: {
          text: "Lire : par quoi commencer entre la fiche Google et le site web",
          to: '/blog/fiche-google-ou-site-web'
        }
      },
      {
        title: 'Le vrai rôle d\'une agence',
        paragraphs: [
          "Une bonne agence de marketing en construction ne vous rend pas célèbre. Elle fait en sorte que le propriétaire dont la toiture coule tombe sur votre nom avant celui du voisin, et qu'il ait envie d'appeler.",
          "Tout le reste — les rapports, les tableaux, les mots savants — est du décor. Si votre téléphone ne sonne pas plus après six mois, il n'y a pas de bon rapport qui tienne."
        ],
        internalLink: {
          text: "Lire : pourquoi votre entreprise est invisible sur Google",
          to: '/blog/invisible-google'
        }
      }
    ],
    cta: {
      title: "On regarde votre situation avant de vous vendre quoi que ce soit",
      desc: "On vérifie votre fiche Google, votre site et votre position actuelle. Si votre priorité est gratuite, on vous le dit et vous la faites vous-même. Sans engagement.",
      btnText: "Obtenir mon analyse →",
      btnLink: "/funnel"
    }
  }
];

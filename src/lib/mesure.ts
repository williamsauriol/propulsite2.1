/**
 * Mesure des conversions.
 *
 * Relevé du 8 septembre 2026 : le site n'envoyait qu'un seul événement à
 * Google Analytics, `page_view`. Les deux formulaires partaient chez
 * formsubmit.co sans rien déclarer, et les quatre liens téléphone non plus.
 *
 * « Qualified leads : 0 » et « Conversions : 0 » dans Analytics ne mesuraient
 * donc rien du tout — c'était garanti d'afficher zéro même avec dix demandes
 * par jour. Et une campagne Google Ads n'aurait eu aucun signal pour
 * optimiser : on aurait payé des clics à l'aveugle.
 *
 * Tout passe par ici. Une seule déclaration de `gtag`, un seul endroit où
 * corriger le jour où les noms d'événements GA4 changent.
 *
 * Après un déploiement, les deux événements doivent être cochés comme
 * « événements clés » dans Analytics (Admin → Événements). Sans ça ils
 * arrivent, mais ne comptent pas comme conversions.
 */

declare function gtag(...args: unknown[]): void;

const ID_GA = 'G-GPH8L9JM62';
const CLE_TEMOINS = 'propulsite-temoins';
const OUVRIR_TEMOINS = 'propulsite:gerer-temoins';

/** Le choix du visiteur, ou `null` s'il n'a pas encore répondu. */
export function choixTemoins(): 'accepte' | 'refuse' | null {
  try {
    const v = localStorage.getItem(CLE_TEMOINS);
    return v === 'accepte' || v === 'refuse' ? v : null;
  } catch {
    return null; // Stockage bloqué : on redemande à chaque visite.
  }
}

/**
 * Charge Google Analytics. À n'appeler qu'après un « oui ».
 *
 * Avant le 27 décembre 2026, le script de Google était dans index.html en mode
 * « denied ». Aucun témoin n'était déposé, mais chaque page envoyait quand même
 * un signal à Google, même après un refus. Tant que cette fonction n'est pas
 * appelée, `gtag` n'existe pas et rien ne part.
 */
export function activerAnalytics() {
  const w = window as unknown as Record<string, unknown>;
  w[`ga-disable-${ID_GA}`] = false;
  if (w.gtag) return;
  const file = (w.dataLayer = (w.dataLayer as unknown[]) || []) as unknown[];
  // Google lit l'objet `arguments` lui-même : un tableau ne marche pas.
  w.gtag = function () {
    file.push(arguments);
  };
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  // Le page_view part du routeur React à chaque page, sinon double comptage.
  gtag('config', ID_GA, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID_GA}`;
  document.head.appendChild(script);
}

/** Coupe Google Analytics et efface ses témoins. */
function couperAnalytics() {
  (window as unknown as Record<string, unknown>)[`ga-disable-${ID_GA}`] = true;
  const morceaux = window.location.hostname.split('.');
  const domaines = ['', ...morceaux.map((_, i) => `; domain=.${morceaux.slice(i).join('.')}`)];
  document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((nom) => nom.startsWith('_ga'))
    .forEach((nom) => domaines.forEach((d) => {
      document.cookie = `${nom}=; path=/; max-age=0${d}`;
    }));
}

/** Retient la réponse du bandeau et l'applique tout de suite. */
export function choisirTemoins(accepte: boolean) {
  const avant = choixTemoins();
  try {
    localStorage.setItem(CLE_TEMOINS, accepte ? 'accepte' : 'refuse');
  } catch {
    // Tant pis pour la mémoire, le choix s'applique quand même.
  }
  if (!accepte) {
    couperAnalytics();
    return;
  }
  activerAnalytics();
  if (avant !== 'accepte') mesurerPage();
}

/** Rouvre le bandeau : retirer son accord doit être aussi simple que le donner. */
export function gererTemoins() {
  window.dispatchEvent(new Event(OUVRIR_TEMOINS));
}

/** Prévient quand quelqu'un demande à rouvrir le bandeau. */
export function surGererTemoins(rappel: () => void) {
  window.addEventListener(OUVRIR_TEMOINS, rappel);
  return () => window.removeEventListener(OUVRIR_TEMOINS, rappel);
}

function envoyer(nom: string, details: Record<string, unknown> = {}) {
  // Le site est pré-rendu : ce fichier s'exécute aussi côté Node, où ni
  // `window` ni `gtag` n'existent. Sans accord du visiteur, `gtag` n'existe
  // pas non plus : rien ne part, et c'est correct.
  if (typeof window === 'undefined' || typeof gtag === 'undefined') return;
  try {
    gtag('event', nom, { ...details, page_path: window.location.pathname });
  } catch {
    // Une mesure ratée ne doit jamais casser l'envoi d'un formulaire.
  }
}

/** Une page vue. */
export function mesurerPage() {
  envoyer('page_view', {
    page_location: window.location.href,
    page_title: document.title,
  });
}

/**
 * Une demande envoyée. C'est l'événement que Google Ads doit optimiser, et le
 * seul chiffre qui dit si le site travaille.
 */
export function mesurerLead(source: 'contact' | 'funnel') {
  envoyer('generate_lead', { source });
}

/**
 * Un clic sur un numéro de téléphone. Sur un chantier, c'est le vrai geste :
 * l'entrepreneur ne remplit pas de formulaire, il appelle.
 */
export function mesurerAppel() {
  envoyer('contact_appel');
}

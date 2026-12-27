/**
 * Ramène un texte à la longueur utile d'une meta description.
 *
 * Google tronque autour de 160 caractères. On coupe nous-mêmes sur une
 * frontière de mot. Le pré-rendu (scripts/prerender.ts) et le navigateur
 * (hooks/usePageMeta.ts) passent tous les deux par ici : sinon Google lit une
 * description dans le HTML, puis une autre après le JavaScript.
 */
const DESC_MAX = 155;
export function metaDesc(texte: string): string {
  const propre = texte.replace(/\s+/g, ' ').trim();
  if (propre.length <= DESC_MAX) return propre;
  const coupe = propre.slice(0, DESC_MAX - 1);
  const espace = coupe.lastIndexOf(' ');
  // Si le dernier espace est trop tôt (mot très long), on coupe au caractère.
  const base = espace > DESC_MAX * 0.6 ? coupe.slice(0, espace) : coupe;
  return `${base.replace(/[\s,;:.–—-]+$/, '')}…`;
}

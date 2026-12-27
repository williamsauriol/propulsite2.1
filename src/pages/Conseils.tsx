import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Facebook, Instagram } from 'lucide-react';
import journal from '../../public/social/journal.json';
import { INSTAGRAM, FACEBOOK } from '../constants/reseaux';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * Conseils — tous les posts publiés sur Instagram et Facebook.
 *
 * La page lit public/social/journal.json, le même fichier que le robot de
 * publication remplit chaque mercredi. Elle se met donc à jour à chaque mise
 * en ligne du site, sans retoucher ce fichier-ci.
 *
 * Les images font environ 1,4 Mo chacune. On n'affiche qu'une diapo à la fois,
 * en chargement différé : la page ne télécharge que ce qu'on regarde.
 *
 * Le texte des diapos est écrit en clair sous l'image : Google et un robot qui
 * n'exécute pas le JavaScript lisent tout le conseil, pas juste une image.
 */

type Diapo = { titre: string; lignes: string[]; alt: string };
type Post = {
  slug: string;
  date: string;
  diapos: Diapo[];
  images: string[];
  /** Un Reel : `images` ne contient alors que sa couverture. */
  reel?: string;
  legende: string;
  publie?: boolean;
  urlInstagram?: string;
};

export const POSTS_PUBLIES = (journal as Post[])
  .filter((p) => p.publie)
  .sort((a, b) => b.date.localeCompare(a.date));

function dateLisible(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('fr-CA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function Carrousel({ post }: { post: Post }) {
  const [i, setI] = useState(0);
  const total = post.images.length;
  const aller = (d: number) => setI((n) => (n + d + total) % total);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40">
      <img
        key={post.images[i]}
        src={`/social/${post.images[i]}`}
        alt={post.diapos[i]?.alt ?? post.diapos[0].titre}
        width={1080}
        height={1350}
        loading="lazy"
        decoding="async"
        className="w-full h-auto block"
      />
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => aller(-1)}
            aria-label="Diapo précédente"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent-blue hover:text-[#050a15] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => aller(1)}
            aria-label="Diapo suivante"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent-blue hover:text-[#050a15] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5" aria-hidden="true">
            {post.images.map((_, n) => (
              <span
                key={n}
                className={`h-1.5 rounded-full transition-all ${n === i ? 'w-5 bg-accent-blue' : 'w-1.5 bg-white/50'}`}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Diapo {i + 1} sur {total}
          </p>
        </>
      )}
    </div>
  );
}

function Video({ post }: { post: Post }) {
  return (
    <video
      src={`/social/${post.reel}`}
      poster={`/social/${post.images[0]}`}
      aria-label={post.diapos[0].alt}
      width={1080}
      height={1920}
      controls
      playsInline
      preload="none"
      className="w-full max-w-[340px] mx-auto h-auto block rounded-2xl border border-white/10 bg-black/40"
    />
  );
}

function BoutonsReseaux({ taille = 'grand' }: { taille?: 'grand' | 'petit' }) {
  const pad = taille === 'grand' ? 'px-7 py-4' : 'px-5 py-3';
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      <a
        href={INSTAGRAM}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2.5 ${pad} rounded-full bg-accent-blue text-[#050a15] font-black text-sm uppercase tracking-widest hover:-translate-y-0.5 transition-transform`}
      >
        <Instagram className="w-5 h-5" /> Instagram
      </a>
      <a
        href={FACEBOOK}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2.5 ${pad} rounded-full border border-white/25 text-white font-bold text-sm uppercase tracking-widest hover:border-accent-blue hover:text-accent-blue transition-colors`}
      >
        <Facebook className="w-5 h-5" /> Facebook
      </a>
    </div>
  );
}

export default function Conseils() {
  usePageMeta(
    'Conseils Google et réseaux pour entrepreneurs en construction | Propulsite',
    'Chaque semaine, un conseil gratuit pour les entrepreneurs en construction du Québec : fiche Google, avis, photos, site web sur cellulaire. Tous nos posts.',
  );

  return (
    <div className="pt-32 pb-24 px-5 md:px-6 relative z-10 overflow-hidden">
      <div className="absolute top-40 right-10 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto max-w-5xl">
        {/* ── Titre ─────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="inline-block text-accent-blue text-[11px] md:text-xs font-bold tracking-[3px] uppercase mb-5">
            {POSTS_PUBLIES.length} conseils · Un nouveau chaque semaine
          </span>
          <h1 className="text-[40px] md:text-6xl font-black mb-6 leading-[0.98] text-white uppercase italic text-3d">
            Les conseils
          </h1>
          <p className="text-white/55 text-[15px] md:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Tous nos posts Instagram et Facebook, au même endroit. Des gestes simples et gratuits
            pour qu'un entrepreneur en construction soit trouvé sur Google.
          </p>
          <BoutonsReseaux />
        </motion.div>

        {/* ── Les posts ─────────────────────────────────────────────────── */}
        <div className="space-y-16 md:space-y-24">
          {POSTS_PUBLIES.map((post) => {
            const [accroche, ...suite] = post.diapos;
            return (
              <motion.article
                key={post.slug}
                id={post.slug}
                initial={{ y: 40 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid md:grid-cols-[minmax(0,420px)_1fr] gap-8 md:gap-12 items-start scroll-mt-32"
              >
                {post.reel ? <Video post={post} /> : <Carrousel post={post} />}

                <div>
                  <time dateTime={post.date} className="text-accent-blue text-xs font-bold tracking-[2px] uppercase">
                    {dateLisible(post.date)}
                  </time>
                  <h2 className="text-2xl md:text-3xl font-black text-white mt-3 mb-5 leading-tight">
                    {accroche.titre}
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-6 whitespace-pre-line">{post.legende}</p>

                  <details className="group mb-6 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
                    <summary className="cursor-pointer text-white font-bold text-sm list-none flex items-center justify-between">
                      {post.reel ? 'Lire le texte de la vidéo' : 'Lire le texte des diapos'}
                      <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
                    </summary>
                    <ol className="mt-4 space-y-4">
                      {suite.map((d, n) => (
                        <li key={n}>
                          <p className="text-white font-semibold">{d.titre}</p>
                          {d.lignes.length > 0 && (
                            <p className="text-white/60 text-sm leading-relaxed mt-1">{d.lignes.join(' ')}</p>
                          )}
                        </li>
                      ))}
                    </ol>
                  </details>

                  {post.urlInstagram && (
                    <a
                      href={post.urlInstagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-accent-blue font-bold text-sm hover:gap-3 transition-all"
                    >
                      <Instagram className="w-4 h-4" /> Voir ce post sur Instagram
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ── Fin de page ───────────────────────────────────────────────── */}
        <motion.div
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 text-center rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-12 md:py-16"
        >
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Un conseil chaque mercredi</h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            Suivez-nous pour recevoir le prochain. Vous préférez qu'on s'en occupe pour vous ?
          </p>
          <BoutonsReseaux taille="petit" />
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-8 text-white/80 font-bold hover:text-accent-blue transition-colors"
          >
            Demander une soumission gratuite <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

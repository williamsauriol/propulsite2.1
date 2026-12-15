import React from 'react';
import { motion } from 'motion/react';
import { HardHat, MessageSquare, UserRound } from 'lucide-react';

/**
 * « Je travaille encore sur les chantiers » (déc. 2026).
 *
 * C'est le vrai avantage de Propulsite, et ça tient lieu de témoignages tant
 * qu'il n'y a pas d'étude de cas. William l'a confirmé : il fait encore de la
 * rénovation sur les chantiers. Ne rien écrire ici qui ne soit pas vrai
 * (pas d'années d'expérience inventées, pas de nombre de chantiers).
 *
 * Le casque géant, en filigrane derrière le texte, donne la couche du fond.
 */

const POINTS = [
  {
    icone: <HardHat className="w-5 h-5" />,
    titre: 'Je connais le métier',
    texte: 'Je sais ce qu’un client veut voir avant d’appeler : des vrais chantiers, et quelqu’un qui répond.',
  },
  {
    icone: <MessageSquare className="w-5 h-5" />,
    titre: 'Pas de jargon',
    texte: 'Je vous parle comme sur un chantier. Vous savez ce que vous payez et pourquoi.',
  },
  {
    icone: <UserRound className="w-5 h-5" />,
    titre: 'Vous me parlez directement',
    texte: 'Pas de vendeur, pas de centre d’appels. C’est moi qui fais votre site et votre fiche.',
  },
];

export default function SurLesChantiers() {
  return (
    <section id="chantiers" className="mb-24 md:mb-28 relative overflow-hidden">
      <HardHat
        aria-hidden="true"
        strokeWidth={0.6}
        className="pointer-events-none absolute -right-20 md:-right-10 top-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[420px] md:h-[420px] text-accent-blue/[0.07]"
      />

      <div className="relative">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent-blue mb-4">Qui fait votre site</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-[1.05] uppercase italic text-3d">
              Je travaille encore <span className="text-accent-blue">sur les chantiers</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
              Je m’appelle William. En plus de Propulsite, je fais encore de la rénovation sur des chantiers.
              Je vois de proche comment un client choisit son entrepreneur.
            </p>
          </motion.div>

          <div className="space-y-3">
            {POINTS.map((p, i) => (
              <motion.div
                key={p.titre}
                initial={{ y: 28 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: 0.08 + i * 0.1 }}
                className={`flex gap-4 rounded-2xl border border-white/10 bg-[#0a1628]/85 backdrop-blur-md p-5 ${i === 1 ? 'lg:-ml-8' : ''}`}
              >
                <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-accent-blue text-[#050a15] flex items-center justify-center">
                  {p.icone}
                </div>
                <div>
                  <h3 className="text-white font-black text-base mb-1">{p.titre}</h3>
                  <p className="text-white/60 text-sm md:text-[15px] leading-relaxed">{p.texte}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

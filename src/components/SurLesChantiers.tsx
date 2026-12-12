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
    <section id="chantiers" className="py-24 md:py-32 px-6 relative overflow-hidden">
      <HardHat
        aria-hidden="true"
        strokeWidth={0.6}
        className="pointer-events-none absolute -right-24 md:right-[4%] top-1/2 -translate-y-1/2 w-[420px] h-[420px] md:w-[620px] md:h-[620px] text-accent-blue/[0.07]"
      />

      <div className="container mx-auto max-w-6xl relative">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent-blue mb-4">Qui fait votre site</p>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-[1.02] uppercase italic text-3d">
              Je travaille encore <span className="text-accent-blue">sur les chantiers</span>
            </h2>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-xl">
              Je m’appelle William. En plus de Propulsite, je fais encore de la rénovation sur des chantiers.
              Je vois de proche comment un client choisit son entrepreneur.
            </p>
          </motion.div>

          <div className="space-y-4">
            {POINTS.map((p, i) => (
              <motion.div
                key={p.titre}
                initial={{ y: 28 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: 0.08 + i * 0.1 }}
                className={`flex gap-4 rounded-2xl border border-white/10 bg-[#0a1628]/85 backdrop-blur-md p-6 ${i === 1 ? 'lg:-ml-10' : ''}`}
              >
                <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-accent-blue text-[#050a15] flex items-center justify-center">
                  {p.icone}
                </div>
                <div>
                  <h3 className="text-white font-black text-lg mb-1">{p.titre}</h3>
                  <p className="text-white/60 leading-relaxed">{p.texte}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

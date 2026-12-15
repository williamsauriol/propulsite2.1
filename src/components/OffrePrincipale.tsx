import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe, MapPin, Plus } from 'lucide-react';

/**
 * L'offre principale — une seule, mise de l'avant (déc. 2026).
 *
 * William : « Je voudrais garder vraiment les sites web en première offre
 * [...] on peut mettre site web, puis la fiche Google aussi. » Les autres
 * services passent en options, plus bas (ServicesScroll).
 *
 * Les deux cartes ont la même taille (William, 14 déc. 2026 : la fiche
 * Google doit être aussi grosse que le site). Le « + » est posé entre les
 * deux : c'est une seule offre en deux morceaux.
 */

const MORCEAUX = [
  {
    icone: <Globe className="w-6 h-6" />,
    nom: 'Votre site web',
    lien: '/services/conception-site-web',
    points: [
      'Bâti d’abord pour le cellulaire',
      'Vos vrais chantiers en photos, comme preuve',
      'Un numéro et un formulaire faciles à trouver',
    ],
  },
  {
    icone: <MapPin className="w-6 h-6" />,
    nom: 'Votre fiche Google',
    lien: '/services/domination-google',
    points: [
      'La catégorie exacte de votre métier',
      'Des photos de vos chantiers, pas des images de banque',
      'Un lien d’avis prêt à envoyer à vos clients',
    ],
  },
];

export default function OffrePrincipale() {
  return (
    <section id="offre" className="py-24 md:py-32 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-16"
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent-blue mb-4">L’offre</p>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
            Un site web et votre fiche Google, <span className="text-accent-blue">montés ensemble</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg">
            Couvreur, plombier, électricien, paysagiste ou entrepreneur en rénovation : votre client
            vous cherche sur Google, tombe sur votre fiche, puis visite votre site. Les deux doivent
            dire la même chose et lui donner envie d’appeler.
          </p>
        </motion.div>

        <div className="relative grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {MORCEAUX.map((m, i) => (
            <motion.div
              key={m.nom}
              initial={{ y: 32 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
              className="relative"
            >
              <Link
                to={m.lien}
                className="group block h-full rounded-2xl border border-white/10 bg-[#0a1628]/90 backdrop-blur-md p-7 md:p-9 hover:border-accent-blue/60 transition-colors shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-blue/15 text-accent-blue flex items-center justify-center mb-6">
                  {m.icone}
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white mb-6">{m.nom}</h3>
                <ul className="space-y-3.5 mb-8">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-white/70 text-[15px] md:text-base">
                      <Check className="w-5 h-5 flex-shrink-0 mt-0.5 text-accent-blue" />
                      <span className="leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-blue transition-all group-hover:gap-3.5">
                  Voir le détail <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          ))}

          {/* Le « + » sur la jointure, au-dessus des deux cartes. */}
          <div
            aria-hidden="true"
            className="hidden md:flex absolute z-20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-accent-blue text-[#050a15] items-center justify-center shadow-[0_0_36px_rgba(0,210,255,0.55)]"
          >
            <Plus className="w-8 h-8" strokeWidth={3} />
          </div>
        </div>

        <div className="text-center mt-12 md:mt-14">
          <Link
            to="/funnel"
            className="inline-flex items-center gap-3 px-10 py-5 bubble-glass text-white font-black hover:text-accent-blue transform hover:-translate-y-1"
          >
            OBTENIR UNE SOUMISSION <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-white/40 text-sm mt-4">Les autres services s’ajoutent en option, seulement si vous en avez besoin.</p>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../constants/services';
import { LOGOS_SERVICES } from './logosServices';

/**
 * GrilleServices — les cartes des services, avec leur logo dans un halo.
 *
 * Une seule grille, montrée sur /services et sur l'accueil (William, 25 déc.
 * 2026 : « je veux tous ces services sur ma page principale »).
 * `niveauTitre` garde une hiérarchie de titres propre : h2 sous le h1 de
 * /services, h3 sous le titre de section de l'accueil.
 *
 * Comme partout, l'apparition anime la position, jamais l'opacité.
 */

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
  key?: string | number;
}) {
  return (
    <motion.div
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function GrilleServices({ niveauTitre = 'h3' }: { niveauTitre?: 'h2' | 'h3' }) {
  const Titre = niveauTitre;
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
      {SERVICES.map((s, i) => {
        const Logo = LOGOS_SERVICES[s.slug];
        return (
          <Reveal key={s.slug} delay={(i % 3) * 0.07}>
            <Link
              to={`/services/${s.slug}`}
              className="group h-full flex flex-col rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden transition-all duration-500 hover:-translate-y-2"
              style={{ ['--teinte' as string]: s.color }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${s.color}88`;
                e.currentTarget.style.boxShadow = `0 24px 60px ${s.color}22`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              {/* Le logo, en grand, dans son halo */}
              <div className="relative h-[168px] flex items-center justify-center overflow-hidden border-b border-white/[0.07]">
                <div
                  className="absolute w-[220px] h-[220px] rounded-full blur-[60px] transition-opacity duration-500 opacity-60 group-hover:opacity-100"
                  style={{ backgroundColor: `${s.color}33` }}
                />
                <span
                  className="absolute top-4 right-5 text-4xl font-black tabular-nums text-white/[0.07]"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Logo
                  className="relative w-[86px] h-[86px] transition-transform duration-500 group-hover:scale-110"
                  style={{ color: s.color }}
                />
              </div>

              <div className="flex flex-col flex-grow p-6 md:p-7">
                <Titre
                  className="text-xl md:text-[22px] font-black uppercase leading-tight mb-3 transition-colors duration-300"
                  style={{ color: 'white' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = s.color; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'white'; }}
                >
                  {s.title}
                </Titre>

                <p className="text-white/55 text-[14.5px] leading-relaxed mb-5">{s.shortDesc}</p>

                <ul className="space-y-2 mb-7">
                  {s.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-white/45 text-[13px]">
                      <Check className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: s.color }} />
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                <span
                  className="mt-auto self-start inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 group-hover:gap-4"
                  style={{ borderColor: `${s.color}55`, color: s.color }}
                >
                  En savoir plus <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

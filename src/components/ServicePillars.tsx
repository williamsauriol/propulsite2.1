import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServicePillar } from '../constants/services';
import { highlight } from './highlight';

/**
 * ServicePillars — rangée de cartes qui détaillent un service.
 *
 * Le texte et les liens sont directement dans la page. Avant, ils n'existaient
 * que dans un pop-up ouvert au clic : Google ne clique pas, donc il ne lisait
 * ni les paragraphes ni les liens vers les articles.
 */
export default function ServicePillars({
  pillars,
  titre = 'Comment on travaille',
  intro,
}: {
  pillars: ServicePillar[];
  titre?: string;
  intro?: string;
}) {
  return (
    <div className="mt-32">
      <h2 className="text-4xl font-black mb-4 text-3d uppercase italic">{titre}</h2>
      {intro && <p className="text-white/60 mb-12 max-w-2xl">{intro}</p>}

      <div className="grid lg:grid-cols-3 gap-8">
        {pillars.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ y: 30 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border"
              style={{ color: p.color, backgroundColor: `${p.color}1A`, borderColor: `${p.color}55` }}
            >
              {p.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2 uppercase leading-tight">{p.title}</h3>
            <p className="text-sm font-bold leading-relaxed mb-5" style={{ color: p.color }}>{p.tagline}</p>
            <div className="space-y-4 mb-6">
              {p.paragraphs.map((para, idx) => (
                <p key={idx} className="text-white/70 leading-relaxed">{highlight(para)}</p>
              ))}
            </div>
            {p.articleSlug && (
              <Link
                to={`/blog/${p.articleSlug}`}
                className="mt-auto inline-flex items-center gap-2 font-bold text-sm min-h-[24px] hover:underline underline-offset-4"
                style={{ color: p.color }}
              >
                {p.articleLabel || "Lire l'article"} <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </Link>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
}

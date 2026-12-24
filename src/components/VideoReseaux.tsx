import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Facebook, Instagram } from 'lucide-react';
import { INSTAGRAM, FACEBOOK } from '../constants/reseaux';

/**
 * VideoReseaux — la pub « Qui te trouve ? » et deux boutons vers nos réseaux.
 *
 * La vidéo (public/video/pub-carte.mp4, 720p, muette) sort de
 * tools/monter_carte.py -- web. Elle ne se charge que quand on la voit :
 * preload="none", puis lecture à l'entrée dans l'écran et pause à la sortie.
 * Avec « réduire les animations », elle ne part pas seule : on a les contrôles.
 *
 * Le texte de la vidéo est aussi écrit en sr-only : un lecteur d'écran et un
 * robot qui n'exécute pas le JavaScript lisent la même histoire.
 */

export default function VideoReseaux() {
  const video = useRef<HTMLVideoElement>(null);
  const [calme, setCalme] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCalme(reduit);
    if (reduit || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => { /* lecture bloquée : l'affiche reste */ });
        else v.pause();
      },
      { threshold: 0.4 }
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="reseaux" className="py-24 md:py-32 px-6 relative">
      <div className="container mx-auto max-w-6xl grid md:grid-cols-12 gap-10 md:gap-14 items-center">
        <motion.div
          initial={{ y: 28 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a1628] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <video
              ref={video}
              src="/video/pub-carte.mp4"
              poster="/video/pub-carte-affiche.jpg"
              muted
              loop
              playsInline
              preload="none"
              controls={calme}
              width={1280}
              height={720}
              aria-label="Vidéo : Propulsite met les entrepreneurs sur la carte Google"
              className="block w-full h-auto aspect-video object-cover"
            />
          </div>
          <p className="sr-only">
            Des centaines de maisons autour de toi. Ce soir, l'une d'elles a un toit qui coule.
            Elle cherche un couvreur sur son téléphone. Est-ce que c'est toi qu'elle trouve ?
            On te met sur la carte. Propulsite.ca
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 28 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-5"
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent-blue mb-4">Sur nos réseaux</p>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
            Chaque semaine, un truc pour <span className="text-accent-blue">être trouvé</span>
          </h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            On publie des conseils simples sur Google Maps, les avis et les sites web des entrepreneurs.
            Suivez-nous pour ne rien manquer.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-accent-blue text-[#050a15] font-black text-sm uppercase tracking-widest hover:-translate-y-0.5 transition-transform"
            >
              <Instagram className="w-5 h-5" /> Instagram
            </a>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-white/25 text-white font-bold text-sm uppercase tracking-widest hover:border-accent-blue hover:text-accent-blue transition-colors"
            >
              <Facebook className="w-5 h-5" /> Facebook
            </a>
          </div>
          <Link
            to="/conseils"
            className="inline-flex items-center gap-2 mt-6 text-white/80 font-bold hover:text-accent-blue transition-colors"
          >
            Voir tous nos conseils <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

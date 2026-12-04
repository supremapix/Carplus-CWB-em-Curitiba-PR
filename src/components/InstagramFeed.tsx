import { useEffect, useRef } from 'react';
import { ArrowRight, Instagram, ShieldCheck } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import './InstagramFeed.css';

const PROFILE = 'https://www.instagram.com/carpluscwb/';
const EMBED = 'https://www.instagram.com/carpluscwb/embed';
const VISIBLE = { opacity: 1, y: 0 };
const HIDDEN = { opacity: 0, y: 30 };

/** Instagram profile embed, with a direct alternative link when Instagram blocks embedding. */
export default function InstagramFeed() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.15, once: true });
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (window.location.hash !== "#carplus-instagram-feed") return;
    const frame = window.requestAnimationFrame(() => section.current?.scrollIntoView({ block: "start", behavior: "instant" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const reveal = (delay: number) => ({
    initial: false as const,
    animate: inView || reduceMotion ? VISIBLE : HIDDEN,
    transition: {
      duration: inView && !reduceMotion ? 0.8 : 0,
      delay: inView && !reduceMotion ? delay : 0,
      ease: 'easeOut' as const,
    },
  });
  return (
    <section ref={section} id="carplus-instagram-feed" className="carplus-social" aria-labelledby="carplus-social-title">
      <div className="carplus-social__glow carplus-social__glow--yellow" aria-hidden="true" />
      <div className="carplus-social__glow carplus-social__glow--orange" aria-hidden="true" />
      <div className="carplus-social__glow carplus-social__glow--red" aria-hidden="true" />
      <div className="carplus-social__content">
        <motion.div {...reveal(0)} className="carplus-social__intro">
          <div className="carplus-social__badge"><Instagram size={16} aria-hidden="true" /> Social Real @carpluscwb</div>
          <h3 id="carplus-social-title">Siga-nos no Instagram • <span>@carpluscwb</span></h3>
          <p>Acompanhe os bastidores, novos veículos no pátio e histórias reais de clientes que venderam com a Carplus. O dia a dia da nossa loja em Curitiba, direto no seu feed.</p>
        </motion.div>
        <motion.div {...reveal(0.15)} className="carplus-social__embed-wrap">
          <div className="carplus-social__card">
            <iframe src={EMBED} title="Feed oficial da Carplus no Instagram (@carpluscwb)" loading="lazy" scrolling="no" />
          </div>
        </motion.div>
        <motion.div {...reveal(0.3)} className="carplus-social__actions">
          <a className="carplus-social__cta" href={PROFILE} target="_blank" rel="noopener noreferrer">
            <Instagram size={19} aria-hidden="true" />
            <span>Seguir no Instagram Oficial</span>
            <ArrowRight size={19} aria-hidden="true" className="carplus-social__arrow" />
          </a>
          <span className="carplus-social__seal">
            <ShieldCheck size={20} aria-hidden="true" />
            Comunidade 100% Organizada de Curitiba
          </span>
        </motion.div>
      </div>
    </section>
  );
}

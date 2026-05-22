import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const HERO_IMG = 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/4390b101d_generated_e8a67dfc.png';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });

  const imgY = useTransform(smoothProgress, [0, 1], ['0%', '25%']);
  const imgScale = useTransform(smoothProgress, [0, 1], [1.08, 1.0]);
  const textY = useTransform(smoothProgress, [0, 1], ['0%', '-20%']);
  const textOpacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.6], [0, 0.3]);
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={ref} className="relative h-screen overflow-hidden bg-foreground">
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <img src={HERO_IMG} alt="Marquise diamond ring" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/40 to-foreground/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
      </motion.div>

      <motion.div className="absolute inset-0 bg-foreground pointer-events-none" style={{ opacity: overlayOpacity }} />

      <motion.div
        className="relative z-20 h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-16 max-w-7xl mx-auto w-full"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-6"
        >
          New Collection 2025
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light leading-[0.9] text-background mb-8"
        >
          Rings<br />Made for<br /><em className="text-primary">Forever.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-body text-base md:text-lg font-light text-background/50 max-w-md leading-relaxed mb-10"
        >
          Exceptional moissanite and lab diamond rings, crafted for those who refuse to compromise on beauty.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-8"
        >
          <button
            onClick={() => scrollTo('#collection')}
            className="font-body text-xs tracking-[0.15em] uppercase px-8 py-4 bg-primary text-background hover:bg-primary/90 transition-all duration-500"
          >
            Explore Rings
          </button>
          <button
            onClick={() => scrollTo('#about')}
            className="font-body text-xs tracking-[0.15em] uppercase text-background/50 hover:text-primary transition-colors duration-300 flex items-center gap-2"
          >
            Our Story <span className="text-base">→</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex gap-12 mt-16 pt-8 border-t border-background/10"
        >
          {[
            { num: '500+', label: 'Happy Couples' },
            { num: '5 ★', label: 'Avg. Rating' },
            { num: '6 yr', label: 'In the Craft' },
          ].map(s => (
            <div key={s.label}>
              <div className="font-heading text-2xl md:text-3xl text-background">{s.num}</div>
              <div className="font-body text-[10px] tracking-[0.15em] uppercase text-background/30 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 right-8 md:right-12 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <motion.div
          className="w-px h-12 bg-background/30 origin-top"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="font-body text-[9px] tracking-[0.2em] uppercase text-background/30">Scroll</span>
      </motion.div>
    </section>
  );
}
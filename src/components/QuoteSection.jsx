import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const BRIDAL_IMG = 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/d7b805c46_generated_b1bf3990.png';

export default function QuoteSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const imgY = useTransform(smooth, [0, 1], ['-10%', '15%']);
  const imgScale = useTransform(smooth, [0, 1], [1.1, 1.0]);
  const quoteY = useTransform(smooth, [0, 1], ['8%', '-12%']);
  const quoteOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative h-[90vh] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <img src={BRIDAL_IMG} alt="Bridal ring set" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/55" />
      </motion.div>
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
        style={{ y: quoteY, opacity: quoteOpacity }}
      >
        <div className="w-8 h-px bg-primary/60 mb-8" />
        <blockquote className="font-heading text-3xl md:text-5xl lg:text-6xl font-light italic text-white/90 max-w-4xl leading-tight">
          {'"Every ring we craft carries a promise — of love, beauty, and forever."'}
        </blockquote>
        <div className="w-8 h-px bg-primary/60 mt-8 mb-4" />
        <p className="font-body text-[10px] tracking-[0.25em] uppercase text-white/40">{"Amber & Co."}</p>
      </motion.div>
    </section>
  );
}
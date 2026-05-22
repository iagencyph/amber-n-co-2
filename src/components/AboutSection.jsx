import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView, useSpring } from 'framer-motion';

const ABOUT_IMG = 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/0c16d011b_generated_e86d592c.png';

export default function AboutSection() {
  const ref = useRef(null);
  const textRef = useRef(null);
  const inView = useInView(textRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });
  const imgY = useTransform(smooth, [0, 1], ['-5%', '10%']);
  const textY = useTransform(smooth, [0, 1], ['5%', '-5%']);

  return (
    <section id="about" ref={ref} className="py-32 md:py-48 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            ref={textRef}
            style={{ y: textY }}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 md:order-1"
          >
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-4">Our Story</p>
            <h2 className="font-heading text-4xl md:text-6xl font-light text-foreground leading-tight mb-8">
              Crafted with<br /><em>Intention</em>
            </h2>
            <p className="font-body text-sm font-light text-foreground/50 leading-relaxed mb-6">
              {"Amber & Co. was born from a deep love of fine jewelry and the belief that everyone deserves something truly extraordinary. We specialize in moissanite and diamond rings — stones that capture light like nothing else."}
            </p>
            <p className="font-body text-sm font-light text-foreground/50 leading-relaxed">
              Each ring is made with intention: precise settings, hand-selected stones, and mountings built to outlast everything.
            </p>
          </motion.div>

          <motion.div className="relative overflow-hidden order-1 md:order-2" style={{ y: imgY }}>
            <img src={ABOUT_IMG} alt="Jewelry atelier craftsmanship" className="w-full aspect-[3/4] object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, useSpring } from 'framer-motion';
import Lightbox from './Lightbox';

const SIG_IMG = 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/934fc087c_generated_e8667b69.png';

const SIG_IMAGES = [{ img: SIG_IMG, name: 'The East-West Marquise', detail: 'Yellow Gold · Marquise Cut', price: '₱82,000' }];

export default function SignatureSection() {
  const ref = useRef(null);
  const textRef = useRef(null);
  const [lightbox, setLightbox] = useState(false);
  const inView = useInView(textRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });
  const imgY = useTransform(smooth, [0, 1], ['-5%', '10%']);
  const textY = useTransform(smooth, [0, 1], ['5%', '-8%']);

  return (
    <section id="signature" ref={ref} className="relative py-32 md:py-48 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            className="relative overflow-hidden cursor-pointer group"
            style={{ y: imgY }}
            onClick={() => setLightbox(true)}
          >
            <img src={SIG_IMG} alt="East-West Marquise ring" className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-105" />
            <motion.div
              className="absolute inset-0 bg-foreground/30 flex items-center justify-center"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-body text-[10px] tracking-[0.2em] uppercase text-background border border-background/50 px-4 py-2">View</span>
            </motion.div>
          </motion.div>

          <motion.div
            ref={textRef}
            style={{ y: textY }}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-4">01 · Signature Piece</p>
            <h2 className="font-heading text-4xl md:text-6xl font-light text-foreground leading-tight mb-6">
              The East-West<br /><em>Marquise</em>
            </h2>
            <p className="font-body text-sm font-light text-foreground/50 leading-relaxed mb-8">
              Worn sideways for maximum impact. This east-west marquise in yellow gold is our most photographed ring — striking, modern, and utterly unforgettable.
            </p>
            <p className="font-heading text-3xl text-primary mb-8">₱82,000</p>
            <span className="font-body text-xs tracking-[0.15em] uppercase px-8 py-4 bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90 transition-all duration-500 inline-block">
              Inquire Now
            </span>
          </motion.div>
        </div>
      </div>

      {lightbox && (
        <Lightbox images={SIG_IMAGES} currentIndex={0} onClose={() => setLightbox(false)} onPrev={() => {}} onNext={() => {}} />
      )}
    </section>
  );
}
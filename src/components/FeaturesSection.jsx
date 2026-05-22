import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Diamond, Hand, Heart } from 'lucide-react';

const features = [
  { icon: Diamond, num: '01', title: 'Exceptional Stones', desc: 'We source only the finest moissanite and lab diamonds — stones that rival naturals in brilliance, fire, and clarity.' },
  { icon: Hand, num: '02', title: 'Masterful Craft', desc: 'Every ring is precision-set by hand. Platinum, 18K white gold, rose gold, and yellow gold — your choice.' },
  { icon: Heart, num: '03', title: 'Yours Forever', desc: 'Custom sizing, bespoke designs, and lifetime servicing — because your ring should last a lifetime.' },
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="border-t border-border pt-8">
        <span className="font-body text-[10px] tracking-[0.2em] uppercase text-primary">{feature.num}</span>
        <feature.icon className="w-5 h-5 text-primary mt-6 mb-4" strokeWidth={1.2} />
        <h3 className="font-heading text-2xl md:text-3xl font-light text-foreground mb-4">{feature.title}</h3>
        <p className="font-body text-sm font-light text-foreground/50 leading-relaxed">{feature.desc}</p>
      </div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);

  return (
    <section ref={ref} className="relative py-32 md:py-48 bg-secondary overflow-hidden">
      <motion.div className="absolute inset-0 opacity-30" style={{ y: bgY }}>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-4">{"Why Amber & Co."}</p>
        <h2 className="font-heading text-4xl md:text-6xl font-light text-foreground mb-20">
          The <em>Difference</em>
        </h2>
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          {features.map((f, i) => <FeatureCard key={f.num} feature={f} index={i} />)}
        </div>
      </div>
    </section>
  );
}
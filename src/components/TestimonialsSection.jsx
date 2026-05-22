import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  { text: 'The marquise ring exceeded every expectation. The stone\'s fire is unreal — everyone keeps asking where I got it.', author: 'Samantha R.', loc: 'Makati' },
  { text: 'My fiancée cried when she opened the box. The pear solitaire is absolutely perfect. Amber & Co. is in a class of their own.', author: 'Miguel A.', loc: 'BGC' },
  { text: 'I was skeptical about moissanite but the quality is indistinguishable — and it made our dream ring actually possible.', author: 'Christine L.', loc: 'Quezon City' },
];

function ReviewCard({ review, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-border pt-8"
    >
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />)}
      </div>
      <p className="font-heading text-xl md:text-2xl font-light italic text-foreground leading-relaxed mb-8">
        "{review.text}"
      </p>
      <div>
        <p className="font-body text-sm font-medium text-foreground">{review.author}</p>
        <p className="font-body text-xs text-foreground/40 mt-0.5">{review.loc}</p>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="py-32 md:py-48 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-4">Client Stories</p>
        <h2 className="font-heading text-4xl md:text-6xl font-light text-foreground mb-20">
          Words of <em>Love</em>
        </h2>
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          {reviews.map((r, i) => <ReviewCard key={i} review={r} index={i} />)}
        </div>
      </div>
    </section>
  );
}
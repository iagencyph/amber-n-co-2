import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';
import Lightbox from './Lightbox';

const RINGS = [
  { id: 'pear-solitaire', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/6690af239_generated_f2eb7366.png', name: 'Pear Solitaire', detail: '4ct Pear · Thin Pavé Band', price: '₱88,000', numericPrice: 88000 },
  { id: 'oval-three-stone', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/d44785254_generated_7c8fc46c.png', name: 'Oval Three-Stone', detail: '5ct Center · Side Diamonds', price: '₱110,000', numericPrice: 110000 },
  { id: 'cushion-halo', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/bc06c9fdc_generated_bd2dbf68.png', name: 'Cushion Halo', detail: '2ct Round · Square Halo', price: '₱75,000', numericPrice: 75000 },
  { id: 'amour-heart', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/9ee0b5ec1_generated_a1f18d78.png', name: 'Amour Heart', detail: 'Heart-Shape · Solitaire Band', price: '₱98,000', numericPrice: 98000 },
  { id: 'radiant-trilogy', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/dd5bd0f5a_generated_f02a9a13.png', name: 'Radiant Trilogy', detail: 'Radiant · Pear Sides · Gold', price: '₱125,000', numericPrice: 125000 },
  { id: 'eternity-band', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/fe9f3bb3c_generated_805ec575.png', name: 'Eternity Band', detail: 'Emerald-Cut · Channel Set', price: '₱185,000', numericPrice: 185000 },
  { id: 'marquise-rose', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/a1467a077_generated_image.png', name: 'Marquise Rose', detail: 'Marquise Cut · Rose Gold', price: '₱82,000', numericPrice: 82000 },
  { id: 'princess-platinum', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/e1077c39b_generated_image.png', name: 'Princess Solitaire', detail: 'Princess Cut · Platinum', price: '₱95,000', numericPrice: 95000 },
  { id: 'vintage-halo', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/d977db175_generated_image.png', name: 'Vintage Halo', detail: 'Emerald Cut · Yellow Gold Halo', price: '₱115,000', numericPrice: 115000 },
  { id: 'twisted-vine', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/7ecdd36ea_generated_image.png', name: 'Twisted Vine', detail: 'Nature-Inspired · White Gold', price: '₱79,000', numericPrice: 79000 },
  { id: 'trio-oval', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/ea89895e7_generated_image.png', name: 'Trio Oval', detail: 'Three Stone Oval · Platinum', price: '₱132,000', numericPrice: 132000 },
  { id: 'pave-rose', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/cd1766fa9_generated_image.png', name: 'Pavé Band', detail: 'Round Brilliant · Rose Gold Pavé', price: '₱68,000', numericPrice: 68000 },
  { id: 'asscher-deco', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/404ce95f9_generated_image.png', name: 'Art Deco Asscher', detail: 'Asscher Cut · Art Deco Setting', price: '₱145,000', numericPrice: 145000 },
  { id: 'trillion-bezel', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/c8e9345d2_generated_image.png', name: 'Trillion Bezel', detail: 'Trillion Cut · Yellow Gold Bezel', price: '₱88,000', numericPrice: 88000 },
  { id: 'cathedral', img: 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/45ccb63a6_generated_image.png', name: 'Cathedral Classic', detail: 'Round Brilliant · Cathedral Setting', price: '₱105,000', numericPrice: 105000 },
];

function RingCard({ ring, index, onView, onAddToCart }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isOdd = index % 2 === 1;
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(ring);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group ${isOdd ? 'md:mt-20' : ''}`}
    >
      <div
        className="relative overflow-hidden bg-secondary/50 cursor-pointer"
        onClick={() => onView(index)}
      >
        <motion.img
          src={ring.img}
          alt={ring.name}
          className="w-full aspect-[4/5] object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute inset-0 bg-foreground/20 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <span className="font-body text-[10px] tracking-[0.2em] uppercase text-background border border-background/40 px-4 py-2">
            View
          </span>
        </motion.div>
      </div>

      <div className="mt-4">
        <h3 className="font-heading text-xl md:text-2xl font-light text-foreground">{ring.name}</h3>
        <p className="font-body text-xs tracking-wide text-foreground/40 mt-1">{ring.detail}</p>
        <div className="flex items-center justify-between mt-3">
          <p className="font-heading text-lg text-primary">{ring.price}</p>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 font-body text-[10px] tracking-[0.12em] uppercase px-4 py-2 border transition-all duration-300 ${added ? 'border-primary text-primary' : 'border-border text-foreground/50 hover:border-primary hover:text-primary'}`}
          >
            {added ? <Check size={11} /> : <ShoppingBag size={11} />}
            {added ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function CollectionSection({ addToCart }) {
  const sectionRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const labelY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section id="collection" ref={sectionRef} className="relative py-32 md:py-48 bg-background overflow-hidden">
      <motion.div
        className="absolute top-20 left-0 right-0 flex justify-center pointer-events-none select-none"
        style={{ y: labelY }}
      >
        <span className="font-heading text-[8rem] md:text-[16rem] font-light text-foreground/[0.03] leading-none whitespace-nowrap">
          Collection
        </span>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        <div className="mb-20">
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-4">Fine Jewelry</p>
          <h2 className="font-heading text-4xl md:text-6xl font-light text-foreground">
            The <em>Collection</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {RINGS.map((r, i) => (
            <RingCard
              key={r.id}
              ring={r}
              index={i}
              onView={(idx) => setLightboxIndex(idx)}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={RINGS}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex(i => (i - 1 + RINGS.length) % RINGS.length)}
          onNext={() => setLightboxIndex(i => (i + 1) % RINGS.length)}
        />
      )}
    </section>
  );
}
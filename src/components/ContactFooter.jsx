import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const LOGO_URL = 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/cf3055228_a58e8d03-83c4-45fe-9c09-0bffca4370cd.png';

export default function ContactFooter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-32 md:py-48">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-background/40 mb-4">Get in Touch</p>
          <h2 className="font-heading text-4xl md:text-6xl font-light text-background leading-tight mb-8">
            Begin Your<br /><em>Story</em>
          </h2>
          <p className="font-body text-sm font-light text-background/50 leading-relaxed mb-12">
            {"Ready to find your forever ring? We'd love to help you design the perfect piece. Reach out and let's start the conversation."}
          </p>

          <form className="space-y-8" onSubmit={e => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-8">
              <input type="text" placeholder="First Name" className="bg-transparent border-b border-background/20 focus:border-background/60 pb-3 font-body text-sm text-background placeholder:text-background/30 outline-none transition-colors" />
              <input type="text" placeholder="Last Name" className="bg-transparent border-b border-background/20 focus:border-background/60 pb-3 font-body text-sm text-background placeholder:text-background/30 outline-none transition-colors" />
            </div>
            <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-background/20 focus:border-background/60 pb-3 font-body text-sm text-background placeholder:text-background/30 outline-none transition-colors" />
            <textarea placeholder="Tell us about your dream ring..." rows={3} className="w-full bg-transparent border-b border-background/20 focus:border-background/60 pb-3 font-body text-sm text-background placeholder:text-background/30 outline-none transition-colors resize-none" />
            <div className="flex gap-4">
              <button className="font-body text-xs tracking-[0.15em] uppercase px-10 py-4 border border-background/30 text-background hover:bg-background hover:text-foreground transition-all duration-500">
                Send Inquiry
              </button>
              <Link to="/checkout" className="font-body text-xs tracking-[0.15em] uppercase px-8 py-4 bg-primary text-background hover:bg-primary/90 transition-all duration-500 flex items-center">
                Shop Now
              </Link>
            </div>
          </form>
        </motion.div>
      </div>

      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <img src={LOGO_URL} alt="Amber and Co." className="h-8 w-auto brightness-0 invert opacity-40" />
          <p className="font-body text-[10px] tracking-[0.1em] uppercase text-background/30">
            {"Amber & Co. · Fine Moissanite & Diamond Jewelry · Philippines"}
          </p>
        </div>
      </div>
    </footer>
  );
}
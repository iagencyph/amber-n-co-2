import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';

const LOGO_URL = 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/cf3055228_a58e8d03-83c4-45fe-9c09-0bffca4370cd.png';

const navLinks = [
  { label: 'Collection', href: '#collection' },
  { label: 'Signature', href: '#signature' },
  { label: 'Our Story', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ cartCount = 0, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        animate={{
          backgroundColor: scrolled ? 'rgba(249,247,242,0.96)' : 'rgba(0,0,0,0)',
          backdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.4 }}
        style={{ boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.06)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          <button onClick={() => scrollTo('#hero')} className="flex-shrink-0">
            <img src={LOGO_URL} alt="Amber and Co." className="h-10 md:h-12 w-auto object-contain" />
          </button>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(l => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="font-body text-xs tracking-[0.15em] uppercase text-foreground/60 hover:text-primary transition-colors duration-300"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-1.5 font-body text-xs tracking-[0.1em] uppercase text-foreground/60 hover:text-primary transition-colors duration-300"
            >
              <ShoppingBag size={18} strokeWidth={1.2} />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-primary text-primary-foreground font-body text-[9px] flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
              <span className="hidden md:inline">View Cart</span>
            </button>
            <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} strokeWidth={1} /> : <Menu size={22} strokeWidth={1} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map(l => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="font-heading text-3xl font-light text-foreground/80 hover:text-primary transition-colors"
              >
                {l.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
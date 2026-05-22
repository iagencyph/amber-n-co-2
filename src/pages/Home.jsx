import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import CollectionSection from '../components/CollectionSection';
import SignatureSection from '../components/SignatureSection';
import QuoteSection from '../components/QuoteSection';
import TestimonialsSection from '../components/TestimonialsSection';
import AboutSection from '../components/AboutSection';
import ContactFooter from '../components/ContactFooter';
import CartDrawer from '../components/CartDrawer';

export default function Home() {
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('amber_cart') || '[]'); } catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('amber_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (ring) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === ring.id);
      if (existing) return prev.map(i => i.id === ring.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...ring, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCartItems(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="font-body bg-background text-foreground">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <HeroSection />
      <FeaturesSection />
      <CollectionSection addToCart={addToCart} />
      <SignatureSection />
      <QuoteSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactFooter />
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />
    </div>
  );
}
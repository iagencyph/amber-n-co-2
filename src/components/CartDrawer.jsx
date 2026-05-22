import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose, cartItems, onRemove, onUpdateQty }) {
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + item.numericPrice * item.qty, 0);

  const goCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-foreground/30 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-background flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-border">
              <div>
                <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary">Your Selection</p>
                <h3 className="font-heading text-2xl font-light text-foreground mt-0.5">Cart</h3>
              </div>
              <button onClick={onClose} className="text-foreground/40 hover:text-foreground transition-colors">
                <X size={20} strokeWidth={1} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <ShoppingBag size={32} strokeWidth={1} className="text-foreground/20 mb-4" />
                  <p className="font-heading text-xl font-light text-foreground/40">Your cart is empty</p>
                  <p className="font-body text-xs text-foreground/30 mt-2">Add a ring to begin</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-5 border-b border-border pb-6"
                  >
                    <img src={item.img} alt={item.name} className="w-20 h-20 object-cover flex-shrink-0 bg-secondary" />
                    <div className="flex-1 min-w-0">
                      <p className="font-heading text-lg font-light text-foreground leading-tight">{item.name}</p>
                      <p className="font-body text-xs text-foreground/40 mt-0.5">{item.detail}</p>
                      <p className="font-heading text-base text-primary mt-1">{item.price}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <button onClick={() => onUpdateQty(item.id, item.qty - 1)} className="w-6 h-6 flex items-center justify-center border border-border hover:border-primary text-foreground/50 transition-colors">
                          <Minus size={10} />
                        </button>
                        <span className="font-body text-sm w-4 text-center">{item.qty}</span>
                        <button onClick={() => onUpdateQty(item.id, item.qty + 1)} className="w-6 h-6 flex items-center justify-center border border-border hover:border-primary text-foreground/50 transition-colors">
                          <Plus size={10} />
                        </button>
                        <button onClick={() => onRemove(item.id)} className="ml-auto font-body text-[10px] tracking-wide text-foreground/30 hover:text-foreground transition-colors">
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="px-8 py-6 border-t border-border space-y-4">
                <div className="flex justify-between">
                  <span className="font-body text-sm text-foreground/50">Total</span>
                  <span className="font-heading text-xl text-foreground">₱{total.toLocaleString()}</span>
                </div>
                <button
                  onClick={goCheckout}
                  className="w-full font-body text-xs tracking-[0.15em] uppercase py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
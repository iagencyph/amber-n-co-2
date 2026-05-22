import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, Check, Lock, Upload } from 'lucide-react';

const LOGO = 'https://media.base44.com/images/public/6a108df82917cc6b5a7e82ed/cf3055228_a58e8d03-83c4-45fe-9c09-0bffca4370cd.png';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa · Mastercard' },
  { id: 'gcash', label: 'GCash', sub: 'Instant transfer' },
  { id: 'maya', label: 'Maya', sub: 'Instant transfer' },
];

const EWallet = ({ name, receipt, setReceipt }) => (
  <motion.div
    key={name}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="space-y-5"
  >
    <div className="bg-secondary p-6 space-y-3">
      <p className="font-body text-sm text-foreground/70">Send payment to:</p>
      <p className="font-heading text-2xl text-foreground">0917 000 0000</p>
      <p className="font-body text-xs text-foreground/50">AMBER A. — Amber and Co.</p>
      <ol className="font-body text-xs text-foreground/50 space-y-1 list-decimal ml-4 mt-4">
        <li>{"Open " + name + " → Send Money"}</li>
        <li>Enter number above and your total</li>
        <li>Your name and item as reference</li>
        <li>Upload receipt screenshot below</li>
      </ol>
    </div>
    <label className="flex items-center gap-3 cursor-pointer border border-dashed border-border p-4 hover:border-primary transition-colors">
      <Upload size={16} className="text-foreground/30" />
      <span className="font-body text-xs text-foreground/40">{receipt ? receipt.name : 'Upload payment screenshot'}</span>
      <input type="file" accept="image/*" className="hidden" onChange={e => setReceipt(e.target.files[0])} />
    </label>
  </motion.div>
);

export default function Checkout() {
  const cartItems = (() => { try { return JSON.parse(localStorage.getItem('amber_cart') || '[]'); } catch { return []; } })();
  const cartTotal = cartItems.reduce((s, i) => s + i.numericPrice * i.qty, 0);
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState('card');
  const [receipt, setReceipt] = useState(null);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', street: '', city: '', province: '', zip: '' });

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const inputClass = "w-full bg-transparent border-b border-border focus:border-primary pb-3 font-body text-sm text-foreground placeholder:text-foreground/30 outline-none transition-colors";

  if (step === 3) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 rounded-full border border-primary flex items-center justify-center mx-auto mb-8">
            <Check className="w-6 h-6 text-primary" strokeWidth={1.5} />
          </div>
          <h2 className="font-heading text-4xl font-light text-foreground mb-4">Order Received</h2>
          <p className="font-body text-sm text-foreground/50 leading-relaxed mb-10">
            Thank you for choosing Amber and Co. Our team will contact you within 24 hours to confirm your ring details.
          </p>
          <Link to="/" className="font-body text-xs tracking-[0.15em] uppercase text-primary hover:text-foreground transition-colors">
            Return to Collection
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
          <Link to="/">
            <img src={LOGO} alt="Amber and Co." className="h-10 w-auto" style={{ mixBlendMode: 'multiply' }} />
          </Link>
          <div className="flex items-center gap-2 text-foreground/30">
            <Lock size={12} />
            <span className="font-body text-[10px] tracking-[0.15em] uppercase">Secure Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 py-12 md:py-20 grid md:grid-cols-[1fr_360px] gap-12 md:gap-16">
        <div>
          {/* Steps indicator */}
          <div className="flex items-center gap-4 mb-12">
            {['Contact', 'Payment'].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center font-body text-[10px] transition-colors ${step > i + 1 ? 'bg-primary border-primary' : step === i + 1 ? 'border-primary text-primary' : 'border-border text-foreground/30'}`}>
                  {step > i + 1 ? <Check size={10} /> : i + 1}
                </div>
                <span className={`font-body text-xs tracking-[0.1em] uppercase ${step === i + 1 ? 'text-foreground' : 'text-foreground/30'}`}>{s}</span>
                {i < 1 && <div className="w-8 h-px bg-border mx-1" />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-10"
              >
                <div>
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-6">Contact Information</p>
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-6">
                      <input placeholder="First Name" className={inputClass} value={form.firstName} onChange={set('firstName')} />
                      <input placeholder="Last Name" className={inputClass} value={form.lastName} onChange={set('lastName')} />
                    </div>
                    <input placeholder="Email" type="email" className={inputClass} value={form.email} onChange={set('email')} />
                    <input placeholder="Phone" type="tel" className={inputClass} value={form.phone} onChange={set('phone')} />
                  </div>
                </div>
                <div>
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-6">Shipping Address</p>
                  <div className="space-y-8">
                    <input placeholder="Street Address" className={inputClass} value={form.street} onChange={set('street')} />
                    <div className="grid grid-cols-2 gap-6">
                      <input placeholder="City" className={inputClass} value={form.city} onChange={set('city')} />
                      <input placeholder="Province" className={inputClass} value={form.province} onChange={set('province')} />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <input placeholder="ZIP Code" className={inputClass} value={form.zip} onChange={set('zip')} />
                      <div className="border-b border-border pb-3">
                        <select className="w-full bg-transparent font-body text-sm text-foreground/50 outline-none">
                          <option>Philippines</option>
                          <option>Singapore</option>
                          <option>UAE</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="font-body text-xs tracking-[0.15em] uppercase px-10 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300">
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-10"
              >
                <button onClick={() => setStep(1)} className="flex items-center gap-2 font-body text-xs tracking-[0.1em] uppercase text-foreground/40 hover:text-foreground transition-colors">
                  <ChevronLeft size={14} /> Back
                </button>

                <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary">Payment Method</p>

                <div className="space-y-3">
                  {PAYMENT_METHODS.map(pm => (
                    <button
                      key={pm.id}
                      onClick={() => setMethod(pm.id)}
                      className={`w-full flex items-center justify-between p-5 border transition-all duration-300 ${method === pm.id ? 'border-primary' : 'border-border hover:border-foreground/30'}`}
                    >
                      <div className="text-left">
                        <p className="font-body text-sm text-foreground">{pm.label}</p>
                        <p className="font-body text-xs text-foreground/40 mt-0.5">{pm.sub}</p>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 transition-colors ${method === pm.id ? 'border-primary bg-primary' : 'border-border'}`} />
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {method === 'card' && (
                    <motion.div key="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                      <div className="flex gap-3">
                        {['VISA', 'MC', 'AMEX'].map(c => (
                          <span key={c} className="font-body text-[10px] tracking-[0.1em] border border-border px-3 py-1.5 text-foreground/40">{c}</span>
                        ))}
                      </div>
                      <input placeholder="Cardholder Name" className={inputClass} />
                      <input placeholder="Card Number" className={inputClass} />
                      <div className="grid grid-cols-2 gap-6">
                        <input placeholder="MM / YY" className={inputClass} />
                        <input placeholder="CVV" className={inputClass} />
                      </div>
                    </motion.div>
                  )}
                  {method === 'gcash' && <EWallet name="GCash" receipt={receipt} setReceipt={setReceipt} />}
                  {method === 'maya' && <EWallet name="Maya" receipt={receipt} setReceipt={setReceipt} />}
                </AnimatePresence>

                <button
                  onClick={() => setStep(3)}
                  className="w-full font-body text-xs tracking-[0.15em] uppercase px-10 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Lock size={12} /> Complete Purchase
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <div className="md:sticky md:top-12 h-fit">
          <div className="bg-secondary p-8 space-y-6">
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary">Order Summary</p>
            <div className="border-t border-border pt-6 space-y-4">
              {cartItems.length === 0 ? (
                <p className="font-body text-xs text-foreground/40">No items in cart</p>
              ) : cartItems.map(item => (
                <div key={item.id} className="flex justify-between gap-3">
                  <div className="flex gap-3 min-w-0">
                    <img src={item.img} alt={item.name} className="w-12 h-12 object-cover flex-shrink-0 bg-secondary" />
                    <div className="min-w-0">
                      <p className="font-body text-sm text-foreground truncate">{item.name}</p>
                      <p className="font-body text-xs text-foreground/40 mt-0.5">Qty: {item.qty}</p>
                    </div>
                  </div>
                  <p className="font-heading text-base text-foreground flex-shrink-0">{item.price}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-3">
              <div className="flex justify-between font-body text-xs text-foreground/50">
                <span>Subtotal</span><span>₱{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-body text-xs text-foreground/50">
                <span>Shipping</span><span>Free</span>
              </div>
              <div className="flex justify-between font-body text-xs text-foreground/50">
                <span>Insurance</span><span>Included</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3">
                <span className="font-body text-sm text-foreground">Total</span>
                <span className="font-heading text-xl text-foreground">₱{cartTotal.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-foreground/30">
              <Lock size={10} />
              <span className="font-body text-[10px]">SSL Encrypted · Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
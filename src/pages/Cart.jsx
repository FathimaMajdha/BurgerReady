import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, Check } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { useCart } from "../context/CartContext";

export function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal } = useCart();
  const [placed, setPlaced] = useState(false);
  const delivery = subtotal > 25 || subtotal === 0 ? 0 : 3.99;
  const tax = subtotal * 0.08;
  const total = subtotal + delivery + tax;

  const checkout = () => {
    setPlaced(true);
    clearCart();
  };

  return (
    <div>
      <Navbar />
      <main className="pt-12 pb-24 min-h-[70vh]">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl font-display tracking-wide">
            Your <span className="text-primary">Bag</span>
          </motion.h1>

          <AnimatePresence mode="wait">
            {placed ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-12 bg-card border border-border rounded-3xl p-12 text-center"
              >
                <div className="inline-flex p-4 rounded-full bg-primary text-primary-foreground mb-4">
                  <Check className="size-8" />
                </div>
                <h2 className="text-3xl font-display tracking-wide">Order placed!</h2>
                <p className="text-muted-foreground mt-2">We're firing up the grill. Your burgers will be ready in 30 minutes.</p>
                <Link to="/menu" className="mt-6 inline-flex bg-foreground text-background px-6 py-3 rounded-full font-semibold hover:bg-primary transition-colors">
                  Order more
                </Link>
              </motion.div>
            ) : cartItems.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-12 bg-card border border-border rounded-3xl p-12 text-center"
              >
                <ShoppingBag className="size-12 mx-auto text-muted-foreground" />
                <p className="mt-4 text-lg text-muted-foreground">Your bag is empty.</p>
                <Link to="/menu" className="mt-6 inline-flex bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold">
                  Browse menu
                </Link>
              </motion.div>
            ) : (
              <motion.div key="cart" className="mt-10 grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  <AnimatePresence>
                    {cartItems.map((row) => (
                      <motion.div
                        key={row.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-card border border-border rounded-2xl p-4 flex gap-4 items-center"
                      >
                        <img src={row.item.image} alt={row.item.name} width={96} height={96} loading="lazy" className="size-24 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display text-xl tracking-wide truncate">{row.item.name}</h3>
                          <p className="text-sm text-muted-foreground">${row.item.price.toFixed(2)} each</p>
                        </div>
                        <div className="flex items-center gap-2 bg-secondary rounded-full p-1">
                          <button onClick={() => updateQuantity(row.id, row.qty - 1)} className="size-8 rounded-full bg-background hover:bg-primary hover:text-primary-foreground flex items-center justify-center">
                            <Minus className="size-4" />
                          </button>
                          <span className="w-6 text-center font-semibold">{row.qty}</span>
                          <button onClick={() => updateQuantity(row.id, row.qty + 1)} className="size-8 rounded-full bg-background hover:bg-primary hover:text-primary-foreground flex items-center justify-center">
                            <Plus className="size-4" />
                          </button>
                        </div>
                        <div className="w-20 text-right font-bold">${row.total.toFixed(2)}</div>
                        <button onClick={() => removeFromCart(row.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive p-2">
                          <Trash2 className="size-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <motion.aside layout className="bg-foreground text-background rounded-3xl p-8 h-fit sticky top-24">
                  <h3 className="text-2xl font-display tracking-wide">Order Summary</h3>
                  <dl className="mt-6 space-y-3 text-sm">
                    <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                    <Row label="Delivery" value={delivery === 0 ? "FREE" : `$${delivery.toFixed(2)}`} />
                    <Row label="Tax" value={`$${tax.toFixed(2)}`} />
                  </dl>
                  <div className="my-6 border-t border-background/20" />
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm opacity-70">Total</span>
                    <span className="text-3xl font-bold">${total.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={checkout}
                    className="mt-6 w-full bg-primary text-primary-foreground rounded-full py-4 font-semibold hover:scale-[1.02] transition-transform"
                  >
                    Checkout
                  </button>
                  {subtotal < 25 && subtotal > 0 && (
                    <p className="mt-3 text-xs opacity-70 text-center">
                      Add ${(25 - subtotal).toFixed(2)} more for free delivery
                    </p>
                  )}
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <dt className="opacity-70">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
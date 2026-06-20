import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Flame } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Navbar() {
  const { cartCount } = useCart();
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div whileHover={{ rotate: 20 }} className="p-2 rounded-full bg-primary text-primary-foreground">
            <Flame className="size-5" />
          </motion.div>
          <span className="text-2xl tracking-wider font-display">
            burger<span className="text-primary">Ready</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/menu" className="hover:text-primary transition-colors">Menu</Link>
          <a href="/#about" className="hover:text-primary transition-colors">About</a>
          <a href="/#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>
        <Link to="/cart" className="relative inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-sm font-semibold hover:bg-primary transition-colors">
          <ShoppingBag className="size-4" />
          Cart
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-accent text-accent-foreground rounded-full size-5 text-xs flex items-center justify-center font-bold"
            >
              {cartCount}
            </motion.span>
          )}
        </Link>
      </div>
    </motion.header>
  );
}
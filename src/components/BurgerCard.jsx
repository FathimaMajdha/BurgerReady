import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export function BurgerCard({ item, index = 0 }) {
  const { addToCart } = useCart();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group bg-card rounded-3xl p-5 border border-border shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
        {item.tag && (
          <span className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
            {item.tag}
          </span>
        )}
        <motion.img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1, rotate: -3 }}
          transition={{ duration: 0.4 }}
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-display tracking-wide">{item.name}</h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-2xl font-bold">${item.price.toFixed(2)}</span>
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => addToCart(item.id)}
          className="inline-flex items-center gap-1.5 bg-foreground text-background px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary transition-colors"
        >
          <Plus className="size-4" /> Add
        </motion.button>
      </div>
    </motion.div>
  );
}
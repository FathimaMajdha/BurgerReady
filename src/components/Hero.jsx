import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import heroBurger from "../assets/hero-burger.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background blobs */}
      <motion.div
        className="absolute -top-32 -right-32 size-[500px] rounded-full bg-primary/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-40 -left-32 size-[400px] rounded-full bg-accent/30 blur-3xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="mx-auto max-w-7xl px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-12 items-center relative">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-accent/30 border border-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
          >
            <Star className="size-3 fill-current" /> Rated #1 in town
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-6xl md:text-8xl font-display leading-[0.9] tracking-wide"
          >
            Burgers
            <br />
            <span className="text-primary">Ready</span> to{" "}
            <span className="italic font-body font-light">devour.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-lg text-muted-foreground max-w-md"
          >
            Flame-grilled, hand-pressed patties stacked between pillowy buns. Order online and we'll have it hot at your door in 30 minutes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 font-semibold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
            >
              Order Now
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#menu-preview"
              className="inline-flex items-center gap-2 rounded-full border-2 border-foreground px-8 py-4 font-semibold hover:bg-foreground hover:text-background transition-colors"
            >
              View Menu
            </a>
          </motion.div>

          <div className="mt-12 flex items-center gap-8 text-sm">
            <Stat n="50k+" l="Happy Bites" />
            <Stat n="4.9★" l="Rating" />
            <Stat n="30min" l="Delivery" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/30 blur-3xl scale-90 rounded-full" />
            <img
              src={heroBurger}
              alt="Signature double cheeseburger with melted cheddar and fresh toppings"
              width={600}
              height={600}
              className="relative w-[420px] md:w-[520px] drop-shadow-2xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute top-10 -left-4 bg-card rounded-2xl shadow-xl p-4 border border-border"
          >
            <div className="text-xs text-muted-foreground">Today's special</div>
            <div className="font-bold text-lg">-20% OFF</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 -right-2 bg-foreground text-background rounded-2xl shadow-xl p-4"
          >
            <div className="text-xs opacity-70">Free delivery over</div>
            <div className="font-bold text-lg">$25</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div className="bg-foreground text-background py-4 overflow-hidden border-y-4 border-primary">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap text-2xl font-display tracking-widest"
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12">
              <span>FLAME GRILLED</span>·<span>100% BEEF</span>·<span>FRESH DAILY</span>·<span>HOT & READY</span>·<span>HAND PRESSED</span>·<span>DELIVERED IN 30</span>·
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ n, l }) {
  return (
    <div>
      <div className="text-2xl font-bold font-display">{n}</div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{l}</div>
    </div>
  );
}
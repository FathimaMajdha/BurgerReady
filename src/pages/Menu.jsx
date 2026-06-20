import { motion } from "framer-motion";
import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { BurgerCard } from "../components/BurgerCard";
import { MENU } from "../data/menu";

const categories = [
  { id: "all", label: "All" },
  { id: "burger", label: "Burgers" },
  { id: "side", label: "Sides" },
  { id: "drink", label: "Drinks" },
];

export function Menu() {
  const [cat, setCat] = useState("all");
  const items = cat === "all" ? MENU : MENU.filter((m) => m.category === cat);

  return (
    <div>
      <Navbar />
      <main className="pt-12 pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary font-semibold uppercase tracking-widest text-sm">Our Menu</span>
            <h1 className="text-6xl md:text-7xl font-display tracking-wide mt-2">
              Pick your <span className="text-primary">favorite.</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl">Everything is made fresh to order. Tap add and we'll start cooking the moment you check out.</p>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  cat === c.id ? "bg-foreground text-background" : "bg-secondary hover:bg-secondary/70"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item, i) => (
              <BurgerCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
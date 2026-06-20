import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MENU } from "../data/menu";
import { BurgerCard } from "./BurgerCard";

export function FeaturedMenu() {
  const featured = MENU.filter((m) => m.category === "burger");
  return (
    <section id="menu-preview" className="py-24 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary font-semibold uppercase tracking-widest text-sm"
            >
              Our Signature
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-display tracking-wide mt-2"
            >
              Burger <span className="text-primary">Lineup</span>
            </motion.h2>
          </div>
          <Link to="/menu" className="text-sm font-semibold underline underline-offset-4 hover:text-primary">
            See full menu →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item, i) => (
            <BurgerCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
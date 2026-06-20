import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Sara K.", text: "The Smokehouse BBQ is dangerous. I've ordered it four times this week.", role: "Regular" },
  { name: "Daniel P.", text: "30 minutes, hot, perfectly stacked. This is what delivery should be.", role: "Foodie" },
  { name: "Mei L.", text: "The Portobello changed my mind about veggie burgers. Genuinely incredible.", role: "Vegetarian" },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-display tracking-wide text-center"
        >
          People keep <span className="text-primary">coming back.</span>
        </motion.h2>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background/5 backdrop-blur border border-background/10 rounded-3xl p-8"
            >
              <div className="flex gap-1 text-accent mb-4">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-current" />
                ))}
              </div>
              <p className="text-lg leading-relaxed">"{r.text}"</p>
              <footer className="mt-6">
                <div className="font-semibold">{r.name}</div>
                <div className="text-sm opacity-60">{r.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
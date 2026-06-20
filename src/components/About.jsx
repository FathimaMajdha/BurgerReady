import { motion } from "framer-motion";
import { Flame, Leaf, Clock, Truck } from "lucide-react";

const features = [
  { icon: Flame, title: "Flame Grilled", desc: "Real charcoal flame for that smoky char on every patty." },
  { icon: Leaf, title: "Fresh Daily", desc: "Local produce delivered every morning. Never frozen." },
  { icon: Clock, title: "Made to Order", desc: "We start cooking the moment you tap 'order'." },
  { icon: Truck, title: "30-Min Delivery", desc: "Hot and ready at your door, or it's on us." },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-semibold uppercase tracking-widest text-sm">Why burgerReady</span>
          <h2 className="text-5xl md:text-6xl font-display tracking-wide mt-2">
            Built for the
            <br />
            <span className="text-primary">burger obsessed.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-lg">
            Since day one, we've believed a great burger is non-negotiable. Premium beef, brioche baked in-house, and sauces we won't tell you the recipe to. We don't cut corners — we sear them.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-card rounded-2xl p-6 border border-border"
            >
              <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4">
                <f.icon className="size-6" />
              </div>
              <h3 className="font-display text-xl tracking-wide">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
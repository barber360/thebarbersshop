import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    text: "Best fade I've ever had. El-Khal is an artist — I won't go anywhere else.",
    name: "Ahmed R.",
  },
  {
    text: "Got my balayage done here and I'm obsessed. The team made me feel so welcome. Will definitely be back!",
    name: "Sara M.",
  },
  {
    text: "Great atmosphere, amazing team. My whole family comes here now — kids, my wife, and me.",
    name: "Jason T.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 uppercase">
              What Clients <span className="text-primary">Say</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mx-auto mb-6"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border p-8 flex flex-col"
            >
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 font-light leading-relaxed flex-1 mb-6 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 border-t border-border/50 pt-6">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                  <span className="text-primary font-bold font-display text-sm">{t.name[0]}</span>
                </div>
                <span className="font-bold text-foreground tracking-wider uppercase text-sm">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Top 5 Fade Styles for 2026",
    excerpt: "From classic tapers to ultra-clean skin fades, here are the cuts our barbers are seeing most this year — and how to ask for exactly what you want.",
  },
  {
    title: "How to Maintain Your Beard Between Visits",
    excerpt: "A great beard doesn't happen by accident. Our master barbers share their top tips for keeping your beard sharp, hydrated, and looking fresh between appointments.",
  },
  {
    title: "Women's Hair Color Trends We're Loving in Edmonton This Year",
    excerpt: "Balayage, glazing, and lived-in color are taking over. Discover the styles our stylists are most excited about bringing to life in 2026.",
  },
];

export function BlogTeaser() {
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
              From the <span className="text-primary">Blog</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-xl mx-auto font-light text-lg">
              Tips, trends, and grooming inspiration from the team at The Barbers Shop.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group bg-card border border-border flex flex-col"
            >
              <div className="h-48 bg-gradient-to-br from-[#1a1212] to-[#2a1a1a] flex items-center justify-center border-b border-border">
                <span className="text-primary/30 font-display font-bold text-5xl uppercase tracking-widest select-none">
                  TBS
                </span>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="font-display font-bold text-foreground text-xl mb-3 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-muted-foreground font-light text-sm leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs hover:gap-4 transition-all duration-300"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

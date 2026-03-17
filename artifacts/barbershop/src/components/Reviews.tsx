import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";

export function Reviews() {
  return (
    <section
      id="reviews"
      className="py-24 relative bg-background border-t border-border overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/review-bg.png)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background z-0" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 uppercase">
            Loved by Our <span className="text-primary">Clients</span>
          </h2>
          <div className="h-1 w-24 bg-muted-foreground mx-auto mb-10"></div>

          <div className="flex gap-1 text-primary mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-current" />
            ))}
          </div>

          <p className="text-muted-foreground text-lg font-light leading-relaxed mb-10 max-w-xl">
            Enjoyed your visit? Let the world know — your review helps other clients find us and means everything to our team.
          </p>

          <a
            href="https://www.google.com/search?q=The+Barbers+Shop+Reviews#lrd=0x53a02147aae04281:0xe81b29897559b2d2,3,,,,"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground font-bold tracking-widest uppercase text-sm transition-all duration-300 hover:bg-primary/90"
          >
            <ExternalLink className="w-5 h-5" />
            Leave Us a Review on Google
          </a>

          <p className="text-muted-foreground text-xs tracking-widest uppercase mt-6 font-bold">
            The Barbers Shop WEM · West Edmonton Mall
          </p>
        </motion.div>
      </div>
    </section>
  );
}

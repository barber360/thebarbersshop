import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/config";
import { Star } from "lucide-react";

export function Reviews() {
  return (
    <section 
      id="reviews" 
      className="py-24 relative bg-background border-t border-border overflow-hidden"
    >
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/review-bg.png)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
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
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-4xl font-display font-bold">5.0</span>
              <div className="flex gap-1 text-primary">
                <Star className="w-6 h-6 fill-current" />
                <Star className="w-6 h-6 fill-current" />
                <Star className="w-6 h-6 fill-current" />
                <Star className="w-6 h-6 fill-current" />
                <Star className="w-6 h-6 fill-current" />
              </div>
            </div>
            <p className="text-muted-foreground font-bold tracking-widest uppercase text-sm">
              Overall Google Rating
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {TESTIMONIALS.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card/80 backdrop-blur-sm border border-border p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex text-primary mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 font-light text-lg mb-6 leading-relaxed italic">
                "{review.text}"
              </p>
              <p className="text-foreground font-bold tracking-widest uppercase text-sm">
                — {review.author}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://maps.google.com/?q=8882+170+St+NW+Unit+1064,+Edmonton,+AB+T5T+4J2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-bold tracking-widest uppercase transition-all duration-300 hover:bg-primary/90"
          >
            Leave a Review
          </a>
        </div>
      </div>
    </section>
  );
}

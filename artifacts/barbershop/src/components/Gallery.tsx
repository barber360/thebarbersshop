import { motion } from "framer-motion";
import { Scissors, Instagram } from "lucide-react";
import { INSTAGRAM_URL } from "@/config";

const galleryImages = [
  "gallery-1.png",
  "gallery-2.png",
  "gallery-3.png",
  "gallery-4.png",
  "gallery-5.png",
  "gallery-6.png"
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 uppercase">
              Our <span className="text-primary">Work</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg mb-8">
              Follow us <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">@thebarbersshopwem</a>
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square group overflow-hidden border border-border"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/${img}`}
                alt={`Barbershop Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-50"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Scissors className="w-12 h-12 text-primary drop-shadow-lg" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-foreground text-foreground font-bold tracking-widest uppercase transition-all duration-300 hover:border-primary hover:text-primary"
          >
            <Instagram className="w-5 h-5" />
            View on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

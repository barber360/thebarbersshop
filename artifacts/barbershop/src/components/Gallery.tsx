import { useEffect } from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { INSTAGRAM_URL, INSTAGRAM_POSTS } from "@/config";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

export function Gallery() {
  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    } else {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => window.instgrm?.Embeds.process();
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section id="gallery" className="py-24 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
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
            <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg mb-2">
              Fresh cuts, straight from the chair.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-bold tracking-widest uppercase text-sm"
            >
              @thebarbersshopwem
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {INSTAGRAM_POSTS.map((url, index) => (
            <motion.div
              key={url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full max-w-[400px]"
            >
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={url}
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  margin: 0,
                  padding: 0,
                  width: "100%",
                  minWidth: "326px",
                }}
              />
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
            View More on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

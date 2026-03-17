import { useEffect } from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { INSTAGRAM_URL, INSTAGRAM_POSTS } from "@/config";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const photos = [
  { src: "images/shop-1.jpg", alt: "Hot towel treatment in progress" },
  { src: "images/shop-2.jpg", alt: "Barber at work" },
  { src: "images/shop-3.jpg", alt: "Straight razor beard line-up" },
  { src: "images/shop-4.jpg", alt: "Long beard haircut" },
  { src: "images/shop-5.jpg", alt: "Kids cut by Asala" },
  { src: "images/shop-6.jpg", alt: "Precision neck taper close-up" },
  { src: "images/shop-7.jpg", alt: "Classic slick back cut" },
  { src: "images/shop-8.jpg", alt: "Epic long beard trim" },
  { src: "images/shop-9.jpg", alt: "Kids before and after cut" },
];

const videos = [
  { src: "videos/shop-video-1.mp4" },
  { src: "videos/shop-video-2.mp4" },
  { src: "videos/shop-video-3.mp4" },
  { src: "videos/shop-video-4.mp4" },
  { src: "videos/shop-video-5.mp4" },
  { src: "videos/shop-video-6.mp4" },
  { src: "videos/shop-video-7.mp4" },
  { src: "videos/shop-video-8.mp4" },
  { src: "videos/shop-video-9.mp4" },
  { src: "videos/shop-video-10.mp4" },
  { src: "videos/shop-video-11.mp4" },
  { src: "videos/shop-video-12.mp4" },
  { src: "videos/shop-video-13.mp4" },
  { src: "videos/shop-video-14.mp4" },
  { src: "videos/shop-video-15.mp4" },
  { src: "videos/shop-video-16.mp4" },
  { src: "videos/shop-video-17.mp4" },
  { src: "videos/shop-video-18.mp4" },
];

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

        {/* Header */}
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

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4 mb-4">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative aspect-square overflow-hidden border border-border group"
            >
              <img
                src={`${import.meta.env.BASE_URL}${photo.src}`}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:brightness-75"
              />
            </motion.div>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 mb-16">
          {videos.map((video, index) => (
            <motion.div
              key={video.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-[9/16] overflow-hidden border border-border bg-black"
            >
              <video
                src={`${import.meta.env.BASE_URL}${video.src}`}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Instagram Reels */}
        {INSTAGRAM_POSTS.length > 0 && (
          <>
            <div className="text-center mb-10">
              <p className="text-muted-foreground uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2">
                <Instagram className="w-4 h-4 text-primary" />
                Latest from Instagram
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center mb-16">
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
          </>
        )}

        {/* CTA */}
        <div className="text-center">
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

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const VIDEO_URL = "https://thebarbersshop.ca/wp-content/uploads/2022/04/The-Barber-Shop-Web-Slider-Video.mp4";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        {/* Dark overlay matching original site's dark aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/40"></div>
        <div className="absolute inset-0 bg-background/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[1px] w-12 bg-primary"></span>
            <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm font-sans">
              West Edmonton Mall
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display text-foreground leading-tight mb-6 font-bold">
            Professional{" "}
            <span className="text-primary">Cuts.</span>
            <br />
            Classic{" "}
            <span className="text-primary">Style.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed font-light font-sans">
            Experience premium grooming in the heart of Edmonton. Where
            traditional barbering meets modern sophistication.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:7807608060"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold tracking-[0.15em] uppercase transition-all duration-300 hover:bg-primary/80 font-sans border border-primary"
            >
              <Phone className="w-5 h-5" />
              Book Appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 border border-foreground/40 text-foreground font-bold tracking-[0.15em] uppercase transition-all duration-300 hover:border-primary hover:text-primary font-sans"
            >
              View Services
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest text-muted-foreground uppercase font-sans">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <motion.div
            animate={{ top: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute left-0 right-0 h-1/2 bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}

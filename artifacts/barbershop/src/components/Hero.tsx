import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { HERO_VIDEO, BOOKING_URL } from "@/config";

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
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent"></div>
        <div className="absolute inset-0 bg-background/20"></div>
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
            <span className="text-muted-foreground font-bold tracking-[0.2em] uppercase text-sm font-sans">
              West Edmonton Mall &middot; Edmonton, AB
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display text-white leading-tight mb-6 font-bold">
            Precision Cuts.<br />
            Master Craftsmanship.
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-lg leading-relaxed font-light font-sans">
            Edmonton's Premier Barbershop & Salon — expert fades, beard trims, hot shaves, classic cuts, and women's haircuts & color. Everyone welcome.
          </p>

          <div className="mb-10">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/40 text-primary text-sm font-bold tracking-wider uppercase">
              ✂ Walk-Ins Welcome — Book Online to Guarantee Your Spot
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold tracking-[0.15em] uppercase transition-all duration-300 hover:bg-primary/90 font-sans"
            >
              <Phone className="w-5 h-5" />
              Book Now
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-white font-bold tracking-[0.15em] uppercase transition-all duration-300 hover:border-white hover:bg-white/5 font-sans"
            >
              View Services
            </a>
          </div>

          {/* Trust Bar */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-sans text-gray-300 font-medium">
            <div className="flex items-center gap-2">
              <span className="text-primary text-lg">📍</span> West Edmonton Mall
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary text-lg">☎</span> (780) 760-8060
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary text-lg">🕐</span> Mon–Sat 10–9 &nbsp;|&nbsp; Sun 11–6
            </div>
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
        <span className="text-xs tracking-widest text-white/50 uppercase font-sans">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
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

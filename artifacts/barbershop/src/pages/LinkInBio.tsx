import { Scissors, Calendar, Phone, MapPin, Instagram, Link as LinkIcon } from "lucide-react";
import { motion } from "framer-motion";
import { BOOKING_URL, INSTAGRAM_URL, PHONE } from "@/config";

export default function LinkInBio() {
  return (
    <main 
      className="min-h-screen bg-background relative flex flex-col items-center py-16 px-4"
    >
      {/* Background with dark luxury feel */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/link-bg.png)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background z-0" />

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        
        {/* Header / Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-10 text-center"
        >
          <div className="w-24 h-24 bg-card border border-primary flex items-center justify-center mb-6">
            <Scissors className="w-12 h-12 text-primary" />
          </div>
          <h1 className="font-display text-2xl tracking-widest text-foreground font-bold uppercase mb-2">
            The Barbers <span className="text-primary">Shop</span>
          </h1>
          <p className="text-muted-foreground font-bold tracking-[0.2em] uppercase text-xs">
            West Edmonton Mall &middot; Edmonton
          </p>
        </motion.div>

        {/* Links */}
        <div className="w-full space-y-4">
          <motion.a
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-5 px-6 bg-primary text-primary-foreground font-bold tracking-widest uppercase text-sm hover:bg-primary/90 transition-all border border-primary"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
          </motion.a>

          <motion.a
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            href={`tel:${PHONE.replace(/\D/g, '')}`}
            className="flex items-center justify-center gap-3 w-full py-5 px-6 bg-card/80 backdrop-blur-sm border border-border text-foreground font-bold tracking-widest uppercase text-sm hover:border-primary transition-all"
          >
            <Phone className="w-5 h-5 text-primary" />
            Call Now
          </motion.a>

          <motion.a
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            href="https://maps.google.com/?q=8882+170+St+NW+Unit+1064,+Edmonton,+AB+T5T+4J2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-5 px-6 bg-card/80 backdrop-blur-sm border border-border text-foreground font-bold tracking-widest uppercase text-sm hover:border-primary transition-all"
          >
            <MapPin className="w-5 h-5 text-primary" />
            Get Directions
          </motion.a>

          <motion.a
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            href="/#services"
            className="flex items-center justify-center gap-3 w-full py-5 px-6 bg-card/80 backdrop-blur-sm border border-border text-foreground font-bold tracking-widest uppercase text-sm hover:border-primary transition-all"
          >
            <Scissors className="w-5 h-5 text-primary" />
            View Services
          </motion.a>

          <motion.a
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-5 px-6 bg-card/80 backdrop-blur-sm border border-[#E1306C]/50 text-foreground font-bold tracking-widest uppercase text-sm hover:border-[#E1306C] hover:bg-[#E1306C]/10 transition-all"
          >
            <Instagram className="w-5 h-5 text-[#E1306C]" />
            Follow on Instagram
          </motion.a>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <a href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold">
            <LinkIcon className="w-4 h-4" />
            Visit Our Website
          </a>
        </motion.div>

      </div>
    </main>
  );
}

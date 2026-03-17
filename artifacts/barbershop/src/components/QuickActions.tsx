import { motion } from "framer-motion";
import { Phone, MapPin, Scissors, Instagram } from "lucide-react";
import { BOOKING_URL, INSTAGRAM_URL, PHONE } from "@/config";

export function QuickActions() {
  return (
    <section className="bg-[#0B0909] w-full border-y border-border">
      <div className="w-full flex flex-col md:flex-row">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-2 py-8 px-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors group"
        >
          <Scissors className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-widest uppercase text-sm">Book Appointment</span>
        </a>

        <a
          href={`tel:${PHONE.replace(/\D/g, "")}`}
          className="flex-1 flex flex-col items-center justify-center gap-2 py-8 px-4 text-foreground border-b md:border-b-0 md:border-r border-border hover:bg-white/5 hover:text-primary transition-colors group"
        >
          <Phone className="w-6 h-6 group-hover:-rotate-12 transition-transform" />
          <span className="font-bold tracking-widest uppercase text-sm">Call Now</span>
        </a>

        <a
          href="https://maps.google.com/?q=8882+170+St+NW+Unit+1064,+Edmonton,+AB+T5T+4J2"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-2 py-8 px-4 text-foreground border-b md:border-b-0 md:border-r border-border hover:bg-white/5 hover:text-primary transition-colors group"
        >
          <MapPin className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase text-sm">Get Directions</span>
        </a>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-2 py-8 px-4 text-foreground hover:bg-white/5 hover:text-primary transition-colors group"
        >
          <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-widest uppercase text-sm">Follow on Instagram</span>
        </a>
      </div>
    </section>
  );
}

import { Scissors, Instagram, MapPin, Phone } from "lucide-react";
import { BOOKING_URL, INSTAGRAM_URL, PHONE, ADDRESS } from "@/config";

export function Footer() {
  return (
    <footer className="bg-background py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Column 1: Logo & Tagline */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              <Scissors className="h-8 w-8 text-primary" />
              <span className="font-display text-2xl tracking-widest text-foreground font-bold uppercase">
                The Barbers <span className="text-primary">Shop</span>
              </span>
            </div>
            <p className="text-muted-foreground font-light mb-8 max-w-sm">
              Edmonton's premier barbershop. Delivering expert fades, beard trims, hot shaves & classic cuts with precision and mastery.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary text-primary-foreground font-bold tracking-widest text-sm transition-all duration-300 uppercase hover:bg-primary/90"
            >
              Book Now
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col md:items-center">
            <div>
              <h4 className="font-display font-bold text-foreground tracking-widest uppercase mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="/#services" className="text-muted-foreground hover:text-primary transition-colors uppercase text-sm tracking-wider font-bold">Services</a></li>
                <li><a href="/#team" className="text-muted-foreground hover:text-primary transition-colors uppercase text-sm tracking-wider font-bold">Team</a></li>
                <li><a href="/#gallery" className="text-muted-foreground hover:text-primary transition-colors uppercase text-sm tracking-wider font-bold">Gallery</a></li>
                <li><a href="/#contact" className="text-muted-foreground hover:text-primary transition-colors uppercase text-sm tracking-wider font-bold">Contact</a></li>
                <li><a href="/link" className="text-muted-foreground hover:text-primary transition-colors uppercase text-sm tracking-wider font-bold">Link In Bio</a></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col">
            <h4 className="font-display font-bold text-foreground tracking-widest uppercase mb-6">Get In Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="text-primary w-5 h-5 shrink-0" />
                <span className="text-muted-foreground text-sm leading-relaxed">{ADDRESS}</span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="text-primary w-5 h-5 shrink-0" />
                <a href={`tel:${PHONE.replace(/\D/g, '')}`} className="text-muted-foreground text-sm hover:text-primary transition-colors">{PHONE}</a>
              </li>
              <li className="flex gap-4 items-center pt-2">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Instagram className="w-6 h-6" />
                  <span className="text-sm uppercase tracking-widest font-bold">Follow Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm font-light">
            &copy; {new Date().getFullYear()} The Barbers Shop. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm font-light uppercase tracking-widest">
            West Edmonton Mall, Edmonton, AB
          </p>
        </div>
        
      </div>
    </footer>
  );
}

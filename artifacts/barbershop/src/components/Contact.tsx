import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { ADDRESS, PHONE, HOURS, BOOKING_URL } from "@/config";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6 uppercase">
              Visit <span className="text-primary">Us</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mb-12"></div>

            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center bg-background border border-border group-hover:border-primary transition-colors">
                  <MapPin className="text-primary w-8 h-8" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-xl font-display font-bold text-foreground mb-2 uppercase tracking-wide">Location</h4>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    West Edmonton Mall<br />
                    8882 170 St NW Unit 1064<br />
                    Edmonton, AB T5T 4J2
                  </p>
                  <a 
                    href="https://maps.google.com/?q=8882+170+St+NW+Unit+1064,+Edmonton,+AB+T5T+4J2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-bold text-sm tracking-widest uppercase mt-3 hover:underline"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center bg-background border border-border group-hover:border-primary transition-colors">
                  <Phone className="text-primary w-8 h-8" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-xl font-display font-bold text-foreground mb-2 uppercase tracking-wide">Contact</h4>
                  <a href={`tel:${PHONE.replace(/\D/g, '')}`} className="text-muted-foreground font-light hover:text-primary transition-colors text-lg mb-3">
                    {PHONE}
                  </a>
                  <a 
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-bold text-sm tracking-widest uppercase hover:underline"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center bg-background border border-border group-hover:border-primary transition-colors">
                  <Clock className="text-primary w-8 h-8" />
                </div>
                <div className="flex flex-col justify-center w-full">
                  <h4 className="text-xl font-display font-bold text-foreground mb-2 uppercase tracking-wide">Hours</h4>
                  <ul className="text-muted-foreground font-light space-y-2 w-full max-w-sm">
                    <li className="flex justify-between border-b border-border/50 pb-2">
                      <span className="font-bold text-foreground">Mon - Sat:</span> <span>10:00 AM - 9:00 PM</span>
                    </li>
                    <li className="flex justify-between pt-1">
                      <span className="font-bold text-foreground">Sunday:</span> <span>10:00 AM - 6:00 PM</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[500px] lg:h-auto min-h-[500px] border border-border relative group"
          >
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mix-blend-color"></div>
            <iframe 
              src="https://maps.google.com/maps?q=8882%20170%20St%20NW%20Unit%201064%2C%20Edmonton%2C%20AB%20T5T%204J2&t=m&z=15&ie=UTF8&iwloc=&output=embed" 
              className="w-full h-full filter grayscale contrast-125"
              frameBorder="0" 
              style={{ border: 0 }} 
              allowFullScreen 
              aria-hidden="false" 
              tabIndex={0}
              title="The Barbers Shop Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

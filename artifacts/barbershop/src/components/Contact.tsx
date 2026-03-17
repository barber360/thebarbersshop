import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-foreground mb-10">
              Visit <span className="text-primary italic">Us</span>
            </h2>

            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-card border border-border group-hover:border-primary transition-colors">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-display text-foreground mb-2">Location</h4>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    West Edmonton Mall<br />
                    8882 170 St NW Unit 1064<br />
                    Edmonton, AB T5T 4J2
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-card border border-border group-hover:border-primary transition-colors">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-display text-foreground mb-2">Contact</h4>
                  <a href="tel:7807608060" className="text-muted-foreground font-light hover:text-primary transition-colors text-lg">
                    (780) 760-8060
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-card border border-border group-hover:border-primary transition-colors">
                  <Clock className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-display text-foreground mb-2">Hours</h4>
                  <ul className="text-muted-foreground font-light space-y-2">
                    <li className="flex justify-between w-48">
                      <span>Mon - Sat:</span> <span>10:00 AM - 9:00 PM</span>
                    </li>
                    <li className="flex justify-between w-48">
                      <span>Sunday:</span> <span>10:00 AM - 6:00 PM</span>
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
            className="h-[400px] lg:h-auto min-h-[400px] border border-border relative group"
          >
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mix-blend-color"></div>
            <iframe 
              src="https://maps.google.com/maps?q=8882%20170%20St%20NW%20Unit%201064%2C%20Edmonton%2C%20AB%20T5T%204J2&t=m&z=15&ie=UTF8&iwloc=&output=embed" 
              className="w-full h-full filter grayscale contrast-125"
              frameBorder="0" 
              style={{ border: 0 }} 
              allowFullScreen 
              aria-hidden="false" 
              tabIndex={0}
              title="The Barber's Shop Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

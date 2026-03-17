import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute inset-0 border-2 border-primary -translate-x-4 translate-y-4"></div>
              <img 
                src={`${import.meta.env.BASE_URL}images/about-tools.png`} 
                alt="Premium Barber Tools" 
                className="relative z-10 w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-foreground mb-6">
              The <span className="text-primary italic">Heritage</span> of Barbering
            </h2>
            <p className="text-muted-foreground mb-6 font-light leading-relaxed text-lg">
              Located conveniently in West Edmonton Mall, The Barber's Shop has been a cornerstone of classic men's grooming. We believe that a haircut is more than just a service—it's an experience.
            </p>
            <p className="text-muted-foreground mb-8 font-light leading-relaxed text-lg">
              Our team of master barbers combines time-honored techniques with modern trends to deliver unparalleled results. Whether you're looking for a sharp skin fade, a classic gentleman's cut, or a traditional straight razor shave, we ensure you leave looking and feeling your absolute best.
            </p>
            
            <div className="grid grid-cols-2 gap-8 py-8 border-t border-border">
              <div>
                <h4 className="text-3xl font-display text-primary mb-2">10+</h4>
                <p className="text-sm tracking-widest text-muted-foreground uppercase">Years Experience</p>
              </div>
              <div>
                <h4 className="text-3xl font-display text-primary mb-2">5.0</h4>
                <p className="text-sm tracking-widest text-muted-foreground uppercase">Customer Rating</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

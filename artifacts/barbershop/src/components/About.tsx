import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-card overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute inset-0 border border-primary translate-x-6 translate-y-6"></div>
              <img 
                src={`${import.meta.env.BASE_URL}images/about-tools.png`} 
                alt="Premium Barber Tools" 
                className="relative z-10 w-full h-[600px] object-cover filter contrast-125 saturate-110"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6 uppercase">
              Crafted for the <span className="text-primary">Modern Gentleman</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mb-8"></div>
            
            <p className="text-gray-300 mb-6 font-light leading-relaxed text-lg">
              Located conveniently in West Edmonton Mall, The Barbers Shop has been the premier destination for grooming across West Edmonton, Summerside, Windermere, and Edmonton's west end. We don't just cut hair; we master the craft of traditional barbering and modern styling to give you unmatched confidence.
            </p>
            <p className="text-gray-300 mb-6 font-light leading-relaxed text-lg">
              Consistency, precision, and a premium customer experience are at the core of everything we do. Whether you need a flawless skin fade, a razor-sharp beard lineup, or a relaxing hot towel shave, our master barbers deliver excellence every single time.
            </p>
            <p className="text-gray-300 mb-10 font-light leading-relaxed text-lg">
              We proudly serve clients of all genders — from precision fades for men to women's cuts, color, and styling — all delivered with the same signature craftsmanship.
            </p>
            
            <div className="grid grid-cols-2 gap-6 py-8 border-t border-border">
              <div>
                <h4 className="text-4xl font-display text-primary font-bold mb-2">25+</h4>
                <p className="text-xs tracking-widest text-muted-foreground uppercase font-bold">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-display text-primary font-bold mb-2">WEM</h4>
                <p className="text-xs tracking-widest text-muted-foreground uppercase font-bold">West Edmonton Mall</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

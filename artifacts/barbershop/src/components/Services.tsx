import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menServices = [
  { name: "Regular Haircut", price: "$24", desc: "Classic cut tailored to your style." },
  { name: "Deluxe Clean Cut", price: "$30", desc: "Includes a precision cut, wash, and style." },
  { name: "Skin Fade", price: "$30", desc: "Expertly blended fade down to the skin." },
  { name: "Bald Fade", price: "$35", desc: "Seamless fade utilizing foil shavers." },
  { name: "\"Soon to be Man\" Haircut", price: "$24", desc: "Specialized cuts for the younger gentlemen." },
  { name: "Straight Razor Shave", price: "$25", desc: "Hot towel, rich lather, and a close traditional shave." },
];

const womenServices = [
  { name: "Cutting & Styling", price: "$35+", desc: "Professional cut and blowout styling." },
  { name: "Trimming", price: "Varies", desc: "Maintenance trim to keep hair healthy." },
];

export function Services() {
  const [activeTab, setActiveTab] = useState<"men" | "women">("men");

  const currentServices = activeTab === "men" ? menServices : womenServices;

  return (
    <section id="services" className="py-24 bg-card relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-foreground mb-4">Our <span className="text-primary italic">Services</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Premium grooming services delivered with precision and care. 
            </p>
          </motion.div>
        </div>

        {/* Custom Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-background border border-border rounded-none">
            <button
              onClick={() => setActiveTab("men")}
              className={`px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
                activeTab === "men"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Men
            </button>
            <button
              onClick={() => setActiveTab("women")}
              className={`px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
                activeTab === "women"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Women
            </button>
          </div>
        </div>

        {/* Services List */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {currentServices.map((service, index) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-6 border border-border bg-background hover:border-primary/50 transition-colors duration-300"
                >
                  <div className="flex justify-between items-end border-b border-border/50 pb-4 mb-4">
                    <h3 className="text-xl font-display text-foreground group-hover:text-primary transition-colors">{service.name}</h3>
                    <span className="text-xl font-display text-primary">{service.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

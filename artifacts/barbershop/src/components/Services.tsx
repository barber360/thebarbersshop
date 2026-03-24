import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES, WOMENS_SERVICES, BOOKING_URL } from "@/config";

type Category = keyof typeof SERVICES | "womens";

export function Services() {
  const [activeTab, setActiveTab] = useState<Category>("haircuts");

  const categories: { key: Category; label: string }[] = [
    { key: "haircuts", label: "Haircuts" },
    { key: "beard", label: "Beard & Shaving" },
    { key: "packages", label: "Packages" },
    { key: "kidsAndSeniors", label: "Kids & Seniors" },
    { key: "color", label: "Color" },
    { key: "facialAndWaxing", label: "Facial & Waxing" },
    { key: "womens", label: "Women's Services" },
  ];

  const activeServices = activeTab === "womens" ? WOMENS_SERVICES : SERVICES[activeTab as keyof typeof SERVICES];

  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-foreground mb-4 uppercase">
              Our <span className="text-primary">Services</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg">
              Premium grooming services for everyone — delivered with precision and master craftsmanship.
            </p>
          </motion.div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-6 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 border ${
                activeTab === key
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:border-primary hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Services List */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {activeServices.map((service, index) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group flex flex-col justify-between p-8 border border-border bg-card hover:border-primary transition-colors duration-300"
                >
                  <div>
                    <div className="flex justify-between items-start border-b border-border/50 pb-4 mb-4">
                      <h3 className="text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                        {service.name}
                      </h3>
                      <span className="text-xl font-display font-bold text-primary shrink-0 ml-4">
                        {service.price}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center w-full py-3 px-4 bg-transparent border border-primary text-primary font-bold tracking-widest uppercase text-xs hover:bg-primary hover:text-primary-foreground transition-all mt-auto"
                  >
                    Book This Service
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { BOOKING_URL } from "@/config";

const faqs = [
  {
    q: "Do you accept walk-ins?",
    a: "Yes, walk-ins are welcome, though booking online guarantees your spot.",
  },
  {
    q: "How much does a fade cost?",
    a: "Fades start at $32. Skin fades are $38. See our full services list above.",
  },
  {
    q: "Where exactly are you in West Edmonton Mall?",
    a: "We're located at Unit 1064, 8882 170 St NW, Edmonton, AB T5T 4J2 — Level 1, Phase I.",
  },
  {
    q: "What are your hours?",
    a: "Mon–Sat 10AM–9PM, Sunday 11AM–6PM.",
  },
  {
    q: "How do I book an appointment?",
    a: "You can book online using the Book Now button or call us at (780) 760-8060.",
  },
  {
    q: "Do you offer services for women?",
    a: "Absolutely! We offer women's haircuts, styling, blowouts, and full color services including highlights and balayage. All are welcome at The Barbers Shop.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-card border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 uppercase">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mx-auto mb-6"></div>
          </motion.div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-border bg-background"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <span className="font-display font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-wide text-sm md:text-base pr-4">
                  {faq.q}
                </span>
                <span className="text-primary shrink-0">
                  {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-muted-foreground font-light leading-relaxed border-t border-border/50 pt-4">
                      {faq.a}{" "}
                      {i === 4 && (
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">
                          Book online here.
                        </a>
                      )}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

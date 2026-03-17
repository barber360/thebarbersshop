import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const team = [
  {
    name: "Toni",
    role: "Hairstylist",
    image: "barber-toni.png",
  },
  {
    name: "Leo",
    role: "Hairstylist",
    image: "barber-leo.png",
  },
  {
    name: "Alaa",
    role: "Hairstylist",
    image: "barber-alaa.png",
  },
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-foreground mb-4">Meet Our <span className="text-primary italic">Barbers</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Master craftsmen dedicated to the art of grooming.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-60"></div>
                <img
                  src={`${import.meta.env.BASE_URL}images/${member.image}`}
                  alt={member.name}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute bottom-6 left-6 z-20 flex justify-between items-end w-[calc(100%-3rem)]">
                  <div>
                    <h3 className="text-2xl font-display text-foreground mb-1">{member.name}</h3>
                    <p className="text-primary text-sm font-bold tracking-widest uppercase">{member.role}</p>
                  </div>
                  <button className="text-foreground hover:text-primary transition-colors pb-1">
                    <Instagram className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

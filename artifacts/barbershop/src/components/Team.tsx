import { motion } from "framer-motion";
import { Scissors } from "lucide-react";
import { TEAM, BOOKING_URL } from "@/config";

export function Team() {
  return (
    <section id="team" className="py-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 uppercase">
              Meet the <span className="text-primary">Team</span>
            </h2>
            <div className="h-1 w-24 bg-muted-foreground mx-auto mb-6"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {TEAM.map((member, index) => {
            const isAvatar = member.image.endsWith(".svg");
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group relative bg-card border border-border flex flex-col"
              >
                <div className="relative overflow-hidden aspect-[3/4]">
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10 opacity-80"></div>
                  {isAvatar ? (
                    <div className="w-full h-full bg-gradient-to-br from-[#1a1212] to-[#2a1a1a] flex flex-col items-center justify-center gap-4">
                      <div className="w-20 h-20 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center">
                        <Scissors className="w-8 h-8 text-primary/50" />
                      </div>
                      <p className="text-muted-foreground text-xs uppercase tracking-[0.2em] font-bold">Photo Coming Soon</p>
                    </div>
                  ) : (
                    <img
                      src={`${import.meta.env.BASE_URL}images/${member.image}`}
                      alt={member.name}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      style={member.objectPosition ? { objectPosition: member.objectPosition } : undefined}
                      loading="lazy"
                    />
                  )}
                  <div className="absolute bottom-6 left-6 z-20">
                    <h3 className="text-3xl font-display font-bold text-white mb-1 uppercase">{member.name}</h3>
                    <p className="text-primary text-sm font-bold tracking-widest uppercase mb-1">{member.role}</p>
                    <p className="text-muted-foreground text-xs tracking-wider uppercase">{member.specialty}</p>
                  </div>
                </div>
                <div className="p-6 mt-auto">
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-4 bg-transparent border border-primary text-primary font-bold tracking-widest uppercase text-sm hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    Book with {member.name}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

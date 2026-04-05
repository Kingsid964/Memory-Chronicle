import React, { useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Sparkles, Users, GraduationCap } from "lucide-react";

const timelineEvents = [
  {
    year: "Year 1",
    title: "First Steps",
    description: ["New city, new faces", "Everything unknown", "Late night dorm chats"],
    icon: Sparkles,
  },
  {
    year: "Year 2",
    title: "Finding Our Tribe",
    description: ["Chaos and laughter", "Unbreakable bonds formed", "Shared stress & success"],
    icon: Users,
  },
  {
    year: "Year 3",
    title: "The Final Chapter",
    description: ["Emotional lasts", "Preparing to say goodbye", "Ready for the future"],
    icon: GraduationCap,
  },
];

export function TimelineSection() {
  return (
    <section className="py-24 px-4 md:px-8 relative overflow-hidden" id="timeline">
      <div className="absolute inset-0 bg-background z-[-2]"></div>
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-transparent via-secondary/5 to-transparent z-[-1]"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 text-center max-w-3xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Our Journey</h2>
        <div className="w-16 h-1 bg-secondary mx-auto rounded-full"></div>
      </motion.div>

      <div className="max-w-4xl mx-auto relative">
        {/* The central line */}
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary/20 -translate-x-1/2 rounded-full"
        ></motion.div>

        {timelineEvents.map((event, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={event.year} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group mb-16 last:mb-0">
              
              {/* Icon marker */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute left-4 md:left-1/2 w-12 h-12 rounded-full bg-card border-4 border-background flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(236,72,153,0.5)] group-hover:scale-110 transition-transform"
              >
                <event.icon size={20} className="text-white" />
              </motion.div>

              {/* Content Card */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`w-full md:w-[45%] pl-16 md:pl-0 ${isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}
              >
                <div className="glass-card p-8 rounded-3xl relative overflow-hidden group-hover:border-secondary/50 transition-colors">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary opacity-50"></div>
                  <span className="text-secondary font-medium tracking-widest text-sm uppercase mb-2 block">{event.year}</span>
                  <h3 className="text-2xl font-serif text-white mb-4">{event.title}</h3>
                  <ul className={`space-y-2 text-foreground/70 text-sm ${isEven ? "md:items-end flex flex-col" : ""}`}>
                    {event.description.map((desc, i) => (
                      <li key={i} className="flex items-center gap-2">
                        {isEven && <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-primary/50"></span>}
                        {!isEven && <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>}
                        <span className="md:hidden w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

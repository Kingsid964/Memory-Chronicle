import React from "react";
import { motion } from "framer-motion";

export function ClosingSection() {
  const scrollToMessages = () => {
    const el = document.getElementById("messages");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden" id="farewell">
      {/* Background aura */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full filter blur-[100px] animate-pulse" style={{ animationDelay: "2s" }}></div>
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/80 to-background"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mb-16"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-foreground/40 text-sm tracking-[0.3em] uppercase mb-8"
        >
          Class of 2025
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-3xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-6"
        >
          No matter where life takes us,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-pink-300">
            these memories stay forever ❤️
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="text-foreground/50 text-base md:text-lg font-light mt-4 mb-16"
        >
          Until we meet again, class of 2025.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.3 }}
          onClick={scrollToMessages}
          data-testid="button-share-memory"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white font-medium text-sm tracking-wide transition-all hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] hover:border-secondary/50 hover:scale-105 active:scale-100"
        >
          <span>Share Your Memory</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="rotate-90">
            <path d="M7 1L7 13M7 13L1 7M7 13L13 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>

        {/* Decorative line bottom */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-20"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-foreground/20 text-xs tracking-widest mt-8"
        >
          Made with love, for the ones who made it worth it.
        </motion.p>
      </div>
    </section>
  );
}

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, Film } from "lucide-react";

export function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const videoSrc = ""; // Add your video URL here

  return (
    <section className="py-24 px-4 md:px-8 relative" id="video">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center max-w-3xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Our Story in Motion</h2>
        <p className="text-foreground/60 text-sm tracking-wide">Every frame, a memory. Every second, a lifetime.</p>
        <div className="w-16 h-1 bg-secondary mx-auto rounded-full mt-4"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <div className="glass-card rounded-3xl overflow-hidden relative aspect-video shadow-[0_0_60px_rgba(124,58,237,0.2)]">
          {videoSrc ? (
            <video
              src={videoSrc}
              className="w-full h-full object-cover"
              controls={playing}
              autoPlay={false}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-primary/10 flex flex-col items-center justify-center gap-6">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full filter blur-[80px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/10 rounded-full filter blur-[80px] animate-pulse" style={{ animationDelay: "1.5s" }}></div>
              </div>
              <Film size={48} className="text-foreground/20 relative z-10" />
              <div className="text-center relative z-10 px-8">
                <p className="text-foreground/50 text-sm font-mono tracking-widest mb-2">VIDEO PLACEHOLDER</p>
                <p className="text-foreground/30 text-xs">
                  Add your video URL to the <code className="bg-muted/50 px-1 py-0.5 rounded text-primary/70">videoSrc</code> variable in VideoSection.tsx
                </p>
              </div>
              <button
                onClick={() => setPlaying(true)}
                disabled={!videoSrc}
                className="relative z-10 w-16 h-16 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110 disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(236,72,153,0.3)]"
                aria-label="Play video"
              >
                <Play size={24} className="text-white ml-1" />
              </button>
            </div>
          )}
        </div>
        <p className="text-center text-foreground/30 text-xs mt-4">Replace the video placeholder with your college memories reel</p>
      </motion.div>
    </section>
  );
}

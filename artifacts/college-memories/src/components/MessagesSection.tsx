import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Heart } from "lucide-react";

interface Message {
  id: string;
  name: string;
  message: string;
  timestamp: string;
}

const seedMessages: Message[] = [
  {
    id: "seed-1",
    name: "Priya",
    message: "Three years ago I walked into that first class terrified and alone. I walked out with people I'll love for the rest of my life. Thank you all for making this home.",
    timestamp: "April 3, 2025",
  },
  {
    id: "seed-2",
    name: "Arjun",
    message: "Remember that rainy night we stayed up till 4am just talking about everything and nothing? That's what college was. Those conversations. I'll miss them more than I can say.",
    timestamp: "April 4, 2025",
  },
  {
    id: "seed-3",
    name: "Meera",
    message: "From panicking about exams together to celebrating each other's wins — every moment has been a gift. Distance can't touch what we have. Here's to forever.",
    timestamp: "April 5, 2025",
  },
  {
    id: "seed-4",
    name: "Rohan",
    message: "I came for the degree. I'm leaving with a family. Carry these years with you always — they made us who we are.",
    timestamp: "April 5, 2025",
  },
];

const STORAGE_KEY = "college-memories-messages";

export function MessagesSection() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [name, setName] = useState("");
  const [messageText, setMessageText] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Message[];
        setMessages(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const validate = () => {
    const newErrors: { name?: string; message?: string } = {};
    if (!name.trim()) newErrors.name = "Please enter your name.";
    if (!messageText.trim()) newErrors.message = "Please write a message.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      name: name.trim(),
      message: messageText.trim(),
      timestamp: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    setName("");
    setMessageText("");
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const allMessages = [...messages, ...seedMessages];

  return (
    <section className="py-24 px-4 md:px-8 relative" id="messages">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center max-w-3xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Messages from the Heart</h2>
        <p className="text-foreground/60 text-sm tracking-wide">Leave a piece of yourself here. These words will stay forever.</p>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4"></div>
      </motion.div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="glass-card p-8 rounded-3xl">
            <h3 className="text-xl font-serif text-white mb-6">Write Your Memory</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="msg-name" className="block text-sm text-foreground/60 mb-2">Your Name</label>
                <input
                  id="msg-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Arjun"
                  data-testid="input-name"
                  className="w-full bg-muted/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="msg-text" className="block text-sm text-foreground/60 mb-2">Your Message</label>
                <textarea
                  id="msg-text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share a memory, a feeling, a farewell..."
                  data-testid="input-message"
                  rows={5}
                  className="w-full bg-muted/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all resize-none"
                />
                {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
              </div>
              <button
                type="submit"
                data-testid="button-submit"
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium py-3 px-6 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] active:scale-[0.98]"
              >
                <Send size={16} />
                <span>Leave Your Memory</span>
              </button>
              <AnimatePresence>
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-sm text-secondary"
                  >
                    Your memory has been added — it stays here forever.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </motion.div>

        {/* Message Wall */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scroll-smooth" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(124,58,237,0.3) transparent" }}>
          <AnimatePresence>
            {allMessages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass-card p-6 rounded-2xl"
                data-testid={`card-message-${msg.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-semibold shrink-0">
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-white text-sm">{msg.name}</span>
                  </div>
                  <Heart size={14} className="text-secondary/60 mt-1 shrink-0" />
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed">{msg.message}</p>
                <p className="text-foreground/30 text-xs mt-3">{msg.timestamp}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

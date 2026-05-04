import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "intro_seen_v1";

export const Intro = () => {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(STORAGE_KEY);
    if (!seen) setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape") handleEnter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    sessionStorage.setItem(STORAGE_KEY, "1");
    setTimeout(() => setVisible(false), 600);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden"
        >
          {/* Ambient gradients */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(800px 500px at 30% 30%, hsl(190 90% 55% / 0.18), transparent 60%), radial-gradient(700px 500px at 70% 70%, hsl(264 83% 65% / 0.18), transparent 60%)",
            }}
          />
          {/* Scanlines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, hsl(var(--foreground)) 0 1px, transparent 1px 3px)",
            }}
          />
          {/* Subtle grid */}
          <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />

          {/* Skip */}
          <button
            onClick={handleEnter}
            className="absolute top-6 right-6 text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition"
          >
            Skip
          </button>

          <motion.div
            animate={exiting ? { scale: 1.04, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative text-center px-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="font-pixel text-[10px] text-primary mb-6"
            >
              ► SYSTEM ONLINE
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight"
            >
              Oussama <span className="text-gradient">Zouini</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-4 text-sm md:text-base text-muted-foreground"
            >
              AI &amp; Machine Learning Engineer · Full-stack Developer
            </motion.p>

            {/* Animated separator */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-8 h-px w-48 origin-left"
              style={{ background: "var(--gradient-primary)" }}
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="mt-10 flex flex-col items-center gap-4"
            >
              <button
                onClick={handleEnter}
                className="group relative inline-flex items-center gap-3 px-7 py-3 rounded-xl bg-primary text-primary-foreground font-medium overflow-hidden transition-transform active:scale-95 hover:scale-[1.02]"
                style={{ boxShadow: "var(--shadow-glow)" }}
              >
                <span className="relative z-10">Enter Portfolio</span>
                <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "var(--gradient-primary)" }}
                />
              </button>
              <p className="text-[10px] font-pixel text-muted-foreground tracking-widest">
                PRESS [ENTER] TO CONTINUE
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

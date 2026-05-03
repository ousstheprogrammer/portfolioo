import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });
  const pct = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}`);

  return (
    <>
      {/* XP-style progress bar */}
      <motion.div
        aria-hidden
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left"
        style={{
          scaleX,
          background: "var(--gradient-primary)",
          boxShadow: "0 0 12px hsl(var(--primary) / 0.7)",
        }}
      />
      {/* Floating XP indicator */}
      <motion.div
        aria-hidden
        className="hidden md:flex fixed bottom-6 right-6 z-[55] items-center gap-2 px-3 py-2 rounded-md border border-primary/40 bg-background/70 backdrop-blur-md font-pixel text-[10px] text-primary"
        style={{ boxShadow: "0 0 20px hsl(var(--primary) / 0.25)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <span className="text-muted-foreground">XP</span>
        <motion.span>{pct}</motion.span>
        <span className="text-muted-foreground">/100</span>
      </motion.div>
    </>
  );
};

export default ScrollProgress;

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const isInteractive = (el: Element | null): boolean => {
  if (!el) return false;
  return !!el.closest(
    'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="hover"], .cursor-pointer'
  );
};

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  // Dot follows raw position; ring uses spring for trailing
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { damping: 25, stiffness: 250, mass: 0.6 });
  const ringY = useSpring(dotY, { damping: 25, stiffness: 250, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.style.cursor = "";
      return;
    }
    document.documentElement.style.cursor = "none";

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setHovering(isInteractive(e.target as Element));
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => {
      dotX.set(-100);
      dotY.set(-100);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.style.cursor = "";
    };
  }, [enabled, dotX, dotY]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border border-primary/70 mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 18px hsl(var(--primary) / 0.45)",
        }}
        animate={{
          width: hovering ? 56 : 36,
          height: hovering ? 56 : 36,
          opacity: hovering ? 1 : 0.85,
          borderColor: hovering ? "hsl(var(--secondary))" : "hsl(var(--primary) / 0.7)",
          scale: clicking ? 0.85 : 1,
        }}
        transition={{ type: "spring", damping: 20, stiffness: 300, mass: 0.4 }}
      />
      {/* Inner dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-primary"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 10px hsl(var(--primary) / 0.9)",
        }}
        animate={{
          width: clicking ? 14 : 6,
          height: clicking ? 14 : 6,
          backgroundColor: hovering ? "hsl(var(--secondary))" : "hsl(var(--primary))",
        }}
        transition={{ type: "spring", damping: 18, stiffness: 350 }}
      />
    </>
  );
};

export default CustomCursor;

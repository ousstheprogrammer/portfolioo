import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}

export const Section = ({ id, eyebrow, title, children }: SectionProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Subtle parallax on the heading block
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.2, 1, 1, 0.2]);

  return (
    <section id={id} ref={ref} className="py-24 relative overflow-hidden">
      {/* Decorative scroll-reactive grid line */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute top-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      <div className="container">
        <motion.div style={{ y, opacity }} className="mb-12">
          {/* Pixel-mask reveal eyebrow */}
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
            <span className="font-pixel text-[10px] text-primary uppercase tracking-widest">
              {eyebrow}
            </span>
          </motion.div>

          {/* Title with letter-by-letter rise */}
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight overflow-hidden">
            <AnimatedTitle>{title}</AnimatedTitle>
          </h2>

          {/* Animated underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 h-[2px] w-24 origin-left bg-gradient-to-r from-primary via-secondary to-transparent"
          />
        </motion.div>

        {/* Children reveal with stagger from below + slight blur */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

const AnimatedTitle = ({ children }: { children: ReactNode }) => {
  const text = typeof children === "string" ? children : null;
  if (!text) {
    return (
      <motion.span
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    );
  }
  return (
    <span className="inline-block">
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden mr-3 align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: wi * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

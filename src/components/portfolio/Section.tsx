import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}

export const Section = ({ id, eyebrow, title, children }: SectionProps) => (
  <section id={id} className="py-24 relative">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="font-pixel text-[10px] text-primary">{eyebrow}</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
      </motion.div>
      {children}
    </div>
  </section>
);

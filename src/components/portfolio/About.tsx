import { motion } from "framer-motion";
import { Section } from "./Section";
import { Cpu, Code2, Rocket, Brain } from "lucide-react";

const stats = [
  { icon: Brain, label: "AI / ML Focus", value: "Engineering" },
  { icon: Code2, label: "Full-stack", value: "React · Laravel" },
  { icon: Cpu, label: "IoT & Robotics", value: "Arduino · ESP32" },
  { icon: Rocket, label: "Status", value: "Open to PFA 2026" },
];

export const About = () => (
  <Section id="about" eyebrow="◆ CHAPTER 01" title={<>About the <span className="text-gradient">Player</span></>}>
    <div className="grid md:grid-cols-5 gap-8">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="md:col-span-3 text-lg text-muted-foreground leading-relaxed"
      >
        I'm a 4th-year engineering student in Computer Science at{" "}
        <span className="text-foreground font-medium">UPM Marrakech</span>, specializing in
        Artificial Intelligence and Data Analysis. I love designing thoughtful software —
        from machine learning models to clean, performant web apps. I'm currently looking
        for a final-year internship (PFA) starting June 2026.
      </motion.p>
      <div className="md:col-span-2 grid grid-cols-2 gap-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="glow-card p-4"
          >
            <s.icon className="w-5 h-5 text-primary mb-2" />
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className="font-medium">{s.value}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
);

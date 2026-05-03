import { motion } from "framer-motion";
import { Section } from "./Section";
import { Gamepad2, Target } from "lucide-react";

const projects = [
  {
    code: "M-01",
    title: "AI Predictive Analytics",
    desc: "Designed and trained ML models for data analysis & prediction using Python and specialized libraries. Focused on data prep, evaluation, and performance optimization.",
    stack: ["Python", "Scikit-learn", "Pandas"],
    difficulty: "Hard",
  },
  {
    code: "M-02",
    title: "Real Estate Web App",
    desc: "Final-year internship project at PRESTIGE INFORMATIQUE — a full real-estate management platform with modern stack.",
    stack: ["React", "Node.js", "MongoDB"],
    difficulty: "Hard",
  },
  {
    code: "M-03",
    title: "Autonomous Vehicle Prototype",
    desc: "Capgemini IT Club competition — navigation algorithms, sensor integration, iterative testing in an agile team.",
    stack: ["Embedded", "Sensors", "Algorithms"],
    difficulty: "Epic",
  },
  {
    code: "M-04",
    title: "Blood Donation Manager",
    desc: "Built at Norsys Afrique — a complete platform to manage blood donation campaigns and donors.",
    stack: ["React", "Laravel", "MySQL"],
    difficulty: "Medium",
  },
  {
    code: "M-05",
    title: "Educational Quiz Platform",
    desc: "Freelance project for a Marrakech high school — interactive quiz web app with role management.",
    stack: ["React", "Laravel", "MySQL"],
    difficulty: "Medium",
  },
  {
    code: "M-06",
    title: "IoT — Smart Room",
    desc: "Intelligent room system optimizing energy consumption with automated equipment control.",
    stack: ["Arduino", "ESP32", "MQTT"],
    difficulty: "Medium",
  },
];

const diffColor: Record<string, string> = {
  Medium: "text-primary border-primary/40",
  Hard: "text-accent border-accent/40",
  Epic: "text-secondary border-secondary/40",
};

export const Projects = () => (
  <Section id="projects" eyebrow="◆ CHAPTER 03" title={<>Active <span className="text-gradient">Missions</span></>}>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((p, i) => (
        <motion.article
          key={p.code}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
          className="glow-card p-6 group cursor-default"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-pixel text-[10px] text-primary flex items-center gap-2">
              <Target className="w-3.5 h-3.5" /> {p.code}
            </span>
            <span className={`font-pixel text-[9px] px-2 py-1 rounded border ${diffColor[p.difficulty]}`}>
              {p.difficulty.toUpperCase()}
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
          <div className="flex flex-wrap gap-1.5">
            {p.stack.map((t) => (
              <span key={t} className="text-[11px] px-2 py-1 rounded-md bg-muted text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Gamepad2 className="w-3.5 h-3.5" /> Reward +250 XP</span>
            <span className="font-pixel text-[9px] text-primary">COMPLETED ✓</span>
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
);

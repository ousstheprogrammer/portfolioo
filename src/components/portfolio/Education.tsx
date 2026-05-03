import { motion } from "framer-motion";
import { Section } from "./Section";
import { GraduationCap, Award } from "lucide-react";

const edu = [
  { year: "2026 — Present", title: "Engineering in AI & Data Analysis", org: "Université Privée de Marrakech (UPM)" },
  { year: "2022 — 2025", title: "Bachelor in Computer Science", org: "Université Privée de Marrakech (UPM)" },
  { year: "2022", title: "Scientific Baccalaureate (Physics)", org: "Lycée Maghreb Arabi" },
];

const certs = [
  "PMI Agile Certified Practitioner (PMI-ACP)",
  "Scrum Alliance — Certified ScrumMaster",
  "VMware — Spring Professional",
  "DeepLearning.AI — ML Specialization",
  "Google AI / Machine Learning",
  "IBM AI Engineering Professional",
  "Meta Front-End Developer (Coursera)",
];

export const Education = () => (
  <Section id="education" eyebrow="◆ CHAPTER 05" title={<>Education &amp; <span className="text-gradient">Achievements</span></>}>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        {edu.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glow-card p-5 flex gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-pixel text-[9px] text-muted-foreground mb-1">{e.year}</div>
              <h4 className="font-semibold">{e.title}</h4>
              <p className="text-sm text-muted-foreground">{e.org}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glow-card p-6"
      >
        <h3 className="font-pixel text-[11px] text-accent mb-5 flex items-center gap-2">
          <Award className="w-4 h-4" /> ACHIEVEMENTS UNLOCKED
        </h3>
        <ul className="space-y-3">
          {certs.map((c) => (
            <li key={c} className="flex items-start gap-3 text-sm">
              <span className="font-pixel text-[9px] text-primary mt-1">★</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </Section>
);

import { motion } from "framer-motion";
import { Section } from "./Section";

const categories: { title: string; skills: { name: string; lvl: number }[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", lvl: 88 },
      { name: "JavaScript / TypeScript", lvl: 90 },
      { name: "PHP", lvl: 80 },
      { name: "Java", lvl: 70 },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "React.js / Next.js", lvl: 92 },
      { name: "Laravel", lvl: 85 },
      { name: "Node.js / Express", lvl: 78 },
      { name: "Spring Boot", lvl: 65 },
    ],
  },
  {
    title: "AI / Data",
    skills: [
      { name: "Machine Learning", lvl: 80 },
      { name: "Data Analysis", lvl: 78 },
      { name: "Power BI", lvl: 70 },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Docker / CI-CD", lvl: 72 },
      { name: "AWS / Vercel / Netlify", lvl: 70 },
      { name: "Git / GitHub", lvl: 90 },
    ],
  },
];

export const Skills = () => (
  <Section id="skills" eyebrow="◆ CHAPTER 02" title={<>Skill <span className="text-gradient">Tree</span></>}>
    <div className="grid md:grid-cols-2 gap-6">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="glow-card p-6"
        >
          <h3 className="font-pixel text-[11px] text-accent mb-5">{cat.title.toUpperCase()}</h3>
          <ul className="space-y-4">
            {cat.skills.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>{s.name}</span>
                  <span className="font-pixel text-[9px] text-muted-foreground">LVL {Math.round(s.lvl / 10)}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.lvl}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: "var(--gradient-primary)" }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>

    <div className="mt-10 flex flex-wrap gap-2">
      {["MySQL", "MongoDB", "Oracle", "MariaDB", "Tailwind", "Bootstrap", "Vue.js", "Angular", "Figma", "Jira", "Postman", "Linux", "Arduino", "ESP32", "MQTT"].map((t) => (
        <span key={t} className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition">
          {t}
        </span>
      ))}
    </div>
  </Section>
);

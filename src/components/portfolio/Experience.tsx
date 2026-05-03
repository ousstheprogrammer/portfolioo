import { motion } from "framer-motion";
import { Section } from "./Section";
import { MapPin } from "lucide-react";

const items = [
  {
    period: "06/2025 – 08/2026",
    role: "PFE Internship — Real Estate App",
    org: "Prestige Informatique · Témara",
    stack: "React.js · Node.js · MongoDB",
  },
  {
    period: "2024",
    role: "IT Club — Autonomous Vehicle Competition",
    org: "Capgemini",
    stack: "Sensors · Navigation algorithms · Agile",
  },
  {
    period: "Freelance",
    role: "Educational Quiz Web App",
    org: "High school client · Marrakech",
    stack: "React.js · Laravel · MySQL",
  },
  {
    period: "06/2023 – 08/2023",
    role: "End-of-year Internship — Blood Donation App",
    org: "Norsys Afrique · Marrakech",
    stack: "React.js · Laravel · MySQL",
  },
  {
    period: "07/2022 – 08/2022",
    role: "Application Internship — ERP Module",
    org: "Integral Progress Technologie · Marrakech",
    stack: "React.js · TypeScript · Laravel · MariaDB",
  },
];

export const Experience = () => (
  <Section id="experience" eyebrow="◆ CHAPTER 04" title={<>Career <span className="text-gradient">Journey</span></>}>
    <div className="relative">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-border to-transparent" />
      <ul className="space-y-10">
        {items.map((it, i) => {
          const left = i % 2 === 0;
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: left ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="relative md:grid md:grid-cols-2 md:gap-12 pl-12 md:pl-0"
            >
              <div className="absolute left-2 md:left-1/2 -translate-x-1/2 top-3 w-4 h-4 rounded-sm bg-primary shadow-[0_0_0_4px_hsl(var(--background)),0_0_24px_hsl(var(--primary))]" />
              <div className={left ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}>
                <div className="font-pixel text-[10px] text-accent mb-2">{it.period}</div>
                <h3 className="text-lg font-semibold">{it.role}</h3>
                <p className="text-muted-foreground text-sm flex items-center gap-1.5 mt-1 md:justify-start">
                  {left && <span className="md:hidden"><MapPin className="w-3.5 h-3.5 inline" /></span>}
                  <MapPin className="w-3.5 h-3.5 hidden md:inline" /> {it.org}
                </p>
                <p className="text-xs text-muted-foreground mt-2">{it.stack}</p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  </Section>
);

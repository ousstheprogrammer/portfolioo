import { motion } from "framer-motion";
import { Section } from "./Section";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

export const Contact = () => (
  <Section id="contact" eyebrow="◆ FINAL LEVEL" title={<>Let's <span className="text-gradient">Connect</span></>}>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glow-card p-8 md:p-12 text-center max-w-3xl mx-auto"
    >
      <p className="text-lg text-muted-foreground mb-8">
        Available for a final-year engineering internship (PFA) starting June 2026.
        Open to AI, ML, and full-stack opportunities.
      </p>
      <div className="grid sm:grid-cols-3 gap-4 text-sm mb-8">
        <a href="mailto:o.zouini@upm.ac.ma" className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-primary transition">
          <Mail className="w-5 h-5 text-primary" />
          <span className="text-muted-foreground text-xs">Email</span>
          <span>o.zouini@upm.ac.ma</span>
        </a>
        <a href="tel:0605831592" className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-primary transition">
          <Phone className="w-5 h-5 text-primary" />
          <span className="text-muted-foreground text-xs">Phone</span>
          <span>06 05 83 15 92</span>
        </a>
        <div className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border">
          <MapPin className="w-5 h-5 text-primary" />
          <span className="text-muted-foreground text-xs">Location</span>
          <span>Marrakech, Morocco</span>
        </div>
      </div>
      <div className="flex justify-center gap-4">
        <a href="https://github.com/ousstheprogrammer" target="_blank" rel="noreferrer" className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition">
          <Github className="w-5 h-5" />
        </a>
        <a href="#" className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition">
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </motion.div>
    <p className="text-center text-xs font-pixel text-muted-foreground mt-12">
      © 2026 OUSSAMA ZOUINI — THANKS FOR PLAYING
    </p>
  </Section>
);

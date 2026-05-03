import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import avatar from "@/assets/avatar.png";

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.15] pointer-events-none" />
      <div className="container grid md:grid-cols-2 gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-pixel text-[10px] text-primary mb-6 inline-block">
            ► PLAYER 1 — READY
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Oussama
            <br />
            <span className="text-gradient">Zouini</span>
          </h1>
          <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-xl">
            AI &amp; Machine Learning Engineering Student · Full-stack Developer crafting
            intelligent systems and clean web experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
            >
              View Missions
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-primary hover:text-primary transition"
            >
              Contact
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-muted-foreground">
            <a href="https://github.com/ousstheprogrammer" target="_blank" rel="noreferrer" className="hover:text-primary transition"><Github className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary transition"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:o.zouini@upm.ac.ma" className="hover:text-primary transition"><Mail className="w-5 h-5" /></a>
          </div>

          {/* XP bar */}
          <div className="mt-10 max-w-md">
            <div className="flex justify-between text-[10px] font-pixel text-muted-foreground mb-2">
              <span>LVL 24 — ENG. STUDENT</span>
              <span>XP 87%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "87%" }}
                transition={{ duration: 1.4, delay: 0.4 }}
                className="h-full rounded-full"
                style={{ background: "var(--gradient-primary)" }}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative">
            <div
              className="absolute -inset-6 rounded-3xl blur-2xl opacity-50"
              style={{ background: "var(--gradient-primary)" }}
            />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-card">
              <img
                src={avatar}
                alt="Pixel-style avatar of Oussama Zouini at work"
                className="w-[320px] md:w-[420px] object-cover"
                style={{ imageRendering: "auto" }}
              />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 font-pixel text-[10px] bg-accent text-accent-foreground px-3 py-2 rounded-md shadow-lg"
            >
              FOCUS MODE ON!
            </motion.div>
            <div className="absolute -bottom-4 -left-4 font-pixel text-[10px] bg-secondary text-secondary-foreground px-3 py-2 rounded-md shadow-lg">
              +500 XP
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

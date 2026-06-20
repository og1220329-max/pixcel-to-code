"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { technologies } from "@/app/data";

const techImages: Record<string, string> = {
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  Flutter: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  Firebase: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
};

export default function Technologies() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs text-gray tracking-wider uppercase">Tech Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Technologies We <span className="gradient-text">Use</span>
            </h2>
            <p className="text-gray mt-4 max-w-2xl mx-auto">
              Modern tools and frameworks for building cutting-edge solutions
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {technologies.map((tech, i) => (
            <ScrollReveal key={tech.name} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center gap-4 cursor-default group"
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center p-3 bg-white/5 transition-all duration-300 group-hover:bg-white/10 group-hover:shadow-lg">
                  <img
                    src={techImages[tech.name]}
                    alt={tech.name}
                    className="w-full h-full object-contain"
                    style={{ filter: tech.name === "Next.js" ? "brightness(10)" : "none" }}
                  />
                </div>
                <span className="text-sm font-medium text-light">{tech.name}</span>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

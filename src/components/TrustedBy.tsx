"use client";

import ScrollReveal from "./ScrollReveal";
import AnimatedCounter from "./AnimatedCounter";
import { stats } from "@/app/data";

const clientLogos = [
  "TechVista", "InnovateLab", "DigitalWave", "StartUp Hub",
  "CloudPeak", "NexGenSoft", "DataFlow", "PrimeStack",
];

export default function TrustedBy() {
  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <ScrollReveal>
          <p className="text-center text-sm text-gray uppercase tracking-widest mb-10">
            Trusted by innovative teams worldwide
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-20">
          {clientLogos.map((name, i) => (
            <ScrollReveal key={name} delay={i * 0.05}>
              <div className="glass-card rounded-xl p-6 flex items-center justify-center h-20">
                <span className="text-gray/50 font-semibold text-lg tracking-tight">
                  {name}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-2">
                  <AnimatedCounter value={stat.value} suffix="+" />
                </div>
                <p className="text-sm text-gray">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

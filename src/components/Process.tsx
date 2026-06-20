"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { processSteps } from "@/app/data";

export default function Process() {
  return (
    <section id="process" className="section-padding relative">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs text-gray tracking-wider uppercase">How We Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Development <span className="gradient-text">Process</span>
            </h2>
            <p className="text-gray mt-4 max-w-2xl mx-auto">
              A proven methodology that ensures quality and timely delivery
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />

          <div className="space-y-8 lg:space-y-0">
            {processSteps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={step.step}
                  className={`lg:flex items-center ${isLeft ? "" : "lg:flex-row-reverse"} relative`}
                >
                  <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-accent/30"
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  <div className={`lg:w-1/2 ${isLeft ? "lg:pr-16" : "lg:pl-16"}`}>
                    <ScrollReveal direction={isLeft ? "left" : "right"} delay={i * 0.1}>
                      <div className="glass-card rounded-2xl p-6 md:p-8">
                        <div className="flex items-center gap-3 mb-3 lg:hidden">
                          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold">
                            {step.step}
                          </div>
                          <h3 className="text-xl font-semibold text-light">{step.title}</h3>
                        </div>
                        <h3 className="hidden lg:block text-xl font-semibold text-light mb-3">{step.title}</h3>
                        <p className="text-gray leading-relaxed">{step.description}</p>
                      </div>
                    </ScrollReveal>
                  </div>

                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

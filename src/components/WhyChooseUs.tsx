"use client";

import ScrollReveal from "./ScrollReveal";
import { whyChooseUs } from "@/app/data";

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs text-gray tracking-wider uppercase">Why Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Why Choose <span className="gradient-text">Us</span>
            </h2>
            <p className="text-gray mt-4 max-w-2xl mx-auto">
              We deliver excellence through every stage of your project
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-6 md:p-8 group">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-2xl mb-5 group-hover:bg-accent/20 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-light mb-3">{item.title}</h3>
                <p className="text-sm text-gray leading-relaxed">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

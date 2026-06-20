"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export default function Services() {
  const [services, setServices] = useState<ServiceItem[]>([]);

  useEffect(() => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setServices(data);
      })
      .catch(() => {});
  }, []);

  if (services.length === 0) return null;

  return (
    <section id="services" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs text-gray tracking-wider uppercase">What We Do</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-gray mt-4 max-w-2xl mx-auto">
              End-to-end digital solutions tailored to your business needs
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card group rounded-2xl p-6 md:p-8 h-full flex flex-col cursor-default"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-2xl mb-5 group-hover:bg-accent/20 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-light mb-3">{service.title}</h3>
                <p className="text-sm text-gray leading-relaxed flex-1 mb-5">{service.description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm text-accent font-medium hover:gap-3 transition-all duration-300"
                >
                  Learn More
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

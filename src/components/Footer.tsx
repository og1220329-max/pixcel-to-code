"use client";

import { useEffect, useState } from "react";
import ScrollReveal from "./ScrollReveal";

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Website Development",
  "Web Applications",
  "Mobile Applications",
  "Telegram Bots",
  "Automation Systems",
  "UI/UX Design",
];

export default function Footer() {
  const [settings, setSettings] = useState({
    companyName: "Pixcel To Code",
    phone: "+20 1011600277",
    email: "brandshop4050@gmail.com",
    twitter: "",
    linkedin: "",
    github: "",
    dribbble: "",
  });

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data && data.companyName) setSettings(data);
      })
      .catch(() => {});
  }, []);

  const socialLinks = [
    { label: "Twitter", href: settings.twitter || "#" },
    { label: "LinkedIn", href: settings.linkedin || "#" },
    { label: "GitHub", href: settings.github || "#" },
    { label: "Dribbble", href: settings.dribbble || "#" },
  ];

  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-accent/[0.02] to-transparent" />
      <div className="container-custom px-4 py-16 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <ScrollReveal>
            <div>
              <a href="#hero" className="text-xl font-bold tracking-tight">
                <span className="gradient-text">Pixcel</span>
                <span className="text-light"> </span>
                <span className="text-gray">To Code</span>
              </a>
              <p className="text-sm text-gray mt-4 leading-relaxed max-w-xs">
                Transforming ideas into powerful digital products. Your trusted partner for software development.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h4 className="text-sm font-semibold text-light uppercase tracking-wider mb-5">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-gray hover:text-accent transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h4 className="text-sm font-semibold text-light uppercase tracking-wider mb-5">Services</h4>
              <ul className="space-y-3">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <a href="#services" className="text-sm text-gray hover:text-accent transition-colors">{service}</a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div>
              <h4 className="text-sm font-semibold text-light uppercase tracking-wider mb-5">Follow Us</h4>
              <ul className="space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-gray hover:text-accent transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray/60">&copy; {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href={`mailto:${settings.email}`} className="text-xs text-gray/60 hover:text-accent transition-colors">{settings.email}</a>
            <span className="text-gray/30">|</span>
            <a href={`tel:${settings.phone}`} className="text-xs text-gray/60 hover:text-accent transition-colors">{settings.phone}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

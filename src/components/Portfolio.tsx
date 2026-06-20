"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string;
  image: string;
  link: string;
}

const categoryColors: Record<string, string> = {
  "Web Application": "#3B82F6",
  "Mobile Application": "#8B5CF6",
  "Website Development": "#10B981",
  "Telegram Bot": "#F59E0B",
};

const fallbackImages = [
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  "https://images.unsplash.com/photo-1552581234-26160f608093?w=600&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
];

export default function Portfolio() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProjects(data);
      })
      .catch(() => {});
  }, []);

  if (projects.length === 0) return null;

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs text-gray tracking-wider uppercase">Our Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-gray mt-4 max-w-2xl mx-auto">
              Showcasing our best work across different industries
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="glass-card rounded-2xl overflow-hidden group"
              >
                <div className="h-52 relative overflow-hidden">
                  <img
                    src={project.image || fallbackImages[i % fallbackImages.length]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[10px] px-2.5 py-1 rounded-full font-medium backdrop-blur-md"
                      style={{
                        background: `${categoryColors[project.category] || "#3B82F6"}30`,
                        color: categoryColors[project.category] || "#3B82F6",
                        border: `1px solid ${categoryColors[project.category] || "#3B82F6"}40`,
                      }}
                    >
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-light mb-2">{project.title}</h3>
                  <p className="text-sm text-gray mb-4 leading-relaxed line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.split(",").map((tech) => (
                      <span
                        key={tech.trim()}
                        className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray/70"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link || "#contact"}
                    className="inline-flex items-center gap-2 text-sm text-accent font-medium group/link"
                  >
                    View Project
                    <svg className="w-4 h-4 transition-transform group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

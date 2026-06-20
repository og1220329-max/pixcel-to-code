"use client";

import { useEffect, useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  const [content, setContent] = useState({
    content: "Pixcel To Code is a software development agency focused on building high-performance digital solutions for startups, entrepreneurs, and businesses. We combine strategy, design, and development to create products that deliver measurable results.",
    image: "",
  });

  useEffect(() => {
    fetch("/api/about")
      .then((r) => r.json())
      .then((data) => {
        if (data && data.content) setContent(data);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <ScrollReveal>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-xs text-gray tracking-wider uppercase">About Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Who We <span className="gradient-text">Are</span>
              </h2>
              <p className="text-gray leading-relaxed text-lg">{content.content}</p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-light">150+ Projects Delivered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-light">5+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-light">Global Client Base</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 via-accent/5 to-transparent rounded-3xl blur-2xl" />
              <div className="relative glass rounded-3xl overflow-hidden">
                <img
                  src={content.image || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"}
                  alt="Our team collaborating"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-primary overflow-hidden">
                          <img
                            src={`https://images.unsplash.com/photo-${i === 1 ? "1507003211169-0a1dd7228f2d" : i === 2 ? "1494790108377-be9c29b29330" : i === 3 ? "1500648767791-00dcc994a43e" : "1534528741775-53994a69daeb"}?w=32&q=80`}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-light"><span className="font-bold">25+</span> team members</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

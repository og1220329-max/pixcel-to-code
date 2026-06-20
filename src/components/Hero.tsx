"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const floatingElements = [
  { icon: "</>", x: "15%", y: "20%", delay: 0 },
  { icon: "{ }", x: "80%", y: "25%", delay: 1 },
  { icon: "⚛️", x: "10%", y: "70%", delay: 2 },
  { icon: "📱", x: "85%", y: "65%", delay: 0.5 },
  { icon: "⚡", x: "50%", y: "15%", delay: 1.5 },
  { icon: "🔄", x: "70%", y: "80%", delay: 2.5 },
];

export default function Hero() {
  const [content, setContent] = useState({
    headline: "Transforming Ideas Into Powerful Digital Products",
    subheadline: "We build websites, applications, and automation systems that help businesses scale faster.",
    button1Text: "Start Your Project",
    button1Link: "#contact",
    button2Text: "View Our Work",
    button2Link: "#portfolio",
  });

  useEffect(() => {
    fetch("/api/hero")
      .then((r) => r.json())
      .then((data) => {
        if (data && data.headline) setContent(data);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-primary to-transparent" />
      </div>

      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.1, 1], y: [0, -15, 0] }}
          transition={{ duration: 4, delay: el.delay, repeat: Infinity, ease: "easeInOut" }}
          className="absolute hidden lg:flex items-center justify-center w-14 h-14 rounded-xl glass text-lg"
          style={{ left: el.x, top: el.y }}
        >
          {el.icon}
        </motion.div>
      ))}

      <div className="container-custom px-4 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs text-gray tracking-wider uppercase">Premium Digital Agency</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
            >
              {content.headline.split("Powerful").length > 1 ? (
                <>
                  {content.headline.split("Powerful")[0]}
                  <span className="gradient-text">Powerful{content.headline.split("Powerful")[1]}</span>
                </>
              ) : (
                content.headline
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg sm:text-xl text-gray max-w-xl leading-relaxed mb-10"
            >
              {content.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href={content.button1Link} className="btn-primary text-base px-8 py-4">
                {content.button1Text}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href={content.button2Link} className="btn-secondary text-base px-8 py-4">
                {content.button2Text}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center relative"
          >
            <div className="relative w-full max-w-lg">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/30 via-accent/10 to-transparent rounded-3xl blur-2xl" />
              <div className="relative glass rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80"
                  alt="Team working on digital project"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center text-sm">🚀</div>
                    <div>
                      <p className="text-sm font-semibold text-light">25+ Team Members</p>
                      <p className="text-xs text-gray">Delivering excellence since 2020</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 hidden xl:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-xl">⭐</div>
                  <div>
                    <p className="text-sm font-bold text-light">150+</p>
                    <p className="text-xs text-gray">Projects Done</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 glass rounded-2xl p-4 hidden xl:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-xl">✅</div>
                  <div>
                    <p className="text-sm font-bold text-light">98%</p>
                    <p className="text-xs text-gray">Client Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <svg className="w-6 h-6 text-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

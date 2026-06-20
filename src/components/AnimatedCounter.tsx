"use client";

import { useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface Props {
  value: number;
  suffix?: string;
  prefix?: string;
}

export default function AnimatedCounter({ value, suffix = "", prefix = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (v) => `${prefix}${Math.floor(v)}${suffix}`);

  if (isInView) {
    spring.set(value);
  }

  return <motion.span ref={ref}>{display}</motion.span>;
}

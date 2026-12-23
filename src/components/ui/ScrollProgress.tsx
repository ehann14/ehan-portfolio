"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 h-[3px] origin-left pointer-events-none"
      style={{ scaleX, zIndex: 60, background: "linear-gradient(90deg, #2F5597, #7B9AD0)" }}
    />
  );
}
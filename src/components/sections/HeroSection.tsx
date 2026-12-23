"use client";

import { useT } from "@/components/LanguageProvider";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiArrowUpRight, FiMapPin, FiBriefcase } from "react-icons/fi";
import { personalInfo } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";
import { IdCard } from "@/components/ui/IdCard";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: "easeOut" as const },
});

export function HeroSection() {
  const t = useT();
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(60% 55% at 22% 60%, rgba(47,85,151,0.20), transparent 70%), radial-gradient(40% 40% at 88% 15%, rgba(30,63,122,0.16), transparent 70%), #080F1D",
      }}
    >
      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(70% 70% at 40% 50%, black, transparent)",
          WebkitMaskImage: "radial-gradient(70% 70% at 40% 50%, black, transparent)",
        }}
      />

      <div className="container mx-auto max-w-6xl px-4 pt-28 pb-20">
        <div className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:items-center">
          {/* Left */}
          <div className="w-full lg:w-[62%] text-center lg:text-left">
            <motion.p
              {...fade(0.9)}
              className="mb-5 inline-flex items-center gap-2 text-sm"
              style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#7B9AD0]" />
              {t("hello, saya")}
            </motion.p>

            <motion.h1
              {...fade(0.95)}
              className="mb-8 font-extrabold uppercase leading-[0.92] tracking-tight"
              style={{ fontFamily: "var(--font-hero)", fontSize: "clamp(3rem, 8vw, 7rem)" }}
            >
              <span className="block text-white">Muhamad</span>
              <span
                className="block"
                style={{ WebkitTextStroke: "2px rgba(255,255,255,0.9)", color: "transparent" }}
              >
                Ferhan
              </span>
            </motion.h1>

            <motion.p {...fade(1.05)} className="mb-3 text-lg font-semibold text-white md:text-xl">
              {t("Seorang")}{" "}
              <span style={{ color: "var(--accent)" }}>
                <TypeAnimation
                  sequence={["Full Stack Developer", 2000, "Web Developer", 2000, "UI Designer", 2000]}
                  wrapper="span"
                  repeat={Infinity}
                  speed={50}
                />
              </span>
            </motion.p>

            <motion.p
              {...fade(1.1)}
              className="mx-auto mb-5 max-w-md text-sm leading-relaxed lg:mx-0"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("Saya membangun aplikasi web modern yang elegan dan performant, mulai dari frontend hingga backend, dengan memperhatikan setiap detail.")}
            </motion.p>

            <motion.div
              {...fade(1.15)}
              className="mb-8 flex flex-wrap items-center justify-center gap-5 text-xs lg:justify-start"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin style={{ color: "var(--accent)" }} /> {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiBriefcase style={{ color: "var(--accent)" }} /> available for work
              </span>
            </motion.div>

            <motion.div {...fade(1.2)} className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center gap-3 rounded-xl py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white"
                style={{
                  background: "linear-gradient(135deg, #2F5597, #1E3F7A)",
                  boxShadow: "0 10px 28px -10px rgba(47,85,151,0.6)",
                }}
              >
                {t("Lihat Proyek")}
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-black/20">
                  <FiArrowUpRight />
                </span>
              </motion.button>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-3 rounded-xl py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white"
                style={{ border: "1px solid rgba(255,255,255,0.14)", backgroundColor: "rgba(255,255,255,0.03)" }}
              >
                {t("Kontak Saya")}
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-md"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                >
                  <FiArrowUpRight />
                </span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right: ID card */}
          <div className="w-full lg:w-[38%] lg:self-stretch">
            <IdCard />
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { IconType } from "react-icons";
import { SiTypescript, SiReact, SiLaravel, SiJavascript, SiNextdotjs } from "react-icons/si";

// Lama animasi loading (ms). Setelah 100% splash menghilang.
const DURATION = 3000;

type Tile = {
  Icon: IconType;
  pos: React.CSSProperties;
  rotate: number;
  from: string;
  to: string;
  delay: number;
  float: number;
};

const tiles: Tile[] = [
  { Icon: SiTypescript, pos: { top: "15%", left: "10%" }, rotate: -12, from: "#3A64AA", to: "#1E3F7A", delay: 0.1, float: 4.2 },
  { Icon: SiReact, pos: { top: "13%", right: "10%" }, rotate: 14, from: "#18263F", to: "#0E1828", delay: 0.3, float: 4.8 },
  { Icon: SiLaravel, pos: { bottom: "24%", left: "13%" }, rotate: -10, from: "#35568A", to: "#22407A", delay: 0.5, float: 5.2 },
  { Icon: SiJavascript, pos: { bottom: "17%", left: "56%" }, rotate: 8, from: "#2B4A80", to: "#16305C", delay: 0.7, float: 4.5 },
  { Icon: SiNextdotjs, pos: { bottom: "26%", right: "12%" }, rotate: -8, from: "#4A6FA8", to: "#2A4A80", delay: 0.9, float: 5.5 },
];

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = t * t * (3 - 2 * t); // smoothstep: pelan di awal & akhir
      setProgress(Math.floor(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(() => setLoading(false), 250);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(55% 50% at 50% 50%, rgba(47,85,151,0.28), transparent 72%), radial-gradient(35% 35% at 85% 10%, rgba(30,63,122,0.18), transparent 70%), #080F1D",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.7, ease: "easeInOut" } }}
        >
          {/* Grid tipis */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage: "radial-gradient(60% 60% at 50% 50%, black, transparent)",
              WebkitMaskImage: "radial-gradient(60% 60% at 50% 50%, black, transparent)",
            }}
          />

          {/* Lingkaran konsentris */}
          {[520, 860].map((size, i) => (
            <motion.div
              key={size}
              className="pointer-events-none absolute rounded-full"
              style={{
                width: size,
                height: size,
                border: "1px solid rgba(123,154,208,0.09)",
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.2, ease: "easeOut" }}
            />
          ))}

          {/* Ikon teknologi melayang */}
          {tiles.map(({ Icon, pos, rotate, from, to, delay, float }, i) => (
            <motion.div
              key={i}
              className="absolute flex h-14 w-14 items-center justify-center rounded-[18px] sm:h-[72px] sm:w-[72px] sm:rounded-[22px]"
              style={{
                ...pos,
                rotate,
                background: `linear-gradient(145deg, ${from}, ${to})`,
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow:
                  "0 18px 40px -12px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.18)",
              }}
              initial={{ opacity: 0, scale: 0.4, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
              transition={{
                opacity: { delay, duration: 0.5 },
                scale: { delay, duration: 0.6, ease: "backOut" },
                y: { delay: delay + 0.6, duration: float, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <Icon className="h-6 w-6 text-white/90 sm:h-8 sm:w-8" />
            </motion.div>
          ))}

          {/* Teks tengah */}
          <div className="relative z-10 flex flex-col items-center px-4 text-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-3 text-[10px] tracking-[0.45em] sm:text-xs"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
            >
              MUHAMAD FERHAN
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.45, duration: 0.9, ease: "easeOut" }}
              className="leading-none text-white"
              style={{ fontSize: "clamp(3.5rem, 13vw, 8.5rem)" }}
            >
              <span style={{ fontFamily: "var(--font-hero)", fontWeight: 700, letterSpacing: "-0.04em" }}>
                Wel
              </span>
              <span
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: 400,
                  color: "#8FAADB",
                  letterSpacing: "-0.02em",
                }}
              >
                come
              </span>
            </motion.h1>
          </div>

          {/* Progress bar bawah */}
          <motion.div
            className="absolute bottom-10 left-6 right-6 sm:left-[20%] sm:right-[20%]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div
              className="mb-2 flex items-center justify-between text-[9px] tracking-[0.3em] sm:text-[10px]"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
            >
              <span>LOADING</span>
              <span>{String(progress).padStart(2, "0")}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--border)" }}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2F5597] to-[#7B9AD0]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
"use client";

import { useT } from "@/components/LanguageProvider";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiExternalLink } from "react-icons/hi";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { trackSpot } from "@/components/ui/SpotlightCard";
import { certificates } from "@/data/portfolio";

const certColors = [
  { from: "#7B9AD0", to: "#2F5597" },
  { from: "#6F91C9", to: "#2D4A7C" },
  { from: "#86A3D4", to: "#35568A" },
  { from: "#6A8CC4", to: "#1F3A6A" },
  { from: "#7798CE", to: "#2A4A80" },
  { from: "#8AA6D6", to: "#27426F" },
];

export function CertificatesSection() {
  const t = useT();
  // Perbaikan 1: Memastikan sintaks useState benar dengan tanda kurung sudut < >
  const [selected, setSelected] = useState<(typeof certificates)[0] | null>(null);

  return (
    <SectionWrapper id="certificates" className="mesh-bg">
      <SectionHeading
        tag="Achievements"
        title="Sertifikat & Penghargaan"
        subtitle="Bukti komitmen saya dalam terus belajar dan mengembangkan skill."
        center
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {certificates.map((cert, i) => {
          const color = certColors[i % certColors.length];
          return (
            <motion.button
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => setSelected(cert)}
              onPointerMove={trackSpot}
              className="spotlight-card group text-left rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-xl"
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Color header */}
              <div
                className="h-2 w-full"
                style={{
                  background: `linear-gradient(90deg, ${color.from}, ${color.to})`,
                }}
              />

              {/* Certificate image preview */}
              <div
                className="w-full aspect-[4/3] overflow-hidden relative"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <Image
                  src={cert.image}
                  alt={t(cert.title)}
                  fill
                  sizes="(min-width: 1152px) 360px, (min-width: 768px) 30vw, 46vw"
                  quality={70}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
                >
                  <HiExternalLink className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="font-bold text-sm mb-1 group-hover:text-[var(--accent)] transition-colors leading-tight"
                  style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
                >
                  {t(cert.title)}
                </h3>
                <p
                  className="text-xs mb-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {cert.issuer}
                </p>

                <div className="flex items-center justify-between">
                  <span
                    className="text-xs px-2 py-1 rounded-lg"
                    style={{
                      backgroundColor: `${color.from}10`,
                      color: color.from,
                      border: `1px solid ${color.from}20`,
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {cert.date}
                  </span>
                  <HiExternalLink
                    className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: "var(--text-muted)" }}
                  />
                </div>
              </div>
              <span aria-hidden="true" className="spotlight-glow" />
              <span aria-hidden="true" className="spotlight-border" />
            </motion.button>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl"
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar */}
              <div
                className="h-1.5 w-full"
                style={{
                  background: "linear-gradient(90deg, #2F5597, #5B80BE, #1E3F7A)",
                }}
              />

              <div className="p-8">
                {/* Close */}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-xl flex items-center justify-center transition-colors z-10"
                  style={{
                    backgroundColor: "var(--surface)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <HiX className="w-4 h-4" />
                </button>

                {/* Certificate Image */}
                <div className="mb-6 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={selected.image}
                    alt={t(selected.title)}
                    width={1200}
                    height={900}
                    sizes="(min-width: 768px) 672px, 92vw"
                    quality={80}
                    className="w-full h-auto object-contain"
                  />
                </div>

                <h2
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
                >
                  {t(selected.title)}
                </h2>
                <div className="flex items-center gap-4 mb-6">
                  <span style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
                    {selected.issuer}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-lg text-xs"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                      border: "1px solid var(--accent-line)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {selected.date}
                  </span>
                </div>

                {/* Perbaikan 2: Menambahkan tag <a> yang sebelumnya hilang/terpotong */}
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #2F5597, #1E3F7A)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  <HiExternalLink className="w-4 h-4" />
                  View Certificate
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
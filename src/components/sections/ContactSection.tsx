"use client";

import { useT } from "@/components/LanguageProvider";
import { useState } from "react";
import { motion } from "framer-motion";
import { HiMail, HiPhone, HiLocationMarker, HiCheck } from "react-icons/hi";
import { FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { personalInfo } from "@/data/portfolio";

const socials = [
  {
    icon: FaGithub,
    label: "GitHub",
    url: personalInfo.github,
    color: "#8FA6CC",
    hoverColor: "#C6D4EC",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    url: personalInfo.instagram,
    color: "#8FA6CC",
    hoverColor: "#C6D4EC",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    url: personalInfo.whatsapp,
    color: "#8FA6CC",
    hoverColor: "#C6D4EC",
  },
  {
    icon: HiMail,
    label: "Email",
    url: `mailto:${personalInfo.email}`,
    color: "#8FA6CC",
    hoverColor: "#C6D4EC",
  },
];

const contactInfo = [
  { icon: HiMail, label: "Email", value: personalInfo.email },
  { icon: HiPhone, label: "WhatsApp", value: personalInfo.phone },
  { icon: HiLocationMarker, label: "Location", value: personalInfo.location },
];

// Nomor diambil dari data portfolio (+62 851-1990-2576 -> 6285119902576)
const WHATSAPP_NUMBER = personalInfo.phone.replace(/\D/g, "");

export function ContactSection() {
  const t = useT();
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.name.trim() || !form.message.trim()) {
      setError("Isi nama dan pesan dulu ya.");
      return;
    }
    setError("");

    // Susun pesan dengan format yang sama seperti form (Nama, Subject, Pesan)
    const waText =
      `${t("Halo, saya ingin menghubungi Anda melalui portfolio.")}\n\n` +
      `${t("Nama")}: ${form.name.trim()}\n` +
      `Subject: ${form.subject.trim() || "-"}\n` +
      `${t("Pesan")}: ${form.message.trim()}`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

    // Dibuka langsung saat klik (tanpa setTimeout) supaya tidak diblokir popup blocker
    const a = document.createElement("a");
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();

    setSent(true);
    setForm({ name: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <SectionWrapper id="contact" className="mesh-bg">
      <SectionHeading
        tag="Contact"
        title="Hubungi Saya"
        subtitle="Ada project menarik? Atau sekadar ingin ngobrol? Jangan ragu untuk menghubungi saya!"
        center
      />

      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Left: Contact Info */}
        <div className="space-y-8">
          {/* Info cards */}
          <div className="space-y-4">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-2xl"
                style={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    border: "1px solid var(--accent-line)",
                  }}
                >
                  <item.icon className="w-5 h-5" style={{ color: "var(--accent)" }} />
                </div>
                <div>
                  <p className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    {item.value}
                  </p>
                </div>
                {item.label === "Email" && <CopyEmailButton email={item.value} />}
              </motion.div>
            ))}
          </div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
            >
              Find me on
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    color: "var(--text-secondary)",
                  }}
                  title={social.label}
                >
                  <social.icon className="w-5 h-5" style={{ color: social.color }} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Availability card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-5 rounded-2xl relative overflow-hidden"
            style={{
              backgroundColor: "rgba(91,128,190,0.06)",
              border: "1px solid rgba(91,128,190,0.22)",
            }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#7B9AD0] animate-pulse" />
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
              >
                Open to Work
              </span>
            </div>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {t("Saat ini saya sedang open untuk freelance project dan kolaborasi. Response time: dalam 24 jam.")}
            </p>
          </motion.div>
        </div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
          }}
        >
          <h3
            className="font-bold text-lg mb-6"
            style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
          >
            {t("Kirim Pesan")}
          </h3>

          <div className="space-y-4">
            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
              >
                {t("Nama")}
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t("Nama kamu")}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[#5B80BE]/30"
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-body)",
                }}
              />
            </div>

            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
              >
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder={t("Perihal pesan")}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[#5B80BE]/30"
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-body)",
                }}
              />
            </div>

            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
              >
                {t("Pesan")}
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={t("Ceritakan project atau pertanyaan kamu...")}
                rows={4}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[#5B80BE]/30 resize-none"
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-body)",
                }}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={sent}
              className="w-full py-3.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all disabled:opacity-70"
              style={{
                background: sent
                  ? "linear-gradient(135deg, #3E6B8F, #2B4F73)"
                  : "linear-gradient(135deg, #2F5597, #1E3F7A)",
                fontFamily: "var(--font-body)",
              }}
            >
              {sent ? (
                <>
                  <HiCheck className="w-4 h-4" />
                  {t("Terkirim ke WhatsApp!")}
                </>
              ) : (
                <>
                  <FaWhatsapp className="w-4 h-4" />
                  {t("Kirim via WhatsApp")}
                </>
              )}
            </motion.button>

            {error && (
              <p role="alert" className="mt-3 text-center text-xs" style={{ color: "#F2A5A5" }}>
                {t(error)}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
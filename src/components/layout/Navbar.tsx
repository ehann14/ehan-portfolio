"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { personalInfo } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";

const navLinks = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Certificates", id: "certificates" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const { lang, toggle } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 20);
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && y >= el.offsetTop - 100) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 1.0 }}
        className="fixed top-0 left-0 right-0 z-50 py-4"
      >
        <div
          className="mx-4 md:mx-auto md:max-w-5xl rounded-full px-4 py-2.5 transition-all duration-300"
          style={{
            backgroundColor: scrolled ? "rgba(8,15,29,0.88)" : "rgba(8,15,29,0.40)",
            border: "1px solid rgba(255,255,255,0.07)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        >
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <button onClick={() => handleNavClick("hero")} className="flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-extrabold"
                style={{
                  color: "var(--accent)",
                  border: "1px solid rgba(123,154,208,0.40)",
                  backgroundColor: "rgba(123,154,208,0.08)",
                  fontFamily: "var(--font-hero)",
                }}
              >
                F
              </span>
              <span
                className="font-bold text-sm text-white hidden sm:block"
                style={{ fontFamily: "var(--font-hero)" }}
              >
                Ferhan
              </span>
            </button>

            {/* Desktop links */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => handleNavClick(link.id)}
                      className="relative px-3 py-1.5 text-[13px] font-medium transition-colors duration-200"
                      style={{ color: active ? "#fff" : "var(--text-secondary)" }}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId="activeNav"
                          className="absolute left-3 right-3 -bottom-1 h-[2px] rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Right */}
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.cvUrl}
                download
                className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white/90 hover:text-white transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.12)", fontFamily: "var(--font-mono)" }}
              >
                CV
              </a>
              <button
                type="button"
                onClick={toggle}
                aria-label={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
                className="h-9 px-3 rounded-full text-xs font-semibold text-white/80"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
              >
                {lang === "id" ? "EN" : "ID"}
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-white/80"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
                aria-label="Toggle menu"
              >
                {menuOpen ? <HiX className="w-4 h-4" /> : <HiMenuAlt3 className="w-4 h-4" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-20 left-4 right-4 z-40 rounded-2xl glass shadow-2xl lg:hidden overflow-hidden"
            style={{ backgroundColor: "rgba(8,15,29,0.96)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <ul className="p-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors"
                    style={{
                      color: activeSection === link.id ? "var(--accent)" : "var(--text-secondary)",
                      backgroundColor: activeSection === link.id ? "rgba(123,154,208,0.10)" : "transparent",
                    }}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
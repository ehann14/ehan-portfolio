"use client";

import { useT } from "@/components/LanguageProvider";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiCheck, HiClipboardCopy } from "react-icons/hi";

export function CopyEmailButton({ email }: { email: string }) {
  const t = useT();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  // Notifikasi hilang sendiri setelah 2 detik
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Clipboard hanya tersedia di HTTPS atau localhost
      setStatus("failed");
    }
  }

  const Icon = status === "copied" ? HiCheck : HiClipboardCopy;

  return (
    <div className="relative ml-auto flex-shrink-0">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Salin alamat email"
        title="Salin email"
        className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
        style={{ backgroundColor: "var(--accent-soft)", border: "1px solid var(--accent-line)" }}
      >
        <Icon className="w-4 h-4" style={{ color: "var(--accent)" }} />
      </button>

      <div aria-live="polite">
        <AnimatePresence>
          {status !== "idle" && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium shadow-lg pointer-events-none"
              style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
            >
              {t(status === "copied" ? "Tersalin!" : "Gagal menyalin")}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
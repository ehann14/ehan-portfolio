"use client";

import { ThemeProvider } from "next-themes";
import { useEffect } from "react";
import CursorGlow from "@/components/ui/CursorGlow";

async function logVisit() {
  try {
    await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: window.location.pathname, referrer: document.referrer, userAgent: navigator.userAgent, ip: '' }),
    });
  } catch (err) {
    // ignore
  }
}

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Tunda sampai browser idle supaya tidak bersaing dengan render awal
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(logVisit, { timeout: 4000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(logVisit, 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
      {children}
      <CursorGlow />
    </ThemeProvider>
  );
}
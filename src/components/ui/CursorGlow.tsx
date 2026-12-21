"use client";

import { useEffect, useRef } from "react";

// Cahaya biru: ubah angka rgba di bawah untuk mengganti warna atau terangnya
const styles = `
.cg { position: fixed; inset: 0; pointer-events: none; z-index: 10000; overflow: hidden; opacity: 0; transition: opacity .6s; mix-blend-mode: screen; }
.cg[data-visible] { opacity: 1; }
.cg-light {
  position: absolute; top: 0; left: 0; width: 1100px; height: 1100px; margin: -550px 0 0 -550px; will-change: transform;
  background: radial-gradient(closest-side,
    rgba(59, 130, 246, .28) 0%,
    rgba(37, 99, 235, .19) 20%,
    rgba(37, 99, 235, .11) 42%,
    rgba(29, 78, 216, .04) 68%,
    transparent 100%);
}
`;

export default function CursorGlow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const light = lightRef.current;
    if (!root || !light) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;

    // Cahaya mengejar kursor dengan pelan, lalu berhenti saat sudah sampai
    const animate = () => {
      const ease = reduced ? 1 : 0.1;
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;
      light.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const moving = Math.hypot(target.x - pos.x, target.y - pos.y) > 0.5;
      frame = moving ? requestAnimationFrame(animate) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!root.hasAttribute("data-visible")) {
        Object.assign(pos, target);
        root.setAttribute("data-visible", "");
      }
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const hide = () => root.removeAttribute("data-visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div ref={rootRef} className="cg" aria-hidden="true">
      <style>{styles}</style>
      <div ref={lightRef} className="cg-light" />
    </div>
  );
}
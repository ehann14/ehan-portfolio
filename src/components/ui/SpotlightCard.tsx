"use client";

import { forwardRef, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type SpotlightCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: React.ReactNode;
};

// Simpan posisi kursor sebagai CSS variable (dipakai juga oleh kartu lain)
export function trackSpot(e: PointerEvent<HTMLElement>) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
}

export const SpotlightCard = forwardRef<HTMLDivElement, SpotlightCardProps>(
  function SpotlightCard({ children, className, style, onPointerMove, onPointerLeave, ...props }, ref) {
    const reduceMotion = useReducedMotion();
    const tiltX = useMotionValue(0);
    const tiltY = useMotionValue(0);
    const rotateX = useSpring(tiltX, { stiffness: 200, damping: 22 });
    const rotateY = useSpring(tiltY, { stiffness: 200, damping: 22 });

    function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
      trackSpot(e);
      // Kartu miring halus mengikuti kursor (mouse saja)
      if (e.pointerType === "mouse" && !reduceMotion) {
        const rect = e.currentTarget.getBoundingClientRect();
        tiltX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 5);
        tiltY.set(((e.clientX - rect.left) / rect.width - 0.5) * 5);
      }
      onPointerMove?.(e);
    }

    function handlePointerLeave(e: PointerEvent<HTMLDivElement>) {
      tiltX.set(0);
      tiltY.set(0);
      onPointerLeave?.(e);
    }

    return (
      <motion.div
        ref={ref}
        className={cn("spotlight-card", className)}
        style={{ ...style, rotateX, rotateY, transformPerspective: 900 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...props}
      >
        {children}
        <span aria-hidden="true" className="spotlight-glow" />
        <span aria-hidden="true" className="spotlight-border" />
      </motion.div>
    );
  }
);
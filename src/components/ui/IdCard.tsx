"use client";

import { useT } from "@/components/LanguageProvider";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { PanInfo } from "framer-motion";
import { FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { personalInfo } from "@/data/portfolio";

const strapText = Array(14).fill("MUHAMAD FERHAN").join("   ✦   ");
const outline = { WebkitTextStroke: "1.5px rgba(255,255,255,0.85)", color: "transparent" } as const;
const fadeMask = "linear-gradient(to bottom, transparent, black 20%, black 72%, transparent)";

export function IdCard() {
  const t = useT();
  const y = useMotionValue(0); // seberapa jauh kartu ditarik ke bawah (px)
  const angle = useMotionValue(0); // ayunan tali dari titik gantung (derajat)
  const tilt = useSpring(angle, { stiffness: 110, damping: 7 }); // kartu sedikit "ketinggalan" dari tali
  const strapHeight = useTransform(y, (v) => `max(0px, calc(var(--strap-base) + ${v}px))`);

  const swing = useRef<ReturnType<typeof animate> | null>(null);
  const token = useRef(0);
  const [touched, setTouched] = useState(false);

  // Goyangan kecil terus-menerus saat kartu diam
  const idle = (t: number) => {
    if (t !== token.current) return;
    swing.current = animate(angle, [0, 2.2, 0, -2.2, 0], {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    });
  };

  // Kartu jatuh dari atas lalu memantul saat halaman dibuka
  useEffect(() => {
    const t = ++token.current;
    y.set(-320);
    const drop = animate(y, 0, { type: "spring", stiffness: 90, damping: 9, delay: 1.1 });
    drop.then(() => idle(t));
    return () => {
      drop.stop();
      swing.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDragStart = () => {
    token.current++;
    swing.current?.stop();
    setTouched(true);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const pull = Math.max(0, y.get());
    const t = ++token.current;

    // 1) Melenting ke atas melewati posisi awal, lalu turun naik sampai diam
    animate(y, 0, { type: "spring", stiffness: 190, damping: 7, velocity: info.velocity.y });

    // 2) Tali mengayun kiri-kanan; makin jauh ditarik, makin kencang ayunannya
    const dir = Math.random() > 0.5 ? 1 : -1;
    angle.set(dir * Math.min(14, 3 + pull / 12));
    swing.current = animate(angle, 0, { type: "spring", stiffness: 28, damping: 1.6, restSpeed: 0.05, restDelta: 0.05 });
    swing.current.then(() => idle(t));
  };

  const socials = [
    { Icon: FaGithub, href: personalInfo.github, label: "GitHub" },
    { Icon: FaInstagram, href: personalInfo.instagram, label: "Instagram" },
    { Icon: FaWhatsapp, href: personalInfo.whatsapp, label: "WhatsApp" },
  ];

  return (
    <motion.div
      className="relative z-10 mx-auto w-[240px] pt-[var(--strap-base)] [--strap-base:70px] lg:absolute lg:right-[5%] lg:top-0 lg:[--strap-base:130px]"
      style={{ rotate: angle, transformOrigin: "50% 0%" }}
    >
      {/* Tali: menempel di atas halaman, memanjang saat kartu ditarik */}
      <motion.div
        className="absolute left-1/2 top-0 w-11 -translate-x-1/2 overflow-hidden"
        style={{
          height: strapHeight,
          background: "linear-gradient(90deg,#0a1222,#1a2740 50%,#0a1222)",
          borderInline: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="flex h-full items-center justify-center whitespace-nowrap text-[9px] font-bold tracking-[0.25em] text-white/80"
          style={{ writingMode: "vertical-rl" }}
        >
          {strapText}
        </div>
      </motion.div>

      {/* Petunjuk, hilang setelah kartu pernah ditarik */}
      {!touched && (
        <motion.div
          className="pointer-events-none absolute -left-28 top-[calc(var(--strap-base)+90px)] hidden items-center gap-1.5 text-[10px] text-white/50 lg:flex"
          style={{ fontFamily: "var(--font-mono)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{ opacity: { delay: 2.5 }, y: { delay: 2.5, duration: 1.6, repeat: Infinity } }}
        >
          {t("tarik kartunya ↓")}
        </motion.div>
      )}

      {/* Klip + kartu = bagian yang bisa ditarik */}
      <motion.div
        className="relative cursor-grab active:cursor-grabbing"
        style={{ y, rotate: tilt, transformOrigin: "50% 0%" }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 130 }}
        dragElastic={{ top: 0, bottom: 0.3 }}
        dragMomentum={false}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        whileDrag={{ scale: 1.02 }}
      >
        <div className="mx-auto h-5 w-8 rounded-b-md bg-gradient-to-b from-zinc-300 to-zinc-500" />
        <div className="relative z-10 mx-auto -mb-3 h-6 w-3 rounded-full border-2 border-zinc-400" />

        <div
          className="relative rounded-[22px] p-[1px]"
          style={{
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.35), rgba(255,255,255,0.05) 40%, rgba(91,128,190,0.38))",
            boxShadow: "0 30px 80px -20px rgba(0,0,0,0.9), 0 0 60px rgba(47,85,151,0.18)",
          }}
        >
          <div className="relative aspect-[5/7] overflow-hidden rounded-[21px] bg-[#0a1222]">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#2F5597]/30 blur-3xl" />
            <div className="absolute left-1/2 top-3 h-2 w-14 -translate-x-1/2 rounded-full border border-white/10 bg-black/80" />

            <p
              className="absolute left-4 top-8 text-[1.8rem] font-black italic leading-[0.95] text-white"
              style={{ fontFamily: "var(--font-hero)" }}
            >
              MUHAMAD
              <br />
              FERHAN
            </p>

            <div className="absolute inset-x-5 bottom-11 top-[5.5rem]" style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}>
              <Image
                src={`/${personalInfo.avatar}`}
                alt={personalInfo.fullName}
                fill
                priority
                sizes="240px"
                draggable={false}
                className="object-cover object-top contrast-125 grayscale"
              />
            </div>

            <div
              className="absolute inset-x-0 bottom-8 z-10 text-center text-[1.85rem] font-black leading-[0.92]"
              style={{ fontFamily: "var(--font-hero)", ...outline }}
            >
              WEB
              <br />
              DEVELOPER
            </div>

            <div className="absolute right-2.5 top-24 z-10 flex flex-col gap-2">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white/80 transition-colors hover:border-[#7B9AD0] hover:text-[#A9BFE4]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            <div
              className="absolute inset-x-4 bottom-2.5 z-10 flex justify-between text-[8px] tracking-widest text-white/50"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span>PORTFOLIO</span>
              <span>{personalInfo.location.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
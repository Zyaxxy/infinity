"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import BlurText from "./BlurText";

function ArrowUpRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M8 6.5c0-0.8 0.9-1.2 1.5-0.8l8.5 5.3c0.6 0.4 0.6 1.2 0 1.6l-8.5 5.3c-0.6 0.4-1.5 0-1.5-0.8V6.5z" />
    </svg>
  );
}

function MenuToggle({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition"
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
        <motion.line
          x1="4" y1="7" x2="20" y2="7"
          initial={{ x1: 4, y1: 7, x2: 20, y2: 7 }}
          animate={open ? { x1: 5, y1: 5, x2: 19, y2: 19 } : { x1: 4, y1: 7, x2: 20, y2: 7 }}
          transition={{ duration: 0.25 }}
        />
        <motion.line
          x1="4" y1="12" x2="20" y2="12"
          initial={{ opacity: 1 }}
          animate={open ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
        <motion.line
          x1="4" y1="17" x2="20" y2="17"
          initial={{ x1: 4, y1: 17, x2: 20, y2: 17 }}
          animate={open ? { x1: 5, y1: 19, x2: 19, y2: 5 } : { x1: 4, y1: 17, x2: 20, y2: 17 }}
          transition={{ duration: 0.25 }}
        />
      </svg>
    </button>
  );
}

const NAV_LINKS = ["Home", "Voyages", "Worlds", "Innovation", "Plan Launch"];
const PARTNERS = ["Aeon", "Vela", "Apex", "Orbit", "Zeno"];

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section
      className="relative isolate h-screen min-h-screen w-full overflow-hidden bg-[hsl(var(--background))] text-[hsl(var(--foreground))]"
      style={{ overscrollBehavior: "none" }}
    >
      {/* ── Background ─────────────────────────────────────────── */}
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        autoPlay loop muted playsInline preload="auto"
        poster="/images/hero_bg.jpeg"
      >
        <source src="/videos/hero_bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/5" />
      <div className="cinematic-vignette absolute inset-0" />
      <div className="cinematic-scanlines absolute inset-0" />

      {/* ── Desktop Header ──────────────────────────────────────── */}
      <header className="hidden md:block fixed top-0 left-0 z-[200] w-full px-10 py-4">
        <nav className="mx-auto flex max-w-[1260px] items-center justify-between">
          <div className="flex h-8 w-8 items-center justify-center">
            <Image src="/images/infinity.svg" alt="Infinity Studios logo" width={32} height={32} priority />
          </div>
          <div className="liquid-glass rounded-pill flex items-center gap-3 px-2 py-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium px-2.5 py-1.5 rounded-full text-white/85 text-shadow-soft transition hover:text-white"
              >
                {item}
              </a>
            ))}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black shadow-[0_8px_22px_rgba(0,0,0,0.22)]"
            >
              Claim a Spot
              <ArrowUpRightIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Header — liquid-glass pill ─────────────────── */}
      <header className="md:hidden fixed top-0 left-0 z-[200] w-full px-4 pt-4">
        <div className="liquid-glass rounded-pill flex items-center justify-between gap-3 px-2.5 py-2">
          {/* Logo + name grouped together on the left */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center">
              <Image src="/images/infinity.svg" alt="Infinity Studios logo" width={24} height={24} priority />
            </div>
            <span className="font-display italic text-sm leading-none tracking-tight text-white text-shadow-soft select-none">
              Infinity Studios
            </span>
          </div>

          {/* Hamburger — white strokes to match glass pill */}
          <MenuToggle open={menuOpen} onClick={() => setMenuOpen((v) => !v)} />
        </div>
      </header>

      {/* ── Mobile Menu — video shows through, no overlay dim ──── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="md:hidden fixed inset-0 z-[199] flex flex-col justify-between px-5 pb-10 pt-28"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* Subtle gradient only at edges to keep text readable */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25" />

            {/* Nav links — liquid-glass-strong pills, mirroring hero CTA */}
            <nav className="relative z-10 flex flex-col gap-2.5 pt-2">
              {NAV_LINKS.map((item, i) => (
                <motion.a
                  key={item}
                  href="#"
                  onClick={() => setMenuOpen(false)}
                  className="liquid-glass-strong text-shadow-soft inline-flex items-center justify-between rounded-full px-5 py-3.5"
                  initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  transition={{ duration: 0.3, delay: 0.04 + i * 0.055, ease: "easeOut" }}
                >
                  <span className="font-display italic text-xl tracking-tight text-white">
                    {item}
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4 text-white/55" />
                </motion.a>
              ))}
            </nav>

            {/* Bottom actions — same style as hero buttons */}
            <motion.div
              className="relative z-10 flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: 0.36, ease: "easeOut" }}
            >
              <p className="text-xs text-white/45 text-shadow-soft">
                Join a generation of intrepid explorers.
              </p>

              {/* Mirrors "Start Your Voyage" */}
              <button
                type="button"
                className="liquid-glass-strong text-shadow-soft inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              >
                Claim a Spot
                <ArrowUpRightIcon />
              </button>

              {/* Mirrors "View Liftoff" */}
              <button
                type="button"
                className="text-shadow-soft inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white"
              >
                <PlayIcon />
                View Liftoff
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Hero Content ────────────────────────────────────────── */}
      <motion.div
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pb-28 text-center md:px-6 md:pb-20"
        animate={{ opacity: menuOpen ? 0 : 1, pointerEvents: menuOpen ? "none" : "auto" }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="liquid-glass mt-20 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/90 md:mt-16 md:py-2 md:text-sm"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-black md:px-3 md:py-1 md:text-xs">
            New
          </span>
          <span className="whitespace-nowrap font-light text-shadow-soft">
            Maiden Crewed Voyage to Mars — 2026
          </span>
        </motion.div>

        <BlurText
          text="Venture Past Our Sky Across the Universe"
          className="mt-6 max-w-xs text-balance font-display text-5xl leading-[0.85] tracking-[-3px] text-white italic drop-shadow-[0_16px_26px_rgba(0,0,0,0.42)] sm:max-w-lg sm:text-6xl md:mt-8 md:max-w-2xl md:text-7xl md:tracking-[-4px] lg:text-[5.5rem]"
        />

        <motion.p
          className="mt-5 max-w-xs text-shadow-soft text-sm leading-snug font-light text-white/90 drop-shadow-[0_8px_24px_rgba(0,0,0,0.24)] sm:max-w-md md:mt-7 md:max-w-2xl md:text-base md:leading-tight"
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
        >
          Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach — secure and extraordinary.
        </motion.p>

        <motion.div
          className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:gap-7 md:mt-8"
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
        >
          <button
            type="button"
            className="liquid-glass-strong text-shadow-soft inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white sm:w-auto"
          >
            Start Your Voyage
            <ArrowUpRightIcon />
          </button>
          <button
            type="button"
            className="text-shadow-soft inline-flex items-center gap-2 text-sm font-medium text-white/90 transition hover:text-white"
          >
            <PlayIcon />
            View Liftoff
          </button>
        </motion.div>
      </motion.div>

      {/* ── Partners Bar ────────────────────────────────────────── */}
      <motion.div
        className="absolute right-0 bottom-0 left-0 z-10 px-5 pb-5 md:px-10 md:pb-7"
        animate={{ opacity: menuOpen ? 0 : 1, pointerEvents: menuOpen ? "none" : "auto" }}
        transition={{ duration: 0.2 }}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 text-center">
          <span className="liquid-glass whitespace-nowrap rounded-pill text-shadow-soft px-3 py-2 text-[10px] font-medium text-white/80 md:px-4 md:py-2.5 md:text-xs">
            Collaborating with top aerospace pioneers globally
          </span>
          <div className="h-px w-full bg-gradient-to-r from-white/0 via-white/30 to-white/0" />
          <div className="text-shadow-soft flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[1.5rem] leading-none tracking-tight text-white/70 md:gap-x-10 md:text-[2.5rem]">
            {PARTNERS.map((partner) => (
              <span key={partner} className="font-display italic">{partner}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
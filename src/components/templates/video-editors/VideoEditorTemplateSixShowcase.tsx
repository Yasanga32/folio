"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Golos_Text, Azeret_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

const golosText = Golos_Text({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const azeretMono = Azeret_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

/* ============================================================================
 * GLOSS — The Video Editor Built From Blocks (gloss-video.framer.website)
 * Warm paper-stone canvas (#f4f4f1), obsidian studio UI (#121212),
 * crisp stone borders (#dcdcd8), live block accents (#ff3b6b rose,
 * #b9a2ff lilac, #3bff8a acid mint). Interactive ticking hero timeline,
 * hover-to-apply Block Library, real-time Dial Studio (Dials + live Code),
 * 4 Feature Cards, Three Ways switcher, 6 Industry Templates & Footer.
 * ============================================================================ */

const STUDIO_LOGOS = [
  "Halyard",
  "Mosaic",
  "Northpine",
  "Kiln & Co",
  "Tempo",
  "Saltwater",
  "Arcadia",
  "Brightside",
];

type BlockType = "Inflate" | "Glow" | "Focus" | "Halftone" | "Slice";

const TIMELINE_BLOCKS: {
  id: BlockType;
  label: string;
  time: string;
  accent: string;
  startSec: number;
  endSec: number;
}[] = [
  { id: "Inflate", label: "Inflate", time: "00.00", accent: "#ff3b6b", startSec: 0, endSec: 1.4 },
  { id: "Slice", label: "Slice", time: "01.39", accent: "#ffffff", startSec: 1.4, endSec: 2.8 },
  { id: "Halftone", label: "Halftone", time: "02.79", accent: "#b9a2ff", startSec: 2.8, endSec: 4.2 },
  { id: "Glow", label: "Glow", time: "04.20", accent: "#3bff8a", startSec: 4.2, endSec: 5.6 },
  { id: "Focus", label: "Focus", time: "05.59", accent: "#d2c3ff", startSec: 5.6, endSec: 7.0 },
];

const LIBRARY_BLOCKS: {
  id: BlockType;
  name: string;
  desc: string;
  accent: string;
}[] = [
  { id: "Inflate", name: "Inflate", desc: "Puffy 3D kinetic lettering", accent: "#ff3b6b" },
  { id: "Glow", name: "Glow", desc: "Luminous neon bloom shader", accent: "#3bff8a" },
  { id: "Focus", name: "Focus", desc: "Cinematic rack-focus pull", accent: "#b9a2ff" },
  { id: "Halftone", name: "Halftone", desc: "Analog print dot-matrix", accent: "#ff9d42" },
];

const INDUSTRY_TEMPLATES = [
  {
    title: "Glow Serum Launch",
    category: "Beauty",
    cover: "https://framerusercontent.com/images/w2xgAEK3ctBlXf3PvS2nPJSnYI.webp?width=880&height=1100",
  },
  {
    title: "Red Season Lookbook",
    category: "Apparel",
    cover: "https://framerusercontent.com/images/hUsGzDpZTlAQ3UoVDvgYnJ2pU4.webp?width=880&height=1100",
  },
  {
    title: "Market Day Menu",
    category: "Food and drink",
    cover: "https://framerusercontent.com/images/5kDllJxKLsocu8XnUAwyK6kRYc.webp?width=880&height=1100",
  },
  {
    title: "Night Mode Teaser",
    category: "Tech",
    cover: "https://framerusercontent.com/images/fWCsRsQ5bzyaHfxmFkkwKcbSjo4.webp?width=880&height=1100",
  },
  {
    title: "Ridge Line Recap",
    category: "Travel",
    cover: "https://framerusercontent.com/images/J97EmpzNmH9X2UZS325MS6QyRxA.webp?width=880&height=1100",
  },
  {
    title: "Morning Lift Promo",
    category: "Fitness",
    cover: "https://framerusercontent.com/images/OkSFUSXGQA8QLUrtFDfBRzxR4.webp?width=880&height=1100",
  },
];

/* --- Scroll-Triggered Framer-Motion-Style Reveal --- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 will-change-transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function VideoEditorTemplateSixShowcase() {
  /* Hero Timeline State */
  const [isPlaying, setIsPlaying] = useState(true);
  const [playhead, setPlayhead] = useState(2.39);

  /* Block Library Interactive State */
  const [activeLibBlock, setActiveLibBlock] = useState<BlockType>("Glow");

  /* Dial Studio Interactive State */
  const [dialPreset, setDialPreset] = useState<BlockType>("Glow");
  const [dialTab, setDialTab] = useState<"Dials" | "Code">("Dials");
  const [hueShift, setHueShift] = useState(0);
  const [intensity, setIntensity] = useState(70);
  const [scaleVal, setScaleVal] = useState(1.0);
  const [speedVal, setSpeedVal] = useState(1.0);

  /* Three Ways Tab State */
  const [activeWay, setActiveWay] = useState<"Remix" | "Describe" | "Code">("Remix");

  /* Export Render Demo State */
  const [renderPct, setRenderPct] = useState(64);
  const [isRendering, setIsRendering] = useState(false);

  /* Modal State */
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupDone, setSignupDone] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<
    (typeof INDUSTRY_TEMPLATES)[number] | null
  >(null);

  /* Live Ticking Playhead (0.00s -> 7.00s) */
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setPlayhead((prev) => {
        const next = prev + 0.05;
        return next >= 7.0 ? 0 : Number(next.toFixed(2));
      });
    }, 50);
    return () => clearInterval(id);
  }, [isPlaying]);

  /* Simulated Export Progress */
  useEffect(() => {
    if (!isRendering) return;
    const id = setInterval(() => {
      setRenderPct((prev) => {
        if (prev >= 100) {
          setIsRendering(false);
          return 100;
        }
        return prev + 4;
      });
    }, 60);
    return () => clearInterval(id);
  }, [isRendering]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const formattedTime = `00:0${Math.floor(playhead)}.${String(
    Math.floor((playhead % 1) * 100)
  ).padStart(2, "0")}`;

  const activeTimelineBlock =
    TIMELINE_BLOCKS.find(
      (b) => playhead >= b.startSec && playhead < b.endSec
    ) || TIMELINE_BLOCKS[0];

  const triggerExport = () => {
    setRenderPct(0);
    setIsRendering(true);
  };

  return (
    <div
      className={`min-h-screen bg-[#f4f4f1] text-[#111111] ${golosText.className} selection:bg-[#ff3b6b] selection:text-white relative overflow-x-hidden`}
    >
      {/* Top Marketplace Navbar */}
      <Navbar />

      {/* ================================================================= */}
      {/* GLOSS DUAL-PILL FLOATING NAV BAR */}
      {/* ================================================================= */}
      <div className="sticky top-4 z-40 max-w-6xl mx-auto px-4 sm:px-6 mt-3">
        <div className="flex items-center justify-between gap-3">
          {/* Left Pill */}
          <div className="rounded-full bg-white/90 backdrop-blur-xl border border-[#dcdcd8] px-4 sm:px-5 py-2 flex items-center gap-5 sm:gap-7 shadow-xs">
            <button
              type="button"
              onClick={() => scrollTo("gloss-hero")}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <span className="w-6 h-6 rounded-md bg-[#111111] text-[#3bff8a] flex items-center justify-center text-xs font-extrabold group-hover:rotate-12 transition-transform">
                g
              </span>
              <span className="text-base font-bold tracking-tight text-[#111111]">
                gloss
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-5 text-xs sm:text-sm font-medium text-[#666662]">
              {[
                { label: "Product", id: "gloss-features" },
                { label: "Blocks", id: "gloss-blocks" },
                { label: "Templates", id: "gloss-templates" },
                { label: "Dials", id: "gloss-dials" },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  {l.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Pill */}
          <div className="rounded-full bg-white/90 backdrop-blur-xl border border-[#dcdcd8] p-1.5 pl-4 flex items-center gap-3 shadow-xs">
            <button
              type="button"
              onClick={() => {
                setSignupDone(false);
                setSignupOpen(true);
              }}
              className="text-xs sm:text-sm font-medium text-[#666662] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setSignupDone(false);
                setSignupOpen(true);
              }}
              className="px-4 py-1.5 rounded-full bg-[#111111] hover:bg-[#2a2a2a] text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 cursor-pointer"
            >
              Start free
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* HERO SECTION + INTERACTIVE LIVE TIMELINE STUDIO */}
      {/* ================================================================= */}
      <section
        id="gloss-hero"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16"
      >
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#111111]">
            Supercharged Videos
          </h1>
          <p className="mt-5 text-base sm:text-xl text-[#6e6e69] font-normal max-w-xl mx-auto">
            Gloss is a video editor you can stack, tune and remix.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => {
                setSignupDone(false);
                setSignupOpen(true);
              }}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111111] hover:bg-[#262626] text-white text-sm sm:text-base font-semibold shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              <span>Start free</span>
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Hero Timeline Studio Art */}
        <div className="mt-14 rounded-[28px] sm:rounded-[34px] bg-[#121212] text-white border border-black/15 p-5 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.22)] overflow-hidden">
          {/* Studio Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#ff3b6b] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label={isPlaying ? "Pause timeline" : "Play timeline"}
              >
                {isPlaying ? "❚❚" : "▶"}
              </button>
              <div className={`${azeretMono.className} text-xs sm:text-sm`}>
                <span className="text-white font-semibold">{formattedTime}</span>
                <span className="text-white/40"> / 00:07.00</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-white/90">Untitled edit</span>
              <span
                className={`${azeretMono.className} px-2.5 py-1 rounded-md bg-white/[0.06] text-white/60`}
              >
                1080p · 60 fps
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollTo("gloss-features")}
              className="px-4 py-1.5 rounded-full bg-[#3bff8a] hover:bg-[#5cff9d] text-[#0a0a0a] text-xs font-bold transition-colors cursor-pointer"
            >
              Export
            </button>
          </div>

          {/* Time Ruler (0s to 7s) */}
          <div className="relative mt-5">
            <div
              className={`${azeretMono.className} grid grid-cols-8 text-[10px] text-white/40 pb-2 border-b border-white/10`}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7].map((s) => (
                <span key={s}>{s}s</span>
              ))}
            </div>

            {/* Live Sweeping Playhead Line */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#ff3b6b] z-20 shadow-[0_0_12px_#ff3b6b]"
              style={{ left: `${(playhead / 7) * 100}%` }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff3b6b] -ml-[4px] -mt-1" />
            </div>

            {/* 5 Interactive Live Effect Blocks Track */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {TIMELINE_BLOCKS.map((blk) => {
                const isActive = activeTimelineBlock.id === blk.id;
                return (
                  <button
                    key={blk.id}
                    type="button"
                    onClick={() => setPlayhead(blk.startSec + 0.1)}
                    className={`group rounded-2xl p-4 text-left border transition-all duration-300 cursor-pointer flex flex-col justify-between h-36 sm:h-44 relative overflow-hidden ${
                      isActive
                        ? "bg-[#1d1d1d] border-white/40 scale-[1.02] shadow-xl"
                        : "bg-[#181818] border-white/10 hover:border-white/25"
                    }`}
                  >
                    {/* Visual Block Art */}
                    <div className="flex-1 flex items-center justify-center">
                      {blk.id === "Inflate" && (
                        <span className="text-3xl sm:text-4xl font-black tracking-tighter text-[#ff3b6b] drop-shadow-[0_4px_14px_rgba(255,59,107,0.65)]">
                          POP
                        </span>
                      )}
                      {blk.id === "Slice" && (
                        <div className="space-y-0.5 text-center leading-none">
                          <div className="text-sm font-black tracking-widest text-white/40 -translate-x-1">
                            CUT
                          </div>
                          <div className="text-base font-black tracking-widest text-white translate-x-1">
                            CUT
                          </div>
                          <div className="text-sm font-black tracking-widest text-white/40 -translate-x-1">
                            CUT
                          </div>
                        </div>
                      )}
                      {blk.id === "Halftone" && (
                        <div
                          className="w-16 h-16 rounded-full opacity-90"
                          style={{
                            backgroundImage:
                              "radial-gradient(#b9a2ff 2px, transparent 2px)",
                            backgroundSize: "7px 7px",
                          }}
                        />
                      )}
                      {blk.id === "Glow" && (
                        <span className="text-4xl font-black text-[#3bff8a] drop-shadow-[0_0_20px_rgba(59,255,138,0.9)]">
                          G
                        </span>
                      )}
                      {blk.id === "Focus" && (
                        <div className="text-center leading-tight">
                          <div className="text-[10px] font-bold text-white/40 blur-[1px]">
                            RACK
                          </div>
                          <div className="text-sm font-extrabold text-[#d2c3ff]">
                            FOCUS
                          </div>
                          <div className="text-[10px] font-bold text-white/40 blur-[1px]">
                            PULL
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Block Footer Label + Timecode */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <span className="text-xs font-semibold text-white">
                        {blk.label}
                      </span>
                      <span
                        className={`${azeretMono.className} text-[10px] text-white/45`}
                      >
                        {blk.time}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* STUDIOS LOGO MARQUEE */}
      {/* ================================================================= */}
      <section className="py-12 border-y border-[#dcdcd8] bg-[#ecece8]/60 overflow-hidden">
        <p
          className={`${azeretMono.className} text-center text-[11px] uppercase tracking-[0.18em] text-[#8a8a85] mb-6 px-4`}
        >
          Made for studios, agencies and in-house teams
        </p>
        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#f0f0ec] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#f0f0ec] to-transparent z-10" />
          <div className="flex items-center gap-14 sm:gap-20 w-max animate-scroll-left">
            {[...STUDIO_LOGOS, ...STUDIO_LOGOS, ...STUDIO_LOGOS].map(
              (name, i) => (
                <span
                  key={i}
                  className="text-lg sm:text-xl font-bold tracking-tight text-[#111111]/65 hover:text-[#111111] transition-colors shrink-0"
                >
                  {name}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* INLINE BLOCK STATEMENT */}
      {/* ================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-24 sm:py-32 text-center">
        <Reveal>
          <p className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.22] text-[#111111]">
            Gloss is a video editor where{" "}
            <span className="inline-flex items-center justify-center px-3 py-0.5 mx-1 rounded-xl bg-[#ff3b6b] text-white font-black shadow-md align-middle text-2xl sm:text-4xl">
              A
            </span>{" "}
            type,{" "}
            <span className="inline-flex items-center justify-center px-3 py-0.5 mx-1 rounded-xl bg-[#121212] text-[#3bff8a] font-black shadow-[0_0_20px_rgba(59,255,138,0.45)] align-middle text-2xl sm:text-4xl">
              G
            </span>{" "}
            light and texture are blocks you{" "}
            <span
              className={`${azeretMono.className} inline-flex items-center px-3 py-1 mx-1 rounded-xl bg-[#b9a2ff]/40 border border-[#8167c2]/40 text-[#2a2338] text-lg sm:text-2xl font-bold align-middle`}
            >
              CUT
            </span>{" "}
            stack, tune and share on one timeline.
          </p>
        </Reveal>
      </section>

      {/* ================================================================= */}
      {/* INTERACTIVE BLOCK LIBRARY ("THERE'S A BLOCK FOR THAT") */}
      {/* ================================================================= */}
      <section
        id="gloss-blocks"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-t border-[#dcdcd8]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
              There&apos;s a block for that
            </h2>
            <p className="mt-3 text-base text-[#6e6e69]">
              Drop in ready-made blocks for type, motion, texture and light.
            </p>
          </div>
          <div
            className={`${azeretMono.className} text-xs px-4 py-2 rounded-full bg-white border border-[#dcdcd8] text-[#111111]`}
          >
            <span className="font-bold text-[#ff3b6b]">{activeLibBlock}</span>{" "}
            block applied · Hover a block to try it
          </div>
        </div>

        {/* Live Stage Preview */}
        <div className="rounded-[30px] bg-[#121212] text-white p-10 sm:p-16 flex items-center justify-center min-h-[260px] mb-6 relative overflow-hidden shadow-xl">
          <span
            className={`${azeretMono.className} absolute top-5 left-6 text-[11px] text-white/45`}
          >
            Library / Text blocks · 4 blocks
          </span>

          {activeLibBlock === "Inflate" && (
            <div className="text-6xl sm:text-8xl font-black tracking-tighter text-[#ff3b6b] drop-shadow-[0_12px_32px_rgba(255,59,107,0.7)] scale-110 transition-all duration-300">
              PUFF
            </div>
          )}
          {activeLibBlock === "Glow" && (
            <div className="text-7xl sm:text-9xl font-black text-[#3bff8a] drop-shadow-[0_0_45px_rgba(59,255,138,0.95)] transition-all duration-300">
              G
            </div>
          )}
          {activeLibBlock === "Focus" && (
            <div className="text-center space-y-1 transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-bold text-white/30 blur-[2px]">
                PULL FOCUS
              </div>
              <div className="text-5xl sm:text-7xl font-black text-[#b9a2ff]">
                PULL FOCUS
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white/30 blur-[2px]">
                PULL FOCUS
              </div>
            </div>
          )}
          {activeLibBlock === "Halftone" && (
            <div
              className="w-40 h-40 sm:w-48 sm:h-48 rounded-full shadow-2xl transition-all duration-300"
              style={{
                backgroundImage:
                  "radial-gradient(#b9a2ff 3px, transparent 3px)",
                backgroundSize: "11px 11px",
              }}
            />
          )}
        </div>

        {/* 4 Interactive Hover/Click Library Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {LIBRARY_BLOCKS.map((blk) => {
            const active = activeLibBlock === blk.id;
            return (
              <button
                key={blk.id}
                type="button"
                onMouseEnter={() => setActiveLibBlock(blk.id)}
                onClick={() => setActiveLibBlock(blk.id)}
                className={`rounded-2xl p-5 text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  active
                    ? "bg-[#121212] text-white border-[#121212] shadow-lg -translate-y-0.5"
                    : "bg-white text-[#111111] border-[#dcdcd8] hover:border-[#111111]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: blk.accent }}
                  />
                  <span
                    className={`${azeretMono.className} text-[11px] ${
                      active ? "text-[#3bff8a]" : "text-[#8a8a85]"
                    }`}
                  >
                    {active ? "Active ✓" : "Add +"}
                  </span>
                </div>
                <div className="mt-6">
                  <div className="text-lg font-bold">{blk.name}</div>
                  <div
                    className={`text-xs mt-1 ${
                      active ? "text-white/65" : "text-[#6e6e69]"
                    }`}
                  >
                    {blk.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* INTERACTIVE DIAL STUDIO ("MAKE IT YOURS") */}
      {/* ================================================================= */}
      <section
        id="gloss-dials"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#dcdcd8]"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
            Make it yours
          </h2>
          <p className="mt-3 text-base text-[#6e6e69]">
            Turn a dial, drag a slider, or write it in code.
          </p>
        </div>

        <div className="rounded-[32px] bg-[#121212] text-white border border-black/15 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-2xl">
          {/* Left Live Preview Stage */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0a0a0a] border border-white/10 p-6 flex flex-col justify-between min-h-[340px]">
            <div className="flex items-center justify-between text-xs">
              <span className={`${azeretMono.className} text-white/45`}>
                Preview · neon-initial
              </span>
              <div className="flex items-center gap-1.5">
                {(["Glow", "Halftone", "Inflate", "Slice"] as BlockType[]).map(
                  (preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDialPreset(preset)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                        dialPreset === preset
                          ? "bg-white text-[#111111]"
                          : "bg-white/10 text-white/65 hover:text-white"
                      }`}
                    >
                      {preset}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Live Reactive Effect Canvas */}
            <div className="flex-1 flex items-center justify-center py-8 overflow-hidden">
              <div
                style={{
                  filter: `hue-rotate(${hueShift}deg)`,
                  transform: `scale(${scaleVal})`,
                  transition: `transform ${Math.max(0.15, 0.45 / speedVal)}s ease`,
                }}
                className="select-none"
              >
                {dialPreset === "Glow" && (
                  <span
                    className="text-8xl sm:text-9xl font-black text-[#3bff8a]"
                    style={{
                      textShadow: `0 0 ${Math.round(
                        intensity * 0.7
                      )}px rgba(59,255,138,${intensity / 100})`,
                    }}
                  >
                    G
                  </span>
                )}
                {dialPreset === "Inflate" && (
                  <span
                    className="text-7xl sm:text-8xl font-black text-[#ff3b6b]"
                    style={{
                      textShadow: `0 10px ${Math.round(
                        intensity * 0.5
                      )}px rgba(255,59,107,0.85)`,
                    }}
                  >
                    POP
                  </span>
                )}
                {dialPreset === "Halftone" && (
                  <div
                    className="w-40 h-40 rounded-full"
                    style={{
                      backgroundImage: `radial-gradient(#b9a2ff ${Math.max(
                        1.5,
                        (intensity / 100) * 4.5
                      )}px, transparent 4px)`,
                      backgroundSize: "12px 12px",
                    }}
                  />
                )}
                {dialPreset === "Slice" && (
                  <div className="text-5xl sm:text-6xl font-black tracking-[0.2em] text-white space-y-1 text-center">
                    <div style={{ opacity: intensity / 100 }}>SLICE</div>
                    <div className="text-[#ff3b6b]">SLICE</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Dials / Code Control Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Dials / Code Switcher */}
              <div className="inline-flex rounded-full bg-white/10 p-1 mb-6">
                {(["Dials", "Code"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setDialTab(tab)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      dialTab === tab
                        ? "bg-white text-[#111111]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {dialTab === "Dials" ? (
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/75">Hue shift</span>
                      <span className={`${azeretMono.className} text-[#3bff8a]`}>
                        {hueShift}°
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={360}
                      value={hueShift}
                      onChange={(e) => setHueShift(Number(e.target.value))}
                      className="w-full accent-[#3bff8a] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/75">Intensity</span>
                      <span className={`${azeretMono.className} text-[#3bff8a]`}>
                        {intensity}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      className="w-full accent-[#3bff8a] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/75">Scale</span>
                      <span className={`${azeretMono.className} text-[#3bff8a]`}>
                        {scaleVal.toFixed(2)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.6}
                      max={1.4}
                      step={0.05}
                      value={scaleVal}
                      onChange={(e) => setScaleVal(Number(e.target.value))}
                      className="w-full accent-[#3bff8a] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/75">Speed</span>
                      <span className={`${azeretMono.className} text-[#3bff8a]`}>
                        {speedVal.toFixed(2)}x
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.25}
                      max={2.0}
                      step={0.25}
                      value={speedVal}
                      onChange={(e) => setSpeedVal(Number(e.target.value))}
                      className="w-full accent-[#3bff8a] cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <pre
                  className={`${azeretMono.className} rounded-2xl bg-[#0a0a0a] border border-white/10 p-4 text-xs text-[#3bff8a] overflow-x-auto leading-relaxed`}
                >
{`export const block = defineBlock({
  preset: "${dialPreset.toLowerCase()}",
  hueShift: ${hueShift},
  intensity: ${intensity},
  scale: ${scaleVal.toFixed(2)},
  speed: ${speedVal.toFixed(2)},
});`}
                </pre>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setHueShift(0);
                setIntensity(70);
                setScaleVal(1.0);
                setSpeedVal(1.0);
              }}
              className="mt-6 text-xs text-white/50 hover:text-white underline text-left cursor-pointer"
            >
              Reset dials to default
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ALL IN ONE EDITOR — 4 FEATURE CARDS */}
      {/* ================================================================= */}
      <section
        id="gloss-features"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-t border-[#dcdcd8]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
              All in one editor
            </h2>
            <p className="mt-2 text-base text-[#6e6e69]">
              Everything from first cut to export.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Import */}
          <Reveal>
            <div className="h-full rounded-[26px] bg-white border border-[#dcdcd8] p-6 flex flex-col justify-between">
              <div className="flex flex-wrap gap-2 mb-8">
                {["Videos", "Images", "Audio", "+ Drop"].map((pill) => (
                  <span
                    key={pill}
                    className={`${azeretMono.className} px-2.5 py-1 rounded-lg bg-[#f4f4f1] border border-[#dcdcd8] text-[11px] font-medium`}
                  >
                    {pill}
                  </span>
                ))}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#111111]">Import</h3>
                <p className="mt-1.5 text-sm text-[#6e6e69]">
                  Drop in clips, photos, audio and fonts from anywhere.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Edit */}
          <Reveal delay={70}>
            <div className="h-full rounded-[26px] bg-white border border-[#dcdcd8] p-6 flex flex-col justify-between">
              <div className="rounded-xl bg-[#121212] text-white p-3.5 mb-8">
                <div
                  className={`${azeretMono.className} flex justify-between text-[10px] text-white/60 mb-2`}
                >
                  <span>00:01.25</span>
                  <span className="text-[#3bff8a]">Speed 1.5x</span>
                </div>
                <div className="h-3 rounded-full bg-white/15 overflow-hidden">
                  <div className="h-full w-2/3 bg-[#ff3b6b] rounded-full" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#111111]">Edit</h3>
                <p className="mt-1.5 text-sm text-[#6e6e69]">
                  Trim, split and retime on a timeline that stays fast.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Enhance */}
          <Reveal delay={140}>
            <div className="h-full rounded-[26px] bg-white border border-[#dcdcd8] p-6 flex flex-col justify-between">
              <div className="rounded-xl bg-[#2a2338] text-white p-4 mb-8 flex items-center justify-between">
                <span className="text-xs font-bold text-[#d2c3ff]">
                  + Halftone
                </span>
                <span className="w-6 h-6 rounded-full bg-[#b9a2ff]/30 border border-[#b9a2ff]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#111111]">Enhance</h3>
                <p className="mt-1.5 text-sm text-[#6e6e69]">
                  Stack live blocks on any clip, then tune them.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Ship */}
          <Reveal delay={210}>
            <div className="h-full rounded-[26px] bg-[#121212] text-white p-6 flex flex-col justify-between">
              <div className="mb-8">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {["MP4", "GIF", "ProRes", "4K", "60 fps", "9:16"].map((f) => (
                    <span
                      key={f}
                      className={`${azeretMono.className} px-2 py-0.5 rounded-md bg-white/10 text-[10px] text-white/80`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={triggerExport}
                  className="w-full text-left cursor-pointer"
                >
                  <div
                    className={`${azeretMono.className} flex justify-between text-[11px] mb-1.5`}
                  >
                    <span className="text-white/70">
                      {renderPct === 100 ? "Exported ✓" : "Rendering"}
                    </span>
                    <span className="text-[#3bff8a]">{renderPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full bg-[#3bff8a] transition-all duration-100"
                      style={{ width: `${renderPct}%` }}
                    />
                  </div>
                </button>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Ship</h3>
                <p className="mt-1.5 text-sm text-white/65">
                  Export MP4, GIF or ProRes at up to 60 fps.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CREATE IN THREE WAYS */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-t border-[#dcdcd8]">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] text-center mb-12">
          Create in three ways
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(
            [
              {
                id: "Remix",
                desc: "Start from a template or a block someone on your team already made.",
              },
              {
                id: "Describe",
                desc: "Type what you want to see and Gloss sets the dials for you.",
              },
              {
                id: "Code",
                desc: "Open any block and change it, or write your own from scratch.",
              },
            ] as const
          ).map((w) => {
            const active = activeWay === w.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => setActiveWay(w.id)}
                className={`rounded-[26px] p-7 text-left border transition-all cursor-pointer ${
                  active
                    ? "bg-[#121212] text-white border-[#121212] shadow-xl"
                    : "bg-white text-[#111111] border-[#dcdcd8] hover:border-[#111111]"
                }`}
              >
                <span
                  className={`${azeretMono.className} text-xs uppercase tracking-widest ${
                    active ? "text-[#3bff8a]" : "text-[#8a8a85]"
                  }`}
                >
                  {w.id}
                </span>
                <p
                  className={`mt-4 text-base leading-relaxed ${
                    active ? "text-white/90" : "text-[#6e6e69]"
                  }`}
                >
                  {w.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* TEMPLATES BY INDUSTRY */}
      {/* ================================================================= */}
      <section
        id="gloss-templates"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-t border-[#dcdcd8]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
              Templates by industry
            </h2>
            <p className="mt-2 text-base text-[#6e6e69]">
              Start from a template, finish in minutes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSignupDone(false);
              setSignupOpen(true);
            }}
            className="px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-semibold hover:bg-[#262626] transition-colors cursor-pointer"
          >
            Browse all templates →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRY_TEMPLATES.map((tpl, idx) => (
            <Reveal key={tpl.title} delay={(idx % 3) * 70}>
              <div
                onClick={() => setSelectedTemplate(tpl)}
                className="group cursor-pointer rounded-[26px] bg-white border border-[#dcdcd8] overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#ecece8]">
                  <Image
                    src={tpl.cover}
                    alt={tpl.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#111111]">
                      {tpl.title}
                    </h3>
                    <span
                      className={`${azeretMono.className} text-[11px] text-[#8a8a85]`}
                    >
                      {tpl.category}
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#f4f4f1] group-hover:bg-[#111111] group-hover:text-white flex items-center justify-center text-xs transition-colors">
                    ↗
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* CLOSING BLOCK CTA & FOOTER */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center border-t border-[#dcdcd8]">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {[
            { label: "Inflate", cls: "bg-[#ff3b6b] text-white" },
            { label: "Slice", cls: "bg-[#121212] text-white" },
            { label: "Halftone", cls: "bg-[#b9a2ff] text-[#111111]" },
            { label: "Glow", cls: "bg-[#3bff8a] text-[#111111]" },
            { label: "Focus", cls: "bg-white border border-[#dcdcd8] text-[#111111]" },
          ].map((b) => (
            <span
              key={b.label}
              className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-xs ${b.cls}`}
            >
              {b.label}
            </span>
          ))}
        </div>

        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#111111] max-w-3xl mx-auto leading-[1.05]">
          Make your next video block by block.
        </h2>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => {
              setSignupDone(false);
              setSignupOpen(true);
            }}
            className="px-8 py-4 rounded-full bg-[#111111] hover:bg-[#262626] text-white text-sm sm:text-base font-semibold shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            Start free →
          </button>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 border-t border-[#dcdcd8]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12">
          <div className="md:col-span-5">
            <p className="text-sm text-[#6e6e69] max-w-xs leading-relaxed">
              Made for people who make video, from first draft to final export.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-3 gap-6 text-xs sm:text-sm">
            <div>
              <div className="font-bold text-[#111111] mb-3">Explore</div>
              <ul className="space-y-2 text-[#6e6e69]">
                <li>Product</li>
                <li>Templates</li>
                <li>Pricing</li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-[#111111] mb-3">Resources</div>
              <ul className="space-y-2 text-[#6e6e69]">
                <li>Blog</li>
                <li>Contact</li>
                <li>Docs</li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-[#111111] mb-3">Social</div>
              <ul className="space-y-2 text-[#6e6e69]">
                <li>Instagram</li>
                <li>YouTube</li>
                <li>X</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center text-[18vw] sm:text-[140px] font-black tracking-[-0.06em] leading-[0.82] text-[#111111]/10 select-none overflow-hidden">
          gloss
        </div>

        <div className="mt-8 pt-6 border-t border-[#dcdcd8] flex items-center justify-between text-xs text-[#8a8a85]">
          <span>© 2026 Gloss</span>
          <span>Legal and privacy</span>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* TEMPLATE PREVIEW MODAL */}
      {/* ================================================================= */}
      {selectedTemplate && (
        <div
          onClick={() => setSelectedTemplate(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={selectedTemplate.cover}
                alt={selectedTemplate.title}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedTemplate(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 text-white font-bold cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#111111]">
                  {selectedTemplate.title}
                </h3>
                <p
                  className={`${azeretMono.className} text-xs text-[#8a8a85]`}
                >
                  {selectedTemplate.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedTemplate(null);
                  setSignupDone(false);
                  setSignupOpen(true);
                }}
                className="px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold cursor-pointer"
              >
                Remix Template →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* START FREE MODAL */}
      {/* ================================================================= */}
      {signupOpen && (
        <div
          onClick={() => setSignupOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setSignupOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#f4f4f1] hover:bg-[#111111] hover:text-white font-bold cursor-pointer"
            >
              ×
            </button>
            {!signupDone ? (
              <div>
                <span
                  className={`${azeretMono.className} text-[11px] uppercase tracking-widest text-[#ff3b6b]`}
                >
                  Gloss Studio
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-[#111111]">
                  Start editing free
                </h3>
                <p className="mt-1.5 text-xs text-[#6e6e69]">
                  Create your free Gloss workspace and unlock all live blocks.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSignupDone(true);
                  }}
                  className="mt-5 space-y-3.5"
                >
                  <input
                    required
                    type="email"
                    placeholder="you@studio.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#f4f4f1] border border-[#dcdcd8] text-sm focus:outline-hidden focus:border-[#111111]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#111111] text-white text-sm font-bold cursor-pointer"
                  >
                    Create Free Workspace →
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-[#3bff8a] text-[#111111] flex items-center justify-center mx-auto text-xl font-bold mb-3">
                  ✓
                </div>
                <h4 className="text-xl font-extrabold text-[#111111]">
                  Workspace Ready!
                </h4>
                <p className="mt-1.5 text-xs text-[#6e6e69]">
                  Check your inbox for your instant Gloss Studio login link.
                </p>
                <button
                  type="button"
                  onClick={() => setSignupOpen(false)}
                  className="mt-5 px-6 py-2 rounded-full bg-[#111111] text-white text-xs font-bold cursor-pointer"
                >
                  Back to Gloss
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <FramerBadge />
    </div>
  );
}

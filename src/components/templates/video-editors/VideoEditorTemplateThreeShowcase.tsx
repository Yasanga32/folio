"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Big_Shoulders, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

const bigShoulders = Big_Shoulders({
  weight: ["600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

/* ============================================================================
 * VIDFOLIO — Premium Video Editing Portfolio Clone (vidfolio.framer.website)
 * Deep obsidian (#0a0a0a), hot neon magenta (#f244d8 / #fa69d6 / #bd48e8),
 * condensed Big Shoulders Display typography + Inter body, X-pattern backdrop,
 * animated counters, 5 numbered services, vertical & horizontal video showcases,
 * 3-step craft process, 3D monochrome Why Me icons, testimonials, FAQ & modal.
 * ============================================================================ */

const CLIENT_LOGOS = [
  {
    src: "https://framerusercontent.com/images/J7URyke8N6uTvuATO4gKKG2xg8Y.png?width=400&height=74",
    alt: "Client 1",
    w: 130,
    h: 26,
  },
  {
    src: "https://framerusercontent.com/images/mxAS17TlDxy87LiCE04FOsJBfw.png?width=400&height=320",
    alt: "Client 2",
    w: 62,
    h: 48,
  },
  {
    src: "https://framerusercontent.com/images/hebuZPISHouiikt9mIUdyx7lEw.png?width=400&height=130",
    alt: "Client 3",
    w: 112,
    h: 36,
  },
  {
    src: "https://framerusercontent.com/images/bOxRcbtVWk03qz7eXsljHnRYDYQ.png?width=400&height=73",
    alt: "Client 4",
    w: 132,
    h: 26,
  },
  {
    src: "https://framerusercontent.com/images/8SKCojCQWZNzToQHSga2fwQjjM.png?width=400&height=59",
    alt: "Client 5",
    w: 136,
    h: 22,
  },
];

const SERVICES = [
  {
    num: "{01}",
    title: "Short Form Editing",
    description:
      "Fast-paced, engaging edits built for social platforms, combining strong pacing, dynamic transitions, and visual storytelling that keeps audiences watching.",
  },
  {
    num: "{02}",
    title: "Long Form Editing",
    description:
      "Narrative-driven YouTube episodes, documentaries, and brand films engineered for high audience retention, crisp soundscapes, and cinematic rhythm.",
  },
  {
    num: "{03}",
    title: "Podcast Edit",
    description:
      "Multi-camera switching, broadcast-grade audio cleanup, dynamic lower thirds, and viral vertical highlight clips extracted from every episode.",
  },
  {
    num: "{04}",
    title: "Motion Graphics Editing",
    description:
      "Bespoke After Effects animations, kinetic typography, UI callouts, and sleek visual transitions that give every frame an unmistakable studio polish.",
  },
  {
    num: "{05}",
    title: "AI Video Production",
    description:
      "Next-generation AI-assisted visual sequences, generative B-roll, and stylized compositing blended seamlessly with live-action footage.",
  },
];

const VERTICAL_SHOWCASE = [
  {
    id: "v-1",
    title: "Viral Creator Hook",
    tag: "Reels · 2.4M Views",
    src: "https://framerusercontent.com/assets/7qT2ecVTi91UCgQTfhzjq0gPfQ.mp4",
  },
  {
    id: "v-2",
    title: "High-Velocity Motion Cut",
    tag: "TikTok · 4.8M Views",
    src: "https://framerusercontent.com/assets/GQfQvugDKpykhYfNNbyzWtsQc70.mp4",
  },
  {
    id: "v-3",
    title: "Kinetic Story Reel",
    tag: "Shorts · 1.9M Views",
    src: "https://framerusercontent.com/assets/PkjndhF8MZrAihlyORaKNw1TEw.mp4",
  },
];

const HORIZONTAL_SHOWCASE = [
  {
    id: "h-1",
    title: "Cinematic Brand Documentary",
    tag: "YouTube · 4K Color & Sound",
    src: "https://framerusercontent.com/assets/OUjUdEQnT0xcXWiysaCPhA6g4.mp4",
  },
  {
    id: "h-2",
    title: "Retention-First Founder Film",
    tag: "Commercial · Motion VFX",
    src: "https://framerusercontent.com/assets/LQWCuSseULIOFBYQ8viZrEkVs7c.mp4",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Share Your Vision",
    body: "Tell me about your project, goals, references, and creative direction. I’ll understand your vision before shaping the edit.",
  },
  {
    num: "02",
    title: "Edit & Refine",
    body: "Your footage is carefully edited with intentional pacing, storytelling, sound, motion, and visual details, followed by thoughtful refinements.",
  },
  {
    num: "03",
    title: "Deliver Ready to Publish",
    body: "Receive a polished, platform-ready final video, professionally exported and optimized for your chosen format, resolution, and publishing destination.",
  },
];

const WHY_ME_LEFT = [
  {
    title: "Detail-Oriented Editing",
    body: "From subtle transitions to precise timing, sound, and visual consistency, every detail is carefully refined to elevate the final experience.",
    icon: "https://framerusercontent.com/images/uP9Df8dNUTbwMu3aeKjL6KFYk0.png?width=960&height=960",
  },
  {
    title: "Platform-Optimized Delivery",
    body: "Videos are professionally formatted and exported for the platforms they’re made for, ensuring sharp quality, correct dimensions, and seamless playback.",
    icon: "https://framerusercontent.com/images/zyytfdyiNasblyXzGF28nCXJyyE.png?width=960&height=960",
  },
];

const WHY_ME_RIGHT = [
  {
    title: "Fast Turnaround",
    body: "Efficient workflows and focused execution keep projects moving without compromising the quality, creativity, or attention each edit deserves.",
    icon: "https://framerusercontent.com/images/dRuRRHsGZF1G98r5qcJpXMWwVV8.png?width=960&height=960",
  },
  {
    title: "Clean Storytelling",
    body: "Every cut has a purpose, creating clear narratives with natural pacing that keep viewers engaged from the first frame to the last.",
    icon: "https://framerusercontent.com/images/Dtrzb2EBtEY8j2goFWo4wlJ9KpU.png?width=960&height=960",
  },
];

const TESTIMONIALS = [
  {
    name: "Olivia Bennett",
    role: "Marketing Lead",
    quote:
      "The raw footage had potential, but the editing brought everything together. The final video felt cinematic, engaging, and completely on-brand.",
    avatar:
      "https://framerusercontent.com/images/xWlYz0J06GSYc9Fh2BjKRZUFo.png?width=896&height=1200",
  },
  {
    name: "Daniel Carter",
    role: "Content Creator",
    quote:
      "Communication was smooth, revisions were quick, and the final edit captured exactly what we had envisioned. Highly recommended.",
    avatar:
      "https://framerusercontent.com/images/iJERC7uMpuOYdyDq75otFVcM2Q.png?width=896&height=1200",
  },
  {
    name: "Sarah Mitchell",
    role: "Brand Manager",
    quote:
      "Every detail was handled beautifully, from pacing and transitions to sound and color. The final result felt truly elevated.",
    avatar:
      "https://framerusercontent.com/images/T9qw8NWfQKvoOoua3Ke5vNuA94.png?width=896&height=1200",
  },
  {
    name: "Alex Morgan",
    role: "Creative Director",
    quote:
      "The edit felt polished, intentional, and effortless. The storytelling was spot-on, and the final video performed better than we expected.",
    avatar:
      "https://framerusercontent.com/images/oEATDmGP4LX9KNnRh8WJwSdoNTk.png?width=896&height=1200",
  },
];

const FAQ_ITEMS = [
  {
    q: "What types of videos do you edit?",
    a: "I work on commercials, social media content, YouTube videos, brand films, reels, motion graphics, and other digital video projects.",
  },
  {
    q: "What do you need to get started?",
    a: "Just your raw footage (via Google Drive, Frame.io, or Dropbox), any brand guidelines or reference links, and a brief note on your target platform and tone.",
  },
  {
    q: "How long does an edit take?",
    a: "Short-form reels and TikToks are delivered within 24–48 hours. Long-form YouTube videos, podcasts, and commercials typically take 3–5 business days.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes—every project includes dedicated revision rounds using Frame.io time-stamped feedback so every cut, sound cue, and transition feels spot-on.",
  },
  {
    q: "Can you edit videos for social media?",
    a: "Absolutely. Vertical 9:16 exports with safe-zone framing, kinetic captions, and hook-driven pacing are tailored specifically for Reels, TikTok, and Shorts.",
  },
  {
    q: "How do I start a project?",
    a: "Click 'Book a Call' anywhere on this page to share your project brief and pick a time—I'll get back to you within 12 hours.",
  },
];

/* --- Animated Scroll Counter --- */
function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          const start = performance.now();
          const duration = 1100;
          const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, started]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      <span className="text-[#f244d8]">{suffix}</span>
    </span>
  );
}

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
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShow(true);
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
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* --- Roll-Up Animated Button (Vidfolio Text Static Down hover style) --- */
function RollButton({
  label,
  onClick,
  variant = "primary",
  className = "",
}: {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer active:scale-95 ${
        variant === "primary"
          ? "bg-gradient-to-r from-[#f244d8] via-[#fa69d6] to-[#bd48e8] text-white shadow-[0_12px_35px_-8px_rgba(242,68,216,0.6)] hover:shadow-[0_16px_42px_-6px_rgba(242,68,216,0.85)]"
          : "bg-white/[0.05] hover:bg-white/[0.11] text-white border border-white/15 hover:border-[#f244d8]/50"
      } ${className}`}
    >
      <span className="relative block h-5 overflow-hidden">
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {label}
        </span>
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {label}
        </span>
      </span>
    </button>
  );
}

/* --- Interactive Showcase Video Tile --- */
function ShowcaseVideoTile({
  item,
  aspect,
  onOpen,
}: {
  item: { id: string; title: string; tag: string; src: string };
  aspect: "vertical" | "horizontal";
  onOpen: () => void;
}) {
  const vidRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = vidRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div
      onClick={onOpen}
      className={`group relative rounded-[26px] overflow-hidden bg-[#141414] border border-white/10 hover:border-[#f244d8]/60 transition-all duration-500 cursor-pointer shadow-2xl ${
        aspect === "vertical" ? "aspect-[9/15]" : "aspect-video"
      }`}
    >
      <video
        ref={vidRef}
        src={item.src}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/20 pointer-events-none" />

      <div className="absolute top-4 right-4 z-10">
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play video" : "Pause video"}
          className="w-9 h-9 rounded-full bg-black/60 hover:bg-[#f244d8] backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current ml-0.5">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          )}
        </button>
      </div>

      <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-3">
        <div>
          <span className="inline-block text-[11px] font-medium text-[#fa69d6] uppercase tracking-wider mb-1">
            {item.tag}
          </span>
          <h4 className="text-lg sm:text-xl font-bold text-white leading-tight">
            {item.title}
          </h4>
        </div>
        <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#f244d8] border border-white/15 text-white flex items-center justify-center shrink-0 transition-colors">
          ↗
        </span>
      </div>
    </div>
  );
}

export default function VideoEditorTemplateThreeShowcase() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    tag: string;
  } | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`min-h-screen bg-[#0a0a0a] text-white ${inter.className} selection:bg-[#f244d8] selection:text-white relative overflow-x-hidden`}
    >
      {/* Subtle X-Pattern / Crosshair Grid Backdrop */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.28) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top Marketplace Navbar */}
      <Navbar dark />

      {/* ================================================================= */}
      {/* VIDFOLIO FLOATING MINIMAL NAV BAR */}
      {/* ================================================================= */}
      <div className="sticky top-4 z-40 max-w-xl mx-auto px-4 mt-4">
        <div className="rounded-full bg-[#121212]/85 backdrop-blur-xl border border-white/10 px-5 py-2.5 flex items-center justify-between shadow-[0_14px_45px_rgba(0,0,0,0.65)]">
          <button
            type="button"
            onClick={() => scrollTo("vf-home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#f244d8] to-[#bd48e8] flex items-center justify-center text-white text-xs font-black shadow-[0_0_18px_rgba(242,68,216,0.5)]">
              V
            </span>
            <span
              className={`${bigShoulders.className} text-xl font-extrabold uppercase tracking-wider text-white group-hover:text-[#fa69d6] transition-colors`}
            >
              Vidfolio
            </span>
          </button>

          <nav className="flex items-center gap-5 sm:gap-7 text-xs sm:text-sm font-medium text-[#c4c4c4]">
            {[
              { label: "Home", id: "vf-home" },
              { label: "About", id: "vf-about" },
              { label: "Work", id: "vf-work" },
              { label: "Contact", id: "vf-contact" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="hover:text-[#fa69d6] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* ================================================================= */}
      {/* HERO SECTION */}
      {/* ================================================================= */}
      <section
        id="vf-home"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-20 sm:pb-24"
      >
        {/* Ambient Hot Magenta Backglow */}
        <div className="pointer-events-none absolute top-0 right-10 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(242,68,216,0.22)_0%,rgba(143,29,114,0.12)_45%,rgba(10,10,10,0)_75%)] blur-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <Reveal>
              {/* Available Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#005108]/40 border border-[#40a14a]/50 text-xs font-semibold text-[#6ee77a] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#40a14a] animate-pulse" />
                <span>Available</span>
              </div>

              {/* Massive Condensed Big Shoulders Headline */}
              <h1
                className={`${bigShoulders.className} text-6xl sm:text-8xl lg:text-[106px] font-black uppercase tracking-[-0.015em] leading-[0.88] text-white`}
              >
                EDITS THAT
                <br />
                MAKE YOU{" "}
                <span className="bg-gradient-to-r from-[#f244d8] via-[#fa69d6] to-[#bd48e8] bg-clip-text text-transparent">
                  VIRAL.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#c4c4c4] max-w-lg leading-relaxed">
                Cinematic edits for brands, creators, and businesses.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <RollButton
                  label="Book a Call"
                  onClick={() => {
                    setSubmitted(false);
                    setBookingOpen(true);
                  }}
                />
                <RollButton
                  label="View Work"
                  variant="secondary"
                  onClick={() => scrollTo("vf-work")}
                />
              </div>

              {/* Results That Speak Stats Row */}
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#949494] mb-4">
                  Results that Speak
                </div>
                <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                    <div
                      className={`${bigShoulders.className} text-4xl sm:text-5xl font-black text-white`}
                    >
                      <CountUp target={45} suffix="%+" />
                    </div>
                    <div className="text-xs text-[#949494] mt-1">Conversion</div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                    <div
                      className={`${bigShoulders.className} text-4xl sm:text-5xl font-black text-white`}
                    >
                      <CountUp target={12} suffix="M+" />
                    </div>
                    <div className="text-xs text-[#949494] mt-1">Views</div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                    <div
                      className={`${bigShoulders.className} text-4xl sm:text-5xl font-black text-white`}
                    >
                      <span className="text-[#f244d8]">+</span>10
                    </div>
                    <div className="text-xs text-[#949494] mt-1">
                      Certified Expert
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Editor Portrait Hero */}
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-b from-[#1a0d18] via-[#121212] to-[#0a0a0a] border border-white/10 aspect-[3/4] max-w-md mx-auto shadow-[0_24px_80px_rgba(242,68,216,0.2)] group">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(242,68,216,0.32),transparent_65%)]" />
                <Image
                  src="https://framerusercontent.com/images/VLbQ83qADvBDPnbXb5HkO6Xw8pM.png?width=1086&height=1448"
                  alt="Alex — Video Editor Portrait"
                  fill
                  priority
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">Alex</div>
                    <div className="text-xs text-[#fa69d6]">
                      Lead Video Editor &amp; Colorist
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-black/70 border border-[#f244d8]/40 text-[11px] font-semibold text-white">
                    4K · 60fps
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CLIENT LOGOS MARQUEE */}
      {/* ================================================================= */}
      <section className="relative z-10 py-10 border-y border-white/10 bg-[#0d0d0d]/80 overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
        <div className="flex items-center gap-16 sm:gap-24 w-max animate-scroll-left">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
            <div
              key={idx}
              className="shrink-0 opacity-65 hover:opacity-100 transition-opacity flex items-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.w}
                height={logo.h}
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* ABOUT ME SECTION */}
      {/* ================================================================= */}
      <section
        id="vf-about"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32"
      >
        <Reveal>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6] mb-4">
            Small Clips Big Impact
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.22] text-white max-w-5xl">
            Hi I am <span className="text-[#f244d8]">Alex</span>, I transform
            raw footage into compelling stories that capture attention and drive
            emotion. Every frame is crafted with{" "}
            <span className="text-[#fa69d6]">
              intention, rhythm, and precision.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] border border-white/10 bg-[#141414]">
              <Image
                src="https://framerusercontent.com/images/29pwgc82Y5m1hI1WqfCD8hNnoJY.jpg?width=1792&height=2400"
                alt="Alex working on edits"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <p className="text-base sm:text-lg text-[#c4c4c4] leading-relaxed">
              I&apos;m a video editor and visual storyteller focused on turning
              raw footage into sharp, engaging, and purposeful visual
              experiences. With a strong eye for rhythm, detail, and
              storytelling, I craft edits that feel natural, polished, and built
              to connect.
            </p>

            {/* Metrics Container */}
            <div className="mt-10 grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
              <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8">
                <div
                  className={`${bigShoulders.className} text-5xl sm:text-7xl font-black text-white`}
                >
                  <CountUp target={40} suffix="+" />
                </div>
                <div className="mt-2 text-sm font-medium text-[#949494]">
                  Clients Worldwide
                </div>
              </div>
              <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8">
                <div
                  className={`${bigShoulders.className} text-5xl sm:text-7xl font-black text-white`}
                >
                  <CountUp target={150} suffix="+" />
                </div>
                <div className="mt-2 text-sm font-medium text-[#949494]">
                  Projects Delivered
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SERVICES SECTION: I AM EXPERT AT */}
      {/* ================================================================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6]">
              Services
            </span>
            <h2
              className={`${bigShoulders.className} mt-2 text-5xl sm:text-7xl font-black uppercase tracking-tight text-white leading-[0.9]`}
            >
              I AM EXPERT <span className="text-[#f244d8]">AT</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#c4c4c4] max-w-md leading-relaxed">
            From polished commercials to engaging social content, I bring
            footage, sound, motion, and color together to create videos that
            feel purposeful, refined, and memorable.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((srv, idx) => (
            <Reveal key={srv.num} delay={idx * 60}>
              <div
                onClick={() => {
                  setSubmitted(false);
                  setBookingOpen(true);
                }}
                className="group py-7 sm:py-9 px-3 sm:px-6 -mx-3 sm:-mx-6 rounded-2xl hover:bg-white/[0.03] transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="text-xs sm:text-sm font-mono font-bold text-[#f244d8]">
                    {srv.num}
                  </span>
                  <h3
                    className={`${bigShoulders.className} text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-white group-hover:text-[#fa69d6] transition-colors`}
                  >
                    {srv.title}
                  </h3>
                </div>
                <p className="md:col-span-6 text-sm sm:text-base text-[#c4c4c4] leading-relaxed">
                  {srv.description}
                </p>
                <div className="md:col-span-1 flex md:justify-end">
                  <span className="w-10 h-10 rounded-full border border-white/15 group-hover:border-[#f244d8] group-hover:bg-[#f244d8] text-white flex items-center justify-center transition-all">
                    ↗
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* PORTFOLIO SHOWCASE (OVERSIZED MARQUEE + VERTICAL + HORIZONTAL) */}
      {/* ================================================================= */}
      <section id="vf-work" className="relative z-10 py-20 sm:py-28">
        {/* Giant SHOWCASE Running Marquee */}
        <div className="overflow-hidden border-y border-white/10 py-5 mb-20 bg-[#0d0d0d]">
          <div className="flex items-center gap-10 w-max animate-scroll-left">
            {Array.from({ length: 10 }).map((_, idx) => (
              <span
                key={idx}
                className={`${bigShoulders.className} text-6xl sm:text-8xl font-black uppercase tracking-tight ${
                  idx % 2 === 0 ? "text-white" : "text-[#f244d8]"
                }`}
              >
                SHOWCASE ·
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Vertical Showcase */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6]">
                Small Clips Big Impact
              </span>
              <h3
                className={`${bigShoulders.className} mt-2 text-4xl sm:text-6xl font-black uppercase text-white leading-[0.92]`}
              >
                VERTICAL <span className="text-[#f244d8]">SHOWCASE</span>
              </h3>
            </div>
            <span className="text-xs font-mono text-[#949494]">
              9:16 REELS · TIKTOK · SHORTS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {VERTICAL_SHOWCASE.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 90}>
                <ShowcaseVideoTile
                  item={item}
                  aspect="vertical"
                  onOpen={() => setLightbox(item)}
                />
              </Reveal>
            ))}
          </div>

          {/* Horizontal Showcase */}
          <div className="mt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6]">
                When Retention matters the most.
              </span>
              <h3
                className={`${bigShoulders.className} mt-2 text-4xl sm:text-6xl font-black uppercase text-white leading-[0.92]`}
              >
                HORIZONTAL <span className="text-[#f244d8]">SHOWCASE</span>
              </h3>
            </div>
            <span className="text-xs font-mono text-[#949494]">
              16:9 YOUTUBE · COMMERCIALS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HORIZONTAL_SHOWCASE.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 100}>
                <ShowcaseVideoTile
                  item={item}
                  aspect="horizontal"
                  onOpen={() => setLightbox(item)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* PROCESS SECTION: HOW I CRAFT */}
      {/* ================================================================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6]">
            Process
          </span>
          <h2
            className={`${bigShoulders.className} mt-2 text-5xl sm:text-7xl font-black uppercase text-white leading-[0.9]`}
          >
            HOW I <span className="text-[#f244d8]">CRAFT</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#c4c4c4]">
            A simple, collaborative process designed to turn your ideas and raw
            footage into polished, purposeful videos without unnecessary
            complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 90}>
              <div className="h-full rounded-[28px] bg-[#121212] border border-white/10 hover:border-[#f244d8]/50 p-8 flex flex-col justify-between transition-all duration-300 group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`${bigShoulders.className} text-5xl font-black text-[#f244d8]`}
                    >
                      {step.num}
                    </span>
                    <span className="text-white/25 group-hover:text-[#fa69d6] transition-colors text-xl">
                      →
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm text-[#c4c4c4] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* WHY ME SECTION (3-COLUMN CENTER PORTRAIT + 3D MONOCHROME ICONS) */}
      {/* ================================================================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6]">
            About
          </span>
          <h2
            className={`${bigShoulders.className} mt-2 text-5xl sm:text-7xl font-black uppercase text-white leading-[0.9]`}
          >
            WHY <span className="text-[#f244d8]">ME?</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#c4c4c4]">
            Thoughtful editing, clear communication, and a refined creative
            approach come together to make every project smooth, efficient, and
            impactful.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 2 Cards */}
          <div className="lg:col-span-4 space-y-6">
            {WHY_ME_LEFT.map((item) => (
              <Reveal key={item.title}>
                <div className="rounded-[26px] bg-[#121212] border border-white/10 hover:border-[#f244d8]/45 p-6 transition-all">
                  <div className="w-14 h-14 relative mb-4">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#c4c4c4] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Center Editor DP */}
          <div className="lg:col-span-4">
            <Reveal delay={100}>
              <div className="relative rounded-[32px] overflow-hidden aspect-square border border-[#f244d8]/40 shadow-[0_20px_70px_-15px_rgba(242,68,216,0.3)] bg-[#141414]">
                <Image
                  src="https://framerusercontent.com/images/LexLvv9XiILgqEby7MM5M5AelE.jpg?width=1792&height=1752"
                  alt="Alex — Video Editor"
                  fill
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Right 2 Cards */}
          <div className="lg:col-span-4 space-y-6">
            {WHY_ME_RIGHT.map((item) => (
              <Reveal key={item.title} delay={140}>
                <div className="rounded-[26px] bg-[#121212] border border-white/10 hover:border-[#f244d8]/45 p-6 transition-all">
                  <div className="w-14 h-14 relative mb-4">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#c4c4c4] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* TESTIMONIALS SECTION: PROVEN RESULTS */}
      {/* ================================================================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6]">
            Testimonials
          </span>
          <h2
            className={`${bigShoulders.className} mt-2 text-5xl sm:text-7xl font-black uppercase text-white leading-[0.9]`}
          >
            PROVEN <span className="text-[#f244d8]">RESULTS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 80}>
              <div className="h-full rounded-[28px] bg-[#121212] border border-white/10 hover:border-[#f244d8]/45 p-7 sm:p-8 flex flex-col justify-between transition-all">
                <div>
                  <div className="flex items-center gap-1 text-[#f244d8] text-base mb-5">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                  <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#f244d8]/50 relative shrink-0 bg-[#1a1a1a]">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-xs text-[#949494]">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* FAQ SECTION */}
      {/* ================================================================= */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-24 border-t border-white/10">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa69d6]">
            FAQ
          </span>
          <h2
            className={`${bigShoulders.className} mt-2 text-5xl sm:text-7xl font-black uppercase text-white leading-[0.9]`}
          >
            FREQUENTLY ASKED{" "}
            <span className="text-[#f244d8]">QUESTIONS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#c4c4c4] max-w-xl mx-auto">
            Straightforward packages built for growing brands. Premium creative,
            fast delivery, and results that justify every dollar.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-[#171117] border-[#f244d8]/50"
                    : "bg-[#121212] border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {faq.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-lg font-bold transition-all duration-300 ${
                      isOpen
                        ? "bg-[#f244d8] text-white rotate-45"
                        : "bg-white/10 text-[#fa69d6]"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-[#c4c4c4] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* BOTTOM CTA & FOOTER */}
      {/* ================================================================= */}
      <footer
        id="vf-contact"
        className="relative z-10 border-t border-white/10 pt-20 pb-12 overflow-hidden"
      >
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(242,68,216,0.22)_0%,rgba(10,10,10,0)_70%)] blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className={`${bigShoulders.className} text-6xl sm:text-8xl lg:text-[108px] font-black uppercase tracking-tight leading-[0.88] text-white`}
          >
            LET&apos;S CREATE
            <br />
            SOMETHING <span className="text-[#f244d8]">GREAT.</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#c4c4c4]">
            Have an idea, project, or story? Let&apos;s talk.
          </p>

          <div className="mt-9">
            <RollButton
              label="Book A Call"
              onClick={() => {
                setSubmitted(false);
                setBookingOpen(true);
              }}
            />
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#c4c4c4]">
              {["Instagram", "Twitter", "Contra", "Behance"].map((social) => (
                <button
                  key={social}
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setBookingOpen(true);
                  }}
                  className="hover:text-[#fa69d6] transition-colors cursor-pointer"
                >
                  {social} ↗
                </button>
              ))}
            </div>
            <div className="text-xs text-[#949494]">
              © 2026 Vidfolio · All rights reserved
            </div>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* FULLSCREEN VIDEO LIGHTBOX */}
      {/* ================================================================= */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-[#121212] border border-[#f244d8]/40 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
              <div>
                <h3 className="text-base font-bold text-white">
                  {lightbox.title}
                </h3>
                <p className="text-xs text-[#fa69d6]">{lightbox.tag}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f244d8] text-white flex items-center justify-center font-bold transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="relative bg-black aspect-video">
              <video
                src={lightbox.src}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* BOOK A CALL MODAL */}
      {/* ================================================================= */}
      {bookingOpen && (
        <div
          onClick={() => setBookingOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#121212] border border-[#f244d8]/40 p-7 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setBookingOpen(false)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-[#f244d8] text-white flex items-center justify-center font-bold transition-colors cursor-pointer"
            >
              ×
            </button>

            {!submitted ? (
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#f244d8]/15 text-[#fa69d6] text-xs font-semibold mb-3">
                  Vidfolio · Book A Call
                </span>
                <h3
                  className={`${bigShoulders.className} text-4xl font-black uppercase text-white`}
                >
                  LET&apos;S CREATE SOMETHING GREAT.
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#c4c4c4]">
                  Share your project details and I&apos;ll reply within 12 hours.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-medium text-[#c4c4c4] mb-1.5">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:border-[#f244d8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#c4c4c4] mb-1.5">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="alex@studio.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:border-[#f244d8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#c4c4c4] mb-1.5">
                      Service Needed
                    </label>
                    <select className="w-full px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-sm text-white focus:outline-hidden focus:border-[#f244d8] cursor-pointer">
                      <option>Short Form Editing</option>
                      <option>Long Form Editing</option>
                      <option>Podcast Edit</option>
                      <option>Motion Graphics Editing</option>
                      <option>AI Video Production</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#c4c4c4] mb-1.5">
                      Project Brief
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell me about your footage, style references, and goals..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:border-[#f244d8]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#f244d8] via-[#fa69d6] to-[#bd48e8] text-white text-sm font-bold shadow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    Send Inquiry ↗
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-[#f244d8]/20 text-[#fa69d6] flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                  ✓
                </div>
                <h4
                  className={`${bigShoulders.className} text-3xl font-black uppercase text-white`}
                >
                  INQUIRY RECEIVED
                </h4>
                <p className="mt-2 text-sm text-[#c4c4c4]">
                  Thanks for reaching out! Alex will review your brief and send
                  a booking link shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-white text-[#0a0a0a] text-xs font-bold cursor-pointer"
                >
                  Back to Vidfolio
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

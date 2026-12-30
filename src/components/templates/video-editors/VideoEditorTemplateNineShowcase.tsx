"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-cc-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-cc-body",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET DATA                                 */
/* -------------------------------------------------------------------------- */

const HERO_AVATARS = [
  "https://framerusercontent.com/images/BwdUiaszkyhy558jAEx9XHXZaw.png?width=1200&height=1200",
  "https://framerusercontent.com/images/BM2Qq6R9cGyKd0FZw01vLmWk.jpg?width=960&height=1200",
  "https://framerusercontent.com/images/daFBEqvccTmPwLaEvq3zBCJm8PU.png?width=960&height=1200",
];

const HERO_SHOWREEL =
  "https://framerusercontent.com/assets/t1Ti4gmACJzDwYuleC4XbdPL0.mp4";

const LONG_FORM_VIDEO =
  "https://framerusercontent.com/assets/gVXN0fFeFY5BqNTJIgszKOMYqP0.mp4";

const SHORT_FORM_CLIPS = [
  {
    id: "sf1",
    title: "Hook + Kinetic Captions",
    metric: "1.8M Views · 84% Avg Watch",
    src: "https://framerusercontent.com/assets/ocQcgQHOhR5WLsFXXb5xIP94Lpw.mp4",
  },
  {
    id: "sf2",
    title: "Fast-Paced Creator Reel",
    metric: "940K Views · 79% Retention",
    src: "https://framerusercontent.com/assets/7Zl1513ZFXFudu60hRV316gjuos.mp4",
  },
  {
    id: "sf3",
    title: "Podcast Viral Highlight",
    metric: "2.3M Views · 14K Shares",
    src: "https://framerusercontent.com/assets/p8fgRnKnKfP5BHXlX96r3S9HZ7E.mp4",
  },
];

const THUMBNAILS = [
  {
    id: "th1",
    title: "Documentary Storytelling Concept",
    ctr: "11.8% CTR",
    src: "https://framerusercontent.com/images/3Rnu8VOpK50EqOYmP25LlwO8dtg.png?width=1200&height=800",
  },
  {
    id: "th2",
    title: "High-Contrast Creator Portrait",
    ctr: "10.4% CTR",
    src: "https://framerusercontent.com/images/oNrcKAXBjuXLhFn4wdl7q50lyo.png?width=992&height=1200",
  },
  {
    id: "th3",
    title: "Curiosity-Gap Breakdown Frame",
    ctr: "12.9% CTR",
    src: "https://framerusercontent.com/images/vQeUPGmcHADcZ5OywobUXKRKMxc.png?width=1200&height=904",
  },
];

const COLOR_BEFORE =
  "https://framerusercontent.com/images/WQxYqlZ9TCoKWKEzGhZqot8LBhM.png?width=544&height=436";
const COLOR_AFTER =
  "https://framerusercontent.com/images/KoGdWenWVelQgAxNhp7bF2Rm3c.png?width=544&height=436";

type ProjectCategory = "All" | "Short-Form & Reels" | "YouTube";

const PROJECTS: {
  id: string;
  creator: string;
  role: string;
  category: Exclude<ProjectCategory, "All">;
  views: string;
  video: string;
  avatar: string;
}[] = [
  {
    id: "pr1",
    creator: "Daniel Hart",
    role: "Tech & Productivity YouTuber",
    category: "YouTube",
    views: "1.4M Views",
    video:
      "https://framerusercontent.com/assets/xDkdLQijzZFM177xFYQuDrTJIo.mp4",
    avatar:
      "https://framerusercontent.com/images/sHdggvMHrFucUtrlySwTb2u6LZc.png?width=1200&height=1200",
  },
  {
    id: "pr2",
    creator: "Marcus Reid",
    role: "Business & Finance Creator",
    category: "Short-Form & Reels",
    views: "2.1M Plays",
    video:
      "https://framerusercontent.com/assets/MunpvYyC0RfpuqwdSB3fmBokYk.mp4",
    avatar:
      "https://framerusercontent.com/images/MTvPfyBDrBVZZpjN1a8QHEQMqfY.png?width=1200&height=1200",
  },
  {
    id: "pr3",
    creator: "Brandon",
    role: "Documentary Filmmaker",
    category: "YouTube",
    views: "890K Views",
    video:
      "https://framerusercontent.com/assets/xWSpHASvesWkbQFiYoCJIH42Qoo.mp4",
    avatar:
      "https://framerusercontent.com/images/WKuRGA75ljI5gZcs05gwFXomkss.png?width=1200&height=1200",
  },
  {
    id: "pr4",
    creator: "Ethan Cole",
    role: "Lifestyle & Reels Creator",
    category: "Short-Form & Reels",
    views: "3.2M Plays",
    video:
      "https://framerusercontent.com/assets/twxJ2WyPZdv50w1ApKRhWKvl3MM.mp4",
    avatar:
      "https://framerusercontent.com/images/luQTJ3w12najdjxJOaVExveFxXo.png?width=1200&height=1200",
  },
  {
    id: "pr5",
    creator: "Joshua Miles",
    role: "Founder & Podcast Host",
    category: "YouTube",
    views: "760K Views",
    video:
      "https://framerusercontent.com/assets/IklHtCh5cHl29E2lZmNAltIvGs.mp4",
    avatar:
      "https://framerusercontent.com/images/NOW52RmX1jhbb9U7PGnr7uclrW0.jpg?width=1200&height=1200",
  },
  {
    id: "pr6",
    creator: "Nathan Brooks",
    role: "Short-Form Growth Strategist",
    category: "Short-Form & Reels",
    views: "1.9M Plays",
    video:
      "https://framerusercontent.com/assets/7BRfwXyXD84yA0e90Xob1LWBn8.mp4",
    avatar:
      "https://framerusercontent.com/images/UNNZYu8jfGRVCHDNXhjrPqnIhg.png?width=1200&height=1200",
  },
];

const AMBIENT_REEL =
  "https://framerusercontent.com/assets/u1wzMrPFBndouVr7ifdcRvMzs.mp4";

const EDITOR_PORTRAIT =
  "https://framerusercontent.com/images/x9yvS05LuxFGgUhgOt9AXpKYCw.png?width=800&height=1200";

const CREATORS_STRIP = [
  {
    name: "Liam Chen",
    subs: "620K Subs",
    img: "https://framerusercontent.com/images/r4NORWATHNdM6j7KzESX91YMd4.png?width=1200&height=1200",
  },
  {
    name: "Noah Vance",
    subs: "1.1M Subs",
    img: "https://framerusercontent.com/images/RciwbIu3xaQpk6PqvsHIJwovi3k.jpg?width=1200&height=1200",
  },
  {
    name: "Caleb Ross",
    subs: "480K Subs",
    img: "https://framerusercontent.com/images/4R7HUMP3WUGx8mrykN4wq0PhGo.jpg?width=1200&height=1200",
  },
  {
    name: "Maya Lin",
    subs: "890K Subs",
    img: "https://framerusercontent.com/images/5mGg7NqPrAGWOtKSjbOl4HoY4dU.png?width=1200&height=1200",
  },
  {
    name: "Joshua Miles",
    subs: "340K Subs",
    img: "https://framerusercontent.com/images/NOW52RmX1jhbb9U7PGnr7uclrW0.jpg?width=1200&height=1200",
  },
  {
    name: "Alex Rivera",
    subs: "710K Subs",
    img: "https://framerusercontent.com/images/2FAop6mJBiMfhWt3ijR3jzDkb6E.jpg?width=1200&height=1200",
  },
  {
    name: "Brandon K.",
    subs: "530K Subs",
    img: "https://framerusercontent.com/images/WKuRGA75ljI5gZcs05gwFXomkss.png?width=1200&height=1200",
  },
  {
    name: "Devon Park",
    subs: "950K Subs",
    img: "https://framerusercontent.com/images/FN2fq0j98UL2Xn5zP5YV6Ifaw.png?width=1200&height=1200",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Content Received",
    desc: "Drop your raw footage, notes, and references into our shared Google Drive or Dropbox workspace.",
    detail: "Instant folder sync + automated intake checklist",
  },
  {
    num: "02",
    title: "Edit & Flow",
    desc: "I apply retention-first pacing, custom sound design, motion graphics, and cinematic color grading.",
    detail: "Built around your channel's signature rhythm",
  },
  {
    num: "03",
    title: "Revisions",
    desc: "You get 2 streamlined rounds of timestamped feedback and refinements directly via Frame.io.",
    detail: "Fast 24-hour revision turnaround",
  },
  {
    num: "04",
    title: "Delivery & Reuse",
    desc: "High-resolution 4K master files plus vertical cutdowns built for impact and ready to go viral.",
    detail: "YouTube + Shorts + Reels ready to publish",
  },
];

const STATS = [
  { value: 420, suffix: "+", label: "Videos Delivered" },
  { value: 6, suffix: "+", label: "Years Editing Experience" },
  { value: 99, suffix: "%", label: "Happy Clients" },
  { value: 110, suffix: "+", label: "Creators Supported" },
];

const TESTIMONIALS = [
  {
    name: "Daniel Brooks",
    role: "YouTube Creator · 480K Subs",
    quote:
      "Working together has made content production much easier, with clean, well-paced edits always delivered on time.",
    avatar:
      "https://framerusercontent.com/images/M5DuEF1b5jyHOsqhGfxGXPhUSM.png?width=951&height=1200",
  },
  {
    name: "Maya Rodriguez",
    role: "Creative Director & Host",
    quote:
      "The attention to detail — from sound to motion graphics — makes every video feel polished and professional.",
    avatar:
      "https://framerusercontent.com/images/ZSDz1RgJk9jXAbK9SJ4viufqpEA.jpg?width=904&height=1200",
  },
  {
    name: "Sophie Turner",
    role: "Founder & Brand Educator",
    quote:
      "The edits strike a great balance between creativity and professionalism while keeping the content refined.",
    avatar:
      "https://framerusercontent.com/images/fb7zsS9KYHWycOp7GRpxoDpf6Q.png?width=1200&height=1200",
  },
  {
    name: "Olivia Bennett",
    role: "Short-Form Strategist",
    quote:
      "I appreciate how the edits balance creativity and professionalism while keeping everything clean and refined.",
    avatar:
      "https://framerusercontent.com/images/BwdUiaszkyhy558jAEx9XHXZaw.png?width=1200&height=1200",
  },
];

const PRICING_FEATURES = [
  "YouTube long-form video editing",
  "Short-form clips from main videos",
  "Professional color grading",
  "Sound design and audio cleanup",
  "Motion graphics and captions",
  "Structured monthly workflow",
  "Revisions included via Frame.io",
];

const FAQS = [
  {
    q: "How does the monthly editing workflow work?",
    a: "Once onboarded, you get a dedicated Google Drive / Dropbox folder and Frame.io review link. Upload raw footage whenever you finish filming, and we maintain a steady queue so you never miss an upload date.",
  },
  {
    q: "What is your typical turnaround time?",
    a: "Short-form videos (Shorts, Reels, TikToks) are delivered within 48–72 hours. Full YouTube long-form edits typically take 3–4 business days depending on footage length and motion graphics complexity.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes! Every edit includes 2 structured rounds of timestamped revisions via Frame.io so we can fine-tune pacing, captions, music, or graphics until it feels 100% right.",
  },
  {
    q: "Can you match my existing editing style?",
    a: "Absolutely. During our kickoff call we analyze your top-performing videos, typography, color profile, and pacing references to build a repeatable style guide for your channel.",
  },
  {
    q: "What do you need from me to start?",
    a: "Just your raw footage, any brand fonts or logos you use, and 2–3 reference links of styles you love. We handle everything from structure and sound design to final 4K export.",
  },
];

/* -------------------------------------------------------------------------- */
/*                            MOTION & UI PRIMITIVES                          */
/* -------------------------------------------------------------------------- */

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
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
      { threshold: 0.14 }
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
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

function SectionEyebrow({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-neutral-300 tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-[#ff3b5c]" />
      <span>{label}</span>
    </span>
  );
}

function ProjectCard({
  project,
  onExpand,
}: {
  project: (typeof PROJECTS)[number];
  onExpand: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div
      onClick={onExpand}
      onMouseEnter={() => {
        const v = videoRef.current;
        if (v && v.paused) {
          void v.play().catch(() => {});
          setPlaying(true);
        }
      }}
      onMouseLeave={() => {
        const v = videoRef.current;
        if (v && !v.paused && muted) {
          v.pause();
          setPlaying(false);
        }
      }}
      className="group relative rounded-[24px] overflow-hidden bg-[#121215] border border-white/[0.09] hover:border-[#ff3b5c]/50 transition-all duration-400 hover:-translate-y-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.45)] cursor-pointer"
    >
      <div className="relative aspect-[4/5] sm:aspect-[16/11] bg-black overflow-hidden">
        <video
          ref={videoRef}
          src={project.video}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 pointer-events-none" />

        {/* Top badges & controls */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">
            {project.category} · {project.views}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="w-8 h-8 rounded-full bg-black/65 hover:bg-[#ff3b5c] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              {playing ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 ml-0.5">
                  <polygon points="6 3 20 12 6 21 6 3" />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className="w-8 h-8 rounded-full bg-black/65 hover:bg-[#ff3b5c] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              {muted ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="22" y1="9" x2="16" y2="15" />
                  <line x1="16" y1="9" x2="22" y2="15" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Creator Info */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={project.avatar}
              alt={project.creator}
              className="w-10 h-10 rounded-full object-cover border border-white/25"
            />
            <div>
              <p className="text-sm font-semibold text-white leading-tight">
                {project.creator}
              </p>
              <p className="text-xs text-neutral-300 mt-0.5">{project.role}</p>
            </div>
          </div>
          <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#ff3b5c] text-white flex items-center justify-center transition-colors shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN SHOWCASE PAGE                             */
/* -------------------------------------------------------------------------- */

export default function VideoEditorTemplateNineShowcase() {
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [heroMuted, setHeroMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const [shortIdx, setShortIdx] = useState(0);
  const [thumbIdx, setThumbIdx] = useState(0);
  const [colorSplit, setColorSplit] = useState(52);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeStep, setActiveStep] = useState(3);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "quarterly">(
    "monthly"
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Booking modal / inline form state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingSent, setBookingSent] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    channel: "",
    packageType: "Full-Service Monthly ($1,900/mo)",
    notes: "",
  });

  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / total)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleHeroPlay = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setHeroPlaying(true);
    } else {
      v.pause();
      setHeroPlaying(false);
    }
  };

  const toggleHeroMute = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setHeroMuted(v.muted);
  };

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSent(true);
    setTimeout(() => {
      setBookingSent(false);
      setBookingModalOpen(false);
      setBookingForm({
        name: "",
        email: "",
        channel: "",
        packageType: "Full-Service Monthly ($1,900/mo)",
        notes: "",
      });
    }, 1800);
  };

  return (
    <div
      className={`${plusJakarta.variable} ${inter.variable} min-h-screen bg-[#0a0a0c] text-white antialiased selection:bg-[#ff3b5c] selection:text-white overflow-x-clip`}
      style={{
        fontFamily: "var(--font-cc-body), var(--font-cc-display), sans-serif",
      }}
    >
      {/* Marketplace Dark Navbar */}
      <Navbar dark />

      {/* Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#ff3b5c] via-[#ff6b81] to-[#1aff75] origin-left z-50 pointer-events-none transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <style jsx global>{`
        @keyframes cc-marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes cc-fade-up {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes cc-pulse-ring {
          0% {
            transform: scale(0.95);
            opacity: 0.7;
          }
          70% {
            transform: scale(1.65);
            opacity: 0;
          }
          100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }
        .cc-marquee {
          animation: cc-marquee 30s linear infinite;
        }
        .cc-marquee:hover {
          animation-play-state: paused;
        }
        .cc-fade-up {
          animation: cc-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cc-pulse-ring {
          animation: cc-pulse-ring 2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                      CREATORCUT FLOATING NAV                       */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-4 z-40 px-4 sm:px-6 pt-4 flex justify-center">
        <div className="inline-flex items-center gap-6 sm:gap-9 rounded-full bg-[#111111]/92 backdrop-blur-xl border border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.65)] pl-3 pr-2 py-2">
          <a
            href="#cc-top"
            className="flex items-center gap-2.5 font-bold text-[15px] tracking-tight text-white pl-1"
            style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
          >
            <span className="w-8 h-8 rounded-[9px] bg-[#e53924] flex items-center justify-center shadow-[0_0_16px_rgba(229,57,36,0.45)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-white"
              >
                <rect x="2" y="4" width="20" height="16" rx="2.5" />
                <path d="M7 4v16" />
                <path d="M17 4v16" />
                <polygon
                  points="10.5 9.5 15 12 10.5 14.5 10.5 9.5"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </span>
            <span>CreatorCut</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-[13.5px] text-neutral-200 font-medium">
            <a href="#cc-work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#cc-services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#cc-process" className="hover:text-white transition-colors">
              Process
            </a>
            <a href="#cc-about" className="hover:text-white transition-colors">
              About
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setBookingModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-[#e53924] hover:bg-[#f04731] text-white text-xs sm:text-[13.5px] font-semibold transition-all shadow-[0_0_24px_rgba(229,57,36,0.4)] cursor-pointer"
          >
            Book Call
          </button>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*                           HERO SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="cc-top"
        className="relative pt-10 sm:pt-14 pb-20 sm:pb-24 px-5 sm:px-8 overflow-hidden bg-[#0a0a0a]"
      >
        {/* Subtle Right-Edge Warm Red Atmospheric Glow */}
        <div
          className="pointer-events-none absolute -top-20 -right-24 w-[460px] h-[640px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 75% 35%, rgba(229,57,36,0.48) 0%, rgba(160,30,18,0.16) 45%, transparent 72%)",
          }}
        />

        <div className="relative max-w-[1220px] mx-auto">
          {/* Decorative Floating Red Dot (Top Right above video frame) */}
          <div className="hidden lg:flex justify-end mb-4 pr-2">
            <span className="w-4 h-4 rounded-full bg-[#e53924] shadow-[0_0_18px_rgba(229,57,36,0.75)]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN: Copy, CTAs & Social Proof */}
            <div className="lg:col-span-6 text-left">
              {/* Live Spots Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121212] border border-white/[0.11] mb-8 cc-fade-up">
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <span className="cc-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#22c55e]" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e] shadow-[0_0_10px_#22c55e]" />
                </span>
                <span className="text-[13px] font-medium text-neutral-100">
                  Hurry, only 3 spots left.
                </span>
              </div>

              <h1
                className="text-5xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.035em] leading-[1.06] text-white cc-fade-up"
                style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
              >
                Editing That
                <br />
                Grows Channels.
              </h1>

              <p className="mt-6 text-[15.5px] sm:text-[17px] text-neutral-400 max-w-[460px] leading-[1.6] cc-fade-up">
                YouTube long-form, Shorts, Reels &amp; TikTok editing for
                creators who want retention, watch time, and consistency.
              </p>

              {/* Dual Pill CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5 cc-fade-up">
                <a
                  href="#cc-work"
                  className="px-7 py-3.5 rounded-full bg-[#e53924] hover:bg-[#f04731] text-white text-sm sm:text-[15px] font-semibold transition-all shadow-[0_10px_30px_rgba(229,57,36,0.35)] hover:scale-[1.02]"
                >
                  View Work
                </a>
                <a
                  href="#cc-pricing"
                  className="px-7 py-3.5 rounded-full bg-[#131313] hover:bg-[#1c1c1c] text-white border border-white/[0.14] text-sm sm:text-[15px] font-medium transition-all"
                >
                  See Pricing
                </a>
              </div>

              {/* Worked with 100+ Creators Avatar Stack + 5 Yellow Stars */}
              <div className="mt-10 flex items-center gap-4 cc-fade-up">
                <div className="flex items-center -space-x-2.5">
                  {HERO_AVATARS.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Creator ${i + 1}`}
                      className="w-11 h-11 rounded-full object-cover border-2 border-[#0a0a0a]"
                    />
                  ))}
                  <span className="w-11 h-11 rounded-full bg-white text-[#0a0a0a] border-2 border-[#0a0a0a] text-xs font-bold flex items-center justify-center shadow-sm">
                    +95
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <div
                    className="flex items-center gap-0.5 text-[#ffe51f]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[13.5px] text-neutral-200 font-medium">
                    Worked with 100+ Creators
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Rounded Square Framed Showreel Video */}
            <div className="lg:col-span-6 cc-fade-up">
              <div className="relative rounded-[30px] p-[1.5px] bg-gradient-to-br from-[#e53924]/75 via-[#e53924]/25 to-white/[0.08] shadow-[0_28px_80px_rgba(0,0,0,0.8)]">
                <div className="relative rounded-[29px] bg-[#0c0c0c] p-2.5 sm:p-3">
                  <div className="group relative aspect-[1/1.02] rounded-[22px] overflow-hidden bg-black">
                    <video
                      ref={heroVideoRef}
                      src={HERO_SHOWREEL}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />

                    {/* Subtle Hover Playback Controls */}
                    <div className="absolute top-3.5 right-3.5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        type="button"
                        onClick={toggleHeroPlay}
                        aria-label={heroPlaying ? "Pause reel" : "Play reel"}
                        className="w-9 h-9 rounded-full bg-black/65 hover:bg-[#e53924] backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {heroPlaying ? (
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                            <rect x="6" y="4" width="4" height="16" rx="1" />
                            <rect x="14" y="4" width="4" height="16" rx="1" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 ml-0.5">
                            <polygon points="6 3 20 12 6 21 6 3" />
                          </svg>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={toggleHeroMute}
                        aria-label={heroMuted ? "Unmute reel" : "Mute reel"}
                        className="w-9 h-9 rounded-full bg-black/65 hover:bg-[#e53924] backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {heroMuted ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <line x1="22" y1="9" x2="16" y2="15" />
                            <line x1="16" y1="9" x2="22" y2="15" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         SERVICES SECTION                           */}
      {/* ------------------------------------------------------------------ */}
      <section id="cc-services" className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <SectionEyebrow label="Services" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
            >
              Our Best Services
            </h2>
            <p className="mt-3.5 text-base text-neutral-400">
              Everything you need to scale your content
            </p>
          </Reveal>

          <div className="space-y-8">
            {/* Service 1: YouTube Long-Form Editing */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[30px] bg-[#121215] border border-white/[0.09] p-6 sm:p-10">
                <div className="lg:col-span-5 space-y-5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#ff3b5c]">
                    01 / Long-Form
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    YouTube Long-Form Editing
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                    Professional long-form video editing focused on
                    storytelling, pacing, and viewer retention. Includes clean
                    cuts, motion graphics, subtitles, sound design, and visual
                    enhancements that keep audiences engaged from intro to end
                    screen.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white border border-white/[0.12] hover:border-[#ff3b5c] text-sm font-semibold transition-all cursor-pointer"
                  >
                    <span>Book Edit</span>
                    <span>→</span>
                  </button>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/[0.1]">
                    <video
                      src={LONG_FORM_VIDEO}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Service 2: Short-Form Repurposing (Interactive 3-Clip Switcher) */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[30px] bg-[#121215] border border-white/[0.09] p-6 sm:p-10">
                <div className="lg:col-span-7 lg:order-1 order-2">
                  <div className="relative rounded-2xl bg-[#0c0c0e] border border-white/[0.08] p-5 flex flex-col items-center">
                    <div className="relative w-full max-w-[300px] aspect-[9/14] rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                      <video
                        key={SHORT_FORM_CLIPS[shortIdx].src}
                        src={SHORT_FORM_CLIPS[shortIdx].src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-black/70 backdrop-blur-md border border-white/10">
                        <p className="text-xs font-semibold text-white">
                          {SHORT_FORM_CLIPS[shortIdx].title}
                        </p>
                        <p className="text-[11px] text-[#1aff75] mt-0.5">
                          {SHORT_FORM_CLIPS[shortIdx].metric}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setShortIdx(
                            (prev) =>
                              (prev - 1 + SHORT_FORM_CLIPS.length) %
                              SHORT_FORM_CLIPS.length
                          )
                        }
                        aria-label="Previous short clip"
                        className="w-9 h-9 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        ←
                      </button>
                      <span className="text-xs font-mono text-neutral-400">
                        0{shortIdx + 1} / 0{SHORT_FORM_CLIPS.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setShortIdx(
                            (prev) => (prev + 1) % SHORT_FORM_CLIPS.length
                          )
                        }
                        aria-label="Next short clip"
                        className="w-9 h-9 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:order-2 order-1 space-y-5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#ff3b5c]">
                    02 / Vertical Growth
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Short-Form Repurposing
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                    We turn long-form content into high-performing Shorts,
                    Reels, and TikToks. Each clip is restructured with strong
                    hooks, captions, and fast pacing to maximize reach,
                    retention, and algorithm performance across platforms.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white border border-white/[0.12] hover:border-[#ff3b5c] text-sm font-semibold transition-all cursor-pointer"
                  >
                    <span>Book Edit</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Service 3: Thumbnail Design (Interactive 3-Thumbnail Gallery) */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[30px] bg-[#121215] border border-white/[0.09] p-6 sm:p-10">
                <div className="lg:col-span-5 space-y-5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#ff3b5c]">
                    03 / Click-Through Rate
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Thumbnail Design
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                    Custom YouTube thumbnail design focused on click-through
                    rate. We craft bold visuals, strong contrast, readable text,
                    and curiosity-driven composition to help videos stand out in
                    crowded feeds.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white border border-white/[0.12] hover:border-[#ff3b5c] text-sm font-semibold transition-all cursor-pointer"
                  >
                    <span>Book Edit</span>
                    <span>→</span>
                  </button>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative rounded-2xl bg-[#0c0c0e] border border-white/[0.08] p-4">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-black">
                      <img
                        src={THUMBNAILS[thumbIdx].src}
                        alt={THUMBNAILS[thumbIdx].title}
                        className="w-full h-full object-cover transition-all duration-500"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#ff3b5c] text-white text-xs font-bold shadow-lg">
                        {THUMBNAILS[thumbIdx].ctr}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <p className="text-xs sm:text-sm font-medium text-neutral-300">
                        {THUMBNAILS[thumbIdx].title}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setThumbIdx(
                              (prev) =>
                                (prev - 1 + THUMBNAILS.length) %
                                THUMBNAILS.length
                            )
                          }
                          aria-label="Previous thumbnail"
                          className="w-9 h-9 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setThumbIdx((prev) => (prev + 1) % THUMBNAILS.length)
                          }
                          aria-label="Next thumbnail"
                          className="w-9 h-9 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Service 4: Color Grading (Interactive Before/After Slider) */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[30px] bg-[#121215] border border-white/[0.09] p-6 sm:p-10">
                <div className="lg:col-span-7 lg:order-1 order-2">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/[0.12] select-none bg-black">
                    {/* After Image (Full) */}
                    <img
                      src={COLOR_AFTER}
                      alt="Color Graded After"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Before Image (Clipped) */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        clipPath: `inset(0 ${100 - colorSplit}% 0 0)`,
                      }}
                    >
                      <img
                        src={COLOR_BEFORE}
                        alt="Raw Footage Before"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Labels */}
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-semibold text-white border border-white/15">
                      Before
                    </span>
                    <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#ff3b5c] text-xs font-semibold text-white shadow-md">
                      After
                    </span>

                    {/* Divider Handle */}
                    <div
                      className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
                      style={{ left: `${colorSplit}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#0a0a0c] font-bold text-xs flex items-center justify-center shadow-xl">
                        ↔
                      </div>
                    </div>

                    {/* Range Input Overlay */}
                    <input
                      type="range"
                      min={5}
                      max={95}
                      value={colorSplit}
                      onChange={(e) => setColorSplit(Number(e.target.value))}
                      aria-label="Compare before and after color grading"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                    />
                  </div>
                  <p className="mt-2.5 text-center text-xs text-neutral-500">
                    Drag slider left or right to compare RAW vs Graded look
                  </p>
                </div>

                <div className="lg:col-span-5 lg:order-2 order-1 space-y-5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#ff3b5c]">
                    04 / Visual Look
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Color Grading
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                    Professional color correction and cinematic color grading to
                    give your videos a polished, consistent visual style. We
                    balance exposure, skin tones, and contrast while crafting a
                    signature look that strengthens your brand identity.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-[#ff3b5c] text-white border border-white/[0.12] hover:border-[#ff3b5c] text-sm font-semibold transition-all cursor-pointer"
                  >
                    <span>Book Edit</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                      SELECTED EDITING WORK                         */}
      {/* ------------------------------------------------------------------ */}
      <section id="cc-work" className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <SectionEyebrow label="Projects" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
            >
              Selected Editing Work
            </h2>
            <p className="mt-3.5 text-base text-neutral-400">
              A showcase of visual styles and creative editing across long-form
              and short-form content.
            </p>
          </Reveal>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {(["All", "Short-Form & Reels", "YouTube"] as const).map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#ff3b5c] text-white shadow-[0_0_24px_rgba(255,59,92,0.35)]"
                      : "bg-white/[0.05] text-neutral-300 border border-white/[0.1] hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onExpand={() =>
                  setLightbox({
                    src: project.video,
                    title: project.creator,
                    subtitle: `${project.category} · ${project.views}`,
                  })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           WHY ME SECTION                           */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow label="Why Me" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
            >
              More than just &ldquo;cutting&rdquo; footage.
            </h2>
            <p className="mt-3.5 text-base text-neutral-400">
              Every frame is shaped with intention — from clean cuts and motion
              to balanced color and sound.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Psychology-Driven */}
            <Reveal>
              <div className="h-full rounded-[26px] bg-[#121215] border border-white/[0.09] p-7 flex flex-col justify-between gap-6 hover:border-[#ff3b5c]/40 transition-colors">
                <div className="h-32 rounded-2xl bg-[#0c0c0e] border border-white/[0.07] p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                    <span>RETENTION GRAPH</span>
                    <span className="text-[#1aff75] font-semibold">74% AVG</span>
                  </div>
                  <svg viewBox="0 0 240 64" className="w-full h-16 overflow-visible">
                    <defs>
                      <linearGradient id="ccRetGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff3b5c" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#ff3b5c" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 10 C 45 14, 75 20, 120 22 C 165 24, 195 26, 240 30 L 240 64 L 0 64 Z"
                      fill="url(#ccRetGrad)"
                    />
                    <path
                      d="M0 10 C 45 14, 75 20, 120 22 C 165 24, 195 26, 240 30"
                      fill="none"
                      stroke="#ff3b5c"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="120" cy="22" r="4" fill="#1aff75" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Psychology-Driven
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                    I edit based on viewer retention graphs to keep eyes on the
                    screen.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Native Style */}
            <Reveal delay={80}>
              <div className="h-full rounded-[26px] bg-[#121215] border border-white/[0.09] p-7 flex flex-col justify-between gap-6 hover:border-[#ff3b5c]/40 transition-colors">
                <div className="h-32 rounded-2xl bg-[#0c0c0e] border border-white/[0.07] p-4 flex flex-col justify-center gap-2.5">
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                    <span className="text-xs font-semibold text-white">
                      YouTube
                    </span>
                    <span className="text-[11px] font-mono text-[#ff3b5c]">
                      Jump-cut · Pacing Arc
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                    <span className="text-xs font-semibold text-white">
                      TikTok / Reels
                    </span>
                    <span className="text-[11px] font-mono text-[#1aff75]">
                      Zoom-cut · 2s Hook
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Native Style</h3>
                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                    I know the difference between a YouTube &ldquo;Jump-cut&rdquo;
                    and a TikTok &ldquo;Zoom-cut.&rdquo;
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Fast Turnaround */}
            <Reveal delay={160}>
              <div className="h-full rounded-[26px] bg-[#121215] border border-white/[0.09] p-7 flex flex-col justify-between gap-6 hover:border-[#ff3b5c]/40 transition-colors">
                <div className="h-32 rounded-2xl overflow-hidden relative bg-black border border-white/[0.07]">
                  <video
                    src={AMBIENT_REEL}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-3.5">
                    <span className="px-2.5 py-1 rounded-full bg-[#1aff75]/20 border border-[#1aff75]/40 text-[#1aff75] text-xs font-mono font-semibold">
                      48–72H DELIVERY
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Fast Turnaround
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                    48-72 hour delivery for short-form content. No more missed
                    upload dates.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         PROCESS SECTION                            */}
      {/* ------------------------------------------------------------------ */}
      <section id="cc-process" className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow label="Process" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
            >
              From Raw File to Render.
            </h2>
            <p className="mt-3.5 text-base text-neutral-400">
              A streamlined production flow built to keep your upload calendar
              consistent — from raw drive drop to 4K render.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`text-left rounded-[26px] p-6 border transition-all duration-300 flex flex-col justify-between min-h-[240px] cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-b from-[#ff3b5c]/20 to-[#141418] border-[#ff3b5c]/60 shadow-[0_18px_50px_rgba(255,59,92,0.18)] -translate-y-1"
                      : "bg-[#121215] border-white/[0.09] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-2xl font-mono font-bold ${
                        isActive ? "text-[#ff3b5c]" : "text-neutral-500"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        isActive ? "bg-[#ff3b5c]" : "bg-white/15"
                      }`}
                    />
                  </div>

                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                      {step.desc}
                    </p>
                    <p className="mt-4 pt-3 border-t border-white/[0.08] text-[11px] font-mono text-neutral-300">
                      {step.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setBookingModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#ff3b5c] hover:bg-[#ff5270] text-white text-sm font-semibold transition-all shadow-[0_10px_30px_rgba(255,59,92,0.35)] cursor-pointer"
            >
              Book A 15-min Call
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                   ABOUT ME + CREATORS + STATS                      */}
      {/* ------------------------------------------------------------------ */}
      <section id="cc-about" className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-[32px] bg-[#121215] border border-white/[0.09] p-7 sm:p-12">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden border border-white/[0.12] bg-black">
                  <img
                    src={EDITOR_PORTRAIT}
                    alt="Marcus Vance — Lead Video Editor"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 px-4 py-2.5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">
                        Marcus Vance
                      </p>
                      <p className="text-[11px] text-neutral-400">
                        Lead Video Editor · CreatorCut
                      </p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1aff75]" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <SectionEyebrow label="About Me" />
                <h2
                  className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
                  style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
                >
                  Marcus Vance
                </h2>
                <p className="text-base text-neutral-300 leading-relaxed">
                  I&apos;m a video editor focused on helping creators turn raw
                  footage into content people actually watch. Over the past few
                  years, I&apos;ve worked with YouTubers, brands, and personal
                  creators — crafting edits that improve retention,
                  storytelling, and overall channel growth.
                </p>
                <p className="text-base text-neutral-400 leading-relaxed">
                  My approach combines clean visuals, intentional pacing, and
                  platform-native editing styles to make every video feel
                  polished, engaging, and built to perform.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(true)}
                    className="px-7 py-3.5 rounded-full bg-white hover:bg-[#ff3b5c] text-[#0a0a0c] hover:text-white text-sm font-semibold transition-all cursor-pointer"
                  >
                    Get In Touch
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Creators Worked With Marquee */}
          <div className="mt-16">
            <p className="text-center text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-6">
              Creators Worked With
            </p>
            <div className="relative overflow-hidden py-2">
              <div className="flex gap-4 w-max cc-marquee">
                {[...CREATORS_STRIP, ...CREATORS_STRIP].map((c, i) => (
                  <div
                    key={`${c.name}-${i}`}
                    className="shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#121215] border border-white/[0.09]"
                  >
                    <img
                      src={c.img}
                      alt={c.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div className="pr-2">
                      <p className="text-xs font-semibold text-white">
                        {c.name}
                      </p>
                      <p className="text-[11px] text-neutral-400">{c.subs}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Numbers That Speak Volumes */}
          <div className="mt-20">
            <Reveal className="text-center mb-10">
              <h3
                className="text-2xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
              >
                Numbers that speak volumes
              </h3>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 70}>
                  <div className="rounded-[24px] bg-[#121215] border border-white/[0.09] p-6 sm:p-8 text-center">
                    <p
                      className="text-3xl sm:text-5xl font-bold text-white tracking-tight"
                      style={{
                        fontFamily: "var(--font-cc-display), sans-serif",
                      }}
                    >
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                      />
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-neutral-400 font-medium">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                       TESTIMONIALS SECTION                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow label="Testimonials" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
            >
              Trusted by Creators.
            </h2>
            <p className="mt-3.5 text-base text-neutral-400">
              Feedback from creators and brands who rely on consistent,
              high-quality editing and a smooth creative workflow.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 70}>
                <div className="h-full rounded-[26px] bg-[#121215] border border-white/[0.09] hover:border-white/20 p-7 flex flex-col justify-between gap-6 transition-colors">
                  <p className="text-base sm:text-lg text-neutral-200 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3.5 pt-4 border-t border-white/[0.07]">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border border-white/15"
                    />
                    <div>
                      <p className="text-sm font-bold text-white">{t.name}</p>
                      <p className="text-xs text-neutral-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                          PRICING SECTION                           */}
      {/* ------------------------------------------------------------------ */}
      <section id="cc-pricing" className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-10">
            <SectionEyebrow label="Pricing" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
            >
              Simple Pricing.
            </h2>
            <p className="mt-3.5 text-base text-neutral-400 max-w-xl mx-auto">
              A streamlined editing package designed for creators who want
              consistent, high-quality content without managing multiple
              freelancers.
            </p>

            {/* Monthly / Quarterly Toggle */}
            <div className="mt-6 inline-flex items-center p-1 rounded-full bg-white/[0.05] border border-white/[0.1]">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-white text-[#0a0a0c]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("quarterly")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === "quarterly"
                    ? "bg-white text-[#0a0a0c]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Quarterly (Save 15%)
              </button>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative rounded-[32px] bg-gradient-to-b from-[#17171c] to-[#101013] border border-white/[0.14] p-7 sm:p-11 shadow-[0_30px_90px_rgba(0,0,0,0.65)] overflow-hidden">
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 blur-3xl"
                style={{ background: "#ff3b5c" }}
              />

              <div className="relative flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.1]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Full-Service Editing
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1">
                    Creators who publish consistently
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1aff75]/10 border border-[#1aff75]/30 text-xs font-semibold text-[#1aff75]">
                  <span className="w-2 h-2 rounded-full bg-[#1aff75] animate-pulse" />
                  <span>3 spots left.</span>
                </span>
              </div>

              <div className="relative py-7 flex items-baseline gap-2">
                <span
                  className="text-5xl sm:text-6xl font-bold text-white tracking-tight"
                  style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
                >
                  {billingCycle === "monthly" ? "$1,900" : "$1,615"}
                </span>
                <span className="text-neutral-400 text-base">/month</span>
              </div>

              <ul className="relative grid grid-cols-1 sm:grid-cols-2 gap-3.5 pb-8">
                {PRICING_FEATURES.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm text-neutral-200"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#ff3b5c]/20 text-[#ff3b5c] flex items-center justify-center shrink-0 text-xs font-bold">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setBookingModalOpen(true)}
                className="relative w-full py-4 rounded-full bg-[#ff3b5c] hover:bg-[#ff5270] text-white text-sm sm:text-base font-semibold transition-all shadow-[0_14px_34px_rgba(255,59,92,0.38)] cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        CONTACT / BOOK A CALL                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-[32px] bg-[#121215] border border-white/[0.1] p-7 sm:p-11">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <SectionEyebrow label="Contact Us" />
                  <h2
                    className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white"
                    style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
                  >
                    Book a Call
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed">
                    Schedule a quick call to discuss your content, editing
                    needs, and workflow. We&apos;ll go over your goals and how
                    we can support your channel.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-500 font-mono">
                      Email
                    </p>
                    <a
                      href="mailto:hello@creatorcut.studio"
                      className="text-sm font-semibold text-white hover:text-[#ff3b5c] transition-colors"
                    >
                      hello@creatorcut.studio
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-500 font-mono mb-2">
                      Follow Me On
                    </p>
                    <div className="flex items-center gap-2.5 text-xs font-semibold">
                      {["YouTube", "X / Twitter", "Instagram"].map((soc) => (
                        <a
                          key={soc}
                          href="#cc-top"
                          className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#ff3b5c] text-neutral-200 hover:text-white transition-colors"
                        >
                          {soc}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleBookingSubmit}
                  className="rounded-2xl bg-[#0c0c0f] border border-white/[0.08] p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={bookingForm.name}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            name: e.target.value,
                          })
                        }
                        placeholder="Daniel Hart"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#151519] border border-white/[0.1] text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#ff3b5c]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-400 mb-1.5">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={bookingForm.email}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            email: e.target.value,
                          })
                        }
                        placeholder="daniel@channel.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#151519] border border-white/[0.1] text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#ff3b5c]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">
                      Channel / Social Link
                    </label>
                    <input
                      type="text"
                      value={bookingForm.channel}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          channel: e.target.value,
                        })
                      }
                      placeholder="https://youtube.com/@yourchannel"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#151519] border border-white/[0.1] text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#ff3b5c]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1.5">
                      What are we editing?
                    </label>
                    <textarea
                      rows={3}
                      value={bookingForm.notes}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          notes: e.target.value,
                        })
                      }
                      placeholder="Weekly YouTube uploads + 12 repurposed Shorts..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#151519] border border-white/[0.1] text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#ff3b5c] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#ff3b5c] hover:bg-[#ff5270] text-white text-sm font-semibold transition-all cursor-pointer"
                  >
                    {bookingSent ? "Call Requested ✓" : "Schedule 15-min Intro Call"}
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                            FAQ SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-12">
            <SectionEyebrow label="FAQ" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-cc-display), sans-serif" }}
            >
              Frequently Asked Questions.
            </h2>
            <p className="mt-3 text-base text-neutral-400">
              Common questions about our editing process, turnaround, and
              collaboration.
            </p>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#121215] border border-white/[0.09] hover:border-white/20 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-white">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-all ${
                        isOpen
                          ? "bg-[#ff3b5c] text-white rotate-45"
                          : "bg-white/[0.08] text-neutral-300"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm sm:text-base text-neutral-400 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                              FOOTER                                */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-white/[0.08] bg-[#08080a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 font-bold text-lg text-white">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#ff3b5c] to-[#ff6b4a] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-white ml-0.5">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </span>
              <span>CreatorCut</span>
            </div>
            <p className="mt-2.5 text-sm text-neutral-400 max-w-sm">
              Professional video editing for YouTube creators, podcasts, and
              short-form content.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-400 font-medium">
            <a href="#cc-work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#cc-services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#cc-process" className="hover:text-white transition-colors">
              Process
            </a>
            <a href="#cc-about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#cc-pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
          </div>
        </div>

        <div className="border-t border-white/[0.06] py-5 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
            <p>© 2026 CreatorCut Studio. All rights reserved.</p>
            <p>Crafted for high-retention creators</p>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/*                         BOOK CALL MODAL                            */}
      {/* ------------------------------------------------------------------ */}
      {bookingModalOpen && (
        <div
          onClick={() => setBookingModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[28px] bg-[#121215] border border-white/[0.12] p-6 sm:p-8 shadow-2xl relative cc-fade-up"
          >
            <button
              type="button"
              onClick={() => setBookingModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.08] hover:bg-[#ff3b5c] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>

            {bookingSent ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#1aff75]/20 border border-[#1aff75]/40 text-[#1aff75] flex items-center justify-center text-2xl font-bold mb-4">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Spot Reserved!
                </h3>
                <p className="mt-2 text-sm text-neutral-400">
                  Marcus will send your calendar invite &amp; channel audit
                  within 12 hours.
                </p>
              </div>
            ) : (
              <>
                <SectionEyebrow label="3 Spots Left" />
                <h3 className="mt-3 text-2xl font-bold text-white">
                  Book Your Discovery Call
                </h3>
                <p className="mt-1.5 text-sm text-neutral-400">
                  Share your channel link and goals to lock in your monthly
                  editing slot.
                </p>

                <form onSubmit={handleBookingSubmit} className="mt-6 space-y-4">
                  <input
                    required
                    type="text"
                    value={bookingForm.name}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, name: e.target.value })
                    }
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#0c0c0f] border border-white/[0.1] text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#ff3b5c]"
                  />
                  <input
                    required
                    type="email"
                    value={bookingForm.email}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, email: e.target.value })
                    }
                    placeholder="Work Email"
                    className="w-full px-4 py-3 rounded-xl bg-[#0c0c0f] border border-white/[0.1] text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#ff3b5c]"
                  />
                  <input
                    type="text"
                    value={bookingForm.channel}
                    onChange={(e) =>
                      setBookingForm({
                        ...bookingForm,
                        channel: e.target.value,
                      })
                    }
                    placeholder="YouTube / TikTok / IG URL"
                    className="w-full px-4 py-3 rounded-xl bg-[#0c0c0f] border border-white/[0.1] text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#ff3b5c]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#ff3b5c] hover:bg-[#ff5270] text-white text-sm font-semibold transition-all cursor-pointer"
                  >
                    Confirm 15-min Call
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/*                        VIDEO LIGHTBOX MODAL                        */}
      {/* ------------------------------------------------------------------ */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl overflow-hidden bg-[#121215] border border-white/15 shadow-2xl cc-fade-up"
          >
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-white/10">
              <div>
                <p className="text-sm font-bold text-white">{lightbox.title}</p>
                <p className="text-xs text-neutral-400">{lightbox.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close video"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#ff3b5c] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src={lightbox.src}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

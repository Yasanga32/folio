"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

/* ============================================================================
 * VIDEO TEMPLATE — Creator Video Editing Agency Clone
 * (video-template.framer.website)
 * Soft lavender-white (#f7f7ff), lavender cards (#ecedfe), electric royal
 * indigo (#5064f6), deep midnight navy (#0d0c21 / #1b193d / #221f5e).
 * Split bento hero with live iPhone reel, client logos, 4 visual service cards,
 * YouTube & Shorts portfolio, Numbers bento grid, Testimonials, Monthly +
 * Single-Edit Pricing, FAQ accordion, dark indigo footer & booking modal.
 * ============================================================================ */

const HERO_AVATARS = [
  "https://framerusercontent.com/images/b5y3qfYzvPX9R9yQzoe3BrYGhQ0.jpg?scale-down-to=512",
  "https://framerusercontent.com/images/YRUZjQBxT47td08mXOdUUq0NN8o.png?scale-down-to=512",
  "https://framerusercontent.com/images/T6jEThz4CMlhwWVLjhBXAh03hPQ.png?scale-down-to=512",
];

const CLIENT_LOGOS = [
  "https://framerusercontent.com/images/PXnu86eOjIvEnaAH9wE4I1R4B0.svg",
  "https://framerusercontent.com/images/DLfmvwoOAVYtFOmA3E2VkufOW4.svg",
  "https://framerusercontent.com/images/AH016WsA9TrqZEvrEcLzep5q7E.svg",
  "https://framerusercontent.com/images/0F1iPAJtssJzZ6I8t15eyYKp1A.svg",
  "https://framerusercontent.com/images/z0sKfysIMwup8ZwiNaxHUWq3c.svg",
];

interface WorkItem {
  id: string;
  youtubeId: string;
  platform: "YouTube Shorts" | "YouTube";
  views: string;
  title: string;
  isShort: boolean;
}

const PORTFOLIO_WORK: WorkItem[] = [
  {
    id: "work-1",
    youtubeId: "QkN4kIrv48Q",
    platform: "YouTube Shorts",
    views: "1,389K",
    title: "High-Retention Hook Cut",
    isShort: true,
  },
  {
    id: "work-2",
    youtubeId: "r46nDMWdyfA",
    platform: "YouTube",
    views: "14,567",
    title: "Creator Documentary Edit",
    isShort: false,
  },
  {
    id: "work-3",
    youtubeId: "l8Zz3y_yYOE",
    platform: "YouTube",
    views: "4,161",
    title: "Podcast Highlight Episode",
    isShort: false,
  },
  {
    id: "work-4",
    youtubeId: "_UbijHPRf6Y",
    platform: "YouTube Shorts",
    views: "1,297K",
    title: "Viral Caption & Motion Short",
    isShort: true,
  },
];

const TESTIMONIALS = [
  {
    initials: "MC",
    name: "Mark Chen",
    role: "Creative Director at MotionMade",
    quote:
      "Everything is super slick, fast, and easy to collaborate on. Our retention jumped immediately and the turnaround speed is unreal. 100% recommend working with this team.",
  },
  {
    initials: "JL",
    name: "Jessica Lee",
    role: "Freelance Video Editor, NYC",
    quote:
      "Thank you very much for helping elevate our entire content pipeline. The editing quality and communication have been truly amazing. They are real experts!",
  },
  {
    initials: "ER",
    name: "Elena Rivera",
    role: "YouTuber",
    quote:
      "The strategy notes and thumbnail concepts saved me hours of work and stress every single week. You will be surprised how fast your channel grows once the pacing clicks.",
  },
  {
    initials: "TN",
    name: "Thomas Nguyen",
    role: "Founder, EditFlow Studio",
    quote:
      "The edits are incredible and high converting — the team has played a pivotal role in our online audience growth. Would absolutely recommend to any creator.",
  },
  {
    initials: "RT",
    name: "Riley Thompson",
    role: "Commercial Filmmaker, Los Angeles",
    quote:
      "The perfect partner for scaling both short-form reels and full YouTube episodes. Clean storytelling, sharp motion graphics, and dependable delivery every week.",
  },
];

const FAQ_LIST = [
  {
    q: "How fast is the turnaround for monthly edits?",
    a: "Most short-form videos are delivered within 24–48 hours, and long-form YouTube or podcast episodes are delivered within 2–4 business days.",
  },
  {
    q: "Can I use this service if I only have raw phone footage?",
    a: "Yes! Whether you shoot on an iPhone, Sony FX3, or Riverside podcast setup, we handle color grading, audio mastering, pacing, and captions.",
  },
  {
    q: "Are thumbnails and content strategy included?",
    a: "Our Full-stack plan ($899/mo) includes custom high-CTR thumbnail design and ongoing content strategy alongside your monthly short and long-form edits.",
  },
  {
    q: "Can I request revisions on my videos?",
    a: "Absolutely. Monthly Edits includes up to 2 rounds of revisions per video, and Full-stack includes unlimited revisions until you are 100% satisfied.",
  },
  {
    q: "Can I try a single edit before subscribing?",
    a: "Yes — grab a Single Short Edit ($29) or Single Long-Form Edit ($79) to test our workflow and quality with zero commitment.",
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

/* --- Animated Scroll Counter --- */
function AnimatedStat({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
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
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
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
      {suffix}
    </span>
  );
}

/* --- Interactive YouTube Work Card --- */
function WorkEmbedCard({ item }: { item: WorkItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="group rounded-[26px] bg-white border border-[#dddeee] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#5064f6]/50 transition-all duration-400 flex flex-col">
      <div className="relative aspect-video bg-[#0d0c21] overflow-hidden">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="relative w-full h-full block cursor-pointer"
            aria-label={`Play ${item.title}`}
          >
            <Image
              src={`https://i.ytimg.com/vi_webp/${item.youtubeId}/maxresdefault.webp`}
              alt={item.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c21]/80 via-[#0d0c21]/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-[#5064f6] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(80,100,246,0.6)] group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current ml-0.5">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="p-5 flex items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
              item.isShort
                ? "bg-red-50 text-red-600 border border-red-200"
                : "bg-[#ecedfe] text-[#221f5e] border border-[#dddeee]"
            }`}
          >
            {item.platform}
          </span>
          <span className="text-sm font-bold text-[#0d0c21] truncate">
            {item.title}
          </span>
        </div>

        <div className="text-right shrink-0">
          <div className="text-sm font-extrabold text-[#5064f6] tabular-nums">
            {item.views}
          </div>
          <div className="text-[10px] text-[#636363] uppercase tracking-wider">
            Views
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VideoEditorTemplateFiveShowcase() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Full-stack ($899/mo)");
  const [sent, setSent] = useState(false);

  const openModal = (plan = "Full-stack ($899/mo)") => {
    setSelectedPlan(plan);
    setSent(false);
    setModalOpen(true);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`min-h-screen bg-[#f7f7ff] text-[#0d0c21] ${inter.className} selection:bg-[#5064f6] selection:text-white relative overflow-x-hidden`}
    >
      {/* Top Marketplace Navbar */}
      <Navbar />

      {/* ================================================================= */}
      {/* SPLIT-CARD BENTO HERO SECTION */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* LEFT CARD: Deep Royal Midnight Indigo */}
          <div className="lg:col-span-7 rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-[#0d0c21] via-[#1b193d] to-[#221f5e] text-white p-7 sm:p-11 lg:p-12 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#5064f6]/35 blur-3xl" />

            {/* Top Logo & Nav Links */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <Image
                src="https://framerusercontent.com/images/CYv8p0Rs9Bk93bW5pTxrZspOZw.svg?width=136&height=39"
                alt="Video Template Logo"
                width={110}
                height={32}
                unoptimized
                className="h-7 w-auto brightness-0 invert"
              />
              <div className="hidden sm:flex items-center gap-5 text-xs font-medium text-white/75">
                {[
                  { label: "Services", id: "vt-services" },
                  { label: "Work", id: "vt-work" },
                  { label: "Pricing", id: "vt-pricing" },
                  { label: "FAQ", id: "vt-faq" },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Hero Copy */}
            <div className="relative z-10 my-10 sm:my-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#ecedfe] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#5064f6] animate-pulse" />
                For content creators
              </span>

              <h1
                className={`${plusJakarta.className} text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.05] text-white`}
              >
                Grow your audience with{" "}
                <span className="text-[#8e9bff]">viral editing</span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-[#d2d2db] max-w-lg leading-relaxed">
                Get studio-quality editing that&apos;s designed to go viral and
                help you attract clients, build a brand, and grow fast.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openModal("Full-stack ($899/mo)")}
                  className="px-7 py-3.5 rounded-full bg-[#5064f6] hover:bg-[#6173ff] text-white text-sm font-bold shadow-[0_12px_30px_-6px_rgba(80,100,246,0.65)] transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  Book a Call
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("vt-work")}
                  className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  See Our Work
                </button>
              </div>
            </div>

            {/* Bottom Social Proof */}
            <div className="relative z-10 flex items-center gap-3.5 pt-6 border-t border-white/10">
              <div className="flex -space-x-2.5">
                {HERO_AVATARS.map((src, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#1b193d] relative"
                  >
                    <Image
                      src={src}
                      alt={`Creator ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="text-amber-400 text-xs leading-none">★★★★★</div>
                <div className="text-xs text-[#d2d2db] font-medium mt-1">
                  100+ happy clients
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CARD: Electric Indigo Bento Card with Live iPhone Reel */}
          <div className="lg:col-span-5 rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-[#5064f6] via-[#4153e0] to-[#221f5e] p-6 sm:p-8 flex items-center justify-center relative overflow-hidden min-h-[440px] shadow-2xl group">
            {/* Background Decorative Rings */}
            <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] [background-size:24px_24px]" />

            {/* Floating Left Side Card */}
            <div className="hidden sm:block absolute left-5 bottom-12 w-28 h-40 rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl -rotate-12 group-hover:-rotate-6 group-hover:-translate-y-2 transition-all duration-500">
              <Image
                src="https://framerusercontent.com/images/mOzbubmY14V8IaRwK5V59lBElU.png?width=904&height=1200"
                alt="Reel preview 1"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Right Side Card */}
            <div className="hidden sm:block absolute right-5 top-12 w-28 h-40 rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl rotate-12 group-hover:rotate-6 group-hover:-translate-y-2 transition-all duration-500">
              <Image
                src="https://framerusercontent.com/images/AddV93p1MppuiE1nSojmhuGASo.jpg?width=673&height=1200"
                alt="Reel preview 2"
                fill
                className="object-cover"
              />
            </div>

            {/* Center iPhone Frame Playing Live MP4 */}
            <div className="relative z-10 w-[220px] sm:w-[248px] aspect-[9/18.5] rounded-[38px] bg-[#0d0c21] p-2.5 border-[3px] border-white/30 shadow-[0_30px_70px_rgba(13,12,33,0.65)] group-hover:scale-[1.03] transition-transform duration-500">
              {/* Dynamic Island Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-black z-20" />
              <div className="relative w-full h-full rounded-[30px] overflow-hidden bg-black">
                <video
                  src="https://framerusercontent.com/assets/12RvLlj46QMXd5GuTxzwCtZnRhw.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Logo Strip */}
        <div className="mt-10 rounded-2xl bg-white border border-[#dddeee] px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#636363] shrink-0">
            Trusted by
          </span>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-8 sm:gap-12 opacity-75">
            {CLIENT_LOGOS.map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={`Partner ${i + 1}`}
                width={96}
                height={28}
                unoptimized
                className="h-6 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SERVICES BENTO GRID */}
      {/* ================================================================= */}
      <section
        id="vt-services"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#ecedfe] text-[#5064f6] text-xs font-bold uppercase tracking-widest">
            Services
          </span>
          <h2
            className={`${plusJakarta.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0c21]`}
          >
            Covering every part to make you go viral
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Long-form editing */}
          <Reveal className="md:col-span-7">
            <div className="h-full rounded-[30px] bg-white border border-[#dddeee] p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-shadow overflow-hidden group">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5064f6]">
                  YouTube and podcasts
                </span>
                <h3
                  className={`${plusJakarta.className} mt-2 text-2xl sm:text-3xl font-extrabold text-[#0d0c21]`}
                >
                  Long-form editing
                </h3>
              </div>
              <div className="mt-6 relative rounded-2xl overflow-hidden aspect-[16/9] border border-[#dddeee]">
                <Image
                  src="https://framerusercontent.com/images/fCAaF0Pgu8pX0RcNzRPUAaI.jpg?width=1920&height=1080"
                  alt="Long-form YouTube editing"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </Reveal>

          {/* Card 2: Short-form editing */}
          <Reveal delay={80} className="md:col-span-5">
            <div className="h-full rounded-[30px] bg-[#ecedfe] border border-[#dddeee] p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-shadow overflow-hidden group">
              <div>
                <h3
                  className={`${plusJakarta.className} text-2xl sm:text-3xl font-extrabold text-[#0d0c21]`}
                >
                  Short-form editing
                </h3>
                <p className="mt-2 text-sm text-[#424074] leading-relaxed">
                  Edits that keep attention and increase watch time on TikTok,
                  Reels, and YouTube Shorts.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-[160px] aspect-[9/16] rounded-[26px] bg-[#0d0c21] p-1.5 shadow-xl group-hover:-translate-y-1.5 transition-transform duration-500">
                  <div className="w-full h-full rounded-[20px] overflow-hidden bg-black">
                    <video
                      src="https://framerusercontent.com/assets/gG0hrgA9wYnchw3weS5AMsd9I7g.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Thumbnails */}
          <Reveal delay={120} className="md:col-span-6">
            <div className="h-full rounded-[30px] bg-white border border-[#dddeee] p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-shadow group">
              <div className="relative h-48 sm:h-52 rounded-2xl bg-[#f7f7ff] border border-[#dddeee] overflow-hidden flex items-center justify-center p-4">
                <div className="relative w-44 sm:w-52 aspect-video rounded-xl overflow-hidden shadow-lg -rotate-6 -translate-x-4 group-hover:-rotate-3 transition-transform duration-500">
                  <Image
                    src="https://framerusercontent.com/images/DfI7rHl26jNzaOZqyvKx2dF6ff4.png?width=608&height=342"
                    alt="Thumbnail design 1"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative w-44 sm:w-52 aspect-video rounded-xl overflow-hidden shadow-xl rotate-6 translate-x-2 -ml-14 group-hover:rotate-3 transition-transform duration-500">
                  <Image
                    src="https://framerusercontent.com/images/IH9eevb11tcTHt3vFzTxa6SpVgY.png?width=608&height=342"
                    alt="Thumbnail design 2"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute right-8 bottom-4 w-10 h-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <Image
                    src="https://framerusercontent.com/images/IsZV88WNdmt0ijkQfSuWumLc6do.png?width=364&height=379"
                    alt="Click cursor"
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain drop-shadow-md"
                  />
                </div>
              </div>
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5064f6]">
                  Boost CTR
                </span>
                <h3
                  className={`${plusJakarta.className} mt-1 text-2xl sm:text-3xl font-extrabold text-[#0d0c21]`}
                >
                  Thumbnails
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Card 4: Animations */}
          <Reveal delay={160} className="md:col-span-6">
            <div className="h-full rounded-[30px] bg-[#0d0c21] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl group">
              <div className="h-48 sm:h-52 rounded-2xl bg-[#1b193d] border border-white/10 p-5 flex flex-col justify-center gap-3 overflow-hidden relative">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#8e9bff]">
                  <span>KEYFRAME TRACK · 60 FPS</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#5064f6]/30 text-white">
                    ACTIVE
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="h-5 rounded-lg bg-[#5064f6]/35 border border-[#5064f6]/60 w-4/5 group-hover:w-11/12 transition-all duration-500" />
                  <div className="h-5 rounded-lg bg-indigo-400/25 border border-indigo-400/40 w-3/5 ml-10 group-hover:ml-16 transition-all duration-500" />
                  <div className="h-5 rounded-lg bg-purple-400/25 border border-purple-400/40 w-2/3 ml-4 group-hover:w-3/4 transition-all duration-500" />
                </div>
              </div>
              <div className="mt-6">
                <h3
                  className={`${plusJakarta.className} text-2xl sm:text-3xl font-extrabold text-white`}
                >
                  Animations
                </h3>
                <p className="mt-2 text-sm text-[#d2d2db] leading-relaxed">
                  Premium motion graphics, kinetic typography, and visual
                  storytelling tailored for YouTube and podcasts.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* OUR WORK / PORTFOLIO */}
      {/* ================================================================= */}
      <section
        id="vt-work"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-[#dddeee]"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#ecedfe] text-[#5064f6] text-xs font-bold uppercase tracking-widest">
            Portfolio
          </span>
          <h2
            className={`${plusJakarta.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0c21]`}
          >
            Our work speaks for itself
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_WORK.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <WorkEmbedCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* NUMBERS BENTO GRID */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-[#dddeee]">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#ecedfe] text-[#5064f6] text-xs font-bold uppercase tracking-widest">
            Numbers
          </span>
          <h2
            className={`${plusJakarta.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0c21]`}
          >
            Trusted by creators Worldwide
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Big Left Card */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-[30px] bg-[#0d0c21] text-white p-8 sm:p-10 flex flex-col justify-between shadow-xl">
              <div>
                <div
                  className={`${plusJakarta.className} text-6xl sm:text-7xl font-extrabold tracking-tight text-[#8e9bff]`}
                >
                  <AnimatedStat target={200} suffix="M+" />
                </div>
                <div className="mt-2 text-lg font-semibold text-white">
                  Views generated
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {HERO_AVATARS.map((src, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#0d0c21] relative"
                      >
                        <Image
                          src={src}
                          alt={`Client ${i + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-[#d2d2db]">
                    for 16+ happy clients
                  </span>
                </div>
              </div>

              <div className="mt-10 pt-7 border-t border-white/10">
                <h3
                  className={`${plusJakarta.className} text-2xl font-bold text-white`}
                >
                  Get more views today
                </h3>
                <p className="mt-2 text-sm text-[#d2d2db]">
                  We know what performs because we&apos;ve done it over and over
                  again.
                </p>
                <button
                  type="button"
                  onClick={() => openModal("Full-stack ($899/mo)")}
                  className="mt-6 px-6 py-3 rounded-full bg-white hover:bg-[#ecedfe] text-[#0d0c21] text-sm font-bold transition-colors cursor-pointer"
                >
                  Let&apos;s Talk
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Bento Stack */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Horizontal Card */}
            <Reveal delay={80} className="sm:col-span-2">
              <div className="rounded-[30px] bg-white border border-[#dddeee] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#636363]">
                    Subscribers gained
                  </span>
                  <div
                    className={`${plusJakarta.className} mt-1 text-5xl sm:text-6xl font-extrabold text-[#0d0c21]`}
                  >
                    <AnimatedStat target={850} suffix="K+" />
                  </div>
                </div>
                <div className="max-w-xs rounded-2xl bg-[#f7f7ff] border border-[#dddeee] p-4">
                  <p className="text-xs sm:text-sm text-[#221f5e] italic leading-relaxed">
                    &ldquo;Thanks to the redesign and editing cadence, we&apos;ve
                    seen a steady 60% increase in leads.&rdquo;
                  </p>
                  <div className="mt-2 text-xs font-bold text-[#5064f6]">
                    — Jason Smith
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Watchtime Hours Card */}
            <Reveal delay={120}>
              <div className="h-full rounded-[30px] bg-[#ecedfe] border border-[#dddeee] p-7 flex flex-col justify-between">
                <div
                  className={`${plusJakarta.className} text-5xl sm:text-6xl font-extrabold text-[#221f5e]`}
                >
                  <AnimatedStat target={12} suffix="M+" />
                </div>
                <div className="mt-4 text-sm font-bold text-[#424074]">
                  Watchtime hours
                </div>
              </div>
            </Reveal>

            {/* Electric Blue CTA Card */}
            <Reveal delay={160}>
              <button
                type="button"
                onClick={() => openModal("Full-stack ($899/mo)")}
                className="w-full h-full text-left rounded-[30px] bg-[#5064f6] hover:bg-[#3f52e5] text-white p-7 flex flex-col justify-between shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`${plusJakarta.className} text-2xl font-extrabold`}
                  >
                    Get Started
                  </span>
                  <span className="text-2xl group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
                <p className="mt-4 text-sm text-white/85 leading-relaxed">
                  If you&apos;re ready for explosive growth, get started today!
                </p>
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* TESTIMONIALS SECTION */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-[#dddeee]">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#ecedfe] text-[#5064f6] text-xs font-bold uppercase tracking-widest">
            Testimonials
          </span>
          <h2
            className={`${plusJakarta.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0c21]`}
          >
            Hear From Creators like You
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.name} delay={(idx % 3) * 70}>
              <div className="h-full rounded-[26px] bg-white border border-[#dddeee] p-7 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="text-[#5064f6] text-sm mb-4">★★★★★</div>
                  <p className="text-sm text-[#424074] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#f0f0fa] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#ecedfe] text-[#221f5e] font-extrabold text-xs flex items-center justify-center shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0d0c21]">
                      {t.name}
                    </div>
                    <div className="text-xs text-[#636363]">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* PRICING SECTION */}
      {/* ================================================================= */}
      <section
        id="vt-pricing"
        className="max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-[#dddeee]"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#ecedfe] text-[#5064f6] text-xs font-bold uppercase tracking-widest">
            Pricing
          </span>
          <h2
            className={`${plusJakarta.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0c21]`}
          >
            Choose a plan that works for you
          </h2>
        </Reveal>

        {/* Main 2 Monthly Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Monthly edits ($499/mo) */}
          <Reveal>
            <div className="h-full rounded-[30px] bg-white border border-[#dddeee] p-8 flex flex-col justify-between shadow-xs">
              <div>
                <h3
                  className={`${plusJakarta.className} text-2xl font-extrabold text-[#0d0c21]`}
                >
                  Monthly edits
                </h3>
                <p className="mt-2 text-sm text-[#636363]">
                  Edit up to 16 shorts and 2 long-form videos per month.
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span
                    className={`${plusJakarta.className} text-5xl font-extrabold text-[#0d0c21]`}
                  >
                    $499
                  </span>
                  <span className="text-sm text-[#636363]">/ mo</span>
                </div>

                <button
                  type="button"
                  onClick={() => openModal("Monthly edits ($499/mo)")}
                  className="mt-6 w-full py-3.5 rounded-full bg-[#0d0c21] hover:bg-[#221f5e] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Get started
                </button>

                <div className="mt-7 pt-6 border-t border-[#dddeee]">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#636363] mb-4">
                    Monthly includes:
                  </div>
                  <ul className="space-y-3 text-sm text-[#221f5e]">
                    {[
                      "12 shorts",
                      "2 long-form videos",
                      "2-4 day turnaround",
                      "Up to 2 rounds of revisions",
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#ecedfe] text-[#5064f6] flex items-center justify-center text-xs font-bold">
                          ✓
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Full-stack ($899/mo Highlighted) */}
          <Reveal delay={90}>
            <div className="h-full rounded-[30px] bg-gradient-to-b from-[#0d0c21] via-[#1b193d] to-[#221f5e] text-white p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#5064f6]/40 blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`${plusJakarta.className} text-2xl font-extrabold text-white`}
                  >
                    Full-stack
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    2 spots available
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#d2d2db]">
                  Strategy, thumbnails, and editing up to 16 shorts and 4
                  long-form videos.
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span
                    className={`${plusJakarta.className} text-5xl font-extrabold text-white`}
                  >
                    $899
                  </span>
                  <span className="text-sm text-[#d2d2db]">/ mo</span>
                </div>

                <button
                  type="button"
                  onClick={() => openModal("Full-stack ($899/mo)")}
                  className="mt-6 w-full py-3.5 rounded-full bg-[#5064f6] hover:bg-[#6173ff] text-white text-sm font-bold shadow-[0_10px_28px_rgba(80,100,246,0.55)] transition-colors cursor-pointer"
                >
                  Get started
                </button>

                <div className="mt-7 pt-6 border-t border-white/15">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#d2d2db]/70 mb-4">
                    Full-Stack includes:
                  </div>
                  <ul className="space-y-3 text-sm text-white/90">
                    {[
                      "12 shorts",
                      "2 long-form videos",
                      "2-4 day turnaround",
                      "Revisions until satisfied",
                      "Thumbnail design",
                      "Content strategy",
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#5064f6] text-white flex items-center justify-center text-xs font-bold">
                          ✓
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Single-Edit Add-On Row */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-[24px] bg-white border border-[#dddeee] p-6 flex items-center justify-between gap-4">
              <div>
                <h4
                  className={`${plusJakarta.className} text-lg font-extrabold text-[#0d0c21]`}
                >
                  Single short edit
                </h4>
                <p className="text-xs text-[#636363] mt-1">
                  Editing of a single short-form video, delivered within 3-4
                  days.
                </p>
              </div>
              <div className="text-right shrink-0">
                <div
                  className={`${plusJakarta.className} text-2xl font-extrabold text-[#5064f6]`}
                >
                  $29
                </div>
                <button
                  type="button"
                  onClick={() => openModal("Single short edit ($29)")}
                  className="mt-1.5 px-4 py-1.5 rounded-full bg-[#0d0c21] text-white text-xs font-bold cursor-pointer"
                >
                  Get started
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-[24px] bg-white border border-[#dddeee] p-6 flex items-center justify-between gap-4">
              <div>
                <h4
                  className={`${plusJakarta.className} text-lg font-extrabold text-[#0d0c21]`}
                >
                  Single Long-Form edit
                </h4>
                <p className="text-xs text-[#636363] mt-1">
                  Editing of a single long-form video, delivered within 4-5
                  days.
                </p>
              </div>
              <div className="text-right shrink-0">
                <div
                  className={`${plusJakarta.className} text-2xl font-extrabold text-[#5064f6]`}
                >
                  $79
                </div>
                <button
                  type="button"
                  onClick={() => openModal("Single Long-Form edit ($79)")}
                  className="mt-1.5 px-4 py-1.5 rounded-full bg-[#0d0c21] text-white text-xs font-bold cursor-pointer"
                >
                  Get started
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-8 text-center text-sm text-[#636363]">
          Have questions?{" "}
          <button
            type="button"
            onClick={() => openModal("Discovery Call")}
            className="font-bold text-[#5064f6] hover:underline cursor-pointer"
          >
            Book a call →
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FAQ SECTION */}
      {/* ================================================================= */}
      <section
        id="vt-faq"
        className="max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-[#dddeee]"
      >
        <Reveal className="text-center mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#ecedfe] text-[#5064f6] text-xs font-bold uppercase tracking-widest">
            FAQ
          </span>
          <h2
            className={`${plusJakarta.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0c21]`}
          >
            Frequently asked questions
          </h2>
        </Reveal>

        <div className="space-y-3">
          {FAQ_LIST.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-white border border-[#dddeee] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0d0c21]">
                    {faq.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold transition-transform duration-300 ${
                      isOpen
                        ? "bg-[#5064f6] text-white rotate-45"
                        : "bg-[#ecedfe] text-[#221f5e]"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#636363] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* FOOTER */}
      {/* ================================================================= */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-[34px] bg-gradient-to-br from-[#0d0c21] via-[#1b193d] to-[#5064f6] text-white p-10 sm:p-14 text-center relative overflow-hidden shadow-2xl">
          <h2
            className={`${plusJakarta.className} text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto leading-[1.08]`}
          >
            Ready to grow your audience with viral editing?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/80 max-w-lg mx-auto">
            Book a quick intro call and let&apos;s turn your raw footage into
            scroll-stopping videos.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => openModal("Full-stack ($899/mo)")}
              className="px-8 py-3.5 rounded-full bg-white hover:bg-[#ecedfe] text-[#0d0c21] text-sm font-extrabold shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              Book a Call →
            </button>
          </div>

          <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
            <div>© 2026 Video Template · Built for Creators</div>
            <div className="flex items-center gap-6">
              {["Facebook", "Instagram", "LinkedIn"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => openModal(`${s} Inquiry`)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* BOOKING MODAL */}
      {/* ================================================================= */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d0c21]/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white p-7 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#ecedfe] hover:bg-[#5064f6] text-[#221f5e] hover:text-white flex items-center justify-center font-bold cursor-pointer"
            >
              ×
            </button>

            {!sent ? (
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#ecedfe] text-[#5064f6] text-xs font-bold mb-3">
                  Get Started
                </span>
                <h3
                  className={`${plusJakarta.className} text-2xl font-extrabold text-[#0d0c21]`}
                >
                  Book your strategy call
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#636363]">
                  Selected plan:{" "}
                  <span className="font-bold text-[#5064f6]">
                    {selectedPlan}
                  </span>
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#f7f7ff] border border-[#dddeee] text-sm focus:outline-hidden focus:border-[#5064f6]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work / Creator Email"
                    className="w-full px-4 py-3 rounded-xl bg-[#f7f7ff] border border-[#dddeee] text-sm focus:outline-hidden focus:border-[#5064f6]"
                  />
                  <textarea
                    rows={3}
                    placeholder="Share your YouTube / Instagram link and goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#f7f7ff] border border-[#dddeee] text-sm focus:outline-hidden focus:border-[#5064f6]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#5064f6] hover:bg-[#3f52e5] text-white text-sm font-bold shadow-md transition-colors cursor-pointer"
                  >
                    Confirm Request →
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-[#ecedfe] text-[#5064f6] flex items-center justify-center mx-auto text-xl font-bold mb-3">
                  ✓
                </div>
                <h4
                  className={`${plusJakarta.className} text-xl font-extrabold text-[#0d0c21]`}
                >
                  Request Confirmed!
                </h4>
                <p className="mt-2 text-sm text-[#636363]">
                  We&apos;ll send your calendar link for{" "}
                  <span className="font-semibold text-[#5064f6]">
                    {selectedPlan}
                  </span>{" "}
                  within a few hours.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#0d0c21] text-white text-xs font-bold cursor-pointer"
                >
                  Done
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

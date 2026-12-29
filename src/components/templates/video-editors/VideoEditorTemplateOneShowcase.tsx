"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

/* ============================================================================
 * VIDGEN — Video Editing Agency Template Clone (vidge.framer.website)
 * Dark cinematic aesthetic (#0b0b0f), crimson-rose accents (#f43f5e / #ff1b48),
 * warm charcoal cards (#1c1616), live MP4 video reels, interactive work cards,
 * animated counters, services ticker, testimonials slider, toolkit, pricing & FAQ.
 * ============================================================================ */

const HERO_VIDEOS = [
  {
    id: "hero-1",
    src: "https://framerusercontent.com/assets/OUjUdEQnT0xcXWiysaCPhA6g4.mp4",
    label: "Brand Film Cut",
    duration: "0:42",
  },
  {
    id: "hero-2",
    src: "https://framerusercontent.com/assets/1r67PKmVRKECFmBXBHJ9eRIKN4Q.mp4",
    label: "Creator Reel",
    duration: "0:28",
  },
  {
    id: "hero-3",
    src: "https://framerusercontent.com/assets/7qT2ecVTi91UCgQTfhzjq0gPfQ.mp4",
    label: "Commercial Edit",
    duration: "0:35",
  },
];

const HERO_AVATARS = [
  "https://framerusercontent.com/images/xv0zpNE4IKwt1zk4bwofB08TjI.svg?width=44&height=44",
  "https://framerusercontent.com/images/R7PzrT7KHjEDygwHH0tNHPDLkY.svg?width=44&height=44",
  "https://framerusercontent.com/images/sfNiHA23dlI2B3ihB8jf2mPm2gI.svg?width=44&height=44",
];

const HERO_PARTNER_LOGOS = [
  {
    src: "https://framerusercontent.com/images/ZmDAzTDIm48dsq0WLT2eaXWqzI.svg?width=103&height=52",
    alt: "Partner Brand 1",
    width: 90,
    height: 36,
  },
  {
    src: "https://framerusercontent.com/images/waCbqnApRBx1IR6GVzn2D6F6zlE.svg?width=144&height=52",
    alt: "Partner Brand 2",
    width: 118,
    height: 36,
  },
];

const TRUSTED_BRAND_LOGOS = [
  {
    src: "https://framerusercontent.com/images/x1wa3C8AJB5N0S9AyFJgN5y0mNA.svg?width=78&height=30",
    alt: "Creator Brand 1",
    width: 78,
    height: 30,
  },
  {
    src: "https://framerusercontent.com/images/Wld0TXKacZeX3coKlHQmUrxKPRU.svg?width=132&height=30",
    alt: "Creator Brand 2",
    width: 132,
    height: 30,
  },
  {
    src: "https://framerusercontent.com/images/xd2a6ccvbJsEfMFASgmbLBjrNc.svg?width=53&height=40",
    alt: "Creator Brand 3",
    width: 53,
    height: 40,
  },
  {
    src: "https://framerusercontent.com/images/2C1rkcESwAfzldGkip01NE2Ow.svg?width=82&height=40",
    alt: "Creator Brand 4",
    width: 82,
    height: 40,
  },
  {
    src: "https://framerusercontent.com/images/2lvtW92IerENSiBHk9r2Y77p5V4.svg?width=60&height=40",
    alt: "Creator Brand 5",
    width: 60,
    height: 40,
  },
];

interface WorkProject {
  id: string;
  handle: string;
  title: string;
  views: string;
  video: string;
  tag: string;
  aspect: "tall" | "wide";
}

const WORK_PROJECTS: WorkProject[] = [
  {
    id: "manco",
    handle: "@manco",
    title: "Stories Worth Watching",
    views: "123K",
    video: "https://framerusercontent.com/assets/7qT2ecVTi91UCgQTfhzjq0gPfQ.mp4",
    tag: "Short-Form Reel",
    aspect: "tall",
  },
  {
    id: "jac_jon",
    handle: "@jac_jon",
    title: "Frame Forward",
    views: "10M",
    video: "https://framerusercontent.com/assets/GQfQvugDKpykhYfNNbyzWtsQc70.mp4",
    tag: "Viral Campaign",
    aspect: "tall",
  },
  {
    id: "zooz",
    handle: "@zooz",
    title: "Beyond The Frame",
    views: "100K",
    video: "https://framerusercontent.com/assets/PkjndhF8MZrAihlyORaKNw1TEw.mp4",
    tag: "Brand Documentary",
    aspect: "tall",
  },
  {
    id: "cor_pro",
    handle: "@cor_pro",
    title: "Motion In Mind",
    views: "12M",
    video: "https://framerusercontent.com/assets/OUjUdEQnT0xcXWiysaCPhA6g4.mp4",
    tag: "Motion & VFX",
    aspect: "wide",
  },
  {
    id: "ummo",
    handle: "@ummo",
    title: "2.1x engagement growth",
    views: "123K",
    video: "https://framerusercontent.com/assets/LQWCuSseULIOFBYQ8viZrEkVs7c.mp4",
    tag: "Growth Social Edit",
    aspect: "wide",
  },
];

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  icon: string;
  isPng?: boolean;
}

const SERVICES_LIST: ServiceItem[] = [
  {
    number: "Services 01",
    title: "Instagram Video",
    description: "Short-form videos, reels, TikToks, and social content designed.",
    icon: "https://framerusercontent.com/images/cXPkB6zIXtDMLhe1UBCepYqI3g.svg?width=60&height=60",
  },
  {
    number: "Services 02",
    title: "Youtube Video",
    description: "Long-form retention editing, storytelling, and dynamic pacing for creators.",
    icon: "https://framerusercontent.com/images/ZFiECrjic04THZZZQ9rmUlndZ9g.svg?width=60&height=60",
  },
  {
    number: "Services 03",
    title: "TikTok Videos",
    description: "High-retention hooks, kinetic captions, and trend-ready vertical cuts.",
    icon: "https://framerusercontent.com/images/wwIvhDDgLOm24PsbO7vGX8IoMLs.svg?width=60&height=60",
  },
  {
    number: "Services 04",
    title: "Short Videos",
    description: "Punchy product ads, social cutdowns, and scroll-stopping micro-stories.",
    icon: "https://framerusercontent.com/images/QrZFicHByAYGvtE2GWPayXJ2Saw.svg?width=48&height=60",
  },
  {
    number: "Services 05",
    title: "Sound design",
    description: "Make every scene feel complete with clean dialogue, music.",
    icon: "https://framerusercontent.com/images/05OiumHKv7laZApygPgV2crUhQE.svg?width=60&height=60",
  },
  {
    number: "Services 06",
    title: "Podcast video",
    description: "Multi-cam switching, audio mastering, and shareable highlight clips.",
    icon: "https://framerusercontent.com/images/2pLIaYqaHA2ccguY7EvkVCUyRM.svg?width=60&height=60",
  },
];

const FUN_FACTS = [
  { target: 500, suffix: "+", label: "videos brought to life" },
  { target: 10, suffix: "+", label: "countries reached" },
  { target: 98, suffix: "%", label: "clients come back" },
  { target: 50, suffix: "K+", label: "cuts made across" },
];

interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Kevin Turner",
    role: "CEO & Founder",
    quote:
      "The team completely transformed our raw footage into something far beyond what we expected. The storytelling, pacing, and attention to detail were excellent.",
    avatar: "https://framerusercontent.com/images/Wx4IEbm6kUHJMPz3fp1qH5CXZo.svg?width=60&height=60",
  },
  {
    id: 2,
    name: "Ruman Lask",
    role: "Co-Founder",
    quote:
      "The team transformed our raw footage into something beyond expectations. The storytelling, pacing, and attention to detail were excellent.",
    avatar: "https://framerusercontent.com/images/u1UZdWu5xQfDpXg9eePwN3pM2w.svg?width=44&height=44",
  },
  {
    id: 3,
    name: "Elison Smith",
    role: "Managing Director",
    quote:
      "The team transformed our footage into something beyond expectations. The storytelling, pacing, and attention to detail were excellent.",
    avatar: "https://framerusercontent.com/images/i57u87pMV0qDRDWtMsT8zXHcFo.svg?width=44&height=44",
  },
];

const TOOLKIT_LOGOS = [
  {
    name: "Premiere Pro",
    src: "https://framerusercontent.com/images/H38E1vmqLi9lNXEVY9xpORNnw9M.png?width=440&height=440",
  },
  {
    name: "After Effects",
    src: "https://framerusercontent.com/images/F7awGHVem9TIwGduuxd9UtCZsE.png?width=412&height=400",
  },
  {
    name: "DaVinci Resolve",
    src: "https://framerusercontent.com/images/79vkoE8YpXh37g8lCSmjmFvhIw.png?width=520&height=520",
  },
  {
    name: "Final Cut Pro",
    src: "https://framerusercontent.com/images/zvoP27nz5bhCmZXUvagVszcJcs.png?width=320&height=320",
  },
  {
    name: "Cinema 4D",
    src: "https://framerusercontent.com/images/8metjPkMiBfJxvF1omAwiXpPZU.png?width=408&height=400",
  },
  {
    name: "CapCut Pro",
    src: "https://framerusercontent.com/images/TbgzB58CKLcDXxjo8hy8X5ZsKkg.png?width=336&height=320",
  },
];

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter Plan",
    price: "$499",
    period: "/ month",
    description: "For simple content and one-off creative projects with ease.",
    popular: false,
    features: [
      "Up to 5 minutes of footage",
      "Professional cuts & transitions",
      "Basic color correction",
      "Clean audio balancing",
      "3–5 day delivery",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$999",
    period: "/ month",
    description: "For high-impact videos that need a complete creative treatment.",
    popular: true,
    features: [
      "Up to 30 minutes of footage",
      "Advanced storytelling & editing",
      "Custom motion graphics",
      "Cinematic color grading",
      "3 revisions",
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: "Do you edit short-form videos?",
    a: "Yes. We create engaging Reels, TikToks, Shorts, and other short-form content optimized for social media.",
  },
  {
    q: "Can you work with our existing footage?",
    a: "Absolutely. Simply upload your raw clips via Google Drive, Frame.io, or Dropbox and we handle ingest, narrative assembly, color, sound, and final masters.",
  },
  {
    q: "Do you provide motion graphics?",
    a: "Yes—custom animated titles, kinetic captions, lower thirds, logo stings, and UI callouts are included in our Premium and Custom retainers.",
  },
  {
    q: "How long does video editing take?",
    a: "Short-form edits are typically delivered within 24–48 hours, while full YouTube episodes and brand films take 3–5 business days.",
  },
  {
    q: "Can you handle ongoing video editing?",
    a: "Yes! Most of our clients partner with us on monthly retainers with a dedicated lead editor, Slack channel, and consistent weekly delivery cadence.",
  },
];

const ABOUT_STATEMENT =
  "Great video editing is more than cutting clips together. It’s about creating rhythm, emotion, and clarity that connect with your audience.";

/* --- Animated Counter Component --- */
function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="tabular-nums">
      {count}
      <span className="text-[#f43f5e]">{suffix}</span>
    </div>
  );
}

/* --- Animated 1-Second Stepping Creative Toolkit Carousel --- */
function CreativeToolkitCarousel() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const offsets = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const len = TOOLKIT_LOGOS.length;

  return (
    <div className="relative mt-14 sm:mt-16 w-full overflow-hidden py-8 sm:py-10 [--tk-stride:132px] sm:[--tk-stride:186px] lg:[--tk-stride:208px]">
      {/* Left & Right Edge Fade Masks */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-40 lg:w-56 bg-gradient-to-r from-[#0b0b0f] via-[#0b0b0f]/80 to-transparent z-30" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-40 lg:w-56 bg-gradient-to-l from-[#0b0b0f] via-[#0b0b0f]/80 to-transparent z-30" />

      {/* Sliding Track Stage */}
      <div className="relative h-[156px] sm:h-[216px] lg:h-[236px] w-full flex items-center justify-center">
        {offsets.map((offset) => {
          const virtualIndex = step + offset;
          const toolIndex = ((virtualIndex % len) + len) % len;
          const tool = TOOLKIT_LOGOS[toolIndex];
          const isCenter = offset === 0;
          const isFarEdge = Math.abs(offset) >= 4;

          return (
            <button
              key={virtualIndex}
              type="button"
              onClick={() => setStep((prev) => prev + offset)}
              aria-label={tool.name}
              style={{
                transform: `translateX(calc(${offset} * var(--tk-stride))) scale(${
                  isCenter ? 1.15 : 1
                })`,
                opacity: isFarEdge ? 0 : Math.abs(offset) === 3 ? 0.55 : 1,
                transition:
                  "transform 550ms cubic-bezier(0.22, 1, 0.36, 1), background-color 450ms ease, border-color 450ms ease, box-shadow 450ms ease, opacity 450ms ease",
              }}
              className={`absolute w-[116px] h-[116px] sm:w-[164px] sm:h-[164px] lg:w-[184px] lg:h-[184px] rounded-[24px] sm:rounded-[28px] border flex items-center justify-center cursor-pointer will-change-transform ${
                isCenter
                  ? "bg-white border-white z-20 shadow-[0_24px_65px_rgba(0,0,0,0.7),0_0_45px_rgba(255,255,255,0.14)]"
                  : "bg-[#1a1316]/90 border-white/[0.12] hover:border-white/25 z-10"
              }`}
            >
              <div
                className={`relative w-14 h-14 sm:w-20 sm:h-20 lg:w-[92px] lg:h-[92px] rounded-[18px] sm:rounded-[22px] overflow-hidden transition-transform duration-500 ${
                  isCenter ? "scale-110" : "scale-100"
                }`}
              >
                <Image
                  src={tool.src}
                  alt={tool.name}
                  fill
                  className="object-contain"
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* --- Reusable Vidgen Section Tag --- */
function SectionBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
      <span className="w-5 h-5 rounded-full bg-[#f43f5e]/20 text-[#f43f5e] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current">
          <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
        </svg>
      </span>
      <span className="text-xs font-medium tracking-wide text-white/90">
        {label}
      </span>
    </div>
  );
}

/* --- Vidgen Primary Crimson Pill CTA Button --- */
function VidgenButton({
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
      className={`group inline-flex items-center justify-center gap-3 rounded-full pl-6 pr-2 py-2 text-sm font-semibold transition-all duration-300 cursor-pointer active:scale-95 ${
        variant === "primary"
          ? "bg-gradient-to-r from-[#f43f5e] via-[#ff1b48] to-[#fa8b67] text-white shadow-[0_10px_30px_-8px_rgba(244,63,94,0.65)] hover:shadow-[0_14px_38px_-6px_rgba(244,63,94,0.85)]"
          : "bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15"
      } ${className}`}
    >
      <span>{label}</span>
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 ${
          variant === "primary"
            ? "bg-white text-[#0b0b0f]"
            : "bg-[#f43f5e] text-white"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-none stroke-current stroke-[2.2]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17L17 7M17 7H8M17 7V16"
          />
        </svg>
      </span>
    </button>
  );
}

/* --- Interactive Work Video Card --- */
function WorkVideoCard({
  project,
  onExpand,
}: {
  project: WorkProject;
  onExpand: (project: WorkProject) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      onClick={() => onExpand(project)}
      className={`group relative rounded-[28px] overflow-hidden bg-[#1c1616] border border-white/10 hover:border-[#f43f5e]/50 transition-all duration-500 cursor-pointer shadow-2xl ${
        project.aspect === "tall" ? "aspect-[4/5]" : "aspect-[16/10]"
      }`}
    >
      <video
        ref={videoRef}
        src={project.video}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/95 via-[#0b0b0f]/25 to-[#0b0b0f]/30 pointer-events-none" />

      {/* Top Row: View History Pill & Play/Pause Control */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
          <span className="w-2 h-2 rounded-full bg-[#f43f5e] animate-pulse" />
          <span>{project.views}</span>
          <span className="text-white/50 font-normal">views</span>
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="w-9 h-9 rounded-full bg-black/55 hover:bg-[#f43f5e] backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current ml-0.5">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          )}
        </button>
      </div>

      {/* Bottom Metadata */}
      <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-4">
        <div>
          <span className="inline-block text-[11px] font-medium text-[#fa8b67] tracking-wide mb-1">
            {project.handle} · {project.tag}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
            {project.title}
          </h3>
        </div>

        <span className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#f43f5e] border border-white/15 text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110">
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 fill-none stroke-current stroke-2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 17L17 7M17 7H8M17 7V16"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default function VideoEditorTemplateOneShowcase() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState<string>("Premium");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [lightboxVideo, setLightboxVideo] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  const openContact = (plan = "Premium") => {
    setSelectedPlanName(plan);
    setFormSubmitted(false);
    setIsContactOpen(true);
  };

  const scrollTo = (id: string) => {
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const nextTestimonial = () =>
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () =>
    setActiveTestimonial(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );

  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white font-sans selection:bg-[#f43f5e] selection:text-white relative overflow-x-hidden">
      {/* Top Marketplace Navigation */}
      <Navbar dark />

      {/* ================================================================= */}
      {/* VIDGEN IN-PAGE FLOATING HEADER */}
      {/* ================================================================= */}
      <div className="sticky top-4 z-40 max-w-6xl mx-auto px-4 sm:px-6 mt-4">
        <div className="rounded-full bg-[#161215]/85 backdrop-blur-xl border border-white/10 px-5 sm:px-7 py-3 flex items-center justify-between shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          {/* Vidgen Brand Logo */}
          <button
            type="button"
            onClick={() => scrollTo("vidgen-home")}
            className="flex items-center gap-2 cursor-pointer group"
            aria-label="Vidgen Home"
          >
            <Image
              src="https://framerusercontent.com/images/48Juzqd8iG8BYVeBOJTRvLQTOX4.svg?width=152&height=34"
              alt="Vidgen"
              width={118}
              height={26}
              unoptimized
              className="h-6 w-auto group-hover:opacity-90 transition-opacity"
            />
          </button>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75">
            {[
              { label: "Home", id: "vidgen-home" },
              { label: "About", id: "vidgen-about" },
              { label: "Services", id: "vidgen-services" },
              { label: "Work", id: "vidgen-work" },
              { label: "Pricing", id: "vidgen-pricing" },
              { label: "Contact", id: "vidgen-contact" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Menu / CTA */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openContact("Starter Plan")}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#f43f5e] border border-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
            >
              <span>Start a project</span>
              <span>↗</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white cursor-pointer"
            >
              {mobileNavOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileNavOpen && (
          <div className="md:hidden mt-2 rounded-3xl bg-[#1c1616]/95 backdrop-blur-xl border border-white/10 p-4 flex flex-col gap-2 shadow-2xl">
            {[
              { label: "Home", id: "vidgen-home" },
              { label: "About", id: "vidgen-about" },
              { label: "Services", id: "vidgen-services" },
              { label: "Work", id: "vidgen-work" },
              { label: "Pricing", id: "vidgen-pricing" },
              { label: "Contact", id: "vidgen-contact" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="text-left px-4 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* HERO SECTION */}
      {/* ================================================================= */}
      <section
        id="vidgen-home"
        className="relative pt-14 sm:pt-20 pb-20 sm:pb-28 overflow-hidden"
      >
        {/* Ambient Background Glow & Grid Texture */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.28)_0%,rgba(122,36,53,0.14)_45%,rgba(11,11,15,0)_75%)] blur-3xl" />
          <div className="absolute inset-0 opacity-25 mix-blend-screen">
            <Image
              src="https://framerusercontent.com/images/7X2SfwATstySu868Rc9iN9wd5l8.png?width=1600&height=1240"
              alt="Ambient studio background"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0b0f]/50 to-[#0b0b0f]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Hero Main Headline */}
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1c1616]/90 border border-[#f43f5e]/30 text-xs font-medium text-white/90 mb-7 shadow-[0_0_24px_rgba(244,63,94,0.25)]">
              <span className="text-[#f43f5e]">✦</span>
              <span>Video Editing Agency for Modern Brands &amp; Creators</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-bold tracking-[-0.035em] leading-[1.04] text-white">
              Professional video editing{" "}
              <span className="bg-gradient-to-r from-white via-[#fa8b67] to-[#f43f5e] bg-clip-text text-transparent">
                for brands
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
              From social media content to brand films, we transform your
              footage into polished, engaging videos designed to hold attention.
            </p>

            {/* Primary CTA Row */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <VidgenButton
                label="Start a project"
                onClick={() => openContact("Premium")}
              />
              <button
                type="button"
                onClick={() => scrollTo("vidgen-work")}
                className="px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-sm font-semibold text-white/90 transition-all cursor-pointer"
              >
                Watch Showreel
              </button>
            </div>

            {/* Social Proof Strip: Avatars + 100+ Creators + Partner Logos */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {HERO_AVATARS.map((src, idx) => (
                    <div
                      key={idx}
                      className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#0b0b0f] bg-[#1c1616]"
                    >
                      <Image
                        src={src}
                        alt={`Creator ${idx + 1}`}
                        width={36}
                        height={36}
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-white">
                    Trusted by{" "}
                    <span className="text-[#fa8b67]">100+</span> creators &amp;
                    brands
                  </div>
                  <div className="text-[11px] text-white/45">
                    4.9/5 average client rating
                  </div>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-px bg-white/10" />

              <div className="flex items-center gap-6 opacity-80">
                {HERO_PARTNER_LOGOS.map((logo, idx) => (
                  <Image
                    key={idx}
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    unoptimized
                    className="h-7 w-auto opacity-85 hover:opacity-100 transition-opacity"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Hero Bottom: 3-Column Live Video Showcase Strip */}
          <div className="mt-14 sm:mt-16 relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {HERO_VIDEOS.map((vid, idx) => (
                <div
                  key={vid.id}
                  onClick={() =>
                    setLightboxVideo({
                      src: vid.src,
                      title: vid.label,
                      subtitle: "Vidgen Featured Showreel",
                    })
                  }
                  className={`group relative rounded-[26px] overflow-hidden bg-[#1c1616] border border-white/10 hover:border-[#f43f5e]/60 transition-all duration-500 cursor-pointer shadow-2xl ${
                    idx === 1
                      ? "md:-translate-y-4 aspect-[16/11]"
                      : "aspect-[16/11]"
                  }`}
                >
                  <video
                    src={vid.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/85 via-transparent to-black/20" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/95">
                      {vid.label}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 border border-white/15 text-[10px] font-mono text-white/80">
                      {vid.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ABOUT US SECTION */}
      {/* ================================================================= */}
      <section id="vidgen-about" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl">
            <SectionBadge label="About us" />

            <h2 className="mt-6 text-2xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.2] text-white">
              {ABOUT_STATEMENT.split(" ").map((word, idx) => {
                const isHighlight =
                  word.toLowerCase().includes("rhythm") ||
                  word.toLowerCase().includes("emotion") ||
                  word.toLowerCase().includes("clarity");
                return (
                  <span
                    key={idx}
                    className={
                      isHighlight
                        ? "text-[#fa8b67]"
                        : idx > 14
                        ? "text-white/80"
                        : "text-white"
                    }
                  >
                    {word}{" "}
                  </span>
                );
              })}
            </h2>
          </div>

          {/* Cinematic Studio Showcase Image */}
          <div className="mt-12 relative rounded-[32px] overflow-hidden border border-white/10 bg-[#1c1616] aspect-[16/9] shadow-[0_24px_80px_rgba(0,0,0,0.65)] group">
            <Image
              src="https://framerusercontent.com/images/5fqfyNJxxZTmTWmKhZLOJxuEaN4.png?width=2400&height=1500"
              alt="Vidgen Post-Production Studio"
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#f43f5e] animate-pulse" />
                <span className="text-xs sm:text-sm font-medium text-white/90">
                  4K Color Grading · Sound Mastering · Kinetic Motion
                </span>
              </div>
              <button
                type="button"
                onClick={() => openContact("Premium")}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-[#f43f5e] backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Meet the studio ↗
              </button>
            </div>
          </div>

          {/* Trusted By Creators & Brands Marquee */}
          <div className="mt-16 pt-10 border-t border-white/10">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/45 mb-8">
              Trusted By Creators &amp; Brands
            </p>
            <div className="relative overflow-hidden py-2">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0b0b0f] to-transparent z-10" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0b0b0f] to-transparent z-10" />
              <div className="flex items-center gap-16 w-max animate-scroll-left">
                {[...TRUSTED_BRAND_LOGOS, ...TRUSTED_BRAND_LOGOS, ...TRUSTED_BRAND_LOGOS].map(
                  (logo, idx) => (
                    <div
                      key={idx}
                      className="shrink-0 opacity-65 hover:opacity-100 transition-opacity"
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={logo.width}
                        height={logo.height}
                        unoptimized
                        className="h-8 w-auto"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SELECTED WORK SECTION */}
      {/* ================================================================= */}
      <section id="vidgen-work" className="relative py-20 sm:py-28">
        {/* Ambient Crimson Glow */}
        <div className="pointer-events-none absolute top-1/3 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.16)_0%,rgba(11,11,15,0)_70%)] blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <SectionBadge label="Our selected work" />
              <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08] max-w-xl">
                Stories we&apos;ve brought to life together
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/55 max-w-sm">
              Click any reel to preview in fullscreen or pause inline. Every
              cut is engineered for retention.
            </p>
          </div>

          {/* Row 1: 3 Vertical/Portrait Reel Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORK_PROJECTS.slice(0, 3).map((project) => (
              <WorkVideoCard
                key={project.id}
                project={project}
                onExpand={(p) =>
                  setLightboxVideo({
                    src: p.video,
                    title: p.title,
                    subtitle: `${p.handle} · ${p.views} views`,
                  })
                }
              />
            ))}
          </div>

          {/* Row 2: 2 Widescreen Feature Cards */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {WORK_PROJECTS.slice(3, 5).map((project) => (
              <WorkVideoCard
                key={project.id}
                project={project}
                onExpand={(p) =>
                  setLightboxVideo({
                    src: p.video,
                    title: p.title,
                    subtitle: `${p.handle} · ${p.views} views`,
                  })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SERVICES SECTION */}
      {/* ================================================================= */}
      <section id="vidgen-services" className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <SectionBadge label="Our services" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
              Everything you need to create videos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.number}
                onClick={() => openContact(service.title)}
                className="group relative rounded-[28px] bg-[#1c1616] border border-white/10 hover:border-[#f43f5e]/50 p-7 flex flex-col justify-between min-h-[250px] overflow-hidden transition-all duration-300 cursor-pointer hover:-translate-y-1 shadow-xl"
              >
                {/* Hover Radial Crimson Glow */}
                <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#f43f5e]/0 group-hover:bg-[#f43f5e]/20 blur-2xl transition-all duration-500" />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#fa8b67]/90">
                    {service.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center p-2.5 group-hover:scale-110 group-hover:bg-[#f43f5e]/20 transition-all duration-300">
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={32}
                      height={32}
                      unoptimized
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                </div>

                <div className="relative z-10 mt-8">
                  <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-[#fa8b67] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/60 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FUN FACT / STATS SECTION */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-80 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.14)_0%,rgba(11,11,15,0)_70%)] blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge label="Fun fact" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              These Results Were Built Over Time
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {FUN_FACTS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[28px] bg-[#1c1616]/90 border border-white/10 p-6 sm:p-8 text-center hover:border-[#f43f5e]/40 transition-colors"
              >
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="mt-3 text-xs sm:text-sm text-white/60 font-medium capitalize">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* TESTIMONIALS SECTION */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge label="Testimonials" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              Trusted by brands creators &amp; teams
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Rating Summary Card */}
            <div className="lg:col-span-4 rounded-[28px] bg-[#1c1616] border border-white/10 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-5xl sm:text-6xl font-bold tracking-tight text-white">
                  4.9<span className="text-[#f43f5e] text-3xl">/5</span>
                </div>
                <p className="mt-2 text-sm text-white/60">
                  Average rating from our clients
                </p>

                <div className="mt-5 flex items-center gap-1 text-[#fa8b67] text-lg">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <div className="flex -space-x-2 mb-3">
                  {HERO_AVATARS.map((src, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#1c1616]"
                    >
                      <Image
                        src={src}
                        alt={`Client ${i + 1}`}
                        width={36}
                        height={36}
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-9 h-9 rounded-full bg-[#f43f5e] ring-2 ring-[#1c1616] flex items-center justify-center text-[11px] font-bold text-white">
                    30+
                  </div>
                </div>
                <span className="text-xs font-semibold text-white/85">
                  Trusted by 30+ Clients
                </span>
              </div>
            </div>

            {/* Right Interactive Testimonial Carousel Card */}
            <div className="lg:col-span-8 rounded-[28px] bg-gradient-to-br from-[#231d1d] via-[#1c1616] to-[#141013] border border-white/10 p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#f43f5e]/15 blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-white/15 bg-white/5">
                      <Image
                        src={currentTestimonial.avatar}
                        alt={currentTestimonial.name}
                        width={48}
                        height={48}
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-base font-bold text-white">
                        {currentTestimonial.name}
                      </div>
                      <div className="text-xs text-white/55">
                        {currentTestimonial.role}
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-mono text-white/50">
                    {activeTestimonial + 1} / {TESTIMONIALS.length}
                  </span>
                </div>

                <blockquote className="mt-8 text-xl sm:text-2xl font-medium text-white/95 leading-relaxed">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </blockquote>
              </div>

              <div className="relative z-10 mt-10 flex items-center justify-between pt-6 border-t border-white/10">
                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeTestimonial
                          ? "w-8 bg-[#f43f5e]"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                    className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-[#f43f5e] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-[#f43f5e] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 2 Growth Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#1c1616] border border-white/10 p-6 sm:p-7 flex items-center justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#f43f5e]/15 text-[#fa8b67] text-[11px] font-semibold mb-2">
                  1x Growing
                </span>
                <div className="text-sm text-white/60">Client satisfaction</div>
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-white tabular-nums">
                65<span className="text-[#f43f5e]">%</span>
              </div>
            </div>

            <div className="rounded-[24px] bg-[#1c1616] border border-white/10 p-6 sm:p-7 flex items-center justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#f43f5e]/15 text-[#fa8b67] text-[11px] font-semibold mb-2">
                  7x Growing
                </span>
                <div className="text-sm text-white/60">Videos delivered</div>
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-white tabular-nums">
                250<span className="text-[#f43f5e]">+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CREATIVE TOOLKIT SECTION */}
      {/* ================================================================= */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        {/* Deep Burgundy Radial Ambient Glow matching reference */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,36,53,0.42)_0%,rgba(28,15,19,0.5)_45%,rgba(11,11,15,1)_82%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          {/* Eyebrow: Crimson Video Icon + Uppercase Label */}
          <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-white">
            <span className="text-[#f43f5e] inline-flex items-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
              </svg>
            </span>
            <span>OUR CREATIVE TOOLKIT</span>
          </div>

          {/* Bold All-Caps 2-Line Headline */}
          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[56px] font-extrabold uppercase tracking-[-0.02em] leading-[1.06] text-white max-w-3xl mx-auto">
            POWERED BY INDUSTRY-
            <br />
            LEADING TOOLS
          </h2>

          {/* 1-Second Stepping Spotlight Icon Carousel */}
          <CreativeToolkitCarousel />
        </div>
      </section>

      {/* ================================================================= */}
      {/* PRICING PLAN SECTION */}
      {/* ================================================================= */}
      <section id="vidgen-pricing" className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.16)_0%,rgba(11,11,15,0)_70%)] blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge label="Pricing plan" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              Choose the plan that fits your content
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-[32px] p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-b from-[#2b181d] via-[#1c1616] to-[#141013] border border-[#f43f5e]/55 shadow-[0_20px_60px_-15px_rgba(244,63,94,0.3)]"
                    : "bg-[#1c1616] border border-white/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-white/90">
                      {plan.name}
                    </span>
                    {plan.popular && (
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#f43f5e] to-[#fa8b67] text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-5xl sm:text-6xl font-bold tracking-tight text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-white/50">{plan.period}</span>
                  </div>

                  <p className="mt-3 text-sm text-white/65 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="mt-7">
                    <VidgenButton
                      label="Get started"
                      variant={plan.popular ? "primary" : "secondary"}
                      onClick={() => openContact(plan.name)}
                      className="w-full justify-between"
                    />
                  </div>

                  <div className="mt-8 pt-7 border-t border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">
                      Features included:
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-3 text-sm text-white/85"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#f43f5e]/20 text-[#f43f5e] flex items-center justify-center text-xs shrink-0">
                            ✓
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Custom Plan Full-Width Banner */}
          <div className="mt-6 sm:mt-8 rounded-[32px] bg-[#1c1616] border border-white/10 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-[#fa8b67] mb-3">
                Custom Plan
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Need something more flexible?
              </h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                Have a larger project, ongoing content needs, or a unique
                editing style in mind?
              </p>
            </div>
            <div className="shrink-0">
              <VidgenButton
                label="Book a call"
                onClick={() => openContact("Custom Plan")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FAQ SECTION */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <SectionBadge label="Faq’s" />
              <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
                Questions we get asked most
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/60 leading-relaxed">
                Trusted by brands, creators &amp; teams worldwide. Still have a
                specific question about your workflow?
              </p>
              <div className="mt-8">
                <VidgenButton
                  label="Get in touch"
                  variant="secondary"
                  onClick={() => openContact("General Inquiry")}
                />
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7 space-y-3.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "bg-[#1c1616] border-[#f43f5e]/45"
                        : "bg-[#1c1616]/60 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-semibold text-white">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-[#f43f5e] text-white rotate-45"
                            : "bg-white/10 text-white/70"
                        }`}
                      >
                        +
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm sm:text-base text-white/65 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* BOTTOM CTA SECTION: READY TO MAKE AN IMPACT? */}
      {/* ================================================================= */}
      <section id="vidgen-contact" className="relative py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-[36px] bg-gradient-to-br from-[#2d141b] via-[#1c1616] to-[#0b0b0f] border border-[#f43f5e]/35 p-10 sm:p-16 text-center overflow-hidden shadow-[0_24px_80px_rgba(244,63,94,0.18)]">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.35)_0%,rgba(11,11,15,0)_70%)] blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <SectionBadge label="Get in touch" />
              <h2 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.06]">
                Ready to make an impact?
              </h2>
              <p className="mt-5 text-sm sm:text-base text-white/70 leading-relaxed">
                Have raw footage or a creative idea? Our team turns your content
                into polished, engaging videos designed to capture attention.
              </p>
              <div className="mt-9">
                <VidgenButton
                  label="Start a project"
                  onClick={() => openContact("Premium")}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FOOTER WITH LARGE DISPLAY WATERMARK */}
      {/* ================================================================= */}
      <footer className="relative pt-14 pb-10 border-t border-white/10 overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.22)_0%,rgba(11,11,15,0)_70%)] blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
            <div>
              <span className="text-xs uppercase tracking-widest text-white/45 block">
                Contact
              </span>
              <a
                href="mailto:info@vidgen.com"
                className="mt-1.5 inline-block text-2xl sm:text-3xl font-bold text-white hover:text-[#fa8b67] transition-colors"
              >
                info@vidgen.com
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {["Facebook", "YouTube", "Instagram"].map((social) => (
                <button
                  key={social}
                  type="button"
                  onClick={() => openContact(`${social} Inquiry`)}
                  className="group px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-[#f43f5e] border border-white/10 text-sm font-medium text-white/85 hover:text-white transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{social}</span>
                  <span className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    ↗
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <div className="flex items-center gap-6">
              {[
                { label: "Home", id: "vidgen-home" },
                { label: "About", id: "vidgen-about" },
                { label: "Services", id: "vidgen-services" },
                { label: "Work", id: "vidgen-work" },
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
            <div>© 2026 vidgen All Right Reserved</div>
          </div>

          {/* Massive Full-Width Display Wordmark */}
          <div className="pt-4 select-none text-center overflow-hidden">
            <div className="text-[20vw] sm:text-[150px] lg:text-[210px] font-black tracking-[-0.05em] leading-[0.82] bg-gradient-to-b from-white/20 via-white/10 to-transparent bg-clip-text text-transparent">
              Vidgen
            </div>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* FULLSCREEN VIDEO LIGHTBOX MODAL */}
      {/* ================================================================= */}
      {lightboxVideo && (
        <div
          onClick={() => setLightboxVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-[#1c1616] border border-white/15 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
              <div>
                <h3 className="text-base font-bold text-white">
                  {lightboxVideo.title}
                </h3>
                <p className="text-xs text-white/55">{lightboxVideo.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxVideo(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f43f5e] text-white flex items-center justify-center text-lg font-bold transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="relative bg-black aspect-video">
              <video
                src={lightboxVideo.src}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* START A PROJECT MODAL */}
      {/* ================================================================= */}
      {isContactOpen && (
        <div
          onClick={() => setIsContactOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#1c1616] border border-white/15 p-7 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setIsContactOpen(false)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-[#f43f5e] text-white flex items-center justify-center text-lg font-bold transition-colors cursor-pointer"
            >
              ×
            </button>

            {!formSubmitted ? (
              <div>
                <SectionBadge label="Start a project" />
                <h3 className="mt-4 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Let&apos;s edit your next hit video
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/60">
                  Share a link to your channel or raw footage. We reply within
                  12 hours with a tailored edit plan.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-medium text-white/75 mb-1.5">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0b0b0f] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-hidden focus:border-[#f43f5e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/75 mb-1.5">
                      Work Email
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="alex@brand.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0b0b0f] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-hidden focus:border-[#f43f5e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/75 mb-1.5">
                      Selected Package / Service
                    </label>
                    <select
                      value={selectedPlanName}
                      onChange={(e) => setSelectedPlanName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0b0b0f] border border-white/15 text-sm text-white focus:outline-hidden focus:border-[#f43f5e] cursor-pointer"
                    >
                      <option value="Starter Plan">Starter Plan ($499/mo)</option>
                      <option value="Premium">Premium ($999/mo)</option>
                      <option value="Custom Plan">Custom Plan</option>
                      <option value="Instagram Video">Instagram / Reels</option>
                      <option value="Youtube Video">YouTube Long-Form</option>
                      <option value="TikTok Videos">TikTok Content</option>
                      <option value="Sound design">Sound Design</option>
                      <option value="Podcast video">Podcast Video</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/75 mb-1.5">
                      Project Brief
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your footage, style references, and timeline..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0b0b0f] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-hidden focus:border-[#f43f5e]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#f43f5e] via-[#ff1b48] to-[#fa8b67] text-white font-semibold text-sm shadow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    Send Project Request ↗
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-[#f43f5e]/20 text-[#f43f5e] flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                  ✓
                </div>
                <h4 className="text-2xl font-bold text-white">
                  Request Received!
                </h4>
                <p className="mt-2 text-sm text-white/65">
                  Our Vidgen producers have your brief for{" "}
                  <span className="text-[#fa8b67] font-semibold">
                    {selectedPlanName}
                  </span>{" "}
                  and will get back to you within 12 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-white text-[#0b0b0f] text-xs font-bold hover:bg-white/90 cursor-pointer"
                >
                  Back to Vidgen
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

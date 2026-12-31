"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-ed-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ed-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-ed-mono",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET DATA                                 */
/* -------------------------------------------------------------------------- */

const HERO_BG_PORTRAIT =
  "https://framerusercontent.com/images/jBUWkbET3esjLvhbg0SQ14GcpD4.png?width=3840&height=2200";

const HERO_REEL_CARDS = [
  {
    src: "https://framerusercontent.com/images/2oxJ5jsou0wnH4aN5tZlMBIo.webp?width=1080&height=1375",
    label: "Editorial Reel",
    duration: "0:42",
  },
  {
    src: "https://framerusercontent.com/images/IFAKdd0qLwMfC3k8i1uwiFYP2U.webp?width=1080&height=1349",
    label: "Beauty & Style",
    duration: "0:28",
  },
  {
    src: "https://framerusercontent.com/images/9DBQ10AAkfvIvUocglJnvDI1wM.webp?width=1365&height=1706",
    label: "Fashion Cut",
    duration: "0:55",
  },
  {
    src: "https://framerusercontent.com/images/bntn3BtzEW2RyKvZTQSnniVSB4.webp?width=724&height=846",
    label: "Sneaker Commercial",
    duration: "0:19",
  },
  {
    src: "https://framerusercontent.com/images/lN5ZwnbGETm9ARN9TYnbc9GdB9w.webp?width=1080&height=1350",
    label: "Cutting Edge VFX",
    duration: "1:04",
  },
  {
    src: "https://framerusercontent.com/images/9WFgLtPFMOtCwREmUx6CzRSH2I.webp?width=963&height=1200",
    label: "Product Spotlight",
    duration: "0:36",
  },
];

const PARTNER_LOGOS = [
  "https://framerusercontent.com/images/5LHtNSCLmOkq7pVHkZuk35gHryg.png",
  "https://framerusercontent.com/images/djv1WhaNwHLQDVBohTnCnDp7pk.png?width=189&height=31",
  "https://framerusercontent.com/images/xI3r5PnOehAuouFsJ8qWU35DSYU.png?width=170&height=38",
  "https://framerusercontent.com/images/4SsWDNZDQdc8k6kE0A7MyFJeiTM.png?width=173&height=31",
  "https://framerusercontent.com/images/dsSYfGMMK1qyc0sSG4REYNnZpQo.png?width=119&height=35",
];

const MATEO_PORTRAIT =
  "https://framerusercontent.com/images/KwF5VlSuyrQrxdRjiCbTzpW1Cw.png?width=3840&height=2200";
const SHOWREEL_POSTER =
  "https://i.ytimg.com/vi_webp/iM8YV9xEFHc/maxresdefault.webp";
const SHOWREEL_EMBED =
  "https://www.youtube.com/embed/iM8YV9xEFHc?rel=0&modestbranding=1&playsinline=1&autoplay=1";

type WorkFilter =
  | "All"
  | "Shorts & Reels"
  | "VFX"
  | "Corporate Video"
  | "Commercial";

const FEATURED_WORKS: {
  id: string;
  title: string;
  tags: string[];
  category: Exclude<WorkFilter, "All">;
  image: string;
  description: string;
}[] = [
  {
    id: "w1",
    title: "Before & After Transitions",
    tags: ["Editing", "Color Grading"],
    category: "Shorts & Reels",
    image:
      "https://framerusercontent.com/images/P9lGIkjspJHEKw1KhWGM4uphyg.jpg?width=2000&height=1519",
    description:
      "Seamless speed-ramps, match cuts, and light-painting transitions crafted for maximum watch-through retention.",
  },
  {
    id: "w2",
    title: "Color Grading Showcase",
    tags: ["Shooting", "Coloring"],
    category: "Commercial",
    image:
      "https://framerusercontent.com/images/g2G8cAFW1u0q8u8Z0NrNN7lJIw.jpg?width=2000&height=1121",
    description:
      "Film-emulation LUT pipelines, skin-tone balancing, and moody tonal separation built in DaVinci Resolve.",
  },
  {
    id: "w3",
    title: "Text & Title Animation",
    tags: ["3D", "Motion Graphics"],
    category: "VFX",
    image:
      "https://framerusercontent.com/images/gioTqDvRGdP1OQW7Y4SWLM7P2qo.jpg?width=1367&height=2000",
    description:
      "3D camera-tracked kinetic typography, masked subject depth layers, and bespoke title cards.",
  },
  {
    id: "w4",
    title: "Cinematic Trailer",
    tags: ["Editing", "Caption"],
    category: "Corporate Video",
    image:
      "https://framerusercontent.com/images/DZuUSyEjvxZlyxdsBVeAkF4Ejc.jpg?width=2000&height=1333",
    description:
      "High-impact sound design, dramatic pacing arcs, and razor-sharp visual storytelling for brand launches.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    body: "I start by learning your message, audience, and goals ensuring every edit reflects your vision.",
    image:
      "https://framerusercontent.com/images/mC5wS24sE4hE5vQZD99ZIKOk.jpg?width=2240&height=1600",
  },
  {
    step: "02",
    title: "Edit",
    body: "Each frame is crafted with precision clean cuts, smooth transitions, and balanced color for a natural flow.",
    image:
      "https://framerusercontent.com/images/6zYvdxGXsekoyPaUYxWnANAGeI.jpg?width=2240&height=1600",
  },
  {
    step: "03",
    title: "Deliver",
    body: "Your final video is polished, optimized for its platform, and ready to make an impact.",
    image:
      "https://framerusercontent.com/images/I6yGgLMX5YZa2mZGQJj0ENfJvso.jpg?width=2240&height=1600",
  },
];

const STATS = [
  { value: 450, suffix: "+", label: "Projects Done" },
  { value: 6, suffix: "+", label: "Years of Experience" },
  { value: 18, suffix: "+", label: "Recognitions" },
  { value: 98, suffix: "%", label: "Happy Clients" },
];

const PRO_SERVICES = [
  {
    title: "Short-form edits",
    desc: "Fast, engaging edits crafted for Reels, Shorts, and TikTok to keep viewers hooked.",
    visual:
      "https://framerusercontent.com/images/fN07zYyROkQjhH38nKHgt68Qfk.png?width=1643&height=791",
    badge: "Reels · TikTok · Shorts",
  },
  {
    title: "Video Shoot",
    desc: "High-quality filming with clean visuals, proper lighting, and sharp storytelling.",
    visual:
      "https://framerusercontent.com/images/GGHh2PmSZiYamaT5gPIvRln3JU.png?width=960&height=960",
    badge: "4K Cinema Production",
  },
  {
    title: "Thumbnail",
    desc: "Eye-catching thumbnails designed to boost clicks and grab attention instantly.",
    visual:
      "https://framerusercontent.com/images/zrkC6qYjvIOxGLTqUt41lryMatE.png?width=800&height=800",
    badge: "High-CTR Packaging",
  },
  {
    title: "Color Grading",
    desc: "Cinematic color enhancement that makes your footage look polished and professional.",
    visual:
      "https://framerusercontent.com/images/g2G8cAFW1u0q8u8Z0NrNN7lJIw.jpg?width=2000&height=1121",
    badge: "DaVinci Resolve",
  },
];

const TESTIMONIALS = [
  {
    name: "Alia Baghdadi",
    category: "Short Film - Reem",
    quote:
      "Mateo brought an incredible cinematic rhythm to our short film. Every transition felt intentional, and the pacing kept our entire festival audience locked in.",
    avatar:
      "https://framerusercontent.com/images/U98IZQMYe1JUJAkWxItBwhgrQ58.png?width=904&height=1200",
  },
  {
    name: "Emma R",
    category: "Shoes Ad's",
    quote:
      "Our product launch campaign completely took off after Mateo's edit. The sound design, color grade, and snappy cuts elevated our entire brand presence.",
    avatar:
      "https://framerusercontent.com/images/zhrzN9wQ3fFm1yVm0OTCCgFtwo.png?width=578&height=572",
  },
  {
    name: "Ramish Aziz",
    category: "Pet Shop",
    quote:
      "The attention to detail is unmatched. Clean motion graphics, crisp audio mixing, and delivered ahead of schedule — our engagement doubled overnight.",
    avatar:
      "https://framerusercontent.com/images/pEuH6A7oLEFb7FXtrQeRR85y8.png?width=1200&height=686",
  },
  {
    name: "Hassan Mohammed",
    category: "Shorts & Reels",
    quote:
      "I was hesitant at first, but Mateo exceeded every expectation. Well-structured workflow, viral-ready pacing, and absolutely worth every dollar.",
    avatar:
      "https://framerusercontent.com/images/IbqdtWhJiLPjYLkg59yvM4SNnxk.png?width=673&height=1200",
  },
  {
    name: "Amit K",
    category: "Shorts & Reels",
    quote:
      "Saved me dozens of hours every month! The edits are sleek, dynamic, and super consistent across YouTube Shorts and Instagram Reels.",
    avatar:
      "https://framerusercontent.com/images/nEWXmxh8hFV2NZEN0mqNBCB5AnE.png?scale-down-to=512",
  },
  {
    name: "Priya S",
    category: "Shorts & Reels",
    quote:
      "As a startup founder, I needed high-impact video storytelling without hiring a full agency. Mateo was a total game-changer for our launch.",
    avatar:
      "https://framerusercontent.com/images/3JORwEwJNbhT8VTIxc3TaFF1clE.png?width=628&height=551",
  },
];

const SINGLE_PLAN_FEATURES = [
  "One fully-edited video (short or long-form)",
  "Fast 3-5 day turnaround",
  "Captions/subtitles included",
  "Color grading & sound mixing",
  "2 round of revisions",
  "Thumbnail poster included",
];

const REGULAR_PLAN_FEATURES = [
  "Up to 15 edited videos per month",
  "Unlimited revisions",
  "Regular updates",
  "Priority 1-3 day delivery",
  "Strategy support for content",
  "Thumbnail poster included",
];

const DESK_SETUP_IMG =
  "https://framerusercontent.com/images/kD4OkBrTYkNxDjHASWAXeR0qnTM.jpg?width=1368&height=2000";

const FAQS = [
  {
    q: "What kind of videos do you edit?",
    a: "I specialize in editing YouTube videos, social media reels, promotional content, interviews, vlogs, and short films. If you have a specific style or requirement, feel free to ask!",
  },
  {
    q: "What software do you use for editing?",
    a: "I work primarily in Adobe Premiere Pro, After Effects for motion graphics and VFX, and DaVinci Resolve Studio for cinematic color grading.",
  },
  {
    q: "How long will it take to complete a video?",
    a: "Single edits are delivered within 3–5 business days, while Regular monthly subscribers receive priority 1–3 day turnaround.",
  },
  {
    q: "How do you deliver the final video?",
    a: "All final exports are delivered in full 4K / 1080p MP4 via Google Drive or Frame.io, formatted specifically for YouTube, Instagram Reels, or TikTok.",
  },
  {
    q: "Can I request revisions?",
    a: "Yes! Single edit packages include 2 structured rounds of revisions, and Regular monthly plans include unlimited revisions until you love every frame.",
  },
];

/* -------------------------------------------------------------------------- */
/*                            ANIMATION PRIMITIVES                            */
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

function AnimatedStat({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);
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
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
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
      {val}
      {suffix}
    </span>
  );
}

function SectionKicker({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1b1b1b] border border-white/[0.1] text-[11px] uppercase tracking-[0.16em] text-[#fc826c]"
      style={{ fontFamily: "var(--font-ed-mono), monospace" }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#ff3f1e]" />
      <span>{label}</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN SHOWCASE PAGE                             */
/* -------------------------------------------------------------------------- */

export default function VideoEditorTemplateElevenShowcase() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("All");
  const [playShowreel, setPlayShowreel] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedWork, setSelectedWork] = useState<
    (typeof FEATURED_WORKS)[number] | null
  >(null);

  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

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

  const filteredWorks =
    activeFilter === "All"
      ? FEATURED_WORKS
      : FEATURED_WORKS.filter((w) => w.category === activeFilter);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactForm({ name: "", email: "", message: "" });
    }, 2400);
  };

  return (
    <div
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-[#101010] text-white antialiased selection:bg-[#ff3f1e] selection:text-white overflow-x-clip`}
      style={{
        fontFamily: "var(--font-ed-body), var(--font-ed-display), sans-serif",
      }}
    >
      {/* Marketplace Dark Navbar */}
      <Navbar dark />

      {/* Fiery Orange Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#ff3f1e] via-[#fc826c] to-[#ff3f1e] origin-left z-50 pointer-events-none transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <style jsx global>{`
        @keyframes ed-marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes ed-vertical-marquee {
          0% {
            transform: translateY(0%);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        @keyframes ed-word-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .ed-vertical-marquee {
          animation: ed-vertical-marquee 26s linear infinite;
        }
        .ed-vertical-marquee:hover {
          animation-play-state: paused;
        }
        .ed-logos-marquee {
          animation: ed-marquee 24s linear infinite;
        }
        .ed-word-up {
          animation: ed-word-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                HERO SECTION (EXACT SCREENSHOT LAYOUT)              */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-top"
        className="relative min-h-[calc(100vh-64px)] w-full overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#4e1206] via-[#8f240e] to-[#c63d19]"
      >
        {/* Full-Bleed Mateo Diaz Orange-Lit Portrait Backdrop */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src={HERO_BG_PORTRAIT}
            alt="Mateo Diaz Portrait"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle left legibility vignette + warm orange depth */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(64,14,5,0.72) 0%, rgba(110,24,8,0.18) 38%, rgba(0,0,0,0.06) 65%, rgba(75,16,6,0.35) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-40"
            style={{
              background:
                "linear-gradient(to top, rgba(66,14,5,0.82) 0%, rgba(66,14,5,0.28) 55%, transparent 100%)",
            }}
          />
        </div>

        {/* Floating Top-Right "editors" Pill + Circular Menu Button */}
        <div className="absolute top-6 right-5 sm:right-10 lg:right-24 z-40">
          <div className="relative">
            <div className="inline-flex items-center gap-5 rounded-full bg-black/45 backdrop-blur-xl border border-white/[0.12] pl-5 pr-2 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.38)]">
              <a
                href="#ed-top"
                className="text-lg font-bold tracking-tight text-white lowercase"
                style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
              >
                editors
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#ffebe6] text-[#111111] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
              >
                {menuOpen ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    className="w-4 h-4"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    className="w-4 h-4"
                  >
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </svg>
                )}
              </button>
            </div>

            {menuOpen && (
              <div className="absolute right-0 mt-2.5 w-52 rounded-2xl bg-[#141414]/95 backdrop-blur-xl border border-white/[0.12] p-2 shadow-2xl">
                {[
                  { label: "About Me", href: "#ed-about" },
                  { label: "Projects", href: "#ed-projects" },
                  { label: "Process", href: "#ed-process" },
                  { label: "Services", href: "#ed-services" },
                  { label: "Pricing", href: "#ed-pricing" },
                  { label: "FAQ", href: "#ed-faq" },
                  { label: "Contact", href: "#ed-contact" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-3.5 py-2 rounded-xl text-sm font-medium text-neutral-200 hover:bg-[#ff3f1e] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right-Side Continuous Vertical Scrolling Carousel */}
        <div
          className="hidden lg:block absolute top-0 bottom-0 right-6 xl:right-12 w-[310px] xl:w-[350px] z-20 overflow-hidden py-4"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 86%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 86%, transparent 100%)",
          }}
        >
          <div className="flex flex-col gap-4 ed-vertical-marquee">
            {[...HERO_REEL_CARDS, ...HERO_REEL_CARDS].map((card, i) => (
              <a
                key={`${card.label}-${i}`}
                href="#ed-projects"
                className="group relative w-full aspect-[4/4.3] rounded-[6px] overflow-hidden bg-[#1a1210] shadow-[0_18px_40px_rgba(0,0,0,0.45)] shrink-0 block"
              >
                <img
                  src={card.src}
                  alt={card.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3.5">
                  <span className="text-xs font-semibold text-white">
                    {card.label}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full bg-black/70 text-[10px] text-[#fc826c]"
                    style={{ fontFamily: "var(--font-ed-mono), monospace" }}
                  >
                    {card.duration}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Left Hero Typography + Dual Pill CTAs */}
        <div className="relative z-20 flex-1 flex items-center">
          <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 pt-24 pb-10">
            <div className="max-w-[560px]">
              <p
                className="text-xl sm:text-2xl lg:text-[32px] font-normal tracking-[0.04em] uppercase text-[#f18f75] mb-3 ed-word-up"
                style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
              >
                MATEO DIAZ
              </p>

              <h1
                className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.025em] leading-[1.12] text-white"
                style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
              >
                <span className="block ed-word-up" style={{ animationDelay: "60ms" }}>
                  Transform Your
                </span>
                <span className="block ed-word-up" style={{ animationDelay: "140ms" }}>
                  Raw Clips Into
                </span>
                <span className="block ed-word-up" style={{ animationDelay: "220ms" }}>
                  Cinematic Video.
                </span>
              </h1>

              {/* Dual Pill Buttons matching screenshot */}
              <div
                className="mt-9 flex flex-wrap items-center gap-4 ed-word-up"
                style={{ animationDelay: "300ms" }}
              >
                <a
                  href="#ed-pricing"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#e65734] hover:bg-[#ff6640] text-[#111111] text-sm sm:text-[15px] font-semibold transition-all shadow-[0_12px_30px_rgba(0,0,0,0.28)] hover:scale-[1.02]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Buy Template</span>
                </a>

                <a
                  href="#ed-projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#111111] text-sm sm:text-[15px] font-semibold transition-all shadow-[0_12px_30px_rgba(0,0,0,0.25)] hover:scale-[1.02]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
                    <line x1="9.69" y1="8" x2="21.17" y2="8" />
                    <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
                    <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
                    <line x1="14.31" y1="16" x2="2.83" y2="16" />
                    <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
                  </svg>
                  <span>View Projects</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom International Partners Strip (Pinned inside Hero) */}
        <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 pb-7 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 lg:max-w-[66%]">
            <p className="text-xs sm:text-[13px] font-medium text-white/90 leading-snug shrink-0 sm:max-w-[145px]">
              Work with these international partners:
            </p>
            <div
              className="flex-1 overflow-hidden py-1"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
            >
              <div className="flex items-center gap-10 sm:gap-12 w-max ed-logos-marquee">
                {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map(
                  (logo, idx) => (
                    <img
                      key={`${logo}-${idx}`}
                      src={logo}
                      alt={`Partner ${idx + 1}`}
                      className="h-6 sm:h-7 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                      ABOUT ME + SHOWREEL                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-about"
        className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07]"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <SectionKicker label="Hey, Just An Intro" />
                <h2
                  className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
                  style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
                >
                  About me
                </h2>
                <p className="text-lg sm:text-2xl text-neutral-200 leading-relaxed font-medium">
                  I&apos;m a passionate video editor helping creators, brands,
                  and businesses bring their stories to life through impactful
                  visuals. With a keen eye for timing, transitions, and
                  storytelling, I turn raw footage into polished content that
                  connects with audiences.
                </p>
                <div className="pt-2">
                  <a
                    href="#ed-contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ff3f1e] hover:bg-[#ff5638] text-white text-sm font-semibold transition-all shadow-[0_10px_28px_rgba(255,63,30,0.35)]"
                  >
                    <span>Get in touch</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] rounded-[28px] overflow-hidden bg-[#181818] border border-white/[0.1] shadow-2xl">
                  <img
                    src={MATEO_PORTRAIT}
                    alt="Mateo Diaz"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                    Mateo Diaz · Creative Video Editor
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive YouTube Showreel Frame */}
          <Reveal delay={100}>
            <div className="relative aspect-video rounded-[30px] overflow-hidden bg-[#0b0b0b] border border-white/[0.1] shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
              {playShowreel ? (
                <iframe
                  src={SHOWREEL_EMBED}
                  title="Mateo Diaz Showreel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayShowreel(true)}
                  className="group relative w-full h-full cursor-pointer text-left"
                >
                  <img
                    src={SHOWREEL_POSTER}
                    alt="Play Mateo Diaz Showreel"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-4">
                    <span className="w-20 h-20 rounded-full bg-[#ff3f1e] group-hover:scale-110 transition-transform flex items-center justify-center shadow-[0_0_50px_rgba(255,63,30,0.65)]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-8 h-8 text-white ml-1"
                      >
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    </span>
                    <span
                      className="px-4 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-xs font-semibold uppercase tracking-widest text-white"
                      style={{ fontFamily: "var(--font-ed-mono), monospace" }}
                    >
                      Play Official Showreel
                    </span>
                  </div>
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                      MY FEATURED WORKS                             */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-projects"
        className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <SectionKicker label="Projects" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
            >
              My featured works
            </h2>
            <p className="mt-3.5 text-base text-[#9f9f9f]">
              Showcasing high-quality edits that bring ideas to life through
              visuals and seamless storytelling.
            </p>
          </Reveal>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {(
              [
                "All",
                "Shorts & Reels",
                "VFX",
                "Corporate Video",
                "Commercial",
              ] as const
            ).map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#ff3f1e] text-white shadow-[0_0_24px_rgba(255,63,30,0.4)]"
                      : "bg-[#181818] text-[#a4a4a4] border border-white/[0.09] hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 2x2 Featured Works Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredWorks.map((work, i) => (
              <Reveal key={work.id} delay={i * 70}>
                <div
                  onClick={() => setSelectedWork(work)}
                  className="group relative rounded-[26px] overflow-hidden bg-[#181818] border border-white/[0.09] hover:border-[#ff3f1e]/55 transition-all duration-400 hover:-translate-y-1.5 cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#ff3f1e] transition-colors">
                        {work.title}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {work.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-[#242424] text-xs font-medium text-neutral-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-[#242424] group-hover:bg-[#ff3f1e] text-white flex items-center justify-center transition-colors shrink-0">
                      ↗
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="px-7 py-3.5 rounded-full bg-[#1b1b1b] hover:bg-[#ff3f1e] text-white border border-white/[0.12] hover:border-[#ff3f1e] text-sm font-semibold transition-all cursor-pointer"
            >
              View all works
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                   3 STEP PROCESSING & STATS                        */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-process"
        className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07] bg-[#0d0d0d]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionKicker label="3 Step Processing" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
            >
              My editing process
            </h2>
            <p className="mt-3.5 text-base text-[#9f9f9f]">
              A streamlined approach focused on clarity, quality, and results.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 90}>
                <div className="group h-full rounded-[26px] overflow-hidden bg-[#161616] border border-white/[0.08] hover:border-[#ff3f1e]/50 transition-all flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span
                      className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#ff3f1e] text-white text-xs font-bold"
                      style={{ fontFamily: "var(--font-ed-mono), monospace" }}
                    >
                      STEP {item.step}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#a4a4a4] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Stats & Facts */}
          <div className="mt-24 pt-16 border-t border-white/[0.08]">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <SectionKicker label="Stats & Facts" />
                <h3
                  className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-2xl"
                  style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
                >
                  Numbers that speak for my edits.
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#9f9f9f] max-w-md">
                From hours of footage trimmed to satisfied clients here&apos;s a
                quick look at my impact.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 70}>
                  <div className="rounded-[24px] bg-[#161616] border border-white/[0.08] p-7 text-center">
                    <p
                      className="text-4xl sm:text-5xl font-bold text-[#ff3f1e] tracking-tight"
                      style={{
                        fontFamily: "var(--font-ed-display), sans-serif",
                      }}
                    >
                      <AnimatedStat target={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#a4a4a4] font-medium">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         PRO SERVICES                               */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-services"
        className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionKicker label="Pro Services" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
            >
              Our best services
            </h2>
            <p className="mt-3.5 text-base text-[#9f9f9f]">
              From raw clips to final video, I bring your vision to life with
              precision and creativity.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRO_SERVICES.map((svc, idx) => (
              <Reveal key={svc.title} delay={idx * 70}>
                <div className="group h-full rounded-[28px] overflow-hidden bg-[#181818] border border-white/[0.09] hover:border-[#ff3f1e]/50 transition-all flex flex-col justify-between">
                  <div className="p-7 pb-4">
                    <span
                      className="text-[11px] uppercase tracking-widest text-[#fc826c]"
                      style={{ fontFamily: "var(--font-ed-mono), monospace" }}
                    >
                      {svc.badge}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-white">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#a4a4a4] leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                  <div className="px-7 pb-7">
                    <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#0e0e0e] border border-white/[0.08]">
                      <img
                        src={svc.visual}
                        alt={svc.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         TESTIMONIALS                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07] bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <SectionKicker label="Testimonials" />
              <h2
                className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
                style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
              >
                Voices about my works
              </h2>
              <p className="mt-3 text-base text-[#9f9f9f]">
                I&apos;ve helped over 500 businesses and entrepreneurs.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) =>
                      (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-[#1b1b1b] hover:bg-[#ff3f1e] border border-white/[0.1] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-[#1b1b1b] hover:bg-[#ff3f1e] border border-white/[0.1] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[0, 1, 2].map((offset) => {
              const t =
                TESTIMONIALS[(testimonialIdx + offset) % TESTIMONIALS.length];
              return (
                <div
                  key={`${t.name}-${offset}`}
                  className="rounded-[26px] bg-[#161616] border border-white/[0.09] p-7 flex flex-col justify-between min-h-[280px] transition-all hover:border-[#ff3f1e]/40"
                >
                  <div>
                    <span
                      className="inline-block px-3 py-1 rounded-full bg-[#ff3f1e]/15 text-[#fc826c] text-[11px] font-semibold mb-4"
                      style={{ fontFamily: "var(--font-ed-mono), monospace" }}
                    >
                      {t.category}
                    </span>
                    <p className="text-sm sm:text-[15px] text-neutral-200 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center gap-3.5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border border-white/15"
                    />
                    <div>
                      <p className="text-sm font-bold text-white">{t.name}</p>
                      <p className="text-xs text-[#9f9f9f]">{t.category}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           PRICING                                  */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-pricing"
        className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07]"
      >
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionKicker label="Pricing" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
            >
              Choose the best package for you
            </h2>
            <p className="mt-3.5 text-base text-[#9f9f9f]">
              Transparent pricing. No hidden costs. Just results.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Single Edit */}
            <Reveal>
              <div className="h-full rounded-[30px] bg-[#181818] border border-white/[0.1] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white">Single edit</h3>
                  <p className="mt-1.5 text-sm text-[#9f9f9f]">
                    A single short or long form video edit
                  </p>
                  <p
                    className="mt-6 text-5xl font-bold text-white tracking-tight"
                    style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
                  >
                    $299
                  </p>

                  <a
                    href="#ed-contact"
                    className="mt-6 block w-full text-center py-3.5 rounded-full bg-white text-[#101010] hover:bg-[#ff3f1e] hover:text-white text-sm font-semibold transition-colors"
                  >
                    Book a call
                  </a>

                  <ul className="mt-7 space-y-3">
                    {SINGLE_PLAN_FEATURES.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-sm text-neutral-300"
                      >
                        <span className="w-5 h-5 rounded-full bg-white/10 text-[#ff3f1e] flex items-center justify-center text-xs font-bold shrink-0">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Regular Edit (Most Popular) */}
            <Reveal delay={90}>
              <div className="relative h-full rounded-[30px] bg-gradient-to-b from-[#2b120d] via-[#1a1312] to-[#141414] border border-[#ff3f1e]/60 p-8 flex flex-col justify-between shadow-[0_24px_70px_rgba(255,63,30,0.16)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-2xl font-bold text-white">
                      Regular edit
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[#ff3f1e] text-white text-xs font-bold">
                      Most popular
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-neutral-300">
                    Growing brands aiming for post regularly
                  </p>
                  <p
                    className="mt-6 text-5xl font-bold text-white tracking-tight"
                    style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
                  >
                    $599
                    <span className="text-lg font-medium text-[#fc826c]">
                      /m
                    </span>
                  </p>

                  <a
                    href="#ed-contact"
                    className="mt-6 block w-full text-center py-3.5 rounded-full bg-[#ff3f1e] hover:bg-[#ff5638] text-white text-sm font-semibold transition-all shadow-[0_12px_30px_rgba(255,63,30,0.4)]"
                  >
                    Subscribe now
                  </a>

                  <ul className="mt-7 space-y-3">
                    {REGULAR_PLAN_FEATURES.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-sm text-neutral-200"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#ff3f1e] text-white flex items-center justify-center text-xs font-bold shrink-0">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bottom 2 Promo Strip Cards */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#181818] border border-white/[0.09] p-6 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-bold text-white">
                  Still can&apos;t decide?
                </h4>
                <p className="text-sm text-[#9f9f9f] mt-0.5">
                  Let&apos;s figure out what you need
                </p>
              </div>
              <a
                href="#ed-contact"
                className="shrink-0 px-5 py-2.5 rounded-full bg-white text-[#101010] hover:bg-[#ff3f1e] hover:text-white text-xs font-semibold transition-colors"
              >
                Let&apos;s talk
              </a>
            </div>

            <div className="rounded-[24px] bg-[#181818] border border-[#ff3f1e]/35 p-6 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-bold text-white">Get 50% off</h4>
                <p className="text-sm text-[#9f9f9f] mt-0.5">
                  We just launched our startup program
                </p>
              </div>
              <a
                href="#ed-contact"
                className="shrink-0 px-5 py-2.5 rounded-full bg-[#ff3f1e] hover:bg-[#ff5638] text-white text-xs font-semibold transition-colors"
              >
                Get now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           CONTACT                                  */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-contact"
        className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07] bg-[#0d0d0d]"
      >
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 rounded-[32px] bg-[#161616] border border-white/[0.09] p-7 sm:p-12">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <SectionKicker label="Let's Work Together" />
                  <h2
                    className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight"
                    style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
                  >
                    Let&apos;s collaborate on your next video project.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#9f9f9f]">
                    Enter your details below and I&apos;ll get back to you as
                    soon as possible.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/[0.08] text-sm text-neutral-300">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#ff3f1e]" />
                    <span>24/7 Full Time Support</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#ff3f1e]" />
                    <span>Available Worldwide</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#a4a4a4] mb-1.5">
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/[0.1] text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#ff3f1e]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#a4a4a4] mb-1.5">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          email: e.target.value,
                        })
                      }
                      placeholder="you@brand.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/[0.1] text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#ff3f1e]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#a4a4a4] mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value,
                        })
                      }
                      placeholder="Tell me about your footage, style, and timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/[0.1] text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#ff3f1e] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#ff3f1e] hover:bg-[#ff5638] text-white text-sm font-semibold transition-all shadow-[0_10px_28px_rgba(255,63,30,0.35)] cursor-pointer"
                  >
                    {contactSent ? "Message Sent ✓" : "Submit"}
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                              FAQ                                   */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="ed-faq"
        className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.07]"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <SectionKicker label="Frequently Asking Questions" />
              <h2
                className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white"
                style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
              >
                Common questions
              </h2>
              <p className="mt-3 text-base text-[#9f9f9f]">
                Everything you need to know before we start editing magic
                together.
              </p>
            </div>

            <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden border border-white/[0.09] bg-[#181818]">
              <img
                src={DESK_SETUP_IMG}
                alt="Desk Setup"
                className="w-full h-full object-cover"
              />
              <span
                className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] text-white border border-white/15"
                style={{ fontFamily: "var(--font-ed-mono), monospace" }}
              >
                Desk Setup
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#181818] border border-white/[0.09] hover:border-[#ff3f1e]/40 overflow-hidden transition-colors"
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
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${
                        isOpen
                          ? "bg-[#ff3f1e] text-white rotate-45"
                          : "bg-white/[0.07] text-neutral-300"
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
                      <p className="px-6 pb-5 text-sm sm:text-base text-[#a4a4a4] leading-relaxed">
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
      <footer className="border-t border-white/[0.08] bg-[#0b0b0b] pt-16 pb-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm text-[#a4a4a4] font-medium mb-12">
            {[
              { label: "About Me", href: "#ed-about" },
              { label: "Contact Me", href: "#ed-contact" },
              { label: "Projects", href: "#ed-projects" },
              { label: "How to edit", href: "#ed-process" },
              { label: "Buy Templates", href: "#ed-pricing" },
              { label: "More Templates", href: "#ed-top" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#ff3f1e] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <h2
            className="text-center text-6xl sm:text-8xl lg:text-[132px] font-bold tracking-[-0.04em] leading-none text-white/95 select-none"
            style={{ fontFamily: "var(--font-ed-display), sans-serif" }}
          >
            Mateo <span className="text-[#ff3f1e]">Diaz</span>
          </h2>

          <div className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#888888]">
            <p>Created by Muthu V © 2025 · Editorya Portfolio</p>
            <p>Thanks for visiting, see you again soon.</p>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/*                      PROJECT DETAIL MODAL                          */}
      {/* ------------------------------------------------------------------ */}
      {selectedWork && (
        <div
          onClick={() => setSelectedWork(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[28px] overflow-hidden bg-[#181818] border border-white/15 shadow-2xl"
          >
            <div className="relative aspect-video bg-black">
              <img
                src={selectedWork.image}
                alt={selectedWork.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close project"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 hover:bg-[#ff3f1e] text-white flex items-center justify-center text-sm cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedWork.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#ff3f1e]/15 text-[#fc826c] text-xs font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold text-white">
                {selectedWork.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#a4a4a4] leading-relaxed">
                {selectedWork.description}
              </p>
              <div className="mt-6 flex justify-end">
                <a
                  href="#ed-contact"
                  onClick={() => setSelectedWork(null)}
                  className="px-6 py-2.5 rounded-full bg-[#ff3f1e] hover:bg-[#ff5638] text-white text-sm font-semibold transition-colors"
                >
                  Request similar edit →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

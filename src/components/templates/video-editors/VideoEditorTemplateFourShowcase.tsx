"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Manrope, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

const manrope = Manrope({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const fragmentMono = JetBrains_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

/* ============================================================================
 * REELO — Video Editing & Content Agency Clone (reelo.framer.website)
 * Light-mode editorial studio aesthetic (#f2f2f2 canvas, #ffffff cards,
 * #171717 obsidian ink, #e6e6e6 hairline borders, pastel & vibrant accents:
 * #ff4f4f coral, #66cbfd sky, #f9a9f0 pink, #dcffdb / #60bf08 mint-lime).
 * Full-bleed Reel Hero with auto-playing MP4 + stats rail, Why Reelo 3-way
 * comparison, 4 interactive Process bento cards, Services, 6 live MP4 Portfolio
 * cards, 3-tier Pricing, Video + Card Testimonials, FAQ, Blog modal & Contact.
 * ============================================================================ */

const HERO_CLIPS = [
  "https://framerusercontent.com/images/q96MJLgaNmhHCRhBWaRF7SxQ.png?width=786&height=1446",
  "https://framerusercontent.com/images/edcdbRGCtwZyZcecmfaKCrIFGOg.jpg?width=2124&height=2940",
  "https://framerusercontent.com/images/tdAowVhTK6IQk9phM8R3gYF0r2w.jpg?width=3652&height=4565",
];

const HERO_STATS = [
  { value: "2.4M", label: "views", dot: "#66cbfd" },
  { value: "3.2x", label: "engagement", dot: "#f9a9f0" },
  { value: "120+", label: "videos made", dot: "#dcffdb" },
  { value: "85%", label: "retention", dot: "#ff4f4f" },
];

const COMPARISON = {
  marketplaces: [
    "No fixed editor",
    "No clear strategy",
    "Not long-term",
    "Inconsistent quality",
    "You manage everything",
  ],
  agencies: [
    "Expensive retainers",
    "Slow turnaround",
    "Generic strategies",
    "Limited flexibility",
    "Complicated process",
  ],
  reelo: [
    "Built for performance",
    "Dedicated system",
    "Fast, consistent output",
    "Scales with your needs",
    "Results-focused",
  ],
};

const FOOTAGE_CARDS = [
  "https://framerusercontent.com/images/MHxpcIKdq97BDMaVZeJfpbalrU.jpg?width=6000&height=4000",
  "https://framerusercontent.com/images/YyL0MLIdxVfYuLoW9BBu5JeXUSk.jpg?width=3840&height=2160",
  "https://framerusercontent.com/images/gUK8twb3cU7AIPrrrtvGC8RMQ.jpg?width=4000&height=2250",
  "https://framerusercontent.com/images/fSQlIDYHe9uGuTxGRhxzlLJd0.jpg?width=6000&height=4000",
];

const SCALE_PILLS = [
  { label: "+32% Retention", bg: "bg-[#dcffdb] text-[#1f4d00]" },
  { label: "3.2x Engagement", bg: "bg-[#66cbfd]/30 text-[#0c4a6e]" },
  { label: "+120K Views", bg: "bg-[#f9a9f0]/40 text-[#701a75]" },
  { label: "85% Avg Watch Time", bg: "bg-neutral-100 text-neutral-800" },
  { label: "Pattern Detected", bg: "bg-[#dcffdb] text-[#1f4d00]" },
  { label: "Top 10% Performing", bg: "bg-[#ff4f4f]/15 text-[#991b1b]" },
  { label: "Hook Win Rate", bg: "bg-[#66cbfd]/30 text-[#0c4a6e]" },
];

const SERVICES_GRID = [
  {
    title: "Short-Form Content",
    desc: "Scroll-stopping edits designed for maximum retention.",
    accent: "bg-[#66cbfd]",
  },
  {
    title: "Content Strategy",
    desc: "Structured planning built to drive consistent growth.",
    accent: "bg-[#f9a9f0]",
  },
  {
    title: "Repurposing Engine",
    desc: "Turn one idea into multiple high-performing videos.",
    accent: "bg-[#60bf08]",
  },
  {
    title: "Optimization",
    desc: "Every video is refined based on real-time engagement.",
    accent: "bg-[#ff4f4f]",
  },
];

interface PortfolioVideo {
  id: string;
  creator: string;
  metric: string;
  video: string;
  avatar: string;
}

const PORTFOLIO_VIDEOS: PortfolioVideo[] = [
  {
    id: "ayaan",
    creator: "Ayaan",
    metric: "1.2M Views",
    video: "https://framerusercontent.com/assets/Hx7x1b19P7XHvm11HBLpYOqkfQ.mp4",
    avatar:
      "https://framerusercontent.com/images/IQKddGGUVKfESbTRhHhxUrBqwQ.jpg?scale-down-to=512&width=4928&height=3264",
  },
  {
    id: "jessie",
    creator: "Jessie",
    metric: "2.3M Views",
    video: "https://framerusercontent.com/assets/DEIyNSvDkCTycSrALdypW3goY.mp4",
    avatar:
      "https://framerusercontent.com/images/ykax52rsbkgYur5jZqaKxWGRLM.jpg?scale-down-to=512&width=3246&height=4058",
  },
  {
    id: "sophie",
    creator: "Sophie",
    metric: "3.2x Engagement",
    video: "https://framerusercontent.com/assets/O8rNnvfAMgshM4SWhmyg0FQFD0.mp4",
    avatar:
      "https://framerusercontent.com/images/lnrgSrFJIbFpm1Z9frf9wBU9B0.jpg?scale-down-to=512&width=4000&height=6000",
  },
  {
    id: "suvam",
    creator: "Suvam",
    metric: "500K+ Views",
    video: "https://framerusercontent.com/assets/UdUvtgNll2XZgMRUIGzHb26A.mp4",
    avatar:
      "https://framerusercontent.com/images/GLRr9uvTdE0X3XmXVEeXLdXHgS8.jpg?scale-down-to=512&width=4928&height=3264",
  },
  {
    id: "raqu",
    creator: "Raqu",
    metric: "5K → 120K Views",
    video: "https://framerusercontent.com/assets/iJ5VpMH7F1nvXjySA5YoRFV37PI.mp4",
    avatar:
      "https://framerusercontent.com/images/MmGrf8ysKLgt7WYL0OdoM7ZbOQ.jpg?scale-down-to=512&width=6000&height=4000",
  },
  {
    id: "ajoy",
    creator: "Ajoy",
    metric: "85% Watch Time",
    video: "https://framerusercontent.com/assets/DEIyNSvDkCTycSrALdypW3goY.mp4",
    avatar:
      "https://framerusercontent.com/images/Y9KmJAQ4w53hsc4jJojfokLZ7D8.jpg?scale-down-to=512&width=2662&height=3993",
  },
];

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    desc: "For creators getting started with consistent short-form content.",
    price: "$1,499",
    cta: "Get Started",
    featured: false,
    features: [
      "10–15 videos/month",
      "Basic hook templates",
      "Standard editing",
      "1 platform focus",
      "Weekly delivery",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    desc: "For brands and creators serious about scaling content.",
    price: "$2,999",
    cta: "Start Growing",
    featured: true,
    note: "Cancel anytime.",
    features: [
      "20–40 videos/month",
      "Advanced hook system",
      "Multi-platform optimization",
      "Repurposing included",
      "Performance tracking",
    ],
  },
  {
    id: "mega",
    name: "Mega",
    desc: "For teams ready to scale content at maximum volume.",
    price: "$4,999",
    cta: "Book a Call",
    featured: false,
    features: [
      "50+ videos/month",
      "Full content system",
      "Dedicated strategy",
      "Priority turnaround",
      "Custom workflows",
    ],
  },
];

const REVIEWS = [
  {
    name: "Jassie M.",
    badge: "1.02M Subscriber",
    quote:
      "One idea turned into multiple high-performing videos. We scaled content without increasing workload.",
    avatar:
      "https://framerusercontent.com/images/qgVnprg916rMucC9vPj9GNrvTo.jpg?width=3840&height=4969",
  },
  {
    name: "Ajoy S.",
    badge: "20K Followers",
    quote:
      "We improved watch time from around 40% to over 80%. That single change doubled our overall reach.",
    avatar:
      "https://framerusercontent.com/images/MLyIXv2dTZxnKYy1skLw5olUIZ8.jpg?width=691&height=691",
  },
  {
    name: "Kafsir S.",
    badge: "240K Followers",
    quote:
      "Our content finally started performing consistently. It’s no longer random — we know what works now.",
    avatar:
      "https://framerusercontent.com/images/HAWVtbr0kMhLlKnykJJqtb5DaLo.jpg?width=4000&height=6000",
  },
  {
    name: "Rasei M.",
    badge: "1.3M Subscribers",
    quote:
      "We were stuck under 5K views for months. After applying the system, videos crossed 50K within days.",
    avatar:
      "https://framerusercontent.com/images/MmGrf8ysKLgt7WYL0OdoM7ZbOQ.jpg?width=6000&height=4000",
  },
];

const FAQ_LIST = [
  {
    q: "How does this work?",
    a: "We start with a strategy call to understand your goals, audience, and content direction. From there, we handle everything — editing and structuring your videos for performance.",
  },
  {
    q: "What kind of content do you work with?",
    a: "Talking-head clips, podcasts, founder stories, product demos, and YouTube long-form recordings — repurposed and edited for Instagram Reels, TikTok, and YouTube Shorts.",
  },
  {
    q: "Do I need to script or plan content myself?",
    a: "No! Our Hook & Script System gives you proven 3-second opening hooks and bullet-point talking prompts so you can record in minutes.",
  },
  {
    q: "How long does it take to see results?",
    a: "Most creators see higher retention and watch-time lifts within the first 2 weeks of publishing our structured edits.",
  },
  {
    q: "How many videos do I get each month?",
    a: "Depending on your tier, you receive 10–15 videos (Starter), 20–40 videos (Growth), or 50+ videos (Mega) delivered on a steady weekly schedule.",
  },
];

interface BlogPost {
  id: string;
  author: string;
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
  cover: string;
  avatar: string;
  body: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "hooks",
    author: "Jacob S.",
    title: "Why most hooks fail in seconds?",
    excerpt:
      "Break down the exact mistakes that kill retention — and how to fix them instantly.",
    tag: "Growth",
    readTime: "2 Min",
    cover:
      "https://framerusercontent.com/images/6THCEd3OhsjNzyEpQP2DALtZnRQ.jpg?scale-down-to=1024&width=6000&height=4000",
    avatar:
      "https://framerusercontent.com/images/Tk7ThHcSpGXnlc9vG5Rw2Krn7lw.jpg?width=4991&height=4016",
    body: "Viewers decide within 1.8 seconds whether to keep scrolling. Replacing slow introductions with a clear visual tension, tight audio cut, and immediate payoff line routinely doubles 3-second hold rate.",
  },
  {
    id: "formula",
    author: "Reelo Team",
    title: "The secret 3-second formula",
    excerpt:
      "A proven structure to grab attention fast and keep viewers watching till the end.",
    tag: "Secret",
    readTime: "5 Min",
    cover:
      "https://framerusercontent.com/images/QrwVPM8YRpyXkOftFNTfLdRM.jpg?scale-down-to=1024&width=5743&height=3829",
    avatar:
      "https://framerusercontent.com/images/HAWVtbr0kMhLlKnykJJqtb5DaLo.jpg?width=4000&height=6000",
    body: "Pair a bold contrarian claim in frame one with an on-screen visual proof cut by second two. Then open a curiosity loop that only resolves in the final 10 seconds.",
  },
  {
    id: "viral-50",
    author: "Reasi S.",
    title: "We tested 50 viral videos",
    excerpt:
      "What actually worked, what failed, and the patterns behind high-performing content.",
    tag: "Growth",
    readTime: "4 Min",
    cover:
      "https://framerusercontent.com/images/SvrWvDqO9EaThStBvDiUPvuqU.jpg?scale-down-to=1024&width=2268&height=4032",
    avatar:
      "https://framerusercontent.com/images/MmGrf8ysKLgt7WYL0OdoM7ZbOQ.jpg?width=6000&height=4000",
    body: "Across 50 high-performing short-form reels, rhythmic pacing changes every 3–5 seconds and crisp sound risers correlated most strongly with >80% average watch time.",
  },
  {
    id: "structure",
    author: "Jassie M.",
    title: "The exact content structure",
    excerpt:
      "The opening of your video determines whether someone stays or leaves.",
    tag: "Viral",
    readTime: "3 Min",
    cover:
      "https://framerusercontent.com/images/ew7kP4Fq0c9GulYw17ZmtB2iaw.jpg?scale-down-to=1024&width=6192&height=4128",
    avatar:
      "https://framerusercontent.com/images/adA3ca5MJSdYVtT9ZmtqJigs.jpg?width=3276&height=4096",
    body: "Structure every short-form asset in four beats: Hook (0–3s), Context Shift (3–10s), Value Escalation (10–35s), and Clean Loop CTA (final 3s).",
  },
];

/* --- Scroll-Triggered Framer-Style Reveal --- */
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

/* --- Section Tag Pill --- */
function TagPill({ label }: { label: string }) {
  return (
    <span
      className={`${fragmentMono.className} inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#e6e6e6] text-[11px] uppercase tracking-wider text-neutral-700 shadow-2xs`}
    >
      <span className="w-2 h-2 rounded-full bg-[#60bf08]" />
      {label}
    </span>
  );
}

/* --- Live Portfolio Video Tile --- */
function ReeloVideoCard({
  item,
  onOpen,
}: {
  item: PortfolioVideo;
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
      className="group relative rounded-[28px] overflow-hidden bg-[#171717] aspect-[9/15] border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
    >
      <video
        ref={vidRef}
        src={item.video}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20 pointer-events-none" />

      {/* Top Play/Pause Button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play video" : "Pause video"}
        className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/55 hover:bg-white hover:text-black backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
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

      {/* Bottom Creator & Result Pill */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/80 relative shrink-0">
            <Image
              src={item.avatar}
              alt={item.creator}
              fill
              className="object-cover"
            />
          </div>
          <span className="text-sm font-bold text-white truncate">
            {item.creator}
          </span>
        </div>

        <span
          className={`${fragmentMono.className} px-3 py-1 rounded-full bg-[#dcffdb] text-[#143300] text-[11px] font-semibold shrink-0`}
        >
          {item.metric}
        </span>
      </div>
    </div>
  );
}

export default function VideoEditorTemplateFourShowcase() {
  const [following, setFollowing] = useState(false);
  const [lutApplied, setLutApplied] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [playTestimonialVid, setPlayTestimonialVid] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [lightbox, setLightbox] = useState<PortfolioVideo | null>(null);
  const [formSent, setFormSent] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`min-h-screen bg-[#f2f2f2] text-[#171717] ${manrope.className} selection:bg-[#171717] selection:text-[#dcffdb] relative overflow-x-hidden`}
    >
      {/* Top Marketplace Navbar (Light Mode) */}
      <Navbar />

      {/* ================================================================= */}
      {/* REELO FLOATING HEADER */}
      {/* ================================================================= */}
      <div className="sticky top-4 z-40 max-w-6xl mx-auto px-4 sm:px-6 mt-3">
        <div className="rounded-full bg-white/90 backdrop-blur-xl border border-[#e6e6e6] px-5 sm:px-7 py-3 flex items-center justify-between shadow-sm">
          <button
            type="button"
            onClick={() => scrollTo("reelo-hero")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <span className="w-7 h-7 rounded-lg bg-[#171717] text-white flex items-center justify-center text-xs font-extrabold group-hover:rotate-6 transition-transform">
              R
            </span>
            <span className="text-lg font-extrabold tracking-tight text-[#171717]">
              Reelo
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600">
            {[
              { label: "Why Reelo", id: "reelo-why" },
              { label: "Process", id: "reelo-process" },
              { label: "Services", id: "reelo-services" },
              { label: "Work", id: "reelo-work" },
              { label: "Pricing", id: "reelo-pricing" },
              { label: "Blog", id: "reelo-blog" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="hover:text-black transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => scrollTo("reelo-contact")}
            className="px-5 py-2 rounded-full bg-[#171717] hover:bg-black text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 cursor-pointer"
          >
            Get in touch
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* REEL HERO SECTION (FULL-BLEED VIDEO PANEL + STATS RAIL) */}
      {/* ================================================================= */}
      <section
        id="reelo-hero"
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-16"
      >
        <div className="relative rounded-[32px] sm:rounded-[40px] overflow-hidden bg-[#171717] min-h-[600px] sm:min-h-[680px] flex flex-col justify-between p-6 sm:p-10 lg:p-14 shadow-2xl">
          {/* Background Auto-Playing Reel Video */}
          <video
            src="https://framerusercontent.com/assets/ghVX4tJjH3q0Tpus45WoXSM.mp4"
            poster="https://framerusercontent.com/images/3B7L4MdNwAmEauJXwxzwxGx4Cq0.jpg?width=1920&height=1080"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          {/* Cinematic Shades */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/35 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent pointer-events-none" />

          {/* Top Bar: Reel Handle + Follow Pill */}
          <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/15">
              <div className="w-7 h-7 rounded-full bg-[#dcffdb] text-[#171717] flex items-center justify-center font-extrabold text-xs">
                R
              </div>
              <span className="text-xs sm:text-sm font-medium text-white/95">
                reelo · Short-form content agency
              </span>
              <button
                type="button"
                onClick={() => setFollowing((f) => !f)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  following
                    ? "bg-[#dcffdb] text-[#143300]"
                    : "bg-white/15 hover:bg-white text-white hover:text-black"
                }`}
              >
                {following ? "Following ✓" : "Follow"}
              </button>
            </div>

            {/* Floating Mini Clips Preview */}
            <div className="hidden sm:flex items-center -space-x-3 group">
              {HERO_CLIPS.map((src, idx) => (
                <div
                  key={idx}
                  className={`w-12 h-16 rounded-xl overflow-hidden border-2 border-white/80 shadow-lg relative transition-transform duration-300 ${
                    idx === 0
                      ? "-rotate-6 group-hover:-rotate-12"
                      : idx === 1
                      ? "z-10 group-hover:-translate-y-1.5"
                      : "rotate-6 group-hover:rotate-12"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Clip ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Content + Right-Side Stats Rail */}
          <div className="relative z-10 mt-auto pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-9">
              <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-extrabold tracking-[-0.035em] leading-[1.02] text-white">
                Content that works
                <span className="block text-white/85 font-semibold mt-1">
                  every single time
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-lg text-white/75 max-w-xl leading-relaxed">
                Reelo is a short-form content system built for agencies and
                creators who want consistent growth.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo("reelo-contact")}
                  className="px-7 py-3.5 rounded-full bg-white hover:bg-[#dcffdb] text-[#171717] text-sm font-bold shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  Get in touch
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("reelo-work")}
                  className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  See the work →
                </button>
              </div>
            </div>

            {/* Reels-Style Stats Rail */}
            <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between lg:justify-end gap-3 flex-wrap">
              {HERO_STATS.map((st) => (
                <div
                  key={st.label}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: st.dot }}
                  />
                  <span className="text-sm font-extrabold text-white">
                    {st.value}
                  </span>
                  <span
                    className={`${fragmentMono.className} text-[11px] text-white/65`}
                  >
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* WHY REELO — 3-WAY COMPARISON */}
      {/* ================================================================= */}
      <section
        id="reelo-why"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <TagPill label="Why Reelo" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            There is a better way to do content
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Marketplaces */}
          <Reveal>
            <div className="h-full rounded-[28px] bg-white border border-[#e6e6e6] p-7 sm:p-8">
              <h3 className="text-xl font-bold text-neutral-500">
                Marketplaces
              </h3>
              <ul className="mt-6 space-y-4">
                {COMPARISON.marketplaces.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-neutral-600"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#ff4f4f]/15 text-[#ff4f4f] flex items-center justify-center text-xs font-bold shrink-0">
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Agencies */}
          <Reveal delay={80}>
            <div className="h-full rounded-[28px] bg-white border border-[#e6e6e6] p-7 sm:p-8">
              <h3 className="text-xl font-bold text-neutral-500">Agencies</h3>
              <ul className="mt-6 space-y-4">
                {COMPARISON.agencies.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-neutral-600"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#ff4f4f]/15 text-[#ff4f4f] flex items-center justify-center text-xs font-bold shrink-0">
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Reelo Highlighted Dark Card */}
          <Reveal delay={160}>
            <div className="h-full rounded-[28px] bg-[#171717] text-white p-7 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#60bf08]/25 blur-2xl" />
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-white">Reelo</h3>
                <span
                  className={`${fragmentMono.className} px-2.5 py-1 rounded-full bg-[#dcffdb] text-[#143300] text-[10px] font-bold uppercase`}
                >
                  Recommended
                </span>
              </div>
              <ul className="mt-6 space-y-4">
                {COMPARISON.reelo.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/90 font-medium"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#dcffdb] text-[#143300] flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* PROCESS SECTION — 4 INTERACTIVE BENTO STEPS */}
      {/* ================================================================= */}
      <section
        id="reelo-process"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <TagPill label="Process" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            How content scales with Reelo
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Step 1: Strategy Call */}
          <Reveal>
            <div className="h-full rounded-[30px] bg-white border border-[#e6e6e6] p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-shadow">
              <div>
                <span
                  className={`${fragmentMono.className} inline-block px-3 py-1 rounded-full bg-[#f2f2f2] text-[11px] text-neutral-600 mb-5`}
                >
                  01 · Takes ~15 minutes
                </span>

                {/* Interactive Call & Chat Preview */}
                <div className="rounded-2xl bg-[#f7f7f7] border border-[#e6e6e6] p-4 grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-5 relative rounded-xl overflow-hidden aspect-[4/3] bg-black">
                    <video
                      src="https://framerusercontent.com/assets/piQvwHrdMyqrHAgXW8sZpK0zJSY.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-[10px] text-white font-medium">
                      Smitha S.
                    </span>
                  </div>
                  <div className="col-span-7 space-y-2 text-xs">
                    <div className="bg-white border border-[#e6e6e6] rounded-2xl rounded-tl-xs px-3 py-2 text-neutral-700 w-fit">
                      Hey, I am interested · Let&apos;s meet?
                    </div>
                    <div className="bg-[#171717] text-white rounded-2xl rounded-tr-xs px-3 py-2 ml-auto w-fit">
                      Let&apos;s hop on a call! at 7:30 PM
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-[#171717]">
                  Strategy Call
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  We understand your brand, goals, and content direction to get
                  the best output.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Step 2: Send Content */}
          <Reveal delay={80}>
            <div className="group h-full rounded-[30px] bg-white border border-[#e6e6e6] p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-shadow">
              <div>
                <span
                  className={`${fragmentMono.className} inline-block px-3 py-1 rounded-full bg-[#f2f2f2] text-[11px] text-neutral-600 mb-5`}
                >
                  02 · No editing. No setup needed.
                </span>

                {/* Fanned Footage Cards */}
                <div className="rounded-2xl bg-[#f7f7f7] border border-[#e6e6e6] p-5 flex items-center justify-center h-[168px] overflow-hidden">
                  <div className="flex items-center -space-x-6">
                    {FOOTAGE_CARDS.map((src, i) => (
                      <div
                        key={i}
                        className={`w-24 h-28 rounded-xl overflow-hidden border-2 border-white shadow-md relative transition-transform duration-500 ${
                          i === 0
                            ? "-rotate-12 group-hover:-translate-x-3"
                            : i === 1
                            ? "-rotate-4 group-hover:-translate-y-2"
                            : i === 2
                            ? "rotate-4 group-hover:-translate-y-2"
                            : "rotate-12 group-hover:translate-x-3"
                        }`}
                      >
                        <Image
                          src={src}
                          alt={`Footage ${i + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-[#171717]">
                  Send Content
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  Record anywhere — phone, podcast, or camera. Just send it over
                  to our agency.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Step 3: Make Content Perform */}
          <Reveal delay={120}>
            <div className="h-full rounded-[30px] bg-white border border-[#e6e6e6] p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`${fragmentMono.className} inline-block px-3 py-1 rounded-full bg-[#f2f2f2] text-[11px] text-neutral-600`}
                  >
                    03 · Performance Based
                  </span>
                  <button
                    type="button"
                    onClick={() => setLutApplied((v) => !v)}
                    className={`${fragmentMono.className} px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                      lutApplied
                        ? "bg-[#171717] text-[#dcffdb]"
                        : "bg-[#e6e6e6] text-neutral-700"
                    }`}
                  >
                    LUT V02: {lutApplied ? "ON" : "RAW"}
                  </button>
                </div>

                {/* Interactive Color Grade Preview */}
                <div className="relative rounded-2xl overflow-hidden h-[168px] border border-[#e6e6e6]">
                  <Image
                    src="https://framerusercontent.com/images/HA1ct11HesY5DIE48kG5SQBubs.jpg?scale-down-to=512&width=5405&height=8103"
                    alt="LUT V02 Color Grading"
                    fill
                    className={`object-cover transition-all duration-500 ${
                      lutApplied
                        ? "saturate-125 contrast-115 brightness-105"
                        : "saturate-50 contrast-90 brightness-95"
                    }`}
                  />
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-[10px] font-mono text-white">
                    {lutApplied ? "Graded · LUT V02" : "Raw Log Footage"}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-[#171717]">
                  Make Content Perform
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  We edit, structure, and optimize every video for getting
                  maximum retention.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Step 4: Scale Your Content */}
          <Reveal delay={160}>
            <div className="h-full rounded-[30px] bg-white border border-[#e6e6e6] p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-shadow">
              <div>
                <span
                  className={`${fragmentMono.className} inline-block px-3 py-1 rounded-full bg-[#f2f2f2] text-[11px] text-neutral-600 mb-5`}
                >
                  04 · Organic Scaling
                </span>

                {/* Floating Performance Pills Cloud */}
                <div className="rounded-2xl bg-[#f7f7f7] border border-[#e6e6e6] p-5 min-h-[168px] flex flex-wrap items-center justify-center gap-2.5 content-center">
                  {SCALE_PILLS.map((p) => (
                    <span
                      key={p.label}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-2xs hover:-translate-y-0.5 transition-transform ${p.bg}`}
                    >
                      {p.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-[#171717]">
                  Scale Your Content
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  We track performance and continuously improve your content to
                  boost your growth.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SERVICES SECTION */}
      {/* ================================================================= */}
      <section
        id="reelo-services"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <TagPill label="Services" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            What you will gain from our agency
          </h2>
        </Reveal>

        {/* Featured Core System Banner */}
        <Reveal>
          <div className="rounded-[30px] bg-[#171717] text-white p-8 sm:p-10 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className={`${fragmentMono.className} px-3 py-1 rounded-full bg-[#66cbfd] text-[#0b2533] text-[11px] font-bold`}
                >
                  Core System
                </span>
                <span
                  className={`${fragmentMono.className} px-3 py-1 rounded-full bg-[#dcffdb] text-[#143300] text-[11px] font-bold`}
                >
                  3.2x Engagement Increase
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Hook &amp; Script System
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                We craft the first 3 seconds that grab attention and keep
                viewers watching for maximum amount of time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollTo("reelo-contact")}
              className="px-6 py-3 rounded-full bg-white text-[#171717] hover:bg-[#dcffdb] text-sm font-bold shrink-0 transition-colors cursor-pointer"
            >
              Get the system →
            </button>
          </div>
        </Reveal>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_GRID.map((srv, idx) => (
            <Reveal key={srv.title} delay={idx * 70}>
              <div className="h-full rounded-[26px] bg-white border border-[#e6e6e6] hover:border-[#171717] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                <span className={`w-3.5 h-3.5 rounded-full ${srv.accent}`} />
                <div className="mt-8">
                  <h3 className="text-lg font-bold text-[#171717]">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* FEATURED PROJECTS PORTFOLIO */}
      {/* ================================================================= */}
      <section
        id="reelo-work"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <TagPill label="Featured Project" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            Contents that work in the real world
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_VIDEOS.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 80}>
              <ReeloVideoCard item={item} onOpen={() => setLightbox(item)} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* PRICING SECTION */}
      {/* ================================================================= */}
      <section
        id="reelo-pricing"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <TagPill label="Pricing" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            Simple pricing and built to scale
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan, idx) => (
            <Reveal key={plan.id} delay={idx * 80}>
              <div
                className={`h-full rounded-[30px] p-8 flex flex-col justify-between transition-all ${
                  plan.featured
                    ? "bg-[#171717] text-white shadow-2xl lg:-translate-y-2"
                    : "bg-white border border-[#e6e6e6] text-[#171717]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-extrabold">{plan.name}</h3>
                    {plan.featured && (
                      <span
                        className={`${fragmentMono.className} px-2.5 py-1 rounded-full bg-[#dcffdb] text-[#143300] text-[10px] font-bold uppercase`}
                      >
                        Popular
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      plan.featured ? "text-white/70" : "text-neutral-500"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-5xl font-extrabold tracking-tight">
                      {plan.price}
                    </span>
                    <span
                      className={`text-xs ${
                        plan.featured ? "text-white/60" : "text-neutral-500"
                      }`}
                    >
                      / per month
                    </span>
                  </div>

                  <ul
                    className={`mt-7 pt-6 border-t space-y-3 ${
                      plan.featured ? "border-white/15" : "border-[#e6e6e6]"
                    }`}
                  >
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-sm"
                      >
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            plan.featured
                              ? "bg-[#dcffdb] text-[#143300]"
                              : "bg-[#f2f2f2] text-[#171717]"
                          }`}
                        >
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollTo("reelo-contact")}
                    className={`w-full py-3.5 rounded-full text-sm font-bold transition-all active:scale-95 cursor-pointer ${
                      plan.featured
                        ? "bg-white hover:bg-[#dcffdb] text-[#171717]"
                        : "bg-[#171717] hover:bg-black text-white"
                    }`}
                  >
                    {plan.cta}
                  </button>
                  {plan.note && (
                    <p className="mt-2.5 text-center text-[11px] text-white/50">
                      {plan.note}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* TESTIMONIALS SECTION */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <TagPill label="Testimonial" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            Proof that our method works perfectly
          </h2>
        </Reveal>

        {/* Featured Video Testimonial */}
        <Reveal className="mb-6">
          <div className="rounded-[30px] bg-white border border-[#e6e6e6] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video bg-black">
              {playTestimonialVid ? (
                <iframe
                  src="https://www.youtube.com/embed/jLlkGVYbk48?autoplay=1&rel=0&modestbranding=1"
                  title="Orin Client Story"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayTestimonialVid(true)}
                  className="relative w-full h-full block cursor-pointer group"
                  aria-label="Play Orin testimonial"
                >
                  <Image
                    src="https://i.ytimg.com/vi_webp/jLlkGVYbk48/sddefault.webp"
                    alt="Orin video testimonial"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-white text-[#171717] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      ▶
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="text-amber-500 text-lg mb-3">★★★★★</div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] leading-snug">
                &ldquo;We went from 5K → 120K views in 2 weeks&rdquo;
              </h3>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden relative">
                  <Image
                    src="https://framerusercontent.com/images/IQKddGGUVKfESbTRhHhxUrBqwQ.jpg?width=4928&height=3264"
                    alt="Orin"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#171717]">Orin</div>
                  <span
                    className={`${fragmentMono.className} text-[11px] text-neutral-500`}
                  >
                    50K+ Subscriber
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Written Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((rev, idx) => (
            <Reveal key={rev.name} delay={idx * 70}>
              <div className="h-full rounded-[26px] bg-white border border-[#e6e6e6] p-7 flex flex-col justify-between">
                <div>
                  <div className="text-amber-500 text-sm mb-4">★★★★★</div>
                  <p className="text-base text-[#171717] font-medium leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#f2f2f2] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden relative shrink-0">
                      <Image
                        src={rev.avatar}
                        alt={rev.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-sm font-bold text-[#171717]">
                      {rev.name}
                    </span>
                  </div>
                  <span
                    className={`${fragmentMono.className} px-3 py-1 rounded-full bg-[#f2f2f2] text-[11px] text-neutral-600`}
                  >
                    {rev.badge}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* FAQ SECTION */}
      {/* ================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]">
        <Reveal className="text-center mb-14">
          <TagPill label="FAQ" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            Everything you need to know about us
          </h2>
        </Reveal>

        <div className="space-y-3">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white border border-[#e6e6e6] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base font-bold text-[#171717]">
                    {item.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold transition-transform duration-300 ${
                      isOpen
                        ? "bg-[#171717] text-white rotate-45"
                        : "bg-[#f2f2f2] text-[#171717]"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* BLOG SECTION */}
      {/* ================================================================= */}
      <section
        id="reelo-blog"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <TagPill label="Blog" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717]">
            Insights that drive proper growth
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 70}>
              <article
                onClick={() => setSelectedBlog(post)}
                className="group h-full rounded-[28px] bg-white border border-[#e6e6e6] hover:border-[#171717] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-lg cursor-pointer"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                  <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={`${fragmentMono.className} px-2.5 py-0.5 rounded-full bg-[#f2f2f2] text-[11px] text-neutral-700`}
                      >
                        {post.tag}
                      </span>
                      <span
                        className={`${fragmentMono.className} px-2.5 py-0.5 rounded-full bg-[#f2f2f2] text-[11px] text-neutral-500`}
                      >
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#171717] group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#f2f2f2] flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full overflow-hidden relative">
                      <Image
                        src={post.avatar}
                        alt={post.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs font-semibold text-neutral-700">
                      {post.author}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* CONTACT FORM SECTION */}
      {/* ================================================================= */}
      <section
        id="reelo-contact"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-[#e6e6e6]"
      >
        <div className="rounded-[34px] bg-white border border-[#e6e6e6] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <TagPill label="Contact" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#171717] leading-[1.08]">
              Get your content with proper strategy
            </h2>
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f2f2f2] text-xs font-semibold text-neutral-700">
              <span className="text-amber-500">★★★★★</span>
              <span>4.9/5 rating based on 2000+ reviews</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            {!formSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Alex Jordan"
                      className="w-full px-4 py-3 rounded-xl bg-[#f7f7f7] border border-[#e6e6e6] text-sm focus:outline-hidden focus:border-[#171717]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="alex@brand.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#f7f7f7] border border-[#e6e6e6] text-sm focus:outline-hidden focus:border-[#171717]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl bg-[#f7f7f7] border border-[#e6e6e6] text-sm focus:outline-hidden focus:border-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your channel and monthly video goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#f7f7f7] border border-[#e6e6e6] text-sm focus:outline-hidden focus:border-[#171717]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#171717] hover:bg-black text-white text-sm font-bold transition-all active:scale-95 cursor-pointer"
                >
                  Submit
                </button>
              </form>
            ) : (
              <div className="rounded-2xl bg-[#dcffdb]/60 border border-[#60bf08]/40 p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#171717] text-[#dcffdb] flex items-center justify-center mx-auto text-xl font-bold mb-3">
                  ✓
                </div>
                <h3 className="text-xl font-extrabold text-[#171717]">
                  Message Sent!
                </h3>
                <p className="mt-1.5 text-sm text-neutral-700">
                  The Reelo strategy team will get back to you within 12 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSent(false)}
                  className="mt-5 px-5 py-2 rounded-full bg-[#171717] text-white text-xs font-bold cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* DARK ROUNDED FOOTER CTA */}
      {/* ================================================================= */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-[34px] bg-[#171717] text-white p-10 sm:p-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                Ready to turn content into real growth?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/65">
                Let&apos;s build a system that consistently drives views,
                engagement, and results.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollTo("reelo-contact")}
              className="px-7 py-3.5 rounded-full bg-white hover:bg-[#dcffdb] text-[#171717] text-sm font-bold shrink-0 transition-colors cursor-pointer"
            >
              Book a Call →
            </button>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <div className="flex items-center gap-6">
              {[
                { label: "Home", id: "reelo-hero" },
                { label: "Services", id: "reelo-services" },
                { label: "Projects", id: "reelo-work" },
                { label: "Contact", id: "reelo-contact" },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div>© 2026 Reelo · Short-form content agency</div>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* FULLSCREEN VIDEO LIGHTBOX */}
      {/* ================================================================= */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#171717] border border-white/15 overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-4 flex items-center justify-between border-b border-white/10">
              <div className="text-white">
                <div className="text-sm font-bold">{lightbox.creator}</div>
                <div className="text-xs text-[#dcffdb]">{lightbox.metric}</div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center font-bold cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="relative bg-black aspect-[9/14]">
              <video
                src={lightbox.video}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* BLOG ARTICLE READER MODAL */}
      {/* ================================================================= */}
      {selectedBlog && (
        <div
          onClick={() => setSelectedBlog(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-white p-7 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setSelectedBlog(null)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#f2f2f2] hover:bg-[#171717] hover:text-white flex items-center justify-center font-bold cursor-pointer"
            >
              ×
            </button>
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`${fragmentMono.className} px-2.5 py-0.5 rounded-full bg-[#dcffdb] text-[#143300] text-[11px] font-bold`}
              >
                {selectedBlog.tag}
              </span>
              <span
                className={`${fragmentMono.className} text-[11px] text-neutral-500`}
              >
                {selectedBlog.readTime} · {selectedBlog.author}
              </span>
            </div>
            <h3 className="text-2xl font-extrabold text-[#171717]">
              {selectedBlog.title}
            </h3>
            <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
              {selectedBlog.excerpt}
            </p>
            <p className="mt-3 text-sm text-neutral-700 leading-relaxed">
              {selectedBlog.body}
            </p>
            <div className="mt-7 pt-5 border-t border-[#e6e6e6] flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedBlog(null);
                  scrollTo("reelo-contact");
                }}
                className="px-6 py-2.5 rounded-full bg-[#171717] text-white text-xs font-bold cursor-pointer"
              >
                Work with Reelo →
              </button>
            </div>
          </div>
        </div>
      )}

      <FramerBadge />
    </div>
  );
}

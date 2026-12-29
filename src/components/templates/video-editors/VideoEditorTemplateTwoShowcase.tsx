"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Irish_Grover, Sora, DM_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

const irishGrover = Irish_Grover({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

/* ============================================================================
 * EDITORY — Video Editor Portfolio Clone (video-editor.framer.website)
 * Deep midnight navy (#00090f), slate cards (#121820 / #012230),
 * neon emerald accent (#00ff80) + deep teal (#008c81), gold stars (#ffd175),
 * scroll-triggered spring reveals, 3-row opposing skills tickers,
 * interactive YouTube short & long-form video players, testimonials carousel,
 * 3-tier pricing, interactive FAQ accordion, and discovery call booking modal.
 * ============================================================================ */

const HERO_AVATARS = [
  "https://framerusercontent.com/images/535f00Weihgs1dBHDcvx7N4x84.jpg?width=3456&height=5184",
  "https://framerusercontent.com/images/LsJGvkbYbF1y4ifkFrjeNfRfzYM.jpg?width=3569&height=5354",
  "https://framerusercontent.com/images/b9VLtuNqbWOzMAhAEX93F8X0.jpg?width=5430&height=3620",
  "https://framerusercontent.com/images/BV7POYVWUCVIlZ7MWi4yKz2q4.jpg?width=6016&height=4000",
];

interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  creator: string;
  views: string;
  avatar?: string;
}

const SHORT_VIDEOS: VideoItem[] = [
  {
    id: "short-1",
    youtubeId: "pq-Bw37Uuf8",
    title: "Viral Hook & Pacing Edit",
    creator: "Peush Jha",
    views: "6.4M+",
    avatar:
      "https://framerusercontent.com/images/q4etNcqyIYVVimkFofRQVdw0M.jpeg?width=800&height=800",
  },
  {
    id: "short-2",
    youtubeId: "N_Ojaj2Xziw",
    title: "High-Retention Motion Cut",
    creator: "Peush Jha",
    views: "6.4M+",
    avatar:
      "https://framerusercontent.com/images/q4etNcqyIYVVimkFofRQVdw0M.jpeg?width=800&height=800",
  },
  {
    id: "short-3",
    youtubeId: "WwGCrLwTttk",
    title: "Dynamic Captions & SFX",
    creator: "Peush Jha",
    views: "6.4M+",
    avatar:
      "https://framerusercontent.com/images/q4etNcqyIYVVimkFofRQVdw0M.jpeg?width=800&height=800",
  },
];

const LONG_VIDEOS: VideoItem[] = [
  {
    id: "long-1",
    youtubeId: "N_Ojaj2Xziw",
    title: "Cinematic Creator Documentary",
    creator: "Featured Channel",
    views: "2.1M views",
  },
  {
    id: "long-2",
    youtubeId: "WwGCrLwTttk",
    title: "Deep-Dive Storytelling Edit",
    creator: "Featured Channel",
    views: "1.4M views",
  },
  {
    id: "long-3",
    youtubeId: "MP9pV94lTkU",
    title: "Studio Breakdown & Motion VFX",
    creator: "Featured Channel",
    views: "980K views",
  },
  {
    id: "long-4",
    youtubeId: "Vieu8LlTY3c",
    title: "Retention-Engineered Essay",
    creator: "Featured Channel",
    views: "1.8M views",
  },
  {
    id: "long-5",
    youtubeId: "nH8TjCO1LzM",
    title: "Brand Launch Film & Sound",
    creator: "Featured Channel",
    views: "760K views",
  },
  {
    id: "long-6",
    youtubeId: "5TosD6XDRgo",
    title: "High-Impact Founder Interview",
    creator: "Featured Channel",
    views: "1.2M views",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Short Form Video",
    description:
      "We craft bite-sized, high-impact edits perfect for capturing attention on platforms like Instagram Reels, YouTube Shorts, and TikTok. Our expertise ensures your short-form content is engaging, dynamic, and packs a punch within seconds.",
  },
  {
    number: "02",
    title: "Thumbnail Design",
    description:
      "Your thumbnail is your video's first impression. We create eye-catching, platform-specific thumbnails that entice viewers to click and watch. Our designs will accurately represent your content while grabbing attention in a crowded feed.",
  },
  {
    number: "03",
    title: "SEO Optimization",
    description:
      "We go beyond the edit! We optimize your video titles, descriptions, and tags to increase discoverability in search results on YouTube and other platforms. This helps your ideal audience find your content more easily.",
  },
  {
    number: "04",
    title: "Long-Form Video",
    description:
      "We transform your in-depth content into polished, captivating long-form videos. Whether it's a detailed tutorial, an insightful interview, or a captivating vlog, we turn your raw footage into a cohesive, engaging experience for viewers.",
  },
  {
    number: "05",
    title: "Consulting",
    description:
      "Unsure where to start or need a fresh perspective? We offer personalized consultations to help you brainstorm video ideas, develop a content strategy, and optimize your approach for maximum impact on YouTube and Instagram.",
  },
];

const SKILL_ROW_1 = [
  "Storytelling",
  "Scriptwriting",
  "Communication",
  "Time Management",
  "Problem Solving",
  "Branding",
];

const SKILL_ROW_2 = [
  "Content Strategy",
  "Color Correction",
  "Audio Mixing",
  "Transitions & Effects",
  "Leadership",
  "Mentoring",
];

const SKILL_ROW_3 = [
  "Graphic Design",
  "Information Architecture",
  "Motion Design",
  "SEO Optimization",
  "Content Strategy",
  "Social Media Optimization",
];

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    role: "Marketing Director",
    quote:
      "Harsh’s editing skills brought our brand story to life in a way we never imagined. The seamless transitions and attention to detail made our videos truly stand out.",
    avatar:
      "https://framerusercontent.com/images/1e3L8IN6aOpTNZ3si5cqoe55Jtc.jpg?width=500&height=500",
  },
  {
    name: "James Carter",
    role: "Founder",
    quote:
      "Working with Harsh was an absolute game-changer for our content. His ability to craft engaging, high-quality videos helped us capture our audience’s attention like never before.",
    avatar:
      "https://framerusercontent.com/images/qAqDLYBAhDRRhBWbQbaWaZ4hioA.jpg?width=1877&height=2096",
  },
  {
    name: "Emily Rogers",
    role: "Creative Director",
    quote:
      "The storytelling in Harsh’s edits is phenomenal. Every video he delivers feels cinematic, polished, and perfectly aligned with our brand’s vision.",
    avatar:
      "https://framerusercontent.com/images/gnFW3XUHcEiIBEVBaRAF3ZWVI.jpg?width=3433&height=3045",
  },
  {
    name: "David Lawson",
    role: "CEO of Visionary Ads",
    quote:
      "Harsh’s creativity and technical expertise made our video content more dynamic and engaging. His work consistently exceeds our expectations!",
    avatar:
      "https://framerusercontent.com/images/MLMQWK9NPA0e7TJtX00jpk5RNlw.jpg?width=2815&height=2540",
  },
  {
    name: "Olivia Bennett",
    role: "Content Manager",
    quote:
      "From color grading to sound design, Harsh pays attention to every detail. His edits transformed our raw footage into professional, high-impact content that resonates with our audience.",
    avatar:
      "https://framerusercontent.com/images/swVXGV63Y8ah9w3L0rPxw9c9c.jpg?width=4000&height=6000",
  },
];

const PRICING_TIERS = [
  {
    id: "personal",
    name: "Personal",
    price: "$999",
    period: "p/month",
    featured: false,
    features: [
      "20 Short videos",
      "Personalized video branding",
      "Pause or cancel anytime",
      "24/7 Chat support",
      "Dedicated social media manager",
      "Unlimited revisions",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "$1999",
    period: "p/month",
    featured: true,
    features: [
      "15 Short videos + 10 animation edits",
      "Personalized video branding",
      "Pause or cancel anytime",
      "24/7 Chat support",
      "Dedicated social media manager",
      "Unlimited revisions",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: "$2999",
    period: "p/month",
    featured: false,
    features: [
      "Complete organic growth package",
      "Personalized video branding",
      "Pause or cancel anytime",
      "24/7 Chat support",
      "Dedicated social media manager",
      "Unlimited revisions",
    ],
  },
];

const FAQ_LIST = [
  {
    q: "I have a great video idea, but I'm not sure how to get started. Can you help?",
    a: "Absolutely! Book a free discovery call and we will walk through your concept, script structure, pacing references, and filming tips so you can shoot with confidence.",
  },
  {
    q: "How can editing make my video more engaging?",
    a: "We combine pattern interrupts, kinetic typography, rhythmic cuts, sound design, and visual storytelling to keep viewers hooked past the critical first 3 seconds and all the way to the end.",
  },
  {
    q: "Do you offer any special effects or motion graphics?",
    a: "Yes! Custom After Effects animations, UI callouts, 3D camera moves, smooth speed ramps, and branded lower thirds are built into our Professional and Business packages.",
  },
  {
    q: "What if I need edits for different platforms (YouTube vs. Instagram)?",
    a: "We deliver platform-native aspect ratios (9:16 vertical for Reels/TikTok/Shorts and 16:9 horizontal for YouTube) with tailored pacing and safe-zone caption placement.",
  },
  {
    q: "How can I make my video rank higher in search results?",
    a: "Our SEO Optimization service pairs high-CTR thumbnail design with keyword-researched titles, chapters, descriptions, and tags to maximize organic discovery.",
  },
  {
    q: "How much creative control do I have over the editing process?",
    a: "Complete control. Every plan includes unlimited revisions and direct 24/7 chat communication so every cut matches your exact brand voice.",
  },
  {
    q: "Ready to get started? How can I contact you?",
    a: "Click any 'Hire me' or 'Book a Call' button on this page to submit your project details, and we'll follow up within a few hours to kick off.",
  },
];

const SOCIAL_ICONS = [
  {
    label: "Instagram",
    src: "https://framerusercontent.com/images/n1BRiIlH6WQTSI73m15lYcE8.png",
  },
  {
    label: "X / Twitter",
    src: "https://framerusercontent.com/images/sCBhzpWKrCLeFDUrxgdeI6hEY5M.png",
  },
  {
    label: "YouTube",
    src: "https://framerusercontent.com/images/xTsq69P0ZJIXSu156d3LBlLtLU.png",
  },
];

/* --- Scroll-Triggered Framer-Motion-Style Reveal Wrapper --- */
function MotionReveal({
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
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 will-change-transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* --- Interactive YouTube Video Card (Click-to-Play Inline) --- */
function YouTubeCard({
  video,
  variant = "long",
}: {
  video: VideoItem;
  variant?: "short" | "long";
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`group relative rounded-[24px] overflow-hidden bg-[#121820] border border-white/10 hover:border-[#00ff80]/55 transition-all duration-500 shadow-2xl ${
        variant === "short" ? "aspect-[9/14]" : "aspect-video"
      }`}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="relative w-full h-full block text-left cursor-pointer"
          aria-label={`Play ${video.title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi_webp/${video.youtubeId}/sddefault.webp`}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Cinematic Dark Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#00090f]/95 via-[#00090f]/25 to-[#00090f]/20" />

          {/* Center Neon Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#00ff80] text-[#00090f] flex items-center justify-center shadow-[0_0_35px_rgba(0,255,128,0.55)] group-hover:scale-110 transition-transform duration-300">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-0.5">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            </div>
          </div>

          {/* Bottom Creator & Views Pill */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {video.avatar && (
                <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#00ff80]/60 shrink-0 relative">
                  <Image
                    src={video.avatar}
                    alt={video.creator}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white truncate">
                  {variant === "short" ? video.creator : video.title}
                </div>
                <div className="text-[11px] text-[#aebac1] truncate">
                  {variant === "short" ? video.title : video.creator}
                </div>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-[#00090f]/80 border border-[#00ff80]/40 text-[11px] font-bold text-[#00ff80] shrink-0">
              {video.views}
            </span>
          </div>
        </button>
      )}
    </div>
  );
}

export default function VideoEditorTemplateTwoShowcase() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState("Professional");
  const [submitted, setSubmitted] = useState(false);

  const openBooking = (tier = "Professional") => {
    setSelectedTier(tier);
    setSubmitted(false);
    setBookingOpen(true);
  };

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`min-h-screen bg-[#020808] text-white ${dmSans.className} selection:bg-[#86ff86] selection:text-[#020808] relative overflow-x-hidden`}
    >
      {/* Custom Keyframes for Marquee & Subtle Starfield Drift */}
      <style jsx global>{`
        @keyframes editory-marquee-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes editory-marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        @keyframes editory-aurora-drift {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(2%, -2%, 0) scale(1.04);
          }
        }
        .animate-editory-left {
          animation: editory-marquee-left 28s linear infinite;
        }
        .animate-editory-right {
          animation: editory-marquee-right 32s linear infinite;
        }
        .animate-editory-left:hover,
        .animate-editory-right:hover {
          animation-play-state: paused;
        }
        .animate-editory-aurora {
          animation: editory-aurora-drift 14s ease-in-out infinite;
        }
      `}</style>

      {/* Top Marketplace Navbar */}
      <Navbar dark />

      {/* ================================================================= */}
      {/* EDITORY TOP BAR + HERO SECTION (EXACT SCREENSHOT MATCH) */}
      {/* ================================================================= */}
      <div className="relative overflow-hidden bg-[#030908]">
        {/* Sweeping Silky Emerald-Teal Aurora Waves + Starfield Background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {/* Base Deep Emerald Gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,#0f332c_0%,#061714_42%,#020808_85%)]" />

          {/* Sweeping Diagonal Silk Ribbon Waves */}
          <svg
            viewBox="0 0 1440 760"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-85 animate-editory-aurora"
          >
            <defs>
              <linearGradient id="editoryWave1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e6b5c" stopOpacity="0.55" />
                <stop offset="45%" stopColor="#0f3d36" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#020808" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="editoryWave2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#267365" stopOpacity="0.48" />
                <stop offset="50%" stopColor="#0c2e28" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#020808" stopOpacity="0" />
              </linearGradient>
              <filter id="editoryBlur">
                <feGaussianBlur stdDeviation="24" />
              </filter>
            </defs>
            {/* Diagonal sweeping ribbon from top-left to bottom-center */}
            <path
              d="M-120,40 C220,260 420,540 940,680 L820,820 C340,640 120,380 -180,220 Z"
              fill="url(#editoryWave1)"
              filter="url(#editoryBlur)"
            />
            {/* Secondary sweeping silk fold curving up to right */}
            <path
              d="M360,720 C680,480 1040,340 1540,260 L1540,480 C1120,520 780,620 480,820 Z"
              fill="url(#editoryWave2)"
              filter="url(#editoryBlur)"
            />
            {/* Crisp luminous silk edge highlight */}
            <path
              d="M-60,80 C240,340 480,580 1120,660"
              fill="none"
              stroke="#5eead4"
              strokeOpacity="0.14"
              strokeWidth="42"
              filter="url(#editoryBlur)"
            />
          </svg>

          {/* Subtle Starry Specks Field */}
          <div
            className="absolute inset-0 opacity-55"
            style={{
              backgroundImage:
                "radial-gradient(1px 1px at 12% 24%, rgba(255,255,255,0.65), transparent), radial-gradient(1px 1px at 26% 68%, rgba(134,255,134,0.45), transparent), radial-gradient(1.5px 1.5px at 41% 18%, rgba(255,255,255,0.55), transparent), radial-gradient(1px 1px at 58% 42%, rgba(255,255,255,0.5), transparent), radial-gradient(1.5px 1.5px at 74% 22%, rgba(255,255,255,0.6), transparent), radial-gradient(1px 1px at 86% 64%, rgba(134,255,134,0.45), transparent), radial-gradient(1px 1px at 19% 82%, rgba(255,255,255,0.5), transparent), radial-gradient(1px 1px at 66% 78%, rgba(255,255,255,0.55), transparent), radial-gradient(1px 1px at 92% 31%, rgba(255,255,255,0.6), transparent), radial-gradient(1px 1px at 8% 52%, rgba(255,255,255,0.45), transparent)",
              backgroundSize: "420px 320px",
            }}
          />

          {/* Bottom Fade into Page Background */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#020808] to-transparent" />
        </div>

        {/* Full-Width Frosted Dark Header Bar */}
        <header className="sticky top-0 z-40 w-full bg-[#071b18]/55 backdrop-blur-md border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-5 sm:px-10 py-3.5 flex items-center justify-between">
            {/* Editory Brand in Irish Grover Font */}
            <button
              type="button"
              onClick={() => scrollTo("editory-hero")}
              className={`${irishGrover.className} text-2xl sm:text-[30px] tracking-wide text-[#7dff8a] hover:text-[#a2ffab] transition-colors cursor-pointer leading-none`}
            >
              Editory
            </button>

            {/* Center Links */}
            <nav className="hidden md:flex items-center gap-8 text-[15px] font-normal text-white/90">
              {[
                { label: "Work", id: "editory-work" },
                { label: "Services", id: "editory-services" },
                { label: "Testimonial", id: "editory-testimonials" },
                { label: "Pricing", id: "editory-pricing" },
                { label: "FAQ", id: "editory-faq" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="hover:text-[#7dff8a] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Rounded-Rect Gradient CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => openBooking("Professional")}
                className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-[10px] bg-gradient-to-r from-[#86ff86] via-[#74f68e] to-[#4ea898] border border-white/25 text-[#04100d] text-sm font-semibold shadow-[0_8px_28px_-6px_rgba(125,255,138,0.45)] hover:brightness-105 transition-all active:scale-95 cursor-pointer"
              >
                <span>Hire me</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden w-10 h-10 rounded-[10px] bg-white/10 border border-white/15 flex items-center justify-center text-white text-sm font-bold cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden px-5 pb-4 pt-1 flex flex-col gap-1 bg-[#061412]/95 border-t border-white/10">
              {[
                { label: "Work", id: "editory-work" },
                { label: "Services", id: "editory-services" },
                { label: "Testimonial", id: "editory-testimonials" },
                { label: "Pricing", id: "editory-pricing" },
                { label: "FAQ", id: "editory-faq" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-white/85 hover:bg-white/10 hover:text-[#7dff8a] transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </header>

        {/* HERO CONTENT */}
        <section
          id="editory-hero"
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-24 sm:pb-32 text-center"
        >
          <MotionReveal>
            <h1
              className={`${sora.className} text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.12] text-white max-w-5xl mx-auto`}
            >
              Unleash Your Viral Potential With Pro
              <br className="hidden sm:block" /> Video Editing
            </h1>

            <p className="mt-6 text-sm sm:text-[17px] text-[#a7b6b3] max-w-2xl mx-auto leading-[1.7] font-normal">
              We transform raw footage into captivating content that gets seen,
              shared, and loved. Take your channel to the next level with our
              expert editing magic.
            </p>

            {/* Dual Rounded-Rectangle CTAs */}
            <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openBooking("Professional")}
                className="group inline-flex items-center justify-center gap-2.5 min-w-[170px] h-[54px] px-7 rounded-[10px] bg-[#86ff86] hover:bg-[#9eff9e] text-[#04100d] text-[15px] font-semibold shadow-[0_12px_36px_-8px_rgba(134,255,134,0.45)] transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <span>Hire me</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo("editory-work")}
                className="inline-flex items-center justify-center min-w-[186px] h-[54px] px-7 rounded-[10px] bg-[#081311]/70 hover:bg-[#0d201d] border border-white/25 hover:border-[#86ff86]/60 text-white text-[15px] font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                See portfolio
              </button>
            </div>

            {/* Stacked White-Ringed Avatars + Worked with 50+ clients */}
            <div className="mt-14 flex items-center justify-center gap-4">
              <div className="flex -space-x-2.5">
                {HERO_AVATARS.map((src, idx) => (
                  <div
                    key={idx}
                    className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-white relative bg-[#121820] shadow-md"
                  >
                    <Image
                      src={src}
                      alt={`Client ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-white leading-snug">
                  Worked with 50+ clients
                </div>
                <button
                  type="button"
                  onClick={() => scrollTo("editory-testimonials")}
                  className="text-xs font-medium text-[#52e58c] hover:text-[#86ff86] transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Read testimonials</span>
                  <span>›</span>
                </button>
              </div>
            </div>
          </MotionReveal>
        </section>
      </div>

      {/* ================================================================= */}
      {/* MY RECENT EDITS (SHORT VIDEOS + LONG VIDEOS) */}
      {/* ================================================================= */}
      <section
        id="editory-work"
        className="relative py-20 sm:py-28 border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <MotionReveal className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              My Recent <span className="text-[#00ff80]">Edits</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#aebac1] leading-relaxed">
              We imagine and build experiences, products and businesses that
              disrupt the status quo, win hearts and realize the future. Explore
              how we work.
            </p>
          </MotionReveal>

          {/* Short Videos Subsection */}
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Short <span className="text-[#00ff80]">Videos</span>
              </h3>
              <span className="text-xs font-mono uppercase tracking-widest text-[#aebac1]">
                Reels · Shorts · TikTok
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {SHORT_VIDEOS.map((vid, idx) => (
                <MotionReveal key={vid.id} delay={idx * 90}>
                  <YouTubeCard video={vid} variant="short" />
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Long Videos Subsection */}
          <div className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Long <span className="text-[#00ff80]">Videos</span>
              </h3>
              <span className="text-xs font-mono uppercase tracking-widest text-[#aebac1]">
                YouTube · Podcasts · Brand Films
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LONG_VIDEOS.map((vid, idx) => (
                <MotionReveal key={vid.id} delay={(idx % 3) * 80}>
                  <YouTubeCard video={vid} variant="long" />
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SERVICES SECTION: WHAT I CAN DO FOR YOU */}
      {/* ================================================================= */}
      <section
        id="editory-services"
        className="relative py-20 sm:py-28 border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sticky Left Heading Column */}
            <MotionReveal className="lg:col-span-5 lg:sticky lg:top-28">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                What I can do <span className="text-[#00ff80]">for You</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#aebac1] leading-relaxed">
                We imagine and build experiences, products and businesses that
                disrupt the status quo, win hearts and realize the future.
                Explore how we work.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openBooking("Professional")}
                  className="px-7 py-3.5 rounded-full bg-[#00ff80] hover:bg-[#33ff99] text-[#00090f] text-sm font-bold shadow-[0_10px_30px_-6px_rgba(0,255,128,0.45)] transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  Book a Call Now
                </button>
              </div>
            </MotionReveal>

            {/* Right Service Cards Stack */}
            <div className="lg:col-span-7 space-y-5">
              {SERVICES.map((service, idx) => (
                <MotionReveal key={service.title} delay={idx * 70}>
                  <div className="group rounded-[26px] bg-[#121820] hover:bg-[#012230] border border-white/10 hover:border-[#00ff80]/45 p-7 sm:p-8 transition-all duration-300 shadow-lg">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#00ff80] transition-colors">
                        {service.title}
                      </h3>
                      <span className="text-xs font-mono font-bold text-[#00ff80]/70 px-2.5 py-1 rounded-full bg-[#00ff80]/10 border border-[#00ff80]/20">
                        {service.number}
                      </span>
                    </div>
                    <p className="mt-3.5 text-sm sm:text-base text-[#aebac1] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SKILLS SECTION: 3-ROW OPPOSING INFINITE MARQUEE TICKERS */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 border-t border-white/5 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mb-14">
          <MotionReveal>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              <span className="text-[#00ff80]">Skills</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#aebac1] max-w-2xl mx-auto leading-relaxed">
              Each skill is a brushstroke contributing to the masterpiece of
              your online presence. Let us weave innovation, aesthetics, and
              leadership into the fabric of your digital journey.
            </p>
          </MotionReveal>
        </div>

        {/* 3 Animated Marquee Rows */}
        <div className="relative space-y-4">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-r from-[#00090f] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-l from-[#00090f] to-transparent z-10" />

          {/* Ticker 1 (Left) */}
          <div className="overflow-hidden">
            <div className="flex items-center gap-4 w-max animate-editory-left">
              {[...SKILL_ROW_1, ...SKILL_ROW_1, ...SKILL_ROW_1, ...SKILL_ROW_1].map(
                (skill, idx) => (
                  <span
                    key={`r1-${idx}`}
                    className="px-6 py-3 rounded-full bg-[#121820] border border-white/10 hover:border-[#00ff80]/60 hover:text-[#00ff80] text-sm sm:text-base font-semibold text-white/90 whitespace-nowrap transition-colors"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Ticker 2 (Right) */}
          <div className="overflow-hidden">
            <div className="flex items-center gap-4 w-max animate-editory-right">
              {[...SKILL_ROW_2, ...SKILL_ROW_2, ...SKILL_ROW_2, ...SKILL_ROW_2].map(
                (skill, idx) => (
                  <span
                    key={`r2-${idx}`}
                    className="px-6 py-3 rounded-full bg-[#012230]/90 border border-[#008c81]/40 hover:border-[#00ff80] hover:text-[#00ff80] text-sm sm:text-base font-semibold text-white whitespace-nowrap transition-colors"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Ticker 3 (Left) */}
          <div className="overflow-hidden">
            <div className="flex items-center gap-4 w-max animate-editory-left">
              {[...SKILL_ROW_3, ...SKILL_ROW_3, ...SKILL_ROW_3, ...SKILL_ROW_3].map(
                (skill, idx) => (
                  <span
                    key={`r3-${idx}`}
                    className="px-6 py-3 rounded-full bg-[#121820] border border-white/10 hover:border-[#00ff80]/60 hover:text-[#00ff80] text-sm sm:text-base font-semibold text-white/90 whitespace-nowrap transition-colors"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CLIENT TESTIMONIALS CAROUSEL */}
      {/* ================================================================= */}
      <section
        id="editory-testimonials"
        className="relative py-20 sm:py-28 border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Client <span className="text-[#00ff80]">Testimonials</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-[#121820] hover:bg-[#00ff80] hover:text-[#00090f] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-[#121820] hover:bg-[#00ff80] hover:text-[#00090f] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          {/* 3-Card Responsive Window Rotating Through All 5 Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const item =
                TESTIMONIALS[(testimonialIndex + offset) % TESTIMONIALS.length];
              return (
                <div
                  key={`${item.name}-${offset}`}
                  className={`rounded-[26px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 border ${
                    offset === 1
                      ? "bg-[#012230] border-[#00ff80]/45 shadow-[0_18px_50px_-15px_rgba(0,255,128,0.18)]"
                      : "bg-[#121820] border-white/10"
                  }`}
                >
                  <div>
                    {/* 5 Gold Stars */}
                    <div className="flex items-center gap-1 text-[#ffd175] text-base mb-5">
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                    </div>

                    <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#00ff80]/40 relative shrink-0 bg-[#00090f]">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#aebac1]">{item.role}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* OUR PRICING SECTION (PERSONAL / PROFESSIONAL / BUSINESS) */}
      {/* ================================================================= */}
      <section
        id="editory-pricing"
        className="relative py-20 sm:py-28 border-t border-white/5"
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,255,128,0.12)_0%,rgba(0,9,15,0)_70%)] blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <MotionReveal className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Our <span className="text-[#00ff80]">Pricing</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#aebac1]">
              Transparent monthly editing retainers built to scale your channel.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
            {PRICING_TIERS.map((tier, idx) => (
              <MotionReveal key={tier.id} delay={idx * 90}>
                <div
                  className={`h-full rounded-[30px] p-8 flex flex-col justify-between transition-all duration-300 border ${
                    tier.featured
                      ? "bg-gradient-to-b from-[#012230] via-[#0c1d28] to-[#121820] border-[#00ff80]/60 shadow-[0_24px_70px_-15px_rgba(0,255,128,0.22)] lg:-translate-y-2"
                      : "bg-[#121820] border-white/10 hover:border-white/20"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-white">
                        {tier.name}
                      </span>
                      {tier.featured && (
                        <span className="px-3 py-1 rounded-full bg-[#00ff80] text-[#00090f] text-[11px] font-extrabold uppercase tracking-wider">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-5xl font-extrabold tracking-tight text-white">
                        {tier.price}
                      </span>
                      <span className="text-sm text-[#aebac1]">
                        {tier.period}
                      </span>
                    </div>

                    <ul className="mt-8 space-y-3.5 pt-6 border-t border-white/10">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-sm text-white/85"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#00ff80]/15 text-[#00ff80] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            ✓
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBooking(tier.name)}
                    className={`mt-9 w-full py-3.5 rounded-full text-sm font-bold transition-all active:scale-95 cursor-pointer ${
                      tier.featured
                        ? "bg-[#00ff80] hover:bg-[#33ff99] text-[#00090f] shadow-[0_10px_28px_-6px_rgba(0,255,128,0.5)]"
                        : "bg-white/10 hover:bg-[#00ff80] text-white hover:text-[#00090f]"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
      {/* ================================================================= */}
      <section
        id="editory-faq"
        className="relative py-20 sm:py-28 border-t border-white/5"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <MotionReveal className="text-center mb-14">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Frequently{" "}
              <span className="text-[#00ff80]">Asked Questions</span>
            </h2>
          </MotionReveal>

          <div className="space-y-3.5">
            {FAQ_LIST.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-[#012230]/80 border-[#00ff80]/45"
                      : "bg-[#121820] border-white/10 hover:border-white/20"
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
                          ? "bg-[#00ff80] text-[#00090f] rotate-45"
                          : "bg-white/10 text-[#00ff80]"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-[#aebac1] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Discovery Call CTA Card */}
          <MotionReveal className="mt-16">
            <div className="rounded-[32px] bg-gradient-to-r from-[#012230] via-[#0c2633] to-[#012230] border border-[#00ff80]/35 p-9 sm:p-12 text-center shadow-[0_24px_70px_-15px_rgba(0,255,128,0.16)]">
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Get started with a free{" "}
                <span className="text-[#00ff80]">Discovery call.</span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#aebac1] max-w-lg mx-auto">
                Let&apos;s map out your content calendar, editing style, and
                growth targets in a quick 15-minute call.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => openBooking("Free Discovery Call")}
                  className="px-8 py-3.5 rounded-full bg-[#00ff80] hover:bg-[#33ff99] text-[#00090f] text-sm sm:text-base font-bold shadow-[0_10px_30px_-6px_rgba(0,255,128,0.5)] transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  Book a Call
                </button>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FOOTER */}
      {/* ================================================================= */}
      <footer className="border-t border-white/10 pt-14 pb-10 bg-[#00090f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-white/10">
            <div className="max-w-sm">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00ff80]" />
                <span className="text-xl font-extrabold text-white">Harsh</span>
              </div>
              <p className="mt-3 text-sm text-[#aebac1] leading-relaxed">
                Bringing stories to life with cinematic precision and creative
                flair. Let&apos;s connect!
              </p>

              <div className="mt-5 flex items-center gap-3">
                {SOCIAL_ICONS.map((icon) => (
                  <button
                    key={icon.label}
                    type="button"
                    onClick={() => openBooking(`${icon.label} Contact`)}
                    aria-label={icon.label}
                    className="w-10 h-10 rounded-full bg-[#121820] hover:bg-[#00ff80]/20 border border-white/10 hover:border-[#00ff80]/50 flex items-center justify-center transition-all cursor-pointer"
                  >
                    <Image
                      src={icon.src}
                      alt={icon.label}
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#00ff80] mb-4">
                Section
              </div>
              <ul className="space-y-2.5 text-sm text-[#aebac1]">
                {[
                  { label: "Work", id: "editory-work" },
                  { label: "Services", id: "editory-services" },
                  { label: "Testimonial", id: "editory-testimonials" },
                  { label: "Pricing", id: "editory-pricing" },
                  { label: "FAQ", id: "editory-faq" },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="hover:text-[#00ff80] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#aebac1]/75">
            <div>© 2025. All rights reserved</div>
            <div>
              Designed and Developed By{" "}
              <span className="text-white font-semibold">Peush Jha</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* HIRE ME / BOOK A CALL MODAL */}
      {/* ================================================================= */}
      {bookingOpen && (
        <div
          onClick={() => setBookingOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#121820] border border-[#00ff80]/30 p-7 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setBookingOpen(false)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-[#00ff80] hover:text-[#00090f] text-white flex items-center justify-center font-bold transition-colors cursor-pointer"
            >
              ×
            </button>

            {!submitted ? (
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#00ff80]/15 text-[#00ff80] text-xs font-bold mb-3">
                  Editory · Free Discovery Call
                </span>
                <h3 className="text-2xl font-extrabold text-white">
                  Let&apos;s grow your channel
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#aebac1]">
                  Share your channel link and editing goals — we&apos;ll reply
                  within 12 hours.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-medium text-[#aebac1] mb-1.5">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Jordan Rivera"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#00090f] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:border-[#00ff80]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#aebac1] mb-1.5">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="jordan@creator.co"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#00090f] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:border-[#00ff80]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#aebac1] mb-1.5">
                      Plan / Interest
                    </label>
                    <select
                      value={selectedTier}
                      onChange={(e) => setSelectedTier(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#00090f] border border-white/15 text-sm text-white focus:outline-hidden focus:border-[#00ff80] cursor-pointer"
                    >
                      <option value="Personal">Personal ($999 p/month)</option>
                      <option value="Professional">
                        Professional ($1999 p/month)
                      </option>
                      <option value="Business">Business ($2999 p/month)</option>
                      <option value="Free Discovery Call">
                        Free Discovery Call
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#aebac1] mb-1.5">
                      Channel Link &amp; Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Paste your YouTube / Instagram link and tell us what you're aiming for..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#00090f] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-hidden focus:border-[#00ff80]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#00ff80] hover:bg-[#33ff99] text-[#00090f] text-sm font-extrabold shadow-lg transition-all cursor-pointer"
                  >
                    Book My Call →
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-[#00ff80]/20 text-[#00ff80] flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                  ✓
                </div>
                <h4 className="text-2xl font-extrabold text-white">
                  You&apos;re booked!
                </h4>
                <p className="mt-2 text-sm text-[#aebac1]">
                  Thanks for reaching out about{" "}
                  <span className="text-[#00ff80] font-semibold">
                    {selectedTier}
                  </span>
                  . Harsh&apos;s team will email you a calendar invite shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#00ff80] text-[#00090f] text-xs font-extrabold cursor-pointer"
                >
                  Back to Portfolio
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

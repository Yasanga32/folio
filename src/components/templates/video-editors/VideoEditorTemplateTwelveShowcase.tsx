"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-vc-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-vc-body",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET DATA                                 */
/* -------------------------------------------------------------------------- */

const HERO_VIDEOS = [
  {
    id: "hv1",
    src: "https://framerusercontent.com/assets/KNIJntRrhxa0nncr8rpMQXBZeE.mp4",
    badge: "2.8M views",
    label: "Viral Short Edit",
  },
  {
    id: "hv2",
    src: "https://framerusercontent.com/assets/RT8119NDyIJLCVSV0zLRfHX7Ut0.mp4",
    badge: "50K+ likes",
    label: "YouTube Retention Cut",
  },
  {
    id: "hv3",
    src: "https://framerusercontent.com/assets/2Z41IZUdgpB1Eoh4EWEkRaM.mp4",
    badge: "3.4x ROAS",
    label: "Scroll-Stopping Ad",
  },
];

const TICKER_ITEMS = [
  "Viral Short Edits",
  "YouTube Growth Edits",
  "Scroll-Stopping Ads",
  "Social Media Growth",
];

const SERVICES = [
  {
    num: "01",
    title: "Short-Form Editing",
    desc: "Short-form edits for TikTok, Reels, and YouTube Shorts, made to capture attention and keep viewers engaged.",
    tag: "TikTok · Reels · Shorts",
  },
  {
    num: "02",
    title: "Long-Form Editing",
    desc: "High-retention video edits for YouTube, podcasts, and creator content, built to keep viewers watching longer.",
    tag: "YouTube · Podcasts",
  },
  {
    num: "03",
    title: "Social & Ad Creative",
    desc: "Performance video creatives for social and paid platforms, built to grab attention fast and drive clear results.",
    tag: "Paid Social · UGC Ads",
  },
  {
    num: "04",
    title: "Content Strategy & Direction",
    desc: "Smart content guidance to improve edits, build strong stories, and support steady growth across platforms.",
    tag: "Hooks · Retention",
  },
];

const STORY_EMBED =
  "https://www.youtube.com/embed/NDUDvSQE2Ys?start=6&rel=0&modestbranding=1&playsinline=1&autoplay=1";
const STORY_POSTER =
  "https://i.ytimg.com/vi/NDUDvSQE2Ys/maxresdefault.jpg";

const BENTO_LAPTOP_IMG =
  "https://framerusercontent.com/images/IUCGcDKWHiJn8h9bqWsDvSxlM0o.png?width=1200&height=673";
const BENTO_VIDEO =
  "https://framerusercontent.com/assets/9FecdbPa3kDYcszWGxZ0UVMG9k.mp4";

const TRUST_AVATARS = [
  "https://framerusercontent.com/images/MOTXIb32Dz8Ac16chW5Nr06Go.png?width=1200&height=1200",
  "https://framerusercontent.com/images/k4w74xJlSrN0kOycM3DUliASgZY.png?width=820&height=1200",
  "https://framerusercontent.com/images/6RIIFK2PZjqGkSnmeHnBw0.png?width=900&height=1200",
  "https://framerusercontent.com/images/k65UnykFE2yZOP4ZuLeV5ZOKbR4.png?width=899&height=983",
  "https://framerusercontent.com/images/8NUiUMRasPGYdkwkDvVBvnh8UNE.png?width=953&height=1005",
];

const PROJECTS = [
  {
    handle: "@street_bite",
    views: "2.1M",
    result: "47% increase in online orders",
    image:
      "https://framerusercontent.com/images/Ps3zhoeCl2tlxR4nsE9eARedZpU.png?width=800&height=1200",
  },
  {
    handle: "@wander_leo",
    views: "620K",
    result: "41% increase in conversions",
    image:
      "https://framerusercontent.com/images/JFClYasnE2EjRAXpy5PV1NUo0M.png?width=600&height=1200",
  },
  {
    handle: "@urban_blend",
    views: "3.3M",
    result: "52% boost in campaign roi",
    image:
      "https://framerusercontent.com/images/AHhjcmqOj6fvy9MDNbA7BpoM6U.png?width=960&height=1200",
  },
  {
    handle: "@focusly",
    views: "265K",
    result: "27% increase in watch time",
    image:
      "https://framerusercontent.com/images/dAN463ssdVIhXe1pxgSFqYVFwI.png?width=1200&height=670",
  },
  {
    handle: "@mason_carter",
    views: "2.4M",
    result: "+36% viewer retention increased",
    image:
      "https://framerusercontent.com/images/JpOqvonA70ZV0uza8TYpgdjrYo.png?width=1856&height=2464",
  },
  {
    handle: "@growth_blueprint",
    views: "1.5M",
    result: "24K+ organic subscribers gained",
    image:
      "https://framerusercontent.com/images/seaGGQz4eMkziFS4B3x4ARgoKZg.png?width=1199&height=877",
  },
  {
    handle: "@harvest_media",
    views: "1M",
    result: "+39% qualified leads generated",
    image:
      "https://framerusercontent.com/images/FX4DaqZeFxz6oD5hBcIRJKTZE.png?width=1200&height=678",
  },
];

const WHO_ITS_FOR = [
  {
    title: "Content Creators",
    desc: "Short-form and long-form creators making regular video content.",
    image:
      "https://framerusercontent.com/images/f8I5ZqWxgNgl4Fr5kHxpLxt4.png?width=1411&height=1701",
  },
  {
    title: "YouTubers & Podcasters",
    desc: "Creators focused on clear structure, pacing, and viewer retention.",
    image:
      "https://framerusercontent.com/images/6oE0k6dDpMWB12XybarGFaone2o.png?width=2048&height=2048",
  },
  {
    title: "Short-Form Specialists",
    desc: "Creators producing high-volume videos for reels, shorts, and feeds.",
    image:
      "https://framerusercontent.com/images/kptrXuf8FpypYpqEscZHWtFLhT4.png?width=1200&height=1200",
  },
  {
    title: "Personal Brands",
    desc: "Individuals using video to build trust and online presence.",
    image:
      "https://framerusercontent.com/images/LhiouFrDN95sTA4h8yAWlGgU8g.png?width=1200&height=1200",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Share Your Footage",
    desc: "Send your raw files, references, and goals. We align on style, platform, and expectations before editing.",
  },
  {
    num: "02",
    title: "Edit, Review & Refine",
    desc: "We craft the first cut, then refine it using clear feedback and revisions to ensure everything feels right.",
  },
  {
    num: "03",
    title: "Deliver & Track Results",
    desc: "Final videos are delivered optimized for your platform, with performance insights to guide future content.",
  },
];

const TESTIMONIALS = [
  {
    name: "Michael Carter",
    role: "Podcast Host",
    quote:
      "Watch time has increased and the content feels more polished. The better structure improved retention and growth feels stable.",
    avatar:
      "https://framerusercontent.com/images/peeoRfRivbuegeTrLhHNlhhX0OU.png?width=717&height=885",
  },
  {
    name: "Jason Reed",
    role: "Content Creator",
    quote:
      "Viewer retention improved and the videos feel more refined. Stronger pacing increased watch time and growth feels consistent.",
    avatar:
      "https://framerusercontent.com/images/v1ZsqSH9vGurvzZhdLr0KzA1M.png?width=1200&height=1200",
  },
  {
    name: "Ryan Mitchell",
    role: "E-commerce Founder",
    quote:
      "Our ad videos now hold attention longer and perform better. Sharper edits helped boost results and growth followed.",
    avatar:
      "https://framerusercontent.com/images/4qfIZxAiWI6lyiTOQtsAifZH4.png?width=933&height=1200",
  },
  {
    name: "Kane Williamson",
    role: "Marketing Consultant",
    quote:
      "Audience engagement improved and the episodes feel far more polished. The tighter edits increased retention and growth feels steady.",
    avatar:
      "https://framerusercontent.com/images/O6WEUQ58fvyXgUn55dCzNVlYUc.png?width=1200&height=1200",
  },
  {
    name: "Daniel Brooks",
    role: "YouTube Creator",
    quote:
      "View duration increased and the content feels much more structured. The sharper pacing improved retention and growth feels stable.",
    avatar:
      "https://framerusercontent.com/images/MNwccQkXANlgFUKvlzYrgs4QPY.png?width=840&height=1200",
  },
  {
    name: "Chris Bennett",
    role: "Online Educator",
    quote:
      "Audience retention improved and the content feels much better. The new pacing boosted results and helped us grow more steadily.",
    avatar:
      "https://framerusercontent.com/images/yGV9CoQu8nlxWhDclm6HVLUFhp8.png?width=672&height=777",
  },
];

const FAQS = [
  {
    q: "What types of videos do you edit?",
    a: "We edit short videos, YouTube content, ads, and podcast videos for creators and brands.",
  },
  {
    q: "How fast can you deliver my video?",
    a: "Most short-form edits are delivered within 24–48 hours. Long-form YouTube and podcast edits typically arrive within 48–72 hours.",
  },
  {
    q: "Do you offer revisions if needed?",
    a: "Yes — unlimited revisions are included so every cut, caption, transition, and sound cue matches your exact vision.",
  },
  {
    q: "Can you improve my content flow?",
    a: "Absolutely. We structure hooks, remove dead air, add visual pattern interrupts, and pace every edit around audience retention.",
  },
  {
    q: "How do we start working together?",
    a: "Click 'Let’s Grow Your Content' to share your channel link and goals. We'll set up your shared folder and kick off your first edit within 24 hours.",
  },
  {
    q: "Do you edit for social media?",
    a: "Yes! Every edit can be formatted natively for TikTok, Instagram Reels, YouTube Shorts, and paid social ad placements.",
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
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function RollingButton({
  label,
  onClick,
  variant = "dark",
}: {
  label: string;
  onClick: () => void;
  variant?: "dark" | "orange";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${
        variant === "orange"
          ? "bg-[#f28713] hover:bg-[#e0790b] text-white shadow-[0_12px_28px_rgba(242,135,19,0.34)]"
          : "bg-[#0d0d0d] hover:bg-[#f28713] text-white shadow-[0_10px_24px_rgba(13,13,13,0.16)]"
      }`}
    >
      <span className="relative block h-5 overflow-hidden">
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-5">
          {label}
        </span>
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-5">
          {label}
        </span>
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
        →
      </span>
    </button>
  );
}

function SectionTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff0e0] border border-[#f28713]/25 text-[#c76a06] text-xs font-semibold tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-[#f28713]" />
      <span>{label}</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN SHOWCASE PAGE                             */
/* -------------------------------------------------------------------------- */

export default function VideoEditorTemplateTwelveShowcase() {
  const [playStory, setPlayStory] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    channel: "",
    goal: "Short-Form Growth",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactOpen(false);
      setForm({
        name: "",
        email: "",
        channel: "",
        goal: "Short-Form Growth",
      });
    }, 1800);
  };

  return (
    <div
      className={`${plusJakarta.variable} ${inter.variable} min-h-screen bg-[#fffdfa] text-[#0d0d0d] antialiased selection:bg-[#f28713] selection:text-white overflow-x-clip`}
      style={{
        fontFamily: "var(--font-vc-body), var(--font-vc-display), sans-serif",
      }}
    >
      {/* Marketplace Light Navbar */}
      <Navbar />

      {/* Amber Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#f28713] via-[#ffab4c] to-[#0d0d0d] origin-left z-50 pointer-events-none transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <style jsx global>{`
        @keyframes vc-marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes vc-fade-up {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .vc-marquee {
          animation: vc-marquee 26s linear infinite;
        }
        .vc-marquee:hover {
          animation-play-state: paused;
        }
        .vc-fade-up {
          animation: vc-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                         VIRALCUT HEADER                            */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-black/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <a
            href="#vc-top"
            className="flex items-center gap-2 font-bold text-[22px] tracking-tight text-[#0d0d0d]"
            style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
          >
            <svg
              viewBox="0 0 28 28"
              fill="none"
              className="w-7 h-7 text-[#0d0d0d]"
              aria-hidden="true"
            >
              <circle
                cx="14"
                cy="14"
                r="11"
                stroke="currentColor"
                strokeWidth="2.4"
              />
              <circle cx="14" cy="14" r="3" fill="currentColor" />
            </svg>
            <span>Viralcut</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#0d0d0d]">
            <a href="#vc-services" className="hover:text-[#f28713] transition-colors">
              Services
            </a>
            <a href="#vc-benefits" className="hover:text-[#f28713] transition-colors">
              Benefits
            </a>
            <a href="#vc-projects" className="hover:text-[#f28713] transition-colors">
              Projects
            </a>
            <a href="#vc-process" className="hover:text-[#f28713] transition-colors">
              Process
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="group relative overflow-hidden inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#0d0d0d] hover:bg-[#f28713] text-white text-sm font-semibold transition-colors shadow-[0_8px_20px_rgba(13,13,13,0.14)] cursor-pointer"
          >
            <span className="relative block h-5 overflow-hidden">
              <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-5">
                Contact Us
              </span>
              <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-5">
                Contact Us
              </span>
            </span>
          </button>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*                           HERO SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="vc-top"
        className="relative pt-10 sm:pt-14 pb-16 px-4 sm:px-6 overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(rgba(13, 13, 13, 0.085) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <div className="relative max-w-6xl mx-auto text-center">
          {/* Live Green Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#e8e8e8] shadow-xs mb-6 vc-fade-up">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1dcc5d] shadow-[0_0_10px_#1dcc5d] animate-pulse" />
            <span className="text-xs font-semibold text-[#0d0d0d]">
              Accepting New Projects
            </span>
          </div>

          <h1
            className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.04em] leading-[1.04] text-[#0d0d0d] max-w-4xl mx-auto vc-fade-up"
            style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
          >
            Video Editing
            <br />
            Built for{" "}
            <span className="text-[#f28713]">Growth &amp; Performance</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#595959] max-w-2xl mx-auto leading-relaxed vc-fade-up">
            Helping creators and brands grow through strategic video editing,
            strong retention storytelling, and high-impact content.
          </p>

          <div className="mt-7 flex items-center justify-center vc-fade-up">
            <RollingButton
              label="Let’s Grow Your Content"
              onClick={() => setContactOpen(true)}
              variant="orange"
            />
          </div>

          {/* 3-Card 3D Tilted Playing Video Showcase + Floating Metric Pills */}
          <div className="relative mt-14 max-w-[1040px] mx-auto pb-8 vc-fade-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 items-center px-2 sm:px-6">
              {/* LEFT CARD — Tilted Left + Floating "50K+ likes" Top-Left */}
              <div className="relative group md:-rotate-[2.8deg] hover:rotate-0 transition-transform duration-500 z-10">
                <div className="rounded-[28px] p-[6px] bg-white shadow-[0_24px_60px_rgba(13,13,13,0.12)] border border-black/[0.04]">
                  <div className="aspect-[9/13] rounded-[22px] overflow-hidden bg-black">
                    <video
                      src={HERO_VIDEOS[0].src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                {/* Floating Top-Left Pill: 50K+ likes */}
                <div className="absolute -left-3 sm:-left-6 top-10 sm:top-14 -rotate-[4deg] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-[0_12px_30px_rgba(13,13,13,0.12)] border border-[#f5e7d8] z-20">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f28713"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  <span className="text-xs sm:text-sm font-semibold text-[#c76a06] whitespace-nowrap">
                    50K+ likes
                  </span>
                </div>
              </div>

              {/* CENTER CARD — Upright */}
              <div className="relative group hover:-translate-y-1.5 transition-transform duration-500 z-20">
                <div className="rounded-[28px] p-[6px] bg-white shadow-[0_28px_70px_rgba(13,13,13,0.15)] border border-black/[0.04]">
                  <div className="aspect-[9/13] rounded-[22px] overflow-hidden bg-black">
                    <video
                      src={HERO_VIDEOS[1].src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT CARD — Tilted Right + Floating "2.8M views" Bottom-Right */}
              <div className="relative group md:rotate-[2.8deg] hover:rotate-0 transition-transform duration-500 z-10">
                <div className="rounded-[28px] p-[6px] bg-white shadow-[0_24px_60px_rgba(13,13,13,0.12)] border border-black/[0.04]">
                  <div className="aspect-[9/13] rounded-[22px] overflow-hidden bg-black">
                    <video
                      src={HERO_VIDEOS[2].src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                {/* Floating Bottom-Right Pill: 2.8M views */}
                <div className="absolute -right-2 sm:-right-5 bottom-12 sm:bottom-14 rotate-[4deg] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-[0_12px_30px_rgba(13,13,13,0.12)] border border-[#f5e7d8] z-20">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f28713"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span className="text-xs sm:text-sm font-semibold text-[#c76a06] whitespace-nowrap">
                    2.8M views
                  </span>
                </div>
              </div>
            </div>

            {/* Overlapping Frosted White Capability Ticker Strip */}
            <div className="relative -mt-10 md:-mt-12 z-30 mx-auto max-w-[1000px] rounded-2xl bg-white/95 backdrop-blur-md shadow-[0_10px_35px_rgba(13,13,13,0.06)] border border-black/[0.04] py-4 overflow-hidden">
              <div
                className="overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                }}
              >
                <div className="flex items-center gap-10 w-max vc-marquee">
                  {[
                    ...TICKER_ITEMS,
                    ...TICKER_ITEMS,
                    ...TICKER_ITEMS,
                    ...TICKER_ITEMS,
                  ].map((item, i) => (
                    <div
                      key={`${item}-${i}`}
                      className="flex items-center gap-3 text-sm sm:text-[15.5px] font-medium text-[#0d0d0d] shrink-0"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         SERVICES SECTION                           */}
      {/* ------------------------------------------------------------------ */}
      <section id="vc-services" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionTag label="Services" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
            >
              How we help you grow
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.title} delay={idx * 70}>
                <div className="group h-full rounded-[26px] bg-white border border-[#e8e8e8] hover:border-[#f28713]/50 p-7 sm:p-8 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="px-3 py-1 rounded-full bg-[#fff0e0] text-[#c76a06] text-xs font-semibold">
                        {svc.tag}
                      </span>
                      <span className="text-sm font-mono font-bold text-[#f28713]">
                        {svc.num}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0d0d0d]">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#595959] leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Watch Our Story Video Banner */}
          <Reveal delay={100}>
            <div className="mt-12 rounded-[30px] overflow-hidden bg-[#0d0d0d] border border-[#e8e8e8] shadow-[0_24px_60px_rgba(13,13,13,0.12)]">
              <div className="relative aspect-video">
                {playStory ? (
                  <iframe
                    src={STORY_EMBED}
                    title="Watch Our Story — ViralCut"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayStory(true)}
                    className="group relative w-full h-full cursor-pointer text-left"
                  >
                    <img
                      src={STORY_POSTER}
                      alt="Watch Our Story"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-[1.02] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center gap-3.5">
                      <span className="w-18 h-18 rounded-full bg-[#f28713] group-hover:scale-110 transition-transform flex items-center justify-center shadow-[0_0_40px_rgba(242,135,19,0.65)]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-7 h-7 text-white ml-1"
                        >
                          <polygon points="6 4 20 12 6 20 6 4" />
                        </svg>
                      </span>
                      <span className="px-4 py-1.5 rounded-full bg-white text-[#0d0d0d] text-xs font-bold shadow-md">
                        Watch Our Story
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          {/* Brands We Help Grow Strip */}
          <div className="mt-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#595959] mb-4">
              Brands We Help Grow on Social Platforms
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                "StreetBite",
                "UrbanBlend",
                "Focusly",
                "Harvest Media",
                "Growth Blueprint",
                "WanderLeo",
              ].map((b) => (
                <span
                  key={b}
                  className="px-4 py-2 rounded-full bg-[#f5f5f5] border border-[#e8e8e8] text-xs sm:text-sm font-semibold text-[#0d0d0d]"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                      BENEFITS BENTO GRID                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="vc-benefits"
        className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f5f5f5]/75 border-y border-[#e8e8e8]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionTag label="Benefits" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
            >
              Why we&apos;re the smart choice for growth
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Bento 1: Results That Matter */}
            <Reveal className="md:col-span-7">
              <div className="h-full rounded-[28px] bg-white border border-[#e8e8e8] p-7 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#0d0d0d]">
                    Content Built to Drive Results That Matter
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#fff0e0] text-[#c76a06] text-xs font-bold">
                      Avg Watch Time +32%
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#e9faef] text-[#15803d] text-xs font-bold">
                      Engagement Rate +45%
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#0d0d0d] text-white text-xs font-bold">
                      $350K Campaign Lift
                    </span>
                  </div>
                </div>
                <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#e8e8e8]">
                  <img
                    src={BENTO_LAPTOP_IMG}
                    alt="Person working on a laptop"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            {/* Bento 2: $2.1M+ Revenue + Unlimited Revisions */}
            <div className="md:col-span-5 flex flex-col gap-5">
              <Reveal delay={70}>
                <div className="rounded-[28px] bg-[#0d0d0d] text-white p-7 relative overflow-hidden">
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-40 blur-3xl"
                    style={{ background: "#f28713" }}
                  />
                  <p
                    className="relative text-5xl sm:text-6xl font-bold text-[#f28713] tracking-tight"
                    style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
                  >
                    $2.1M+
                  </p>
                  <p className="relative mt-2 text-base font-semibold text-white">
                    Client Revenue Generated
                  </p>
                </div>
              </Reveal>

              <Reveal delay={120} className="flex-1">
                <div className="h-full rounded-[28px] bg-white border border-[#e8e8e8] p-7 flex flex-col justify-between">
                  <span className="w-10 h-10 rounded-xl bg-[#fff0e0] text-[#f28713] font-bold flex items-center justify-center mb-4">
                    ∞
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#0d0d0d]">
                      Unlimited Revisions
                    </h3>
                    <p className="mt-2 text-sm text-[#595959] leading-relaxed">
                      Every detail is carefully refined to ensure your video
                      meets expectations.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Bento 3: High-Quality Video Card */}
            <Reveal className="md:col-span-5">
              <div className="relative h-full min-h-[260px] rounded-[28px] overflow-hidden bg-[#0d0d0d] border border-[#e8e8e8]">
                <video
                  src={BENTO_VIDEO}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-7 flex items-end">
                  <h3 className="text-xl font-bold text-white">
                    Professional, High-Quality Edits
                  </h3>
                </div>
              </div>
            </Reveal>

            {/* Bento 4: Optimized for Every Platform */}
            <Reveal delay={70} className="md:col-span-4">
              <div className="h-full rounded-[28px] bg-white border border-[#e8e8e8] p-7 flex flex-col justify-between gap-5">
                <div className="flex flex-wrap gap-2">
                  {["YouTube 16:9", "TikTok 9:16", "Reels", "Shorts", "Meta Ads"].map(
                    (fmt) => (
                      <span
                        key={fmt}
                        className="px-3 py-1 rounded-full bg-[#f5f5f5] border border-[#e8e8e8] text-xs font-semibold text-[#0d0d0d]"
                      >
                        {fmt}
                      </span>
                    )
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0d0d0d]">
                    Optimized for Every Platform, Every Format
                  </h3>
                  <p className="mt-2 text-sm text-[#595959]">
                    Every video is adapted to fit the platform, format, and
                    audience it&apos;s made for.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Bento 5: Trusted + Quick Turnaround */}
            <Reveal delay={120} className="md:col-span-3">
              <div className="h-full rounded-[28px] bg-white border border-[#e8e8e8] p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex -space-x-2 mb-3">
                    {TRUST_AVATARS.map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={`Client ${i + 1}`}
                        className="w-9 h-9 rounded-full object-cover border-2 border-white"
                      />
                    ))}
                  </div>
                  <p className="text-sm font-bold text-[#0d0d0d]">
                    Trusted by 100+ Creators &amp; Brands
                  </p>
                </div>
                <div className="pt-4 border-t border-[#e8e8e8]">
                  <p className="text-sm font-bold text-[#f28713]">
                    Quick Turnaround
                  </p>
                  <p className="text-xs text-[#595959] mt-1">
                    Fast and reliable delivery, usually within just 24–48 hours.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        PROJECTS SECTION                            */}
      {/* ------------------------------------------------------------------ */}
      <section id="vc-projects" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionTag label="Projects" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
            >
              Results our clients love
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((p, idx) => (
              <Reveal key={p.handle} delay={(idx % 3) * 70}>
                <div className="group rounded-[26px] overflow-hidden bg-white border border-[#e8e8e8] hover:border-[#f28713]/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="relative aspect-[4/4.2] overflow-hidden bg-[#0d0d0d]">
                    <img
                      src={p.image}
                      alt={p.handle}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 text-[#0d0d0d] text-xs font-bold shadow-md">
                      {p.views} views
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#0d0d0d]">
                        {p.handle}
                      </p>
                      <p className="text-xs text-[#595959] mt-0.5 capitalize">
                        {p.result}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#fff0e0] text-[#f28713] group-hover:bg-[#f28713] group-hover:text-white flex items-center justify-center text-xs font-bold transition-colors shrink-0">
                      ↗
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        WHO IT'S FOR                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f5f5f5]/75 border-y border-[#e8e8e8]">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionTag label="Who It’s For" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
            >
              Built for those who want their content to perform
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHO_ITS_FOR.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="group h-full rounded-[26px] overflow-hidden bg-white border border-[#e8e8e8] hover:border-[#f28713]/50 transition-all">
                  <div className="aspect-[4/4.2] overflow-hidden bg-[#111]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#0d0d0d]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#595959] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         OUR PROCESS                                */}
      {/* ------------------------------------------------------------------ */}
      <section id="vc-process" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionTag label="Process" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
            >
              Our simple process
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 80}>
                <div className="h-full rounded-[26px] bg-white border border-[#e8e8e8] hover:border-[#f28713]/50 p-7 flex flex-col justify-between min-h-[230px] shadow-xs hover:shadow-lg transition-all">
                  <span className="w-11 h-11 rounded-2xl bg-[#fff0e0] text-[#f28713] font-mono font-bold text-sm flex items-center justify-center">
                    {s.num}
                  </span>
                  <div className="mt-8">
                    <h3 className="text-xl font-bold text-[#0d0d0d]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#595959] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        TESTIMONIALS                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f5f5f5]/75 border-y border-[#e8e8e8]">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionTag label="Testimonials" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
            >
              What our clients say about working with us
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 70}>
                <div className="h-full rounded-[26px] bg-white border border-[#e8e8e8] p-7 flex flex-col justify-between gap-6 shadow-xs">
                  <p className="text-sm sm:text-[15px] text-[#0d0d0d] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3.5 pt-4 border-t border-[#f0f0f0]">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border border-[#e8e8e8]"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#0d0d0d]">
                        {t.name}
                      </p>
                      <p className="text-xs text-[#595959]">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                            FAQS                                    */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-12">
            <SectionTag label="FAQs" />
            <h2
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
            >
              Got Questions?
            </h2>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-[#e8e8e8] hover:border-[#f28713]/45 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#0d0d0d]">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${
                        isOpen
                          ? "bg-[#f28713] text-white rotate-45"
                          : "bg-[#f5f5f5] text-[#0d0d0d]"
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
                      <p className="px-6 pb-5 text-sm sm:text-base text-[#595959] leading-relaxed">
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
      {/*                           CTA BANNER                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-10 sm:py-16 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-5xl mx-auto rounded-[34px] bg-[#0d0d0d] text-white p-10 sm:p-16 text-center relative overflow-hidden shadow-[0_28px_70px_rgba(13,13,13,0.18)]">
            <div
              className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full opacity-35 blur-3xl"
              style={{ background: "#f28713" }}
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-tight text-white"
                style={{ fontFamily: "var(--font-vc-display), sans-serif" }}
              >
                Your{" "}
                <span className="text-[#f28713]">Next Level of Content</span>{" "}
                Starts Here
              </h2>
              <p className="mt-4 text-base text-neutral-300">
                Bring your footage or ideas, we&apos;ll craft videos that look
                better, engage viewers, and support your growth.
              </p>
              <div className="mt-8">
                <RollingButton
                  label="Let’s Grow Your Content"
                  onClick={() => setContactOpen(true)}
                  variant="orange"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                              FOOTER                                */}
      {/* ------------------------------------------------------------------ */}
      <footer className="mt-8 border-t border-[#e8e8e8] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 font-bold text-lg text-[#0d0d0d]">
              <span className="w-8 h-8 rounded-xl bg-[#f28713] text-white flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 ml-0.5">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </span>
              <span>Viralcut</span>
            </div>
            <p className="mt-2.5 text-sm text-[#595959] max-w-sm">
              Creating performance-driven content for creators and growing
              brands.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="text-sm">
              <span className="text-[#595959] mr-1.5">Email:</span>
              <a
                href="mailto:hello@viralcut.com"
                className="font-semibold text-[#0d0d0d] hover:text-[#f28713] transition-colors"
              >
                hello@viralcut.com
              </a>
            </div>
            <RollingButton
              label="Contact Us"
              onClick={() => setContactOpen(true)}
              variant="dark"
            />
          </div>
        </div>

        <div className="border-t border-[#f0f0f0] py-5 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#595959]">
            <p>Copyright © 2026 – All Right Reserved</p>
            <p>Created By Khurram</p>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/*                          CONTACT MODAL                             */}
      {/* ------------------------------------------------------------------ */}
      {contactOpen && (
        <div
          onClick={() => setContactOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[28px] bg-white border border-[#e8e8e8] p-6 sm:p-8 shadow-2xl relative vc-fade-up"
          >
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#f5f5f5] hover:bg-[#0d0d0d] hover:text-white text-[#0d0d0d] text-xs flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>

            {contactSent ? (
              <div className="py-10 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#e9faef] text-[#15803d] flex items-center justify-center text-xl font-bold mb-3">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-[#0d0d0d]">
                  Request Received!
                </h3>
                <p className="mt-1.5 text-sm text-[#595959]">
                  Our ViralCut producer will email you within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <SectionTag label="Accepting New Projects" />
                <h3 className="mt-3 text-2xl font-bold text-[#0d0d0d]">
                  Let&apos;s Grow Your Content
                </h3>
                <p className="mt-1.5 text-sm text-[#595959]">
                  Share your channel or brand details to start your first edit.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#f5f5f5] border border-[#e8e8e8] text-sm text-[#0d0d0d] focus:outline-none focus:border-[#f28713]"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="Work Email"
                    className="w-full px-4 py-3 rounded-xl bg-[#f5f5f5] border border-[#e8e8e8] text-sm text-[#0d0d0d] focus:outline-none focus:border-[#f28713]"
                  />
                  <input
                    type="text"
                    value={form.channel}
                    onChange={(e) =>
                      setForm({ ...form, channel: e.target.value })
                    }
                    placeholder="YouTube / TikTok / IG URL"
                    className="w-full px-4 py-3 rounded-xl bg-[#f5f5f5] border border-[#e8e8e8] text-sm text-[#0d0d0d] focus:outline-none focus:border-[#f28713]"
                  />
                  <select
                    value={form.goal}
                    onChange={(e) => setForm({ ...form, goal: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#f5f5f5] border border-[#e8e8e8] text-sm text-[#0d0d0d] focus:outline-none focus:border-[#f28713]"
                  >
                    <option>Short-Form Growth</option>
                    <option>YouTube Long-Form Editing</option>
                    <option>Social &amp; Paid Ad Creatives</option>
                    <option>Full Content Strategy + Editing</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#f28713] hover:bg-[#0d0d0d] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Inquiry →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

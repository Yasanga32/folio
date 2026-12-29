"use client";

/**
 * Developer & IT Template #5 — Sevora (Refined Brand & Product Design Partner)
 * Featuring dynamic typewriter headline animation, cinematic monochrome founder portrait,
 * floating frosted glass project availability card, continuous moving brand logos marquee,
 * curated case studies, articles, and interactive project inquiry modal.
 */

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

/* --- Moving Brand Logos Matching Reference Screenshot --- */

function AgentifyLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
          <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4zm-2 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm4 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-2-9a2 2 0 0 0-2 2v1h4V6a2 2 0 0 0-2-2z" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        Agentify
      </span>
    </div>
  );
}

function TodoFusionLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
          <path d="M4 4h16v4H14v12h-4V8H4V4z" />
          <path d="M19 13l-4 4 4 4v-8z" opacity="0.6" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        TodoFusion
      </span>
    </div>
  );
}

function IdentifyLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
          <path d="M11 2h2v7.17l5.07-5.07 1.41 1.41L14.41 10.6l7.18 1.92-.52 1.93-7.18-1.92 5.07 5.07-1.41 1.41L12.48 13.93V22h-2v-8.07l-5.07 5.07-1.41-1.41 5.07-5.07L1.89 10.6l.52-1.93 7.18 1.92-5.07-5.07 1.41-1.41L11 9.17V2z" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        Identify
      </span>
    </div>
  );
}

function NexusAiLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-2">
          <path d="M12 3l9 16H3l9-16z" strokeLinejoin="round" />
          <path d="M12 9l4 7H8l4-7z" strokeLinejoin="round" opacity="0.7" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        Nexus AI
      </span>
    </div>
  );
}

function LandifyLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-[2.5]">
          <path d="M5 8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8z" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        Landify
      </span>
    </div>
  );
}

function FlexifyLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-2">
          <rect x="3" y="3" width="12" height="12" rx="3" />
          <rect x="9" y="9" width="12" height="12" rx="3" strokeDasharray="3 3" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        Flexify
      </span>
    </div>
  );
}

function CortexLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" opacity="0.8" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        Cortex
      </span>
    </div>
  );
}

function CollabOsLogo({ className = "h-5" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-neutral-900 text-white flex items-center justify-center shadow-2xs group-hover:bg-black transition-colors">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
          <circle cx="8" cy="8" r="4" opacity="0.7" />
          <circle cx="16" cy="8" r="4" opacity="0.7" />
          <circle cx="12" cy="16" r="4" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-neutral-900 text-base font-sans group-hover:text-black">
        CollabOS
      </span>
    </div>
  );
}

/* --- Brand Marquee Dataset --- */
const BRAND_LOGOS = [
  { id: "agentify", name: "Agentify", component: <AgentifyLogo /> },
  { id: "todofusion", name: "TodoFusion", component: <TodoFusionLogo /> },
  { id: "identify", name: "Identify", component: <IdentifyLogo /> },
  { id: "nexusai", name: "Nexus AI", component: <NexusAiLogo /> },
  { id: "landify", name: "Landify", component: <LandifyLogo /> },
  { id: "flexify", name: "Flexify", component: <FlexifyLogo /> },
  { id: "cortex", name: "Cortex", component: <CortexLogo /> },
  { id: "collabos", name: "CollabOS", component: <CollabOsLogo /> },
];

/* --- Words list for the dynamic typewriter effect --- */
const TYPED_WORDS = [
  "brands",
  "websites",
  "interfaces",
  "products",
  "identities",
];

/* --- Case Studies Data --- */
interface Project {
  id: string;
  name: string;
  title: string;
  client: string;
  year: string;
  category: string;
  headline: string;
  description: string;
  metrics: string;
  image: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: "brandora",
    name: "Brandora",
    title: "Brandora Design Collective",
    client: "Brandora Studio",
    year: "2025",
    category: "Brand & Digital Experience",
    headline: "Design Better, Faster, Smarter for high-growth ventures",
    description:
      "Created an all-encompassing identity system, warm photography direction, and an interactive Framer website designed for modern creative teams and ambitious founders.",
    metrics: "3.2x Conversion · $8M Seed",
    image: "/images/developers/sevora/brandora-studio.jpg",
  },
  {
    id: "nivora",
    name: "Nivora",
    title: "Nivora Fashion & Culture",
    client: "Nivora Global",
    year: "2025",
    category: "Editorial & Digital Storefront",
    headline: "Design For Everyone — Bold typographic ecommerce platform",
    description:
      "Architected a high-contrast editorial digital storefront with custom typography, iridescent gradients, immersive hover interactions, and sub-second page transitions.",
    metrics: "+185% Engagement · Paris Fashion Week",
    image: "/images/developers/sevora/nivora-portrait.jpg",
  },
  {
    id: "codify",
    name: "Codify",
    title: "Codify Agency Platform",
    client: "Codify Agency",
    year: "2024",
    category: "Agency Brand & Systems",
    headline: "Elevating Your Brand with Innovative Design and Next.js Architecture",
    description:
      "Reimagined agency identity, multi-page showcase portfolio, and custom proposal client portal with real-time project estimate calculators.",
    metrics: "45+ Enterprise Clients · Los Angeles",
    image: "/images/optic-service-1.jpg",
  },
  {
    id: "neutra",
    name: "Neutra",
    title: "Neutra Software Systems",
    client: "Neutra Labs",
    year: "2024",
    category: "Enterprise Brand & 3D Web",
    headline: "Design for ambitious software companies leading category disruption",
    description:
      "Blended 3D reflective chrome visualizations with a restrained, dark editorial interface, increasing enterprise demo request conversion by 140%.",
    metrics: "140% Demo Requests · $22M Series B",
    image: "/images/developers/sevora/neutra-chrome.jpg",
  },
  {
    id: "snapkit",
    name: "Snapkit",
    title: "Snapkit Marketplace",
    client: "Snapkit Digital",
    year: "2024",
    category: "Digital Products & Marketplace",
    headline: "Premium Templates for Next, Framer & Figma",
    description:
      "Designed an intuitive, high-speed digital asset store with live component previews, instant code copy snippets, and seamless Stripe billing.",
    metrics: "12,000+ Downloads · Top 3 ProductHunt",
    image: "/images/developers/athos/cards/case-ecommerce.jpg",
  },
  {
    id: "todofusion",
    name: "Todofusion",
    title: "TodoFusion Productivity OS",
    client: "TodoFusion Inc.",
    year: "2024",
    category: "SaaS Product Design",
    headline: "Boost Your Productivity with keyboard-first task velocity",
    description:
      "Engineered an ultra-clean, spatial task management suite with custom shortcuts, ambient gradient widgets, and real-time collaboration canvas.",
    metrics: "60k+ MAU · 4.9 App Store",
    image: "/images/developers/athos/cards/case-streaming.jpg",
  },
];

/* --- Articles Data --- */
interface Article {
  id: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
}

const ARTICLES_DATA: Article[] = [
  {
    id: "velocity",
    title: "Designing for Velocity: Why Speed is a Brand Feature",
    date: "Oct 2026",
    readTime: "4 min read",
    excerpt:
      "How sub-second response times, snappy micro-interactions, and visual clarity communicate product competence to early adopters.",
  },
  {
    id: "typography",
    title: "The Power of Editorial Serif Typography in Tech Branding",
    date: "Sep 2026",
    readTime: "6 min read",
    excerpt:
      "Balancing modern minimalist layout architecture with timeless editorial serifs to stand out in a sea of generic SaaS sans-serifs.",
  },
  {
    id: "systems",
    title: "Building Scalable Design Token Systems for High-Growth Startups",
    date: "Aug 2026",
    readTime: "8 min read",
    excerpt:
      "A pragmatic framework for keeping Figma styles, Tailwind variables, and code components synchronized as engineering velocity scales.",
  },
];

export default function DeveloperTemplateFiveShowcase() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isHeartLiked, setIsHeartLiked] = useState(false);

  // Typewriter text state
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect loop
  useEffect(() => {
    const fullWord = TYPED_WORDS[wordIndex];
    const typingSpeed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing characters
        setCurrentText(fullWord.slice(0, currentText.length + 1));
        if (currentText.length + 1 === fullWord.length) {
          // Pause when word is completely typed
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        // Deleting characters
        setCurrentText(fullWord.slice(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % TYPED_WORDS.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex]);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFE] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white relative overflow-x-hidden">
      {/* Top Navbar from system */}
      <Navbar />

      {/* Subtle Micro-mesh Dot Grid Background */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />

      {/* Main Page Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* ================================================================ */}
        {/* IN-PAGE NAVIGATION BAR (Sevora Brand Header) */}
        {/* ================================================================ */}
        <header className="pt-6 sm:pt-8 flex items-center justify-between">
          {/* Sevora Brand Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="Sevora Home"
          >
            {/* Geometric Stylized 'S' Logo */}
            <div className="w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 32 32" className="w-7 h-7 fill-neutral-950">
                <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 4.5c4.694 0 8.5 3.806 8.5 8.5 0 2.227-.855 4.256-2.264 5.773l-12.01-12.01A8.455 8.455 0 0 1 16 6.5zm-8.5 9.5c0-2.227.855-4.256 2.264-5.773l12.01 12.01A8.455 8.455 0 0 1 16 25.5c-4.694 0-8.5-3.806-8.5-8.5z" />
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tight text-neutral-950 font-sans group-hover:opacity-80 transition-opacity">
              Sevora
            </span>
          </button>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <button
              onClick={() => scrollToSection("home")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "home" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "about" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "projects" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("articles")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "articles" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Articles
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "contact" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Button: Let's talk ↗ */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-all active:scale-95 shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Let&apos;s talk</span>
            <span className="text-xs">↗</span>
          </button>
        </header>

        {/* ================================================================ */}
        {/* MAIN HERO CARD (EXACT LAYOUT FROM REFERENCE SCREENSHOT) */}
        {/* ================================================================ */}
        <section
          id="home"
          className="mt-8 sm:mt-12 rounded-[32px] sm:rounded-[44px] bg-[#F7F7F8] border border-neutral-300/60 shadow-sm relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px] sm:min-h-[620px] items-stretch">
            {/* Left Column: Headline, Typewriter, Subtitle, Buttons, Metrics */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between z-10">
              <div>
                {/* Headline with Typewriter Motion */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] text-neutral-950 leading-[1.1]">
                  <span className="font-serif font-normal block text-neutral-950">
                    Craft better
                  </span>
                  <span className="font-serif font-normal block mt-1">
                    <span className="font-serif font-medium text-neutral-950">
                      {currentText}
                    </span>
                    <span className="font-serif text-neutral-400 font-normal italic">
                      , faster
                    </span>
                    {/* Blinking Cursor */}
                    <span className="inline-block w-[3px] h-9 sm:h-14 bg-neutral-950 ml-1.5 align-middle animate-pulse" />
                  </span>
                </h1>

                {/* Subtitle Matching Screenshot */}
                <p className="mt-6 text-base sm:text-lg text-neutral-600 max-w-md font-normal leading-relaxed">
                  I design refined brands, websites, and interfaces for ambitious founders and creative teams.
                </p>

                {/* Action CTA Buttons Matching Screenshot */}
                <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="px-6 py-3.5 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md cursor-pointer"
                  >
                    View projects
                  </button>

                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3.5 rounded-full bg-white/80 border border-neutral-200/90 text-neutral-800 text-sm font-medium hover:border-neutral-400 hover:bg-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xs cursor-pointer"
                  >
                    Get in touch
                  </button>
                </div>
              </div>

              {/* Metrics Row Matching Screenshot: 30+ Projects, 8yr Experience, 40+ Clients */}
              <div className="mt-14 pt-8 border-t border-neutral-200/70 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 font-serif">
                    30+
                  </div>
                  <div className="text-xs text-neutral-500 font-normal mt-1">
                    Projects completed
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 font-serif">
                    8yr
                  </div>
                  <div className="text-xs text-neutral-500 font-normal mt-1">
                    Experience
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950 font-serif">
                    40+
                  </div>
                  <div className="text-xs text-neutral-500 font-normal mt-1">
                    Happy clients
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Monochrome Portrait + Floating Frosted Glass Card */}
            <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-full flex items-end justify-center lg:justify-end overflow-hidden">
              {/* Founder Portrait Artwork */}
              <div className="relative w-full h-full min-h-[460px] lg:min-h-full">
                <Image
                  src="/images/developers/sevora/portrait_hq.jpg"
                  alt="Founder & Creative Director"
                  fill
                  priority
                  className="object-cover object-top lg:object-right-top grayscale"
                />
              </div>

              {/* Floating Frosted Glass Card Overlapping Bottom Right */}
              <div
                onClick={() => setIsModalOpen(true)}
                className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 left-6 sm:left-auto sm:w-[340px] z-20 p-5 rounded-2xl bg-black/55 backdrop-blur-xl border border-white/20 shadow-2xl transition-all hover:bg-black/65 cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
                      Select project
                    </span>
                    <h3 className="text-base font-semibold text-white mt-0.5">
                      Available for projects
                    </h3>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Share a few details, and I&apos;ll get back with a clear direction.
                    </p>
                  </div>

                  {/* Square Arrow Button ↗ */}
                  <div className="w-11 h-11 rounded-xl bg-white text-neutral-950 flex items-center justify-center font-bold text-base shrink-0 group-hover:scale-105 active:scale-95 transition-transform shadow-md">
                    ↗
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* CONTINUOUS MOVING BRAND LOGOS MARQUEE */}
        {/* MATCHING REFERENCE SCREENSHOT (Agentify, TodoFusion, Identify, etc.) */}
        {/* ================================================================ */}
        <section className="mt-12 sm:mt-16 w-full overflow-hidden relative py-6">
          {/* Edge Dissolve Masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-r from-[#FDFDFE] via-[#FDFDFE]/80 to-transparent z-20" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-l from-[#FDFDFE] via-[#FDFDFE]/80 to-transparent z-20" />

          {/* Infinite Horizontal Running Track */}
          <div className="flex items-center gap-14 sm:gap-20 w-max animate-scroll-left hover:[animation-play-state:paused] cursor-pointer">
            {/* Array 1 */}
            {BRAND_LOGOS.map((brand, i) => (
              <div key={`brand-1-${brand.id}-${i}`} className="shrink-0">
                {brand.component}
              </div>
            ))}

            {/* Array 2 for 100% Seamless Looping */}
            {BRAND_LOGOS.map((brand, i) => (
              <div key={`brand-2-${brand.id}-${i}`} className="shrink-0">
                {brand.component}
              </div>
            ))}

            {/* Array 3 for Wide Screen Seamless Flow */}
            {BRAND_LOGOS.map((brand, i) => (
              <div key={`brand-3-${brand.id}-${i}`} className="shrink-0">
                {brand.component}
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* BENEFITS SECTION: DISCOVER WHY WE STAND OUT */}
        {/* MATCHING REFERENCE SCREENSHOT (Design Systems, Analytics, Framer Expert) */}
        {/* ================================================================ */}
        <section id="benefits" className="pt-24 sm:pt-32 pb-16 sm:pb-24 border-t border-neutral-200/70">
          {/* Centered Heading & Pill */}
          <div className="text-center max-w-2xl mx-auto px-4">
            <div className="inline-flex items-center justify-center">
              <span className="px-4 py-1 rounded-full bg-white border border-neutral-200/90 text-[11px] font-medium text-neutral-600 shadow-2xs">
                Benefits
              </span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-5xl font-serif font-normal tracking-tight text-neutral-950">
              Discover why we stand out
            </h2>

            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl mx-auto font-normal">
              Designing clean, responsive websites that communicate clearly, guide visitors smoothly, and support meaningful business goals.
            </p>
          </div>

          {/* 3-Column Feature Cards Grid */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* ------------------------------------------------------------ */}
            {/* CARD 1: Clear design systems */}
            {/* ------------------------------------------------------------ */}
            <div className="group rounded-[32px] bg-white border border-neutral-200/80 p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-300 relative">
              {/* Visual Top Preview (Canvas / Component Variants Mockup) */}
              <div className="relative h-[230px] w-full rounded-2xl bg-[#FBFBFC] border border-neutral-200/60 overflow-hidden flex items-center justify-center p-4 select-none">
                {/* Floating Left Vertical Toolbar */}
                <div className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-xs rounded-2xl border border-neutral-200/80 shadow-md p-1.5 flex flex-col items-center gap-3 w-10 z-20">
                  {/* Active Pointer Tool */}
                  <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-900 shadow-2xs">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                      <path d="M4 2l16 11-8.5 1.5L8 22 4 2z" />
                    </svg>
                  </div>
                  {/* Wand / Sparkle Tool */}
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-neutral-400 hover:text-neutral-900 transition-colors">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-2">
                      <path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.5-6.5l-2.5 2.5m-8 8l-2.5 2.5m0-13l2.5 2.5m8 8l2.5 2.5" />
                    </svg>
                  </div>
                  {/* Ellipse Tool */}
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-neutral-400 hover:text-neutral-900 transition-colors">
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-current" />
                  </div>
                  {/* Text 'T' Tool */}
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-neutral-400 font-serif font-bold text-sm hover:text-neutral-900 transition-colors">
                    T
                  </div>
                </div>

                {/* Floating Black Pointer Arrow Cursor */}
                <div className="absolute left-1 top-1/2 -translate-y-12 z-30 pointer-events-none transition-transform duration-500 ease-out group-hover:translate-x-3 group-hover:translate-y-2">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-black drop-shadow-md stroke-white stroke-[0.8]">
                    <path d="M4 2l16 11-8.5 1.5L8 22 4 2z" />
                  </svg>
                </div>

                {/* Canvas Artboard Box with Corner Resize Handles */}
                <div className="relative ml-8 w-full max-w-[240px] h-[190px] bg-white rounded-xl border border-neutral-300/80 p-3 shadow-2xs flex flex-col justify-between">
                  {/* 4 Corner Resize Handles */}
                  <div className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-neutral-400 rounded-2xs" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-white border border-neutral-400 rounded-2xs" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-neutral-400 rounded-2xs" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-neutral-400 rounded-2xs" />

                  {/* Design System Button Variants Stack */}
                  <div className="space-y-2 pt-1">
                    {/* Primary Button */}
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-[10px] text-neutral-500 shrink-0">
                        👻
                      </div>
                      <div className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 text-neutral-800 text-[11px] font-semibold">
                        Primary
                      </div>
                      <span className="text-[10px] text-neutral-400 font-mono ml-auto">⌘ C</span>
                    </div>

                    {/* Secondary Button (Selected / Active) */}
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-neutral-900 text-white flex items-center justify-center text-[10px] shrink-0">
                        👻
                      </div>
                      <div className="px-4 py-1.5 rounded-full bg-neutral-950 text-white text-[11px] font-semibold shadow-xs group-hover:scale-102 transition-transform">
                        Secondary
                      </div>
                      <span className="text-[10px] text-neutral-400 font-mono ml-auto">⌘ V</span>
                    </div>

                    {/* Outline Button */}
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-[10px] text-neutral-500 shrink-0">
                        👻
                      </div>
                      <div className="px-3.5 py-1.5 rounded-full border border-neutral-400 text-neutral-800 text-[11px] font-semibold">
                        Outline
                      </div>
                      <span className="text-[10px] text-neutral-300 font-mono ml-auto">⌘ D</span>
                    </div>

                    {/* Ghost Button */}
                    <div className="flex items-center gap-2 opacity-50">
                      <div className="w-6 h-6 rounded-full bg-neutral-50 flex items-center justify-center text-[10px] text-neutral-400 shrink-0">
                        👻
                      </div>
                      <div className="px-3.5 py-1.5 rounded-full text-neutral-400 text-[11px] font-medium">
                        Ghost
                      </div>
                    </div>
                  </div>
                </div>

                {/* Soft bottom fade */}
                <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#FBFBFC] to-transparent pointer-events-none" />
              </div>

              {/* Card Text Content */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-neutral-950 tracking-tight">
                  Clear design systems
                </h3>
                <p className="mt-2.5 text-sm text-neutral-500 font-normal leading-relaxed">
                  Elevate your B2B brand with specialized design expertise, enhancing industry presence.
                </p>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* CARD 2: Websites built to perform */}
            {/* ------------------------------------------------------------ */}
            <div className="group rounded-[32px] bg-white border border-neutral-200/80 p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-300 relative">
              {/* Visual Top Preview (Analytics & Performance Chart) */}
              <div className="relative h-[230px] w-full rounded-2xl bg-[#FBFBFC] border border-neutral-200/60 overflow-hidden flex flex-col justify-end p-0 select-none">
                {/* Floating Tooltip Card */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-48 bg-white/95 backdrop-blur-xs rounded-xl border border-neutral-200/90 shadow-md p-3.5 z-20 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <span className="text-[10px] text-neutral-400 font-medium block mb-2">
                    Aug 3, 2026
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-neutral-400 shrink-0" />
                        <span className="text-neutral-600 font-normal">Unique Visitors</span>
                      </div>
                      <span className="font-semibold text-neutral-950 tabular-nums">9,706</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-neutral-700 shrink-0" />
                        <span className="text-neutral-600 font-normal">Total Pageviews</span>
                      </div>
                      <span className="font-semibold text-neutral-950 tabular-nums">6,816</span>
                    </div>
                  </div>
                </div>

                {/* SVG Waves & Graph Line Area */}
                <div className="relative w-full h-36">
                  <svg viewBox="0 0 300 140" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="waveGradientFront" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="waveGradientBack" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Back Wave Line & Fill */}
                    <path
                      d="M0 110 Q 50 60, 100 85 T 200 65 T 300 90 L 300 140 L 0 140 Z"
                      fill="url(#waveGradientBack)"
                    />
                    <path
                      d="M0 110 Q 50 60, 100 85 T 200 65 T 300 90"
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                    />

                    {/* Front Sharp Performance Trend Line & Fill */}
                    <path
                      d="M0 125 L 40 80 L 80 100 L 150 40 L 220 85 L 260 55 L 300 110 L 300 140 L 0 140 Z"
                      fill="url(#waveGradientFront)"
                    />
                    <path
                      d="M0 125 L 40 80 L 80 100 L 150 40 L 220 85 L 260 55 L 300 110"
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Circular Data Nodes on Peaks */}
                    {/* Node 1 */}
                    <circle cx="40" cy="80" r="5" fill="#FFFFFF" stroke="#64748b" strokeWidth="2" />
                    <circle cx="40" cy="80" r="2" fill="#64748b" />

                    {/* Peak Node under Tooltip */}
                    <circle cx="150" cy="40" r="6" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
                    <circle cx="150" cy="40" r="2.5" fill="#334155" />

                    {/* Node 3 */}
                    <circle cx="260" cy="55" r="5" fill="#FFFFFF" stroke="#64748b" strokeWidth="2" />
                    <circle cx="260" cy="55" r="2" fill="#64748b" />
                  </svg>
                </div>

                {/* Soft bottom fade */}
                <div className="absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-[#FBFBFC] to-transparent pointer-events-none" />
              </div>

              {/* Card Text Content */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-neutral-950 tracking-tight">
                  Websites built to perform
                </h3>
                <p className="mt-2.5 text-sm text-neutral-500 font-normal leading-relaxed">
                  Dominate search results with our precision-tailored sites designed for top rankings and visibility.
                </p>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* CARD 3: Framer-ready execution */}
            {/* ------------------------------------------------------------ */}
            <div className="group rounded-[32px] bg-white border border-neutral-200/80 p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-300 relative">
              {/* Visual Top Preview (Framer Agency Card & Message Notification) */}
              <div className="relative h-[230px] w-full rounded-2xl bg-[#FBFBFC] border border-neutral-200/60 overflow-hidden p-3.5 select-none flex flex-col justify-between">
                {/* Top Row: Floating notification pill + Heart bookmark button */}
                <div className="flex items-center justify-between">
                  {/* Notification Pill */}
                  <div className="bg-white/95 backdrop-blur-xs rounded-full border border-neutral-200/90 shadow-2xs px-2.5 py-1 flex items-center gap-2 max-w-max transition-transform group-hover:translate-x-0.5">
                    <div className="w-5 h-5 rounded-full overflow-hidden shrink-0 relative bg-neutral-200 ring-1 ring-neutral-300">
                      <Image
                        src="/images/developers/maya-portrait.jpg"
                        alt="User"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-neutral-800 leading-tight block">
                        Just sent you a message!
                      </span>
                      <span className="text-[8px] text-neutral-400 font-normal leading-tight block">
                        45 mins ago
                      </span>
                    </div>
                  </div>

                  {/* Heart Bookmark Button */}
                  <button
                    type="button"
                    onClick={() => setIsHeartLiked(!isHeartLiked)}
                    className={`w-7 h-7 rounded-full bg-white border border-neutral-200/90 shadow-2xs flex items-center justify-center transition-all cursor-pointer ${
                      isHeartLiked ? "text-rose-500 scale-110" : "text-neutral-400 hover:text-rose-500 hover:scale-105"
                    }`}
                    aria-label="Save template"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className={`w-3.5 h-3.5 ${isHeartLiked ? "fill-rose-500 stroke-rose-500" : "fill-none stroke-current stroke-2"}`}
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                </div>

                {/* Framer Agency Card in Center */}
                <div className="bg-white rounded-xl border border-neutral-200/90 shadow-sm p-3 mt-1.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                  {/* Badges Row */}
                  <div className="flex items-center gap-1.5">
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-bold text-[8px] tracking-wider uppercase px-2 py-0.5 rounded-sm">
                      Available
                    </span>
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-[8px] tracking-wider uppercase px-2 py-0.5 rounded-sm flex items-center gap-1">
                      <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current">
                        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
                      </svg>
                      Framer Expert
                    </span>
                  </div>

                  {/* Agency Profile */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-6 h-6 rounded-full bg-neutral-950 text-white flex items-center justify-center font-serif font-bold text-xs shrink-0 shadow-2xs">
                      S
                    </div>
                    <div>
                      <span className="text-xs font-bold text-neutral-950 font-sans block leading-tight">
                        Codify Agency
                      </span>
                      <span className="text-[9px] text-neutral-400 font-normal block leading-tight">
                        ⊙ Los Angeles, CA
                      </span>
                    </div>
                  </div>

                  {/* Miniature Portfolio Previews */}
                  <div className="grid grid-cols-3 gap-1.5 mt-2.5 relative">
                    <div className="h-8 rounded-sm bg-neutral-900 border border-neutral-700/40 overflow-hidden relative p-1 flex flex-col justify-between">
                      <div className="w-3 h-0.5 bg-neutral-600 rounded-full" />
                      <div className="w-full h-3 bg-gradient-to-t from-neutral-800 to-transparent rounded-2xs" />
                    </div>
                    <div className="h-8 rounded-sm bg-neutral-900 border border-neutral-700/40 overflow-hidden relative p-1 flex flex-col justify-between">
                      <div className="w-4 h-0.5 bg-indigo-500 rounded-full" />
                      <div className="w-full h-3 bg-gradient-to-t from-indigo-950 to-transparent rounded-2xs" />
                    </div>
                    <div className="h-8 rounded-sm bg-neutral-900 border border-neutral-700/40 overflow-hidden relative p-1 flex flex-col justify-between">
                      <div className="w-3 h-0.5 bg-neutral-600 rounded-full" />
                      <div className="w-full h-3 bg-gradient-to-t from-neutral-800 to-transparent rounded-2xs" />
                    </div>

                    {/* Floating Accepting Projects Pill */}
                    <div className="absolute -bottom-1.5 right-0 bg-white/95 backdrop-blur-xs border border-neutral-200/90 shadow-2xs rounded-full px-1.5 py-0.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                      <span className="text-[8px] text-neutral-600 font-medium whitespace-nowrap">
                        Accepting projects
                      </span>
                    </div>
                  </div>
                </div>

                {/* Soft bottom fade */}
                <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-[#FBFBFC] to-transparent pointer-events-none" />
              </div>

              {/* Card Text Content */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-neutral-950 tracking-tight">
                  Framer-ready execution
                </h3>
                <p className="mt-2.5 text-sm text-neutral-500 font-normal leading-relaxed">
                  Expand and flourish with Framer&apos;s innovation and design expertise, propelling your success.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* SELECTED WORK: PROJECTS WITH CLARITY */}
        {/* MATCHING REFERENCE SCREENSHOT (Brandora, Nivora, Codify, Neutra, Snapkit, Todofusion) */}
        {/* ================================================================ */}
        <section id="projects" className="pt-24 sm:pt-32 pb-20 border-t border-neutral-200/70">
          {/* Centered Heading & Pill */}
          <div className="text-center max-w-2xl mx-auto px-4 mb-16 sm:mb-20">
            <div className="inline-flex items-center justify-center">
              <span className="px-4 py-1 rounded-full bg-white border border-neutral-200/90 text-[11px] font-medium text-neutral-600 shadow-2xs">
                Selected work
              </span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-5xl font-serif font-normal tracking-tight text-neutral-950">
              Projects with clarity
            </h2>

            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl mx-auto font-normal">
              A curated collection of brand, web, and product design work created for modern teams.
            </p>
          </div>

          {/* 2-Column Responsive Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {/* ------------------------------------------------------------ */}
            {/* 1. BRANDORA */}
            {/* ------------------------------------------------------------ */}
            <div
              onClick={() => setSelectedProject(PROJECTS_DATA[0])}
              className="group cursor-pointer flex flex-col select-none"
            >
              <div className="rounded-[32px] sm:rounded-[36px] overflow-hidden border border-neutral-200/80 shadow-xs hover:shadow-2xl hover:border-neutral-300 transition-all duration-500 ease-out p-4 sm:p-6 bg-gradient-to-br from-[#fed7aa]/35 via-[#ffedd5]/50 to-[#fecdd3]/30 min-h-[380px] sm:min-h-[440px] flex flex-col justify-between relative">
                {/* Inner Browser Sheet */}
                <div className="w-full h-full bg-white rounded-2xl shadow-md border border-neutral-200/80 p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative">
                  {/* Browser Bar */}
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-950" />
                      <span className="font-bold text-xs text-neutral-900 font-sans tracking-tight">Brandora</span>
                    </div>
                    <div className="px-2.5 py-0.5 rounded-full bg-neutral-950 text-white text-[9px] font-semibold">
                      Start project
                    </div>
                  </div>

                  {/* Headline & CTA */}
                  <div className="my-auto pt-3">
                    <div className="text-lg sm:text-2xl font-serif font-bold text-neutral-950 leading-tight">
                      Design Better,
                      <span className="block font-normal text-neutral-500">Faster, Smarter</span>
                    </div>
                    <div className="mt-2.5 inline-block px-3 py-1 rounded-full bg-neutral-950 text-white text-[9px] font-semibold">
                      Book a call
                    </div>

                    {/* Creative Studio Photo */}
                    <div className="mt-4 relative w-full h-32 sm:h-44 rounded-xl overflow-hidden bg-neutral-100 shadow-2xs">
                      <Image
                        src="/images/developers/sevora/brandora-studio.jpg"
                        alt="Brandora Studio"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Label Row */}
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-black transition-colors">
                  Brandora
                </span>
                <span className="text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm font-semibold">
                  ↗
                </span>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* 2. NIVORA */}
            {/* ------------------------------------------------------------ */}
            <div
              onClick={() => setSelectedProject(PROJECTS_DATA[1])}
              className="group cursor-pointer flex flex-col select-none"
            >
              <div className="rounded-[32px] sm:rounded-[36px] overflow-hidden border border-lime-400/50 shadow-xs hover:shadow-2xl hover:border-lime-400 transition-all duration-500 ease-out p-0 bg-gradient-to-br from-[#84cc16] via-[#a3e635] to-[#4ade80] min-h-[380px] sm:min-h-[440px] flex flex-col justify-between relative">
                {/* Full Bleed Editorial Photo with Green Studio Glow */}
                <Image
                  src="/images/developers/sevora/nivora-portrait.jpg"
                  alt="Nivora Fashion"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95 contrast-110"
                />

                {/* Ambient Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/40 z-10" />

                {/* Inner Content */}
                <div className="relative z-20 h-full p-6 sm:p-8 flex flex-col justify-between">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
                      NIVORA
                    </span>
                    <span className="text-[10px] text-white/70 tracking-widest font-mono uppercase">
                      LOOKBOOK 2026
                    </span>
                  </div>

                  {/* Center High-Energy Typography */}
                  <div className="font-sans font-black tracking-tighter text-3xl sm:text-5xl lg:text-6xl text-white uppercase leading-[0.88] my-auto text-center drop-shadow-md">
                    <div>DESIGN</div>
                    <div>FOR</div>
                    <div className="bg-gradient-to-r from-purple-300 via-indigo-200 to-white bg-clip-text text-transparent">
                      EVERYONE
                    </div>
                  </div>

                  {/* Bottom Tagline & CTA */}
                  <div className="text-center">
                    <p className="text-[9px] sm:text-[10px] text-neutral-300 tracking-wider font-mono uppercase">
                      HOME TO ICONIC BRANDS, UNVEILING WHAT YOU WANT TO BE.
                    </p>
                    <div className="mt-2.5 inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-semibold border border-white/30 hover:bg-white/30 transition-colors">
                      EXPLORE LOOKBOOK ↗
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Label Row */}
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-black transition-colors">
                  Nivora
                </span>
                <span className="text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm font-semibold">
                  ↗
                </span>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* 3. CODIFY */}
            {/* ------------------------------------------------------------ */}
            <div
              onClick={() => setSelectedProject(PROJECTS_DATA[2])}
              className="group cursor-pointer flex flex-col select-none"
            >
              <div className="rounded-[32px] sm:rounded-[36px] overflow-hidden border border-[#244734] shadow-xs hover:shadow-2xl hover:border-emerald-700/60 transition-all duration-500 ease-out p-4 sm:p-6 bg-[#183023] min-h-[380px] sm:min-h-[440px] flex flex-col justify-between relative">
                {/* Inner Website Sheet */}
                <div className="w-full h-full bg-white rounded-2xl shadow-md border border-neutral-200/80 p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-neutral-950 text-white flex items-center justify-center text-[9px] font-serif font-bold">
                        S
                      </div>
                      <span className="font-bold text-xs text-neutral-900 font-sans">Codify</span>
                    </div>
                    <div className="px-2.5 py-0.5 rounded-full bg-neutral-950 text-white text-[9px] font-semibold">
                      Schedule a call
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="my-auto pt-3 text-center">
                    <h4 className="text-base sm:text-xl font-serif font-bold text-neutral-950 leading-tight">
                      Elevating Your Brand with Innovative Design
                    </h4>
                    <p className="text-[10px] text-neutral-500 mt-1 max-w-xs mx-auto">
                      High-impact digital identities and web applications crafted for ambitious founders.
                    </p>

                    <div className="mt-2.5 flex items-center justify-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-neutral-950 text-white text-[9px] font-semibold">
                        Schedule a call
                      </span>
                      <span className="px-3 py-1 rounded-full border border-neutral-300 text-neutral-700 text-[9px] font-semibold">
                        View work
                      </span>
                    </div>

                    {/* 4 Multi-Card Gallery Row */}
                    <div className="mt-4 grid grid-cols-4 gap-1.5">
                      <div className="h-16 sm:h-20 rounded-lg bg-neutral-100 overflow-hidden relative border border-neutral-200/70">
                        <Image
                          src="/images/optic-service-1.jpg"
                          alt="Stationery"
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="h-16 sm:h-20 rounded-lg bg-neutral-100 overflow-hidden relative border border-neutral-200/70">
                        <Image
                          src="/images/optic-service-2.jpg"
                          alt="Packaging"
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="h-16 sm:h-20 rounded-lg bg-neutral-900 overflow-hidden relative border border-neutral-800 p-1 flex flex-col justify-between">
                        <span className="w-2 h-0.5 bg-indigo-500 rounded-full" />
                        <div className="w-full h-8 bg-gradient-to-t from-indigo-900/60 to-transparent rounded-xs" />
                      </div>
                      <div className="h-16 sm:h-20 rounded-lg bg-lime-100 overflow-hidden relative border border-lime-200 p-1 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-lime-900 font-mono">POSTER</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Label Row */}
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-black transition-colors">
                  Codify
                </span>
                <span className="text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm font-semibold">
                  ↗
                </span>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* 4. NEUTRA */}
            {/* ------------------------------------------------------------ */}
            <div
              onClick={() => setSelectedProject(PROJECTS_DATA[3])}
              className="group cursor-pointer flex flex-col select-none"
            >
              <div className="rounded-[32px] sm:rounded-[36px] overflow-hidden border border-neutral-800 shadow-xs hover:shadow-2xl hover:border-neutral-700 transition-all duration-500 ease-out p-4 sm:p-6 bg-[#16171b] min-h-[380px] sm:min-h-[440px] flex flex-col justify-between relative">
                {/* Inner Browser Sheet */}
                <div className="w-full h-full bg-white rounded-2xl shadow-md border border-neutral-200/70 p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative">
                  {/* Browser Bar */}
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs text-neutral-900 font-sans tracking-tight">Neutra</span>
                      <span className="text-[9px] text-neutral-400">· Systems</span>
                    </div>
                    <div className="px-2.5 py-0.5 rounded-full bg-neutral-950 text-white text-[9px] font-semibold">
                      Start project
                    </div>
                  </div>

                  {/* Dark Hero Banner with 3D Chrome Floating Shapes */}
                  <div className="my-auto pt-3">
                    <div className="bg-[#1c1d22] rounded-xl p-4 sm:p-5 text-white relative overflow-hidden flex items-center justify-between min-h-[140px] sm:min-h-[170px]">
                      {/* Left Text */}
                      <div className="relative z-10 max-w-[170px] sm:max-w-[210px]">
                        <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                          Design for ambitious software companies
                        </h4>
                        <p className="text-[9px] text-neutral-400 mt-1.5 leading-relaxed">
                          Building category-defining digital identities.
                        </p>
                        <div className="mt-2.5 inline-block px-2.5 py-1 rounded-md bg-orange-500 text-white text-[9px] font-semibold shadow-xs">
                          Book a call ↗
                        </div>
                      </div>

                      {/* 3D Chrome Sculpture Artwork */}
                      <div className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden">
                        <Image
                          src="/images/developers/sevora/neutra-chrome.jpg"
                          alt="Neutra 3D Chrome"
                          fill
                          className="object-cover object-right group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      </div>
                    </div>

                    {/* Bottom Preview */}
                    <div className="mt-3 text-center">
                      <span className="text-[10px] font-bold text-neutral-800">
                        Uncover Our Distinct Features
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Label Row */}
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-black transition-colors">
                  Neutra
                </span>
                <span className="text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm font-semibold">
                  ↗
                </span>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* 5. SNAPKIT */}
            {/* ------------------------------------------------------------ */}
            <div
              onClick={() => setSelectedProject(PROJECTS_DATA[4])}
              className="group cursor-pointer flex flex-col select-none"
            >
              <div className="rounded-[32px] sm:rounded-[36px] overflow-hidden border border-neutral-800 shadow-xs hover:shadow-2xl hover:border-neutral-700 transition-all duration-500 ease-out p-4 sm:p-6 bg-[#0f1013] min-h-[380px] sm:min-h-[440px] flex flex-col justify-between relative">
                {/* Inner Marketplace Sheet */}
                <div className="w-full h-full bg-white rounded-2xl shadow-md border border-neutral-200/70 p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs text-neutral-900 font-sans">Snapkit</span>
                    </div>
                    <div className="px-2.5 py-0.5 rounded-full bg-neutral-950 text-white text-[9px] font-semibold">
                      Sign In
                    </div>
                  </div>

                  {/* Centered Hero with Framing Brackets */}
                  <div className="my-auto pt-2 text-center">
                    <div className="inline-block relative px-4 py-1">
                      <span className="absolute -top-1 -left-1 text-xs text-neutral-400 font-mono">┌</span>
                      <span className="absolute -top-1 -right-1 text-xs text-neutral-400 font-mono">┐</span>
                      <span className="absolute -bottom-1 -left-1 text-xs text-neutral-400 font-mono">└</span>
                      <span className="absolute -bottom-1 -right-1 text-xs text-neutral-400 font-mono">┘</span>

                      <h4 className="text-xs sm:text-base font-bold text-neutral-950 leading-tight">
                        Premium Templates for Next, Framer &amp; Figma
                      </h4>
                    </div>

                    <p className="text-[9px] text-neutral-500 mt-1.5">
                      High-conversion design templates built for modern makers.
                    </p>

                    <div className="mt-2 inline-block px-3 py-1 rounded-full bg-neutral-950 text-white text-[9px] font-semibold">
                      Browse all templates
                    </div>

                    {/* Framer Templates Grid Preview */}
                    <div className="mt-3.5 pt-2.5 border-t border-neutral-100">
                      <div className="text-[9px] font-semibold text-neutral-400 text-left mb-1.5">
                        Framer Templates
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        <div className="h-14 rounded-md bg-neutral-900 p-1 flex flex-col justify-between border border-neutral-800">
                          <span className="w-2 h-0.5 bg-neutral-600 rounded-full" />
                          <div className="w-full h-4 bg-gradient-to-t from-neutral-800 to-transparent rounded-2xs" />
                        </div>
                        <div className="h-14 rounded-md bg-neutral-900 p-1 flex flex-col justify-between border border-neutral-800">
                          <span className="w-3 h-0.5 bg-indigo-500 rounded-full" />
                          <div className="w-full h-4 bg-gradient-to-t from-indigo-950 to-transparent rounded-2xs" />
                        </div>
                        <div className="h-14 rounded-md bg-neutral-900 p-1 flex flex-col justify-between border border-neutral-800">
                          <span className="w-2 h-0.5 bg-neutral-600 rounded-full" />
                          <div className="w-full h-4 bg-gradient-to-t from-neutral-800 to-transparent rounded-2xs" />
                        </div>
                        <div className="h-14 rounded-md bg-neutral-900 p-1 flex flex-col justify-between border border-neutral-800">
                          <span className="w-3 h-0.5 bg-purple-500 rounded-full" />
                          <div className="w-full h-4 bg-gradient-to-t from-purple-950 to-transparent rounded-2xs" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Label Row */}
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-black transition-colors">
                  Snapkit
                </span>
                <span className="text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm font-semibold">
                  ↗
                </span>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* 6. TODOFUSION */}
            {/* ------------------------------------------------------------ */}
            <div
              onClick={() => setSelectedProject(PROJECTS_DATA[5])}
              className="group cursor-pointer flex flex-col select-none"
            >
              <div className="rounded-[32px] sm:rounded-[36px] overflow-hidden border border-indigo-200/60 shadow-xs hover:shadow-2xl hover:border-indigo-300 transition-all duration-500 ease-out p-4 sm:p-6 bg-gradient-to-br from-[#ede9fe] via-[#f5f3ff] to-[#e0e7ff] min-h-[380px] sm:min-h-[440px] flex flex-col justify-between relative">
                {/* Inner SaaS Sheet */}
                <div className="w-full h-full bg-white rounded-2xl shadow-md border border-neutral-200/70 p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3.5 h-3.5 rounded-sm bg-indigo-600 flex items-center justify-center text-[8px] text-white font-bold">
                        T
                      </div>
                      <span className="font-bold text-xs text-neutral-900 font-sans">TodoFusion</span>
                    </div>
                    <div className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[9px] font-semibold">
                      Start Free
                    </div>
                  </div>

                  {/* Headline */}
                  <div className="my-auto pt-2 text-center">
                    <h4 className="text-xs sm:text-base font-bold text-neutral-950 leading-tight">
                      Boost Your Productivity with{" "}
                      <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        TodoFusion
                      </span>
                    </h4>
                    <p className="text-[9px] text-neutral-500 mt-1 max-w-xs mx-auto">
                      Streamline workflows with keyboard-first task velocity and spatial boards.
                    </p>

                    <div className="mt-2 inline-block px-3 py-1 rounded-full bg-indigo-600 text-white text-[9px] font-semibold shadow-xs">
                      Try Free
                    </div>

                    {/* Floating SaaS Dashboard Mockup Window */}
                    <div className="mt-3 bg-neutral-50 rounded-xl border border-neutral-200/80 p-2.5 shadow-sm text-left">
                      {/* Window Traffic Dots */}
                      <div className="flex items-center gap-1 mb-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      </div>

                      <div className="grid grid-cols-12 gap-2 items-center">
                        {/* Sidebar mini */}
                        <div className="col-span-3 space-y-1">
                          <div className="h-2 w-full bg-neutral-200 rounded-2xs" />
                          <div className="h-2 w-3/4 bg-neutral-200 rounded-2xs" />
                          <div className="h-2 w-4/5 bg-neutral-200 rounded-2xs" />
                        </div>

                        {/* Task list */}
                        <div className="col-span-5 space-y-1">
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-2xs bg-indigo-500" />
                            <div className="h-2 w-full bg-indigo-100 rounded-2xs" />
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-2xs bg-neutral-300" />
                            <div className="h-2 w-3/4 bg-neutral-200 rounded-2xs" />
                          </div>
                        </div>

                        {/* Right Widget */}
                        <div className="col-span-4 bg-neutral-900 rounded-lg p-1.5 text-[7px] text-white font-mono">
                          <div className="text-neutral-400 text-[6px]">Analytics</div>
                          <div className="font-bold text-emerald-400">+148%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Label Row */}
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-black transition-colors">
                  Todofusion
                </span>
                <span className="text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm font-semibold">
                  ↗
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ABOUT & PHILOSOPHY SECTION */}
        {/* ================================================================ */}
        <section id="about" className="py-24 border-t border-neutral-200/70">
          <div className="max-w-4xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Design Philosophy
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-serif font-normal tracking-tight text-neutral-950 leading-[1.2]">
              &ldquo;Great design is not how much you can add, but how much you can strip away until only pure clarity remains.&rdquo;
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-neutral-200">
              <div>
                <h3 className="font-semibold text-neutral-950 text-base">Clarity First</h3>
                <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
                  Eliminating interface noise so your value proposition lands with immediate impact on first glance.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-neutral-950 text-base">Execution Velocity</h3>
                <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
                  Iterating fast with daily updates, rapid prototypes, and direct founder collaboration without agency red tape.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-neutral-950 text-base">Production Code</h3>
                <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
                  Delivering clean, responsive Framer and Next.js implementations ready to scale with sub-second speeds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ARTICLES & INSIGHTS SECTION */}
        {/* ================================================================ */}
        <section id="articles" className="py-24 border-t border-neutral-200/70 max-w-4xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Writing & Thoughts
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-normal tracking-tight text-neutral-950">
                Articles
              </h2>
            </div>
          </div>

          <div className="border-t border-neutral-300/80 divide-y divide-neutral-200/90">
            {ARTICLES_DATA.map((article) => (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 group cursor-pointer transition-colors"
              >
                <div>
                  <span className="text-xs text-neutral-400 font-medium">
                    {article.date} · {article.readTime}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-normal text-neutral-700 group-hover:text-neutral-950 transition-colors mt-1">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs text-neutral-500 max-w-xl leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <span className="text-xs font-semibold text-neutral-900 group-hover:translate-x-1 transition-transform shrink-0">
                  Read Essay ↗
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* CONTACT / CTA BANNER SECTION */}
        {/* ================================================================ */}
        <section
          id="contact"
          className="mt-12 rounded-[32px] sm:rounded-[40px] bg-neutral-950 text-white p-10 sm:p-16 lg:p-20 text-center relative overflow-hidden"
        >
          {/* Subtle star particle accents */}
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:28px_28px]" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Let&apos;s Build Together
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-serif font-normal text-white leading-tight">
              Ready to elevate your brand &amp; digital presence?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-400 max-w-md mx-auto">
              Currently booking select projects for this quarter. Let&apos;s review your vision and ship exceptional results.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 rounded-full bg-white text-neutral-950 font-semibold text-sm hover:bg-neutral-100 transition-all hover:scale-105 active:scale-95 shadow-lg cursor-pointer"
              >
                Start a Conversation ↗
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* SEVORA FOOTER */}
        {/* ================================================================ */}
        <footer className="mt-20 py-10 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-neutral-900">Sevora</span>
            <span>· Refined Brand &amp; Digital Design</span>
            <span>· © {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-neutral-950 transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-950 transition-colors"
            >
              X (Twitter)
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-950 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-950 transition-colors"
            >
              Dribbble
            </a>
          </div>
        </footer>
      </div>

      {/* ================================================================ */}
      {/* PROJECT DETAILS MODAL */}
      {/* ================================================================ */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 sm:p-10 shadow-2xl border border-neutral-200 relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-900 text-2xl font-bold cursor-pointer"
            >
              ×
            </button>

            <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">
              {selectedProject.category} · {selectedProject.year}
            </span>

            <h3 className="mt-2 text-2xl sm:text-3xl font-serif font-normal text-neutral-950">
              {selectedProject.title}
            </h3>

            <p className="mt-3 text-sm text-neutral-600 leading-relaxed font-normal">
              {selectedProject.description}
            </p>

            <div className="mt-6 relative rounded-2xl overflow-hidden aspect-[16/9] shadow-sm bg-neutral-100">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover object-center"
              />
            </div>

            <div className="mt-6 p-4 rounded-xl bg-neutral-50 border border-neutral-200/80 flex items-center justify-between">
              <span className="text-xs text-neutral-500 font-medium">Outcome Metric</span>
              <span className="text-sm font-bold font-mono text-neutral-900">{selectedProject.metrics}</span>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-full border border-neutral-200 text-neutral-600 text-xs font-semibold hover:border-neutral-400 cursor-pointer"
              >
                Close Case Study
              </button>
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setIsModalOpen(true);
                }}
                className="px-6 py-2.5 rounded-full bg-neutral-950 text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer"
              >
                Discuss Similar Project ↗
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* ARTICLE READER MODAL */}
      {/* ================================================================ */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl border border-neutral-200 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-900 text-2xl font-bold cursor-pointer"
            >
              ×
            </button>

            <div className="text-xs text-neutral-400 font-medium mb-2">
              {selectedArticle.date} · {selectedArticle.readTime}
            </div>

            <h3 className="text-2xl font-serif font-normal text-neutral-950 leading-tight">
              {selectedArticle.title}
            </h3>

            <p className="mt-4 text-sm text-neutral-600 leading-relaxed font-normal">
              {selectedArticle.excerpt}
            </p>

            <p className="mt-3 text-sm text-neutral-600 leading-relaxed font-normal">
              Clear visual hierarchy and considered typography turn casual visitors into loyal brand advocates. When paired with high-performance Framer animations, software products project enterprise stability from day one.
            </p>

            <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2.5 rounded-full border border-neutral-200 text-neutral-600 text-xs font-semibold hover:border-neutral-400 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedArticle(null);
                  setIsModalOpen(true);
                }}
                className="px-6 py-2.5 rounded-full bg-neutral-950 text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer"
              >
                Work with Sevora ↗
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* START A PROJECT / CONTACT MODAL */}
      {/* ================================================================ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-neutral-200 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => {
                setIsModalOpen(false);
                setFormSubmitted(false);
              }}
              className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-900 text-xl font-bold cursor-pointer"
            >
              ×
            </button>

            {!formSubmitted ? (
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Project Inquiry
                </span>
                <h3 className="mt-1 text-2xl font-serif font-normal text-neutral-950">
                  Let&apos;s build something exceptional
                </h3>
                <p className="mt-2 text-xs text-neutral-500">
                  Tell me about your product, timeline, and goals. I review all inquiries and respond within 24 hours.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">Your Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Julian Thorne"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-neutral-900/30 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">Founder / Work Email</label>
                    <input
                      required
                      type="email"
                      placeholder="julian@venture.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-neutral-900/30 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">Project Category</label>
                    <select className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-neutral-900/30 text-sm bg-white cursor-pointer">
                      <option>Brand Identity &amp; Positioning</option>
                      <option>High-Conversion Web App (Framer / Next.js)</option>
                      <option>Complete Design System Architecture</option>
                      <option>Full Product Redesign &amp; MVP Sprint</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">Project Brief</label>
                    <textarea
                      rows={3}
                      placeholder="Share a brief overview of your product..."
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-neutral-900/30 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-neutral-950 text-white font-semibold text-sm hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer"
                  >
                    Send Inquiry to Sevora ↗
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-900 flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                  ✓
                </div>
                <h4 className="text-xl font-serif font-normal text-neutral-950">Inquiry Received</h4>
                <p className="mt-2 text-sm text-neutral-600 font-normal">
                  Thank you for reaching out. I&apos;ll review your requirements and follow up within 24 hours with an initial overview and availability schedule.
                </p>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-neutral-950 text-white text-xs font-semibold hover:bg-neutral-800 cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Framer Badge */}
      <FramerBadge />
    </div>
  );
}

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
    id: "agentify",
    title: "Agentify AI Workspace",
    client: "Agentify Labs",
    year: "2025",
    category: "Brand & Web Application",
    headline: "Autonomous agent execution suite for software teams",
    description:
      "Crafted full identity system, dark mode design tokens, and a spatial node canvas for multi-agent workflows. Doubled user activation rates within the first 6 weeks.",
    metrics: "2.4x Activation · $16M Series A",
    image: "/images/developers/athos/cards/case-ai.jpg",
  },
  {
    id: "todofusion",
    title: "TodoFusion Productivity OS",
    client: "Fusion Technologies",
    year: "2024",
    category: "Product & Interaction Design",
    headline: "Minimalist task velocity platform with keyboard-first navigation",
    description:
      "Designed an ultra-clean, distraction-free interface with millisecond command palette shortcuts and fluid Framer Motion micro-interactions.",
    metrics: "60k+ MAU · 4.9 App Store",
    image: "/images/developers/athos/cards/case-streaming.jpg",
  },
  {
    id: "nexusai",
    title: "Nexus AI Engine",
    client: "Nexus Research",
    year: "2024",
    category: "Developer Portal & Docs",
    headline: "High-performance inference platform and interactive model playground",
    description:
      "Structured documentation architecture, responsive code playground components, and a modular token system tailored for AI researchers and engineers.",
    metrics: "99.99% Reliability · 35k Stars",
    image: "/images/developers/athos/cards/case-banking.jpg",
  },
  {
    id: "flexify",
    title: "Flexify Design Token Hub",
    client: "Flexify Studio",
    year: "2023",
    category: "Design System & Visual CMS",
    headline: "Continuous design token synchronization between Figma and Next.js",
    description:
      "Engineered automated token pipelines and high-converting marketing landing pages with interactive live preview demos and instant CLI setup.",
    metrics: "+140% Conversion · YC W23",
    image: "/images/developers/athos/cards/case-ecommerce.jpg",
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
        {/* SELECTED PROJECTS SHOWCASE */}
        {/* ================================================================ */}
        <section id="projects" className="pt-24 pb-20 border-t border-neutral-200/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Selected Works
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-serif font-normal tracking-tight text-neutral-950">
                Refined digital craft.
              </h2>
            </div>
            <p className="mt-4 md:mt-0 text-sm text-neutral-500 max-w-md font-normal">
              A curated catalog of venture-backed brand identities, high-growth websites, and interactive product platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {PROJECTS_DATA.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group rounded-3xl bg-[#F7F7F8] border border-neutral-200/80 p-8 sm:p-10 shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-400 font-medium">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-serif font-normal text-neutral-950 group-hover:text-neutral-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed font-normal">
                    {project.headline}
                  </p>

                  {/* Artwork Preview */}
                  <div className="mt-6 relative rounded-2xl overflow-hidden aspect-[16/10] bg-neutral-200 shadow-2xs">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-200/70 flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-900 font-mono">
                    {project.metrics}
                  </span>
                  <span className="text-xs font-semibold text-neutral-900 group-hover:translate-x-1 transition-transform">
                    View Case Study ↗
                  </span>
                </div>
              </div>
            ))}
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

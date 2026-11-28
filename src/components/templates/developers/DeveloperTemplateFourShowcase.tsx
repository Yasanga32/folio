"use client";

/**
 * Developer & IT Template #4 — Athos (Design Partner for Founders)
 * Framer Pro Expert Portfolio Showcase with moving tech stack marquee,
 * interactive project calculator, founder case studies, experience timeline,
 * articles, FAQ accordions, and "Start a Project" modal.
 */

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

/* --- Vector Tech Stack Logos Matching Reference Screenshot --- */

function FigmaIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 57" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
        fill="#1ABCFE"
      />
      <path
        d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
        fill="#0ACF83"
      />
      <path
        d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
        fill="#FF7262"
      />
      <path
        d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
        fill="#F24E1E"
      />
      <path
        d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
        fill="#A259FF"
      />
    </svg>
  );
}

function VwoIcon({ className = "h-5" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center font-bold tracking-tight text-[#4c2d73] text-lg select-none font-sans ${className}`}>
      VWO
    </span>
  );
}

function FaIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div
      className={`rounded-full bg-neutral-950 text-white flex items-center justify-center font-bold text-xs tracking-tighter shadow-xs ${className}`}
    >
      fa/
    </div>
  );
}

function NotionIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.093-.373L17.8 1.83c-.467-.373-1.074-.7-2.195-.606L2.965 2.11c-.42.046-.513.326-.373.56l1.867 1.538zm.84 4.01v13.62c0 .84.42 1.165 1.4 1.12l14.47-.84c.98-.046 1.214-.56 1.214-1.353V6.68c0-.793-.374-1.166-1.168-1.12l-14.75.84c-.793.047-1.166.42-1.166 1.818zm13.444.607c.093.373 0 .746-.374.793l-.84.14v10.495c-.466.28-.98.373-1.446.373-.7 0-1.027-.233-1.633-1.073l-4.76-7.464v7.744l1.493.327c.094.046.14.373 0 .42l-3.92.233c-.093 0-.186-.327 0-.42l1.26-.28V9.387c0-.466-.234-.606-.794-.653l-1.073-.093c-.093-.047-.047-.42.14-.42l4.06-.233 5.087 7.79V9.107l-1.353-.14c-.094-.047-.047-.42.14-.42l3.268-.187z" />
    </svg>
  );
}

function LovableHeartIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none">
      <defs>
        <linearGradient id="lovableGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff5e62" />
          <stop offset="50%" stopColor="#d946ef" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path
        d="M16 27.5C16 27.5 5 20.5 5 12.5C5 8.5 8 5.5 12 5.5C14.2 5.5 15.4 6.8 16 7.8C16.6 6.8 17.8 5.5 20 5.5C24 5.5 27 8.5 27 12.5C27 20.5 16 27.5 16 27.5Z"
        fill="url(#lovableGrad)"
      />
    </svg>
  );
}

function NeonSquaresIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="w-5 h-5 rounded-md bg-[#131316] border border-[#ff416c] shadow-[0_0_8px_rgba(255,65,108,0.35)] absolute -top-1 -left-1" />
      <div className="w-5 h-5 rounded-md bg-[#0a0a0c] border border-[#38ef7d] shadow-[0_0_8px_rgba(56,239,125,0.35)] relative top-1 left-1" />
    </div>
  );
}

function WebflowIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div
      className={`rounded-full bg-[#146EF5] flex items-center justify-center text-white shadow-xs p-1.5 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M19.64 5.25L14.7 18.75H9.38L6.87 11.85L4.35 18.75H0L5.35 5.25H9.72L12.04 11.59L15.28 5.25H19.64Z" />
      </svg>
    </div>
  );
}

function FramerIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
    </svg>
  );
}

function NextJsIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M18.665 21.978C16.766 23.262 14.472 24 12 24 5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12c0 3.193-1.248 6.096-3.287 8.247l-9.843-12.72v-1.4h-1.87v11.746h1.87v-8.472l9.795 12.177zM16.5 6.126h1.87v7.502H16.5V6.126z" />
    </svg>
  );
}

function ReactIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#00d8ff" strokeWidth="1.5">
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(0 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#00d8ff" />
    </svg>
  );
}

function LinearIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M3.486 16.326c-.347-.35-.347-.918 0-1.268l8.528-8.528a.897.897 0 0 1 1.268 0l7.232 7.232a.897.897 0 0 1 0 1.268l-8.528 8.528a.897.897 0 0 1-1.268 0l-7.232-7.232z" />
    </svg>
  );
}

function TypeScriptIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <div className={`rounded-md bg-[#3178c6] text-white font-bold text-[11px] flex items-center justify-center shadow-xs p-1 ${className}`}>
      TS
    </div>
  );
}

/* --- Moving Marquee Icons Dataset --- */
interface TechItem {
  id: string;
  name: string;
  category: string;
  component: React.ReactNode;
}

const TECH_STACK_ITEMS: TechItem[] = [
  { id: "figma-1", name: "Figma", category: "Design System", component: <FigmaIcon /> },
  { id: "vwo-1", name: "VWO", category: "A/B Testing", component: <VwoIcon /> },
  { id: "fa-1", name: "FontAwesome", category: "Iconography", component: <FaIcon /> },
  { id: "notion-1", name: "Notion", category: "Documentation", component: <NotionIcon /> },
  { id: "lovable-1", name: "Lovable", category: "AI UI Prototype", component: <LovableHeartIcon /> },
  { id: "neon-1", name: "Linear / Raycast", category: "Workflows", component: <NeonSquaresIcon /> },
  { id: "webflow-1", name: "Webflow", category: "Visual CMS", component: <WebflowIcon /> },
  { id: "framer-1", name: "Framer", category: "Interactive Canvas", component: <FramerIcon /> },
  { id: "figma-2", name: "Figma Tokens", category: "Design Tokens", component: <FigmaIcon /> },
  { id: "vwo-2", name: "VWO Conversion", category: "Optimization", component: <VwoIcon /> },
  { id: "nextjs-1", name: "Next.js", category: "Production Framework", component: <NextJsIcon /> },
  { id: "react-1", name: "React 19", category: "Interactive UI", component: <ReactIcon /> },
  { id: "linear-1", name: "Linear", category: "Product Cycles", component: <LinearIcon /> },
  { id: "ts-1", name: "TypeScript", category: "Type Safety", component: <TypeScriptIcon /> },
];

/* --- Case Studies Data --- */
interface CaseStudy {
  id: string;
  client: string;
  role: string;
  year: string;
  headline: string;
  description: string;
  metrics: string;
  tags: string[];
  accentColor: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "synthesia",
    client: "Synthesia OS",
    role: "Founding Design Partner",
    year: "2025",
    headline: "AI video generation platform for high-velocity enterprise teams",
    description:
      "Redesigned the core creator canvas, studio editor, and enterprise workspace. Built a unified design system that accelerated sprint velocity by 3x and reduced onboarding drop-off by 42%.",
    metrics: "+185% Trial-to-Paid · $14M ARR",
    tags: ["Product Design", "Design System", "Framer", "Next.js"],
    accentColor: "from-blue-600 to-indigo-600",
  },
  {
    id: "lumen",
    client: "Lumen Capital",
    role: "Brand & Digital Experience Lead",
    year: "2024",
    headline: "Minimalist portfolio hub and LP dashboard for early-stage VC",
    description:
      "Crafted an immersive editorial website with fluid micro-interactions, dark mode transitions, and investor pitch deck presentations built natively in Framer.",
    metrics: "$450M Fund AUM · 80+ Founder Pitches",
    tags: ["Web Design", "Framer Development", "Interactive Prototyping"],
    accentColor: "from-amber-500 to-orange-600",
  },
  {
    id: "veloce",
    client: "Veloce Cloud",
    role: "Lead Product Designer",
    year: "2024",
    headline: "Developer infrastructure platform and high-performance API hub",
    description:
      "Structured documentation architecture, interactive API code playbooks, and self-serve deployment pipelines resulting in massive community adoption.",
    metrics: "40k+ GitHub Stars · 99.99% Reliability",
    tags: ["DevTools UX", "Information Architecture", "TypeScript"],
    accentColor: "from-emerald-500 to-teal-600",
  },
  {
    id: "arcane",
    client: "Arcane 3D",
    role: "Creative Director",
    year: "2023",
    headline: "Spatial 3D design studio showcase and WebGL interactive portfolio",
    description:
      "Partnered with founding creators to build high-converting landing pages featuring Spline 3D embeds, smooth scroll physics, and instant client proposals.",
    metrics: "Awwwards Site of the Day · +310% Inbound Leads",
    tags: ["Creative Direction", "Spline 3D", "Framer Motion"],
    accentColor: "from-purple-500 to-pink-600",
  },
];

/* --- FAQs Data --- */
interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What does working with a Design Partner look like?",
    answer:
      "Unlike traditional agencies with account managers and handoff delays, you collaborate directly with a senior specialist who designs, prototypes, and builds your product with founder speed. Fast feedback, daily Loom videos, and clean Figma/Framer files ready to ship.",
  },
  {
    question: "How fast do projects typically take to deliver?",
    answer:
      "Most core landing pages and MVP design scopes take between 1 to 2 weeks. Full redesigns and multi-page web applications with complete design systems typically take 3 to 4 weeks. Rush turnarounds are also available for YC demo days and fundraising launches.",
  },
  {
    question: "Do you also build the website or just provide Figma files?",
    answer:
      "Both! I provide clean, organized Figma design files as well as production-ready Framer or Next.js implementations with responsive breakpoints, animations, CMS integration, and SEO optimization.",
  },
  {
    question: "What is your pricing model?",
    answer:
      "I work primarily on flat, transparent project sprints with zero surprises. You can use the interactive Project Calculator below to get an instant scope and investment estimate tailored to your exact needs.",
  },
  {
    question: "How do we get started?",
    answer:
      "Click 'Start a Project' or submit your project details in the form. I'll review your scope and follow up within 24 hours with a Loom walkthrough and proposal breakdown.",
  },
];

/* --- Calculator Scope Options --- */
interface ScopeAddon {
  id: string;
  label: string;
  description: string;
  price: number;
  days: number;
}

const CALCULATOR_ADDONS: ScopeAddon[] = [
  {
    id: "pages",
    label: "Extended Multi-Page Scope",
    description: "4-6 additional interior pages (About, Pricing, Docs, Contact)",
    price: 2400,
    days: 4,
  },
  {
    id: "framer",
    label: "Production Framer / Next.js Dev",
    description: "100% responsive, high-speed code, CMS setup, and SEO tags",
    price: 2800,
    days: 5,
  },
  {
    id: "motion",
    label: "Custom Motion & 3D Interactive Physics",
    description: "Framer Motion physics, smooth scroll transitions, and Spline embeds",
    price: 1800,
    days: 3,
  },
  {
    id: "rush",
    label: "Rush Launch Delivery (Fundraising / Demo Day)",
    description: "Priority expedited pipeline for rapid investor launches",
    price: 1600,
    days: -3,
  },
];

export default function DeveloperTemplateFourShowcase() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [marqueeSpeed, setMarqueeSpeed] = useState<"normal" | "fast" | "paused">("normal");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["framer", "motion"]);
  const [selectedPageOption, setSelectedPageOption] = useState<"landing" | "mvp" | "full">("landing");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Calculator calculation
  const basePrice =
    selectedPageOption === "landing" ? 3800 : selectedPageOption === "mvp" ? 5800 : 8900;
  const baseDays =
    selectedPageOption === "landing" ? 7 : selectedPageOption === "mvp" ? 14 : 21;

  const totalCalculatedPrice =
    basePrice +
    selectedAddons.reduce((acc, id) => {
      const item = CALCULATOR_ADDONS.find((a) => a.id === id);
      return acc + (item ? item.price : 0);
    }, 0);

  const totalCalculatedDays = Math.max(
    4,
    baseDays +
      selectedAddons.reduce((acc, id) => {
        const item = CALCULATOR_ADDONS.find((a) => a.id === id);
        return acc + (item ? item.days : 0);
      }, 0)
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#FBFBFC] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white relative overflow-x-hidden">
      {/* Top Navbar from system */}
      <Navbar />

      {/* Ambient Radial Lighting matching Athos screenshot */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Soft slate-grey cloud on the mid-left */}
        <div className="absolute -left-20 top-24 w-[480px] h-[480px] rounded-full bg-neutral-300/35 blur-[120px] mix-blend-multiply opacity-70" />
        {/* Warm subtle amber glow on the bottom-right */}
        <div className="absolute -right-20 top-48 w-[520px] h-[520px] rounded-full bg-amber-100/45 blur-[140px] opacity-80" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* IN-PAGE NAVIGATION BAR (Athos / Framer Pro Expert) */}
        {/* ================================================================ */}
        <header className="pt-6 sm:pt-8 flex items-center justify-between">
          {/* Logo Mark: Curved double stroke in rich indigo-blue gradient */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="Athos Design Home"
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              {/* Fallback to high-res SVG gradient logo or cropped png */}
              <svg viewBox="0 0 32 32" className="w-8 h-8 drop-shadow-xs">
                <defs>
                  <linearGradient id="athosLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3730a3" />
                    <stop offset="60%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <path
                  d="M11 6C11 4.34315 12.3431 3 14 3C15.6569 3 17 4.34315 17 6V16C17 19.3137 14.3137 22 11 22C7.68629 22 5 19.3137 5 16V14C5 12.3431 6.34315 11 8 11C9.65685 11 11 12.3431 11 14V16"
                  stroke="url(#athosLogoGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M21 10C21 8.34315 22.3431 7 24 7C25.6569 7 27 8.34315 27 10V22C27 25.3137 24.3137 28 21 28C17.6863 28 15 25.3137 15 22V20C15 18.3431 16.3431 17 18 17C19.6569 17 21 18.3431 21 20V22"
                  stroke="url(#athosLogoGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
            <span className="font-semibold text-neutral-900 tracking-tight text-base sm:text-lg group-hover:opacity-80 transition-opacity">
              Athos<span className="text-indigo-600 font-bold">.</span>
            </span>
          </button>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600">
            <button
              onClick={() => scrollToSection("case-studies")}
              className={`hover:text-neutral-950 transition-colors ${
                activeTab === "case-studies" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Case Studies
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className={`hover:text-neutral-950 transition-colors ${
                activeTab === "experience" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("blog")}
              className={`hover:text-neutral-950 transition-colors ${
                activeTab === "blog" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Blog
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className={`hover:text-neutral-950 transition-colors ${
                activeTab === "faq" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("proposal")}
              className={`hover:text-neutral-950 transition-colors ${
                activeTab === "proposal" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Proposal
            </button>
            <button
              onClick={() => scrollToSection("calculator")}
              className={`hover:text-neutral-950 transition-colors ${
                activeTab === "calculator" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Calculator
            </button>
          </nav>

          {/* Right Button: Start a Project */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-white border border-neutral-200/90 text-neutral-800 text-sm font-medium hover:border-neutral-400 hover:text-neutral-950 hover:shadow-xs transition-all active:scale-[0.98]"
          >
            Start a Project
          </button>
        </header>

        {/* ================================================================ */}
        {/* HERO SECTION MATCHING REFERENCE SCREENSHOT */}
        {/* ================================================================ */}
        <section id="home" className="pt-16 sm:pt-24 pb-12 sm:pb-16 flex flex-col items-center text-center">
          {/* Circular Avatar + Pro Expert Badge */}
          <div className="relative inline-flex flex-col items-center">
            {/* Circular Photo */}
            <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg border-2 border-white ring-1 ring-neutral-200/80 bg-neutral-100">
              <Image
                src="/images/developers/athos/avatar_hq.jpg"
                alt="Founder & Design Partner"
                fill
                priority
                className="object-cover object-center"
              />
            </div>

            {/* Pro Expert Badge Overlapping Bottom */}
            <div className="-mt-3.5 relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-200/90 shadow-xs text-xs font-semibold text-neutral-900 tracking-tight">
              {/* Framer Lightning Icon */}
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-neutral-950">
                <path d="M9.5 1L2 9h5l-1.5 6L14 7H9l1.5-6z" />
              </svg>
              <span>Pro Expert</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="mt-8 text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.035em] text-neutral-900 leading-[1.12] max-w-3xl">
            Design Partner for Founders
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg md:text-xl text-neutral-500 max-w-xl mx-auto font-normal leading-relaxed">
            Over a decade of experience in building exceptional websites and digital products
          </p>

          {/* Action CTA Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5">
            {/* Primary Dark Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3.5 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-sm flex items-center gap-2.5 cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>Use this Template</span>
            </button>

            {/* Secondary Glass / Light Button */}
            <button
              onClick={() => scrollToSection("calculator")}
              className="px-6 py-3.5 rounded-full bg-white/90 border border-neutral-200/90 text-neutral-800 text-sm font-medium hover:border-neutral-400 hover:bg-neutral-50 hover:text-neutral-950 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xs cursor-pointer"
            >
              Get Athos Plus
            </button>
          </div>

          {/* ================================================================ */}
          {/* CONTINUOUS MOVING TECH STACK ICONS MARQUEE */}
          {/* ================================================================ */}
          <div className="w-full max-w-5xl mx-auto mt-16 sm:mt-24 pt-4 pb-6 overflow-hidden relative">
            {/* Left and Right Fade Masks for Silky Seamless Edge Dissolve */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-r from-[#FBFBFC] via-[#FBFBFC]/80 to-transparent z-20" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-l from-[#FBFBFC] via-[#FBFBFC]/80 to-transparent z-20" />

            {/* Controls Bar for User Delight (Speed & Pause Toggle) */}
            <div className="flex items-center justify-between mb-4 px-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                Powered by Modern Design & Dev Stacks
              </span>
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  onClick={() =>
                    setMarqueeSpeed((prev) =>
                      prev === "normal" ? "fast" : prev === "fast" ? "paused" : "normal"
                    )
                  }
                  className="px-2.5 py-1 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-950 hover:border-neutral-300 text-[11px] font-medium transition-all shadow-2xs"
                  title="Toggle moving marquee motion speed"
                >
                  {marqueeSpeed === "normal" && "⚡ Normal Speed (1x)"}
                  {marqueeSpeed === "fast" && "🚀 Fast Flow (2x)"}
                  {marqueeSpeed === "paused" && "⏸ Paused"}
                </button>
              </div>
            </div>

            {/* Infinite Horizontal Marquee Strip */}
            <div
              className={`flex items-center gap-12 sm:gap-16 w-max ${
                marqueeSpeed === "paused"
                  ? ""
                  : marqueeSpeed === "fast"
                  ? "animate-scroll-left-fast"
                  : "animate-scroll-left"
              } hover:[animation-play-state:paused]`}
            >
              {/* First Array of Tech Items */}
              {TECH_STACK_ITEMS.map((item, index) => (
                <div
                  key={`track-1-${item.id}-${index}`}
                  onMouseEnter={() => setHoveredTech(item.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  className="relative group flex items-center justify-center p-2 rounded-xl transition-transform duration-200 hover:scale-125 cursor-pointer"
                >
                  <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.component}
                  </div>

                  {/* Tooltip on hover */}
                  {hoveredTech === item.name && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-neutral-900 text-white text-[10px] font-medium whitespace-nowrap shadow-md pointer-events-none z-30">
                      {item.name} · {item.category}
                    </div>
                  )}
                </div>
              ))}

              {/* Duplicated Array for 100% Seamless Looping */}
              {TECH_STACK_ITEMS.map((item, index) => (
                <div
                  key={`track-2-${item.id}-${index}`}
                  onMouseEnter={() => setHoveredTech(item.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  className="relative group flex items-center justify-center p-2 rounded-xl transition-transform duration-200 hover:scale-125 cursor-pointer"
                >
                  <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.component}
                  </div>

                  {/* Tooltip on hover */}
                  {hoveredTech === item.name && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-neutral-900 text-white text-[10px] font-medium whitespace-nowrap shadow-md pointer-events-none z-30">
                      {item.name} · {item.category}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* CASE STUDIES SECTION */}
        {/* ================================================================ */}
        <section id="case-studies" className="py-20 border-t border-neutral-200/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Selected Work
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
                Products built for scale.
              </h2>
            </div>
            <p className="mt-3 md:mt-0 text-sm text-neutral-500 max-w-md">
              A curated selection of venture-backed startup platforms, design systems, and high-conversion landing sites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CASE_STUDIES.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-3xl bg-white border border-neutral-200/80 p-8 shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-400 font-medium">
                    <span>{project.role}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold text-neutral-900 group-hover:text-indigo-600 transition-colors">
                    {project.client}
                  </h3>

                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {project.headline}
                  </p>

                  <p className="mt-4 text-xs text-neutral-500 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium">
                    {project.metrics}
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* INTERACTIVE PROJECT CALCULATOR SECTION */}
        {/* ================================================================ */}
        <section id="calculator" className="py-20 border-t border-neutral-200/70">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Transparent Pricing
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
                Interactive Project Calculator
              </h2>
              <p className="mt-3 text-neutral-500 text-sm max-w-lg mx-auto">
                Select your deliverables to get an immediate, transparent estimate for scope and turnaround.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-neutral-200/80 p-8 sm:p-10 shadow-sm">
              {/* Scope Tiers */}
              <div className="mb-8">
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  1. Core Foundation
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "landing", title: "Single Landing Page", subtitle: "Hero, Features, Pricing, CTA", price: "$3,800" },
                    { id: "mvp", title: "MVP Startup Suite", subtitle: "Landing + 3 Core App Pages", price: "$5,800" },
                    { id: "full", title: "Full Scale System", subtitle: "Complete Digital Product UI", price: "$8,900" },
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => setSelectedPageOption(tier.id as "landing" | "mvp" | "full")}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedPageOption === tier.id
                          ? "border-neutral-950 bg-neutral-950 text-white shadow-sm"
                          : "border-neutral-200 bg-neutral-50/60 text-neutral-900 hover:border-neutral-300"
                      }`}
                    >
                      <div className="text-sm font-semibold">{tier.title}</div>
                      <div
                        className={`text-xs mt-1 ${
                          selectedPageOption === tier.id ? "text-neutral-400" : "text-neutral-500"
                        }`}
                      >
                        {tier.subtitle}
                      </div>
                      <div className="mt-3 font-mono font-bold text-sm">{tier.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Addons Checklist */}
              <div className="mb-8">
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  2. Production Enhancements & Capabilities
                </label>
                <div className="space-y-3">
                  {CALCULATOR_ADDONS.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                          isChecked
                            ? "border-indigo-600/60 bg-indigo-50/40"
                            : "border-neutral-200 bg-neutral-50/30 hover:border-neutral-300"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleAddon(addon.id)}
                            className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-neutral-300"
                          />
                          <div>
                            <div className="text-sm font-semibold text-neutral-900">{addon.label}</div>
                            <div className="text-xs text-neutral-500">{addon.description}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold font-mono text-neutral-900">
                            +${addon.price.toLocaleString()}
                          </div>
                          <div className="text-[11px] text-neutral-400">
                            {addon.days > 0 ? `+${addon.days} days` : `${addon.days} days`}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Estimate Summary */}
              <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="text-xs uppercase tracking-wider text-neutral-400">Estimated Investment</div>
                  <div className="text-3xl font-bold font-mono text-neutral-950 mt-1">
                    ${totalCalculatedPrice.toLocaleString()}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">
                    Turnaround: ~{totalCalculatedDays} business days
                  </div>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-8 py-4 rounded-full bg-neutral-950 text-white font-semibold text-sm hover:bg-neutral-800 transition-all shadow-md hover:scale-[1.02] active:scale-[0.98]"
                >
                  Lock In This Scope →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* EXPERIENCE TIMELINE SECTION */}
        {/* ================================================================ */}
        <section id="experience" className="py-20 border-t border-neutral-200/70">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Track Record
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
                10+ Years Building with Founders
              </h2>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l border-neutral-200 space-y-12">
              {[
                {
                  period: "2023 — Present",
                  role: "Independent Design Partner & Pro Expert",
                  company: "Athos Studio",
                  desc: "Partnering with early-stage founders to design and ship high-converting Framer and Next.js applications.",
                },
                {
                  period: "2020 — 2023",
                  role: "Principal Product Designer",
                  company: "Scale & Cloud Venture Labs",
                  desc: "Led core product UX for developer tools and AI models serving over 2M monthly active developers.",
                },
                {
                  period: "2017 — 2020",
                  role: "Senior Design Systems Lead",
                  company: "Finova Fintech",
                  desc: "Built tokenized design systems across web and mobile that reduced engineer UI churn by 60%.",
                },
                {
                  period: "2014 — 2017",
                  role: "Founding UI/UX Designer",
                  company: "YC Backed Digital Studio",
                  desc: "Designed early MVPs and marketing engines for 18 Silicon Valley venture startups.",
                },
              ].map((item, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-indigo-600 group-hover:scale-125 transition-transform" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    {item.period}
                  </span>
                  <h3 className="text-xl font-semibold text-neutral-900 mt-1">
                    {item.role} · <span className="text-neutral-500 font-normal">{item.company}</span>
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed max-w-2xl">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* PROPOSAL & PROCESS SECTION */}
        {/* ================================================================ */}
        <section id="proposal" className="py-20 border-t border-neutral-200/70">
          <div className="max-w-4xl mx-auto text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              The Founder Workflow
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
              From concept to live site in 4 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Discovery & Blueprint",
                desc: "We analyze your user personas, key value propositions, and competitor benchmarks in a 60-min alignment call.",
              },
              {
                step: "02",
                title: "High-Fidelity UI",
                desc: "Rapid interactive wireframes and polished visual designs shared via interactive Figma links and Loom videos.",
              },
              {
                step: "03",
                title: "Framer & Next.js Build",
                desc: "Pixel-perfect implementation with responsive breakpoints, fluid physics, and sub-second load times.",
              },
              {
                step: "04",
                title: "Launch & Analytics",
                desc: "Complete DNS setup, VWO/PostHog tracking, SEO meta tags, and founder handover with video documentation.",
              },
            ].map((card) => (
              <div
                key={card.step}
                className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-2xs hover:border-neutral-300 transition-all"
              >
                <div className="text-indigo-600 font-mono font-bold text-lg mb-3">{card.step}</div>
                <h3 className="font-semibold text-neutral-900 text-base mb-2">{card.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* BLOG / THOUGHTS SECTION */}
        {/* ================================================================ */}
        <section id="blog" className="py-20 border-t border-neutral-200/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Insights & Writing
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
                Thoughts for founders
              </h2>
            </div>
            <Link
              href="#calculator"
              className="mt-3 sm:mt-0 text-sm font-semibold text-neutral-900 hover:text-indigo-600 transition-colors"
            >
              Browse all essays →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Why Founders Fail the First 5-Second Test",
                tag: "Conversion",
                date: "Nov 2026",
                readTime: "4 min read",
                excerpt: "Most landing pages describe the product instead of the founder outcome. Here is how to fix the hero fold.",
              },
              {
                title: "Framer vs. Custom Code: When to Choose Which",
                tag: "Engineering",
                date: "Oct 2026",
                readTime: "6 min read",
                excerpt: "A practical guide for technical founders balancing iteration speed with backend integrations.",
              },
              {
                title: "The Anatomy of a $10M ARR SaaS Landing Page",
                tag: "Design System",
                date: "Sep 2026",
                readTime: "8 min read",
                excerpt: "Analyzing the visual hierarchy, social proof placements, and pricing tables of modern unicorn sites.",
              },
            ].map((post, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white border border-neutral-200/80 shadow-2xs hover:shadow-md hover:border-neutral-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-400 mb-3">
                    <span className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700 font-medium">
                      {post.tag}
                    </span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-lg text-neutral-900 leading-snug hover:text-indigo-600 transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-xs text-neutral-500 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="mt-6 text-xs text-neutral-400 font-medium">{post.date}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* FAQ SECTION */}
        {/* ================================================================ */}
        <section id="faq" className="py-20 border-t border-neutral-200/70">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Got Questions?
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-neutral-200/90 bg-white overflow-hidden transition-all shadow-2xs"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full p-5 text-left flex items-center justify-between text-neutral-900 font-medium text-base hover:text-indigo-600 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <span className="text-xl text-neutral-400 ml-4 font-light">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ATHOS MINIMALIST FOOTER */}
        {/* ================================================================ */}
        <footer className="mt-20 py-12 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-neutral-900">Athos</span>
            <span>· Design Partner for Founders</span>
            <span>· © {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-neutral-950 transition-colors"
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
      {/* START A PROJECT MODAL DIALOG */}
      {/* ================================================================ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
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
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Direct Inbound
                </span>
                <h3 className="mt-1 text-2xl font-bold text-neutral-900">
                  Start Your Project
                </h3>
                <p className="mt-2 text-xs text-neutral-500">
                  Share your timeline and product goals. I reply within 24 hours with a Loom teardown and clear proposal.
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
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-600/30 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">Founder / Work Email</label>
                    <input
                      required
                      type="email"
                      placeholder="alex@startup.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-600/30 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">Estimated Budget</label>
                    <select className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-600/30 text-sm bg-white">
                      <option>$3,500 – $6,000 (Sprint MVP)</option>
                      <option>$6,000 – $10,000 (Full Platform)</option>
                      <option>$10,000+ (Comprehensive Design System)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">Project Details</label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe what you're building..."
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-600/30 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-neutral-950 text-white font-semibold text-sm hover:bg-neutral-800 transition-colors shadow-sm"
                  >
                    Send Brief to Athos →
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                  ✓
                </div>
                <h4 className="text-xl font-bold text-neutral-900">Brief Received!</h4>
                <p className="mt-2 text-sm text-neutral-600">
                  Thanks for reaching out. I&apos;ll review your requirements and send a customized Loom video and sprint schedule within 24 hours.
                </p>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-neutral-950 text-white text-xs font-semibold hover:bg-neutral-800"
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

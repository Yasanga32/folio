"use client";

/**
 * Developer & IT Template #4 — Athos (Design Partner for Founders)
 * Framer Pro Expert Portfolio Showcase with moving tech stack marquee,
 * Vertical Scrolling Stacking Cards Section,
 * Skills (with dark pill badges and + More expander),
 * Experience (Product Designer, Lead UX/UI Designer, Senior Product Designer, Co-Founder),
 * Frequently Asked Questions (with expandable clean chevrons),
 * Blog Section (with 3 thumbnail rows matching screenshot and "View More"),
 * Dark Starfield Cosmos Footer ("Upgrade your Web presence with Framer", "Book a discovery call",
 * avatar + "Get in contact with template creator", Nicey © 2025 copyright and social links),
 * interactive project calculator, proposal workflow, and "Start a Project" modal.
 */

import React, { useState } from "react";
import Image from "next/image";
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

/* --- Vertical Scrolling Cards Dataset Matching Reference Image --- */
interface StackedCard {
  id: string;
  title: string;
  description: string;
  category: string;
  year: string;
  image: string;
  engagement: string;
  satisfaction: string;
  background: string;
  tags: string[];
  client: string;
}

const STACKED_CARDS: StackedCard[] = [
  {
    id: "saas",
    title: "SaaS Analytics & Conversion OS",
    description:
      "A unified dashboard experience processing millions of real-time events with custom charting, automated workflow alerts, and high-frequency data pipelines.",
    category: "Analytics Platform",
    year: "2025",
    image: "/images/developers/athos/cards/case-saas.jpg",
    engagement: "18 min",
    satisfaction: "4.9*",
    background: "linear-gradient(135deg, #eaf6ec 0%, #e1f2e4 50%, #d6ebda 100%)",
    tags: ["Product Design", "Design System", "Framer", "Next.js"],
    client: "HyperScale OS",
  },
  {
    id: "ecommerce",
    title: "E-commerce Website Redesign",
    description:
      "Reimagining luxury retail commerce with frictionless 1-click checkout, interactive 3D product previews, and dynamic personalization driving global conversions.",
    category: "Luxury E-commerce",
    year: "2024",
    image: "/images/developers/athos/cards/case-ecommerce.jpg",
    engagement: "14 min",
    satisfaction: "4.8*",
    background: "linear-gradient(135deg, #fbe9d7 0%, #f7ded0 50%, #f2d5c4 100%)",
    tags: ["E-commerce", "3D Product Viewer", "Framer Motion"],
    client: "Maison Aurum",
  },
  {
    id: "streaming",
    title: "Streaming E-commerce Navigation",
    description:
      "With user-centered approach, the goals was to create an intuitive interface for effortless financial management while incorporating gamification.",
    category: "Streaming & Commerce",
    year: "2024",
    image: "/images/developers/athos/cards/case-streaming.jpg",
    engagement: "12 min",
    satisfaction: "4.5*",
    background: "linear-gradient(135deg, #eee6f8 0%, #eae2f5 50%, #dfd3f0 100%)",
    tags: ["Fintech Gamification", "Streaming UI", "Information Architecture"],
    client: "StreamFlow Global",
  },
  {
    id: "banking",
    title: "Enhancing Mobile Banking App Usability",
    description:
      "Using a user-focused strategy, the objective was to produce a user-friendly interface for improved financial intelligence in budget planning.",
    category: "Mobile Banking",
    year: "2023",
    image: "/images/developers/athos/cards/case-banking.jpg",
    engagement: "12 min",
    satisfaction: "4.5*",
    background: "linear-gradient(135deg, #e0eefa 0%, #dbe9f7 50%, #d0e2f5 100%)",
    tags: ["Mobile UX", "User Research", "Design Token System"],
    client: "NovaBank Mobile",
  },
  {
    id: "ai",
    title: "AI Workflow Automation Studio",
    description:
      "Designing prompt-to-app canvas interfaces that empower non-technical creators to build complex backend integrations and autonomous agent workflows in seconds.",
    category: "AI Studio",
    year: "2025",
    image: "/images/developers/athos/cards/case-ai.jpg",
    engagement: "16 min",
    satisfaction: "4.9*",
    background: "linear-gradient(135deg, #fce5ec 0%, #fae0e9 50%, #f4d4df 100%)",
    tags: ["AI Canvas", "Agent Orchestration", "Spatial UI"],
    client: "Synthesia Studio",
  },
];

/* --- Skills Data Matching Reference Screenshot --- */
const SKILLS_DATA = [
  "UX Design",
  "UI Design",
  "Product Design",
  "Design Systems",
  "Front-End Development",
  "Workshops",
  "Design Sprint",
  "Interaction Design",
  "User Testing",
  "Usability Testing",
  "UX Research",
  "Leadership",
  "Mentoring",
  "No-Code",
];

const MORE_SKILLS_DATA = [
  "Framer",
  "Next.js",
  "Design Tokens",
  "A/B Testing",
  "Information Architecture",
  "Mobile UX",
  "Conversion Rate Optimization",
  "Tailwind CSS",
];

/* --- Experience Data Matching Reference Screenshot --- */
interface ExperienceRow {
  title: string;
  company: string;
  dates: string;
  description: string;
}

const EXPERIENCE_DATA: ExperienceRow[] = [
  {
    title: "Product Designer",
    company: "Company",
    dates: "Jan 2020 - Jan 2023",
    description: "Led core product UX for developer tools and AI models serving over 2M monthly active developers.",
  },
  {
    title: "Lead UX/UI Designer",
    company: "Company",
    dates: "Jan 2018 - Jan 2020",
    description: "Built tokenized design systems across web and mobile that reduced engineer UI churn by 60%.",
  },
  {
    title: "Senior Product Designer",
    company: "Company",
    dates: "Jun 2016 - Present",
    description: "Partnering with early-stage founders to design and ship high-converting Framer and Next.js applications.",
  },
  {
    title: "Co-Founder",
    company: "Company",
    dates: "Jan 2011 - Jun 2015",
    description: "Founded and scaled a creative digital studio partnering with 40+ global venture-backed startups.",
  },
];

/* --- Frequently Asked Questions Matching Reference Screenshot --- */
interface FAQItem {
  question: string;
  answer: string;
}

const FAQS_DATA: FAQItem[] = [
  {
    question: "What is your design process?",
    answer:
      "My design process is iterative and user-centered, divided into 4 key phases: 1) Discovery & Research to understand business goals and user friction points; 2) Wireframing & Information Architecture to map intuitive user journeys; 3) High-Fidelity UI & Interactive Prototyping in Figma/Framer; and 4) Usability Testing, developer handover, and design system tokenization.",
  },
  {
    question: "What tools and software do you use for UX design?",
    answer:
      "My primary toolkit includes Figma for UI/UX design and design systems, Framer for interactive production sites and micro-interactions, Notion for product specs and research documentation, Loom for asynchronous client alignment, and VWO / PostHog for data-driven usability experiments.",
  },
  {
    question: "How do you measure the success of your UX designs?",
    answer:
      "Success is measured through both quantitative metrics (conversion rates, task completion time, onboarding drop-off, NPS/CSAT) and qualitative insights (direct user feedback, session recordings, and reduced support tickets). Great UX directly drives product adoption and recurring revenue.",
  },
];

/* --- Blog Articles Matching User Screenshot (media_1795862045653_45754785.png) --- */
interface BlogPost {
  id: string;
  date: string;
  title: string;
  image: string;
  readTime: string;
  excerpt: string;
}

const BLOG_ARTICLES: BlogPost[] = [
  {
    id: "usertesting",
    date: "Sep 5, 2023",
    title: "The Importance of User Testing in Product Development",
    image: "/images/developers/athos/blog/hq_blog-usertesting.jpg",
    readTime: "5 min read",
    excerpt:
      "Why early usability testing prevents costly engineering rework and guarantees user adoption before production launch.",
  },
  {
    id: "trends",
    date: "Sep 4, 2023",
    title: "UX/UI Trends to Watch for in 2023",
    image: "/images/developers/athos/blog/hq_blog-trends.jpg",
    readTime: "7 min read",
    excerpt:
      "Exploring kinetic typography, micro-interactions, dark aesthetic canvases, and autonomous agent workflows.",
  },
  {
    id: "accessibility",
    date: "Sep 3, 2023",
    title: "Creating Accessible Websites: A Guide for Designers",
    image: "/images/developers/athos/blog/hq_blog-accessibility.jpg",
    readTime: "6 min read",
    excerpt:
      "Practical color contrast guidelines, keyboard accessibility, and screen reader semantic foundations for modern digital products.",
  },
];

const MORE_BLOG_ARTICLES: BlogPost[] = [
  {
    id: "design-systems",
    date: "Aug 29, 2023",
    title: "Tokenized Design Systems from Figma to Production Code",
    image: "/images/developers/athos/cards/case-saas.jpg",
    readTime: "8 min read",
    excerpt:
      "How to build frictionless handoff pipelines using design tokens, Tailwind CSS, and automated Figma variables.",
  },
  {
    id: "framer-speed",
    date: "Aug 22, 2023",
    title: "Why High-Growth Startups Ship on Framer Instead of Custom Web Stacks",
    image: "/images/developers/athos/cards/case-ecommerce.jpg",
    readTime: "4 min read",
    excerpt:
      "Analyzing how early-stage venture founders iterate 5x faster with native Framer hosting, visual CMS, and instant SEO.",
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
  const [showMoreSkills, setShowMoreSkills] = useState(false);
  const [showMoreArticles, setShowMoreArticles] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<StackedCard | null>(null);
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
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "case-studies" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Case Studies
            </button>
            <button
              onClick={() => scrollToSection("skills-section")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "skills-section" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("experience-section")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "experience-section" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("faq-section")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "faq-section" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("blog-section")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "blog-section" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Blog
            </button>
            <button
              onClick={() => scrollToSection("calculator")}
              className={`hover:text-neutral-950 transition-colors cursor-pointer ${
                activeTab === "calculator" ? "text-neutral-950 font-semibold" : ""
              }`}
            >
              Calculator
            </button>
          </nav>

          {/* Right Button: Start a Project */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-white border border-neutral-200/90 text-neutral-800 text-sm font-medium hover:border-neutral-400 hover:text-neutral-950 hover:shadow-xs transition-all active:scale-[0.98] cursor-pointer"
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
                  className="px-2.5 py-1 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-950 hover:border-neutral-300 text-[11px] font-medium transition-all shadow-2xs cursor-pointer"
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
        {/* VERTICAL SCROLLING STACKING CARDS SECTION (MATCHING SCREENSHOT) */}
        {/* ================================================================ */}
        <section id="case-studies" className="pt-20 pb-32 border-t border-neutral-200/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Selected Case Studies
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-neutral-950">
                Crafted for ambitious founders
              </h2>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-neutral-400 font-medium mr-2">Scroll or jump to card:</span>
              {STACKED_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  onClick={() => {
                    const el = document.getElementById(`card-${card.id}`);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-3 py-1 rounded-full bg-white border border-neutral-200/90 text-xs text-neutral-700 font-medium hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all cursor-pointer shadow-2xs"
                >
                  {idx + 1}. {card.title.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Sticky Stacking Cards Container */}
          <div className="relative space-y-8 sm:space-y-12 pb-16">
            {STACKED_CARDS.map((card, idx) => {
              return (
                <div
                  key={card.id}
                  id={`card-${card.id}`}
                  className="sticky rounded-[32px] sm:rounded-[40px] p-8 sm:p-12 lg:p-14 shadow-md border border-neutral-900/5 transition-all duration-300 group"
                  style={{
                    top: `calc(5.5rem + ${idx * 30}px)`,
                    zIndex: 10 + idx,
                    background: card.background,
                  }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    {/* Left Column (Content Matching Screenshot) */}
                    <div className="lg:col-span-6 flex flex-col justify-between h-full">
                      <div>
                        {/* Title Matching Screenshot */}
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-neutral-900 leading-[1.2]">
                          {card.title}
                        </h3>

                        {/* Description Matching Screenshot */}
                        <p className="mt-4 sm:mt-6 text-sm sm:text-base text-neutral-600 font-normal leading-relaxed max-w-lg">
                          {card.description}
                        </p>
                      </div>

                      {/* View Case Study Pill Button Matching Screenshot */}
                      <div className="mt-8 sm:mt-12">
                        <button
                          onClick={() => setSelectedCaseStudy(card)}
                          className="px-6 py-3.5 rounded-full bg-[#18181b] text-white text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95 shadow-sm inline-flex items-center gap-2 cursor-pointer"
                        >
                          <span>View Case Study</span>
                        </button>
                      </div>
                    </div>

                    {/* Right Column (Artwork + Stats Matching Screenshot) */}
                    <div className="lg:col-span-6 flex flex-col">
                      {/* 3D Artwork Container */}
                      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[16/10] shadow-2xs group-hover:shadow-md transition-shadow bg-neutral-900/5">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      </div>

                      {/* Metrics Row Matching Reference Screenshot */}
                      <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-6 pt-2">
                        <div>
                          <span className="block text-xs sm:text-sm text-neutral-600 font-normal">
                            Engagement
                          </span>
                          <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-neutral-900 mt-1">
                            {card.engagement}
                          </span>
                        </div>
                        <div>
                          <span className="block text-xs sm:text-sm text-neutral-600 font-normal">
                            User Satisfaction
                          </span>
                          <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-neutral-900 mt-1">
                            {card.satisfaction}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================================================ */}
        {/* SKILLS, EXPERIENCE & FREQUENTLY ASKED QUESTIONS SECTION */}
        {/* MATCHING USER REFERENCE SCREENSHOT (media_1795862029376_c7af9c28.png) */}
        {/* ================================================================ */}
        <section className="py-24 border-t border-neutral-200/70 max-w-4xl mx-auto">
          {/* 1. Skills Subsection */}
          <div id="skills-section">
            <h2 className="text-3xl sm:text-4xl font-normal text-neutral-800 tracking-tight">
              Skills
            </h2>

            <div className="mt-6 flex flex-wrap gap-2 sm:gap-2.5 items-center">
              {SKILLS_DATA.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-md bg-[#27272a] text-white text-xs sm:text-sm font-semibold tracking-tight shadow-2xs select-none hover:bg-neutral-800 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}

              {showMoreSkills &&
                MORE_SKILLS_DATA.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-md bg-neutral-900 text-white text-xs sm:text-sm font-semibold tracking-tight shadow-2xs select-none animate-in fade-in zoom-in-95 duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}

              <button
                onClick={() => setShowMoreSkills(!showMoreSkills)}
                className="text-xs sm:text-sm text-neutral-500 font-medium hover:text-neutral-900 transition-colors ml-1 cursor-pointer select-none"
              >
                {showMoreSkills ? "− Show Less" : "+ More"}
              </button>
            </div>
          </div>

          {/* 2. Experience Subsection Matching Reference Screenshot */}
          <div id="experience-section" className="mt-24">
            <h2 className="text-3xl sm:text-4xl font-normal text-neutral-800 tracking-tight mb-8">
              Experience
            </h2>

            <div className="border-t border-neutral-300/80">
              {EXPERIENCE_DATA.map((row, idx) => (
                <div
                  key={idx}
                  className="border-b border-neutral-300/80 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 group transition-colors cursor-pointer"
                >
                  <h3 className="text-2xl sm:text-3xl font-normal text-neutral-500 group-hover:text-neutral-900 transition-colors">
                    {row.title}
                  </h3>
                  <div className="sm:text-right flex flex-col sm:items-end">
                    <span className="text-xl sm:text-2xl font-normal text-neutral-500 group-hover:text-neutral-900 transition-colors">
                      {row.company}
                    </span>
                    <span className="text-xs sm:text-sm text-neutral-400 font-normal mt-1">
                      {row.dates}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Frequently Asked Questions Matching Reference Screenshot */}
          <div id="faq-section" className="mt-28">
            <h2 className="text-3xl sm:text-4xl font-normal text-neutral-800 tracking-tight mb-8">
              Frequently asked questions
            </h2>

            <div className="border-t border-neutral-200/90">
              {FAQS_DATA.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="border-b border-neutral-200/90 py-6 group cursor-pointer transition-colors"
                  >
                    <div
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex items-center justify-between text-neutral-500 group-hover:text-neutral-900 transition-colors"
                    >
                      <span className="text-xl sm:text-2xl font-normal pr-4">
                        {item.question}
                      </span>
                      <span
                        className={`text-neutral-400 text-lg transition-transform duration-200 group-hover:text-neutral-700 font-mono select-none ${
                          isOpen ? "rotate-90 text-neutral-900" : ""
                        }`}
                      >
                        &gt;
                      </span>
                    </div>

                    {isOpen && (
                      <div className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-4 pb-2 pr-10 animate-in fade-in duration-200">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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
              <h2 className="mt-2 text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950">
                Interactive Project Calculator
              </h2>
              <p className="mt-3 text-neutral-500 text-sm max-w-lg mx-auto font-normal">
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
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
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
                            className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-neutral-300 cursor-pointer"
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
                  <div className="text-xs uppercase tracking-wider text-neutral-400 font-medium">Estimated Investment</div>
                  <div className="text-3xl font-bold font-mono text-neutral-950 mt-1">
                    ${totalCalculatedPrice.toLocaleString()}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">
                    Turnaround: ~{totalCalculatedDays} business days
                  </div>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-8 py-4 rounded-full bg-neutral-950 text-white font-semibold text-sm hover:bg-neutral-800 transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  Lock In This Scope →
                </button>
              </div>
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
            <h2 className="mt-2 text-3xl sm:text-4xl font-normal tracking-tight text-neutral-950">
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
        {/* BLOG SECTION MATCHING REFERENCE SCREENSHOT (media_1795862045653_45754785.png) */}
        {/* ================================================================ */}
        <section id="blog-section" className="py-24 border-t border-neutral-200/70 max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-normal text-neutral-800 tracking-tight mb-10">
            Blog
          </h2>

          <div className="border-t border-neutral-200/90 divide-y divide-neutral-200/90">
            {BLOG_ARTICLES.map((article) => (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="py-6 sm:py-7 flex items-center gap-6 sm:gap-8 group cursor-pointer transition-colors"
              >
                {/* Artwork Thumbnail */}
                <div className="relative w-28 sm:w-36 h-20 sm:h-24 rounded-xl overflow-hidden shrink-0 shadow-2xs bg-neutral-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Date & Title */}
                <div className="flex flex-col justify-center">
                  <span className="text-xs sm:text-sm text-neutral-400 font-normal">
                    {article.date}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-normal text-neutral-600 group-hover:text-neutral-950 transition-colors mt-1 leading-snug">
                    {article.title}
                  </h3>
                </div>
              </div>
            ))}

            {showMoreArticles &&
              MORE_BLOG_ARTICLES.map((article) => (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="py-6 sm:py-7 flex items-center gap-6 sm:gap-8 group cursor-pointer transition-colors animate-in fade-in duration-300"
                >
                  <div className="relative w-28 sm:w-36 h-20 sm:h-24 rounded-xl overflow-hidden shrink-0 shadow-2xs bg-neutral-100">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-xs sm:text-sm text-neutral-400 font-normal">
                      {article.date}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-normal text-neutral-600 group-hover:text-neutral-950 transition-colors mt-1 leading-snug">
                      {article.title}
                    </h3>
                  </div>
                </div>
              ))}
          </div>

          {/* View More Pill Button Matching Screenshot */}
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowMoreArticles(!showMoreArticles)}
              className="px-6 py-2.5 rounded-full border border-neutral-200/90 bg-white text-xs sm:text-sm font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 hover:shadow-xs transition-all cursor-pointer shadow-2xs"
            >
              {showMoreArticles ? "View Less" : "View More"}
            </button>
          </div>
        </section>
      </div>

      {/* ================================================================ */}
      {/* DARK COSMOS STARFIELD FOOTER (MATCHING USER SCREENSHOT) */}
      {/* ================================================================ */}
      <footer className="mt-28 w-full bg-[#0a0c0a] text-white pt-24 pb-16 px-6 sm:px-12 lg:px-20 relative overflow-hidden">
        {/* Starfield Ambient Speckles & Subtle Glow */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Subtle Star Dots */}
          <div className="absolute top-12 left-1/4 w-1 h-1 bg-white rounded-full opacity-80" />
          <div className="absolute top-20 right-1/3 w-1.5 h-1.5 bg-white/70 rounded-full" />
          <div className="absolute top-44 left-1/2 w-1 h-1 bg-white/60 rounded-full" />
          <div className="absolute bottom-28 left-1/5 w-1 h-1 bg-white/50 rounded-full" />
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white/80 rounded-full" />
          <div className="absolute bottom-1/3 right-1/5 w-1.5 h-1.5 bg-white/70 rounded-full" />
          <div className="absolute top-28 left-2/3 w-1 h-1 bg-white/60 rounded-full" />
          <div className="absolute top-16 right-16 w-1 h-1 bg-white/50 rounded-full" />
          <div className="absolute bottom-20 left-1/3 w-1.5 h-1.5 bg-white/60 rounded-full" />

          {/* Soft Deep Cosmos Radial Gradient Glow */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-950/20 blur-[130px]" />
          <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] rounded-full bg-neutral-900/40 blur-[140px]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Headline Matching Screenshot: Upgrade your Web presence with Framer */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-white leading-[1.15] max-w-xl">
            Upgrade your Web
            <br />
            presence with Framer
          </h2>

          {/* Action CTA Button Matching Screenshot */}
          <div className="mt-8">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-white text-neutral-950 font-semibold text-sm hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              Book a discovery call
            </button>
          </div>

          {/* Creator Contact Row Matching Screenshot */}
          <div
            onClick={() => setIsModalOpen(true)}
            className="mt-6 flex items-center gap-2.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer group w-fit select-none"
          >
            <div className="relative w-6 h-6 rounded-full overflow-hidden border border-white/30 bg-neutral-800">
              <Image
                src="/images/developers/athos/avatar_hq.jpg"
                alt="Template Creator"
                fill
                className="object-cover object-center"
              />
            </div>
            <span className="group-hover:underline">Get in contact with template creator</span>
          </div>

          {/* Bottom Copyright & Social Links Row Matching Screenshot */}
          <div className="mt-28 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-white transition-colors underline decoration-neutral-500 hover:decoration-white cursor-pointer"
            >
              Nicey © 2025. Designed by Goran Babarogic
            </button>

            <div className="flex items-center gap-6 text-white font-medium">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-300 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-300 transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-300 transition-colors"
              >
                Twitter
              </a>
              <a
                href="mailto:hello@goranbabarogic.com"
                className="hover:text-neutral-300 transition-colors"
              >
                Mail
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ================================================================ */}
      {/* ARTICLE READER MODAL */}
      {/* ================================================================ */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl border border-neutral-200 relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-900 text-2xl font-bold cursor-pointer"
            >
              ×
            </button>

            <div className="text-xs text-neutral-400 font-medium mb-2">
              {selectedArticle.date} · {selectedArticle.readTime}
            </div>

            <h3 className="text-2xl font-semibold text-neutral-900 leading-tight">
              {selectedArticle.title}
            </h3>

            <div className="mt-5 relative w-full h-56 rounded-2xl overflow-hidden shadow-xs bg-neutral-100">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                className="object-cover object-center"
              />
            </div>

            <p className="mt-5 text-sm text-neutral-600 leading-relaxed">
              {selectedArticle.excerpt}
            </p>

            <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
              Whether designing enterprise design systems or consumer mobile applications, aligning stakeholder priorities with real user behavioral analytics is essential for continuous retention and product value.
            </p>

            <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2.5 rounded-full border border-neutral-200 text-neutral-600 text-xs font-semibold hover:border-neutral-400 cursor-pointer"
              >
                Close Article
              </button>
              <button
                onClick={() => {
                  setSelectedArticle(null);
                  setIsModalOpen(true);
                }}
                className="px-6 py-2.5 rounded-full bg-neutral-950 text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer"
              >
                Book Discovery Call →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* CASE STUDY DETAILS MODAL */}
      {/* ================================================================ */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 sm:p-10 shadow-2xl border border-neutral-200 relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-900 text-2xl font-bold cursor-pointer"
              aria-label="Close modal"
            >
              ×
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>{selectedCaseStudy.category}</span>
              <span>·</span>
              <span>{selectedCaseStudy.year}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-semibold text-neutral-900 leading-tight">
              {selectedCaseStudy.title}
            </h3>

            <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
              {selectedCaseStudy.description}
            </p>

            {/* Artwork Preview */}
            <div className="mt-6 relative rounded-2xl overflow-hidden aspect-[16/9] shadow-sm bg-neutral-100">
              <Image
                src={selectedCaseStudy.image}
                alt={selectedCaseStudy.title}
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Metrics Breakdown */}
            <div className="mt-6 p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 grid grid-cols-2 gap-4 text-center">
              <div>
                <span className="block text-xs text-neutral-500">Average Engagement</span>
                <span className="block text-2xl font-bold font-mono text-neutral-900 mt-0.5">
                  {selectedCaseStudy.engagement}
                </span>
              </div>
              <div>
                <span className="block text-xs text-neutral-500">User Satisfaction</span>
                <span className="block text-2xl font-bold font-mono text-neutral-900 mt-0.5">
                  {selectedCaseStudy.satisfaction}
                </span>
              </div>
            </div>

            {/* Deliverables */}
            <div className="mt-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block mb-2">
                Deliverables & Tech Stack
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {selectedCaseStudy.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center justify-between gap-4">
              <button
                onClick={() => setSelectedCaseStudy(null)}
                className="px-5 py-2.5 rounded-full border border-neutral-200 text-neutral-600 text-xs font-semibold hover:border-neutral-400 cursor-pointer"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  setSelectedCaseStudy(null);
                  setIsModalOpen(true);
                }}
                className="px-6 py-2.5 rounded-full bg-neutral-950 text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer"
              >
                Start a Similar Project →
              </button>
            </div>
          </div>
        </div>
      )}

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
                    <select className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-600/30 text-sm bg-white cursor-pointer">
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
                    className="w-full py-3.5 rounded-xl bg-neutral-950 text-white font-semibold text-sm hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer"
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

"use client";

/**
 * Developer & IT Template #2 — Maya Ortiz (Design Lead & Creative Engineer)
 * Framer / Figma Live Canvas Theme with Multiplayer Moving Cursors,
 * Typewriter Role Animation, Smart Alignment Guides, Interactive Resize Handles,
 * 3D Interactive Motion Tilt Picture Frame, Services Showcase with Transform Hover,
 * Thoughts on Design & Craft (Articles with Figma Canvas Selection),
 * and Collaborative "Let's work together." Canvas Footer with Maya Ortiz Watermark.
 */

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

/* --- Multiplayer Cursor Component --- */
interface CursorProps {
  x: number;
  y: number;
  name: string;
  role?: string;
  color: string;
  textColor?: string;
  showClick?: boolean;
}

function MultiplayerCursor({
  x,
  y,
  name,
  role,
  color,
  textColor = "text-black",
  showClick = false,
}: CursorProps) {
  return (
    <div
      className="pointer-events-none absolute z-40 transition-all duration-700 ease-out flex flex-col items-start"
      style={{
        transform: `translate3d(${x}px, ${y}px, 0)`,
      }}
    >
      {/* SVG Arrow Pointer */}
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
            fill={color === "#000" || color === "#111" ? "#18181b" : color}
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Click ripple animation */}
        {showClick && (
          <span
            className="absolute -top-1 -left-1 w-7 h-7 rounded-full border-2 animate-ping"
            style={{ borderColor: color }}
          />
        )}
      </div>

      {/* Name Tag Pill */}
      <div
        className="mt-1 ml-3 px-2.5 py-0.5 rounded-md text-[11px] font-bold shadow-md tracking-tight whitespace-nowrap flex items-center gap-1 select-none"
        style={{
          backgroundColor: color,
          color: textColor,
        }}
      >
        <span>{name}</span>
        {role && <span className="opacity-75 font-normal">· {role}</span>}
      </div>
    </div>
  );
}

/* --- Typewriter Roles Dataset --- */
const ROLES = [
  "a Design Lead",
  "a Full-Stack Engineer",
  "a UI/UX Architect",
  "a Creative Developer",
  "a Systems Designer",
];

/* --- Multiplayer Cursors Waypoints --- */
const LENA_WAYPOINTS = [
  { x: 280, y: 185 }, // near headline "Lead"
  { x: 260, y: 195 }, // selecting "Lead"
  { x: 120, y: 320 }, // pointing at "View my work"
  { x: 50, y: 70 }, // hovering on "Booking projects" pill
  { x: 210, y: 240 }, // reading paragraph
  { x: 275, y: 190 }, // returning to headline
];

const SAM_WAYPOINTS = [
  { x: 445, y: 565 }, // at bottom-right resize handle
  { x: 460, y: 580 }, // nudging resize handle
  { x: 380, y: 610 }, // pointing to "Drag a handle to resize me"
  { x: 320, y: 30 }, // checking top "# maya-portrait.webp"
  { x: 445, y: 280 }, // inspecting right-middle edge
  { x: 445, y: 565 }, // back to bottom-right handle
];

/* --- Services Dataset (Exact from Screenshot: "What I can help you with") --- */
interface ServiceCard {
  id: number;
  title: string;
  description: string;
  timeline: string;
  image: string;
  tag: string;
  dimension: string;
}

const SERVICES_DATA: ServiceCard[] = [
  {
    id: 1,
    title: "Product Strategy",
    description:
      "Clarifying user needs, market position and product direction so every decision has a reason behind it.",
    timeline: "Timeline: 2-3 weeks",
    image: "/images/developers/services/service-strategy.jpg",
    tag: "# Service / Strategy",
    dimension: "388 × 490",
  },
  {
    id: 2,
    title: "Interaction Design",
    description:
      "Flows, states and micro-interactions that make a product feel alive and obvious.",
    timeline: "Timeline: 3-4 weeks",
    image: "/images/developers/services/service-interaction.jpg",
    tag: "# Service / Interaction",
    dimension: "388 × 490",
  },
  {
    id: 3,
    title: "UI Design",
    description:
      "Clean, scalable visual systems with a type, colour and spacing language your team can extend.",
    timeline: "Timeline: 4-6 weeks",
    image: "/images/developers/services/service-ui.jpg",
    tag: "# Service / UI",
    dimension: "388 × 490",
  },
  {
    id: 4,
    title: "Prototyping",
    description:
      "Clickable prototypes that test ideas with real people before a line of code is written.",
    timeline: "Timeline: 1-2 weeks",
    image: "/images/developers/services/service-prototyping.jpg",
    tag: "# Service / Prototyping",
    dimension: "388 × 490",
  },
];

/* --- Articles Dataset (Exact from Screenshot: "Thoughts on design and craft") --- */
interface ArticleCard {
  id: number;
  category: string;
  date: string;
  readTime: string;
  title: string;
  snippet: string;
  image: string;
  tag: string;
  dimension: string;
}

const ARTICLES_DATA: ArticleCard[] = [
  {
    id: 1,
    category: "Design",
    date: "Oct 14, 2026",
    readTime: "6 min",
    title: "Why constraints are the foundation of great design",
    snippet:
      "The best briefs I've had were the tightest ones. Here's why limits make better products.",
    image: "/images/developers/articles/article-constraints.jpg",
    tag: "# Article / Cover",
    dimension: "520 × 390",
  },
  {
    id: 2,
    category: "Design",
    date: "Sep 30, 2026",
    readTime: "5 min",
    title: "The art of white space in modern interfaces",
    snippet:
      "Empty space isn't wasted space. It's how a screen tells you what matters.",
    image: "/images/developers/articles/article-whitespace.jpg",
    tag: "# Article / Cover",
    dimension: "520 × 390",
  },
  {
    id: 3,
    category: "Process",
    date: "Sep 12, 2026",
    readTime: "8 min",
    title: "Building a design system from scratch",
    snippet:
      "What I learned building Grid for four product teams, and what I'd do differently.",
    image: "/images/developers/articles/article-designsystem.jpg",
    tag: "# Article / Cover",
    dimension: "520 × 390",
  },
];

export default function DeveloperTemplateTwoShowcase() {
  /* ========================================================================= */
  /* 1. TYPEWRITER EFFECT FOR "a Design Lead|"                                 */
  /* ========================================================================= */
  const [currentRoleText, setCurrentRoleText] = useState("a Design Lead");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCursorVisible, setIsCursorVisible] = useState(true);

  useEffect(() => {
    const fullText = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 40 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentRoleText.length < fullText.length) {
          setCurrentRoleText(fullText.slice(0, currentRoleText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        if (currentRoleText.length > 0) {
          setCurrentRoleText(fullText.slice(0, currentRoleText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentRoleText, isDeleting, roleIndex]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setIsCursorVisible((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  /* ========================================================================= */
  /* 2. REALISTIC MULTIPLAYER MOVING CURSORS ("Lena · PM" and "Sam · Dev")    */
  /* ========================================================================= */
  const [lenaPos, setLenaPos] = useState({ x: 260, y: 195 });
  const [samPos, setSamPos] = useState({ x: 440, y: 560 });
  const [lenaClick, setLenaClick] = useState(false);
  const [samClick, setSamClick] = useState(false);
  const [collabActive, setCollabActive] = useState(true);

  useEffect(() => {
    if (!collabActive) return;

    let lenaIdx = 0;
    const lenaInterval = setInterval(() => {
      lenaIdx = (lenaIdx + 1) % LENA_WAYPOINTS.length;
      setLenaPos(LENA_WAYPOINTS[lenaIdx]);
      if (lenaIdx === 1 || lenaIdx === 2) {
        setLenaClick(true);
        setTimeout(() => setLenaClick(false), 500);
      }
    }, 2800);

    let samIdx = 0;
    const samInterval = setInterval(() => {
      samIdx = (samIdx + 1) % SAM_WAYPOINTS.length;
      setSamPos(SAM_WAYPOINTS[samIdx]);
      if (samIdx === 1) {
        setSamClick(true);
        setTimeout(() => setSamClick(false), 500);
      }
    }, 3400);

    return () => {
      clearInterval(lenaInterval);
      clearInterval(samInterval);
    };
  }, [collabActive]);

  /* ========================================================================= */
  /* 3. INTERACTIVE RESIZE HANDLES & DIMENSIONS (Figma Frame Feature)          */
  /* ========================================================================= */
  const [frameDimensions, setFrameDimensions] = useState({
    width: 460,
    height: 575,
  });
  const [contactSuccess, setContactSuccess] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDimensionPreset = (w: number, h: number) => {
    setFrameDimensions({ width: w, height: h });
  };

  /* ========================================================================= */
  /* 4. 3D INTERACTIVE TILT PICTURE MOTION (When cursor moves over image)      */
  /* ========================================================================= */
  const [cardTilt, setCardTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -((y - centerY) / centerY) * 14;
    const rotateY = ((x - centerX) / centerX) * 14;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setCardTilt({
      rotateX,
      rotateY,
      glareX,
      glareY,
      isHovered: true,
    });
  };

  const handleCardMouseLeave = () => {
    setCardTilt({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      isHovered: false,
    });
  };

  /* ========================================================================= */
  /* 5. SERVICES HOVER SELECTION STATE (Card 4 "Prototyping" active by default)*/
  /* ========================================================================= */
  const [activeServiceHover, setActiveServiceHover] = useState<number>(3); // 3 = Card 4 (Prototyping)

  /* ========================================================================= */
  /* 6. ARTICLES HOVER SELECTION STATE (Article 3 active by default)           */
  /* ========================================================================= */
  const [activeArticleHover, setActiveArticleHover] = useState<number>(2); // 2 = Article 3

  /* ========================================================================= */
  /* 7. DYNAMIC LIVE LISBON TIME                                               */
  /* ========================================================================= */
  const [lisbonTime, setLisbonTime] = useState("10:30 in Lisbon");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString("en-GB", {
          timeZone: "Europe/Lisbon",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setLisbonTime(`${timeStr} in Lisbon`);
      } catch {
        setLisbonTime("10:30 in Lisbon");
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleGetInTouch = () => {
    try {
      navigator.clipboard.writeText("hello@mayaortiz.design");
      setContactSuccess(true);
      setTimeout(() => setContactSuccess(false), 4000);
    } catch {
      alert("Contact: hello@mayaortiz.design");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-neutral-900 font-sans selection:bg-[#BFFF04] selection:text-black relative overflow-x-hidden">
      {/* Global Navbar */}
      <Navbar />

      {/* ========================================================================= */}
      {/* CANVAS HEADER BAR (Reference: "Maya." on Left, "Get in touch" on Right)   */}
      {/* ========================================================================= */}
      <header className="w-full border-b border-neutral-200/80 sticky top-0 z-30 bg-[#FAFAFA]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-3">
            <Link
              href="/developers-it/2"
              className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950 hover:opacity-85 transition-opacity select-none font-sans"
            >
              Maya<span className="text-[#BFFF04]">.</span>
            </Link>

            {/* Live presence avatar dots (Framer multiplayer bar) */}
            <div className="hidden sm:flex items-center gap-1.5 ml-4 px-2.5 py-1 rounded-full bg-white border border-neutral-200/80 text-[11px] font-mono text-neutral-500 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#BFFF04] animate-pulse" />
              <span>3 collaborators online</span>
            </div>
          </div>

          {/* Canvas Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs sm:text-sm font-medium text-neutral-600">
            <a href="#about-card" className="hover:text-black transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-black transition-colors">
              Services
            </a>
            <a href="#articles" className="hover:text-black transition-colors">
              Articles
            </a>
            <a href="#work" className="hover:text-black transition-colors">
              Work
            </a>
            <a href="#contact" className="hover:text-black transition-colors">
              Contact
            </a>
          </nav>

          {/* Right Action: "Get in touch" black pill button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleGetInTouch}
              className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm transition-all active:scale-95 shadow-xs cursor-pointer"
            >
              {contactSuccess ? "✓ Copied Email!" : "Get in touch"}
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* HERO SECTION: Live Collaborative Canvas (Exact Screenshot Layout)         */}
      {/* ========================================================================= */}
      <section
        ref={containerRef}
        className="relative pt-10 sm:pt-16 pb-16 sm:pb-24 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full"
      >
        {/* Figma/Framer Pink Smart Guide Alignment Line */}
        <div className="hidden lg:block absolute left-6 right-6 top-[280px] pointer-events-none z-10">
          <div className="w-full border-t border-pink-400/40 relative">
            <span className="absolute -top-3 left-10 text-[10px] font-mono font-semibold text-pink-500 bg-white px-1.5 py-0.5 rounded border border-pink-200">
              Y: 280px · text-baseline
            </span>
            <span className="absolute -top-3 right-1/2 text-[10px] font-mono font-semibold text-pink-500 bg-white px-1.5 py-0.5 rounded border border-pink-200">
              align: center
            </span>
          </div>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ===================================================================== */}
          {/* LEFT COLUMN: Booking Pill + Headline + Typewriter + Bio + CTAs + Logos*/}
          {/* ===================================================================== */}
          <div className="lg:col-span-7 flex flex-col items-start relative">
            {/* MULTIPLAYER CURSOR 1: Lena · PM (Animated over Left Column) */}
            <MultiplayerCursor
              x={lenaPos.x}
              y={lenaPos.y}
              name="Lena"
              role="PM"
              color="#BFFF04"
              textColor="#000000"
              showClick={lenaClick}
            />

            {/* Booking Status Pill (Exact Screenshot) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/90 shadow-2xs text-xs font-semibold text-neutral-800 mb-6 select-none hover:border-neutral-400 transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#BFFF04] animate-pulse" />
              <span>Booking projects for January</span>
            </div>

            {/* Giant Headline with Typewriter Motion (Exact Screenshot) */}
            <div className="relative w-full">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-black tracking-tight leading-[1.08] select-none">
                <span className="block text-neutral-400 font-extrabold">
                  Hello, I am
                </span>
                <span className="block text-neutral-950">Maya Ortiz,</span>
                <span className="block text-neutral-950 min-h-[1.15em] relative">
                  <span>{currentRoleText}</span>
                  {/* Blinking Typewriter Cursor */}
                  <span
                    className={`inline-block w-[3px] sm:w-[4px] h-[0.88em] bg-neutral-950 align-baseline ml-1 transition-opacity ${
                      isCursorVisible ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </span>
              </h1>
            </div>

            {/* Bio Paragraph (Exact Screenshot Text) */}
            <p className="mt-8 text-neutral-600 text-base sm:text-lg max-w-xl leading-relaxed">
              I design digital products that feel simple to use and easy to trust,
              helping teams turn complex ideas into clear, calm interfaces.
            </p>

            {/* CTAs (Exact Screenshot: "View my work" black pill, "Say hello" light pill) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="px-7 py-3.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-sm transition-all shadow-md active:scale-95 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>View my work</span>
                <span>↓</span>
              </a>

              <button
                type="button"
                onClick={handleGetInTouch}
                className="px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-800 border border-neutral-300 font-semibold text-sm transition-all active:scale-95 shadow-2xs cursor-pointer"
              >
                {contactSuccess ? "Email Copied!" : "Say hello"}
              </button>
            </div>

            {/* Trusted By Section (Exact Screenshot) */}
            <div className="mt-14 pt-8 border-t border-neutral-200/70 w-full">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-4">
                TRUSTED BY 50+ TEAMS
              </span>

              <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-neutral-700 font-semibold text-sm sm:text-base">
                <span className="hover:text-black transition-colors">Northwind</span>
                <span className="hover:text-black transition-colors">Lumen&amp;Co</span>
                <span className="hover:text-black transition-colors">Parcelly</span>
                <span className="hover:text-black transition-colors">Ostra</span>
                <span className="hover:text-black transition-colors">Halcyon</span>
              </div>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* RIGHT COLUMN: Figma/Framer Canvas Frame with Resize Handles & Portrait */}
          {/* ===================================================================== */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            {/* MULTIPLAYER CURSOR 2: Sam · Dev (Animated over Right Column) */}
            <MultiplayerCursor
              x={samPos.x}
              y={samPos.y}
              name="Sam"
              role="Dev"
              color="#18181b"
              textColor="#ffffff"
              showClick={samClick}
            />

            {/* Frame Canvas Wrapper with Figma-style label & selection box */}
            <div className="relative inline-block group">
              {/* Top Frame Tag: "# maya-portrait.webp" */}
              <div className="text-[11px] font-mono text-neutral-500 mb-1.5 flex items-center justify-between">
                <span className="font-semibold text-neutral-700">
                  # maya-portrait.webp
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">
                  Scale: 100%
                </span>
              </div>

              {/* The Interactive Bounding Frame with 8 Resize Handles */}
              <div
                className="relative border border-neutral-900 bg-neutral-950 shadow-2xl transition-all duration-300 ease-out select-none"
                style={{
                  width: `${Math.min(frameDimensions.width, 460)}px`,
                  maxWidth: "100%",
                  aspectRatio: "460 / 575",
                }}
              >
                {/* 8 Figma/Framer Square Resize Handles (White with Black Outline) */}
                <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-nwse-resize" />
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ns-resize" />
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-nesw-resize" />

                <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ew-resize" />
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ew-resize" />

                <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-nesw-resize" />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ns-resize" />
                <button
                  type="button"
                  aria-label="Resize handle"
                  onClick={() =>
                    setFrameDimensions((prev) =>
                      prev.width === 460
                        ? { width: 380, height: 475 }
                        : { width: 460, height: 575 }
                    )
                  }
                  className="absolute -bottom-2 -right-2 w-4 h-4 bg-white border-2 border-neutral-950 shadow-md z-30 cursor-nwse-resize hover:scale-125 transition-transform"
                />

                {/* Portrait Photo of Maya Ortiz */}
                <div className="relative w-full h-full overflow-hidden bg-neutral-100">
                  <Image
                    src="/images/developers/maya-portrait.jpg"
                    alt="Maya Ortiz — Design Lead"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 460px"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                </div>
              </div>

              {/* Bottom Canvas Info Row: Dimension Badge + Resize Hint */}
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <span className="px-2 py-0.5 rounded bg-[#BFFF04] text-neutral-950 font-mono text-[11px] font-bold shadow-2xs select-none">
                  {frameDimensions.width} × {frameDimensions.height}
                </span>

                <div className="text-[11px] font-mono text-neutral-500 flex items-center gap-1">
                  <span>Drag a handle to resize me</span>
                  <span className="text-neutral-400">↘</span>
                </div>
              </div>

              {/* Dimension Quick-Preset Buttons for interactive play */}
              <div className="mt-3 flex items-center gap-2 text-[10px] font-mono text-neutral-500">
                <span>Presets:</span>
                <button
                  type="button"
                  onClick={() => handleDimensionPreset(460, 575)}
                  className={`px-2 py-0.5 rounded border ${
                    frameDimensions.width === 460
                      ? "bg-neutral-900 text-white border-neutral-900"
                      : "bg-white border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  460×575 (Default)
                </button>
                <button
                  type="button"
                  onClick={() => handleDimensionPreset(400, 500)}
                  className={`px-2 py-0.5 rounded border ${
                    frameDimensions.width === 400
                      ? "bg-neutral-900 text-white border-neutral-900"
                      : "bg-white border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  400×500
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION: 3D INTERACTIVE TILT PICTURE CARD & STATEMENT (Exact Screenshot)   */}
      {/* ========================================================================= */}
      <section
        id="about-card"
        className="py-12 sm:py-16 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full"
      >
        <div className="rounded-[36px] sm:rounded-[44px] bg-[#EEEEF0] p-8 sm:p-14 lg:p-16 border border-neutral-200/70 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Figma Component Card with 3D Motion Tilt Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm sm:max-w-md bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-md border border-neutral-200/90 flex flex-col">
                {/* Top Label Tag: "# Card / Maya" */}
                <div className="text-[11px] font-mono text-neutral-400 mb-2 flex items-center justify-between">
                  <span className="font-semibold text-neutral-600">
                    # Card / Maya
                  </span>
                  <span className="text-[10px] text-neutral-400 font-mono">
                    3D Cursor Motion
                  </span>
                </div>

                {/* 3D Motion Tilt Container with 8 Resize Handles */}
                <div className="relative p-1">
                  {/* 8 Square Resize Handles (Figma Style) */}
                  <span className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />

                  <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />
                  <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />

                  <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />
                  <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-white border border-neutral-900 shadow-xs z-30 pointer-events-none" />

                  {/* The 3D Interactive Tilt & Parallax Image Box */}
                  <div
                    onMouseMove={handleCardMouseMove}
                    onMouseLeave={handleCardMouseLeave}
                    className="relative w-full aspect-[4/5] bg-neutral-900 border border-neutral-900 overflow-hidden cursor-pointer select-none rounded-sm"
                    style={{
                      transform: cardTilt.isHovered
                        ? `perspective(1000px) rotateX(${cardTilt.rotateX}deg) rotateY(${cardTilt.rotateY}deg) scale3d(1.025, 1.025, 1.025)`
                        : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
                      transition: cardTilt.isHovered
                        ? "transform 0.08s ease-out"
                        : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Dynamic Glare Specular Lighting */}
                    <div
                      className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                      style={{
                        opacity: cardTilt.isHovered ? 0.35 : 0,
                        background: `radial-gradient(circle at ${cardTilt.glareX}% ${cardTilt.glareY}%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 65%)`,
                      }}
                    />

                    {/* Parallax Moving Image */}
                    <div
                      className="relative w-full h-full transition-transform duration-100 ease-out"
                      style={{
                        transform: cardTilt.isHovered
                          ? `translate3d(${-cardTilt.rotateY * 0.8}px, ${cardTilt.rotateX * 0.8}px, 0) scale(1.06)`
                          : "translate3d(0, 0, 0) scale(1)",
                      }}
                    >
                      <Image
                        src="/images/developers/maya-portrait.jpg"
                        alt="Maya Ortiz Portrait"
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Lime Dimension Pill (Exact Screenshot: "571 × 657") */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-30">
                    <span className="px-2.5 py-0.5 rounded bg-[#BFFF04] text-neutral-950 font-mono text-[11px] font-bold shadow-xs select-none">
                      571 × 657
                    </span>
                  </div>
                </div>

                {/* Below-Image Meta (Exact Screenshot: Maya Ortiz, Founder and Senior Product Designer) */}
                <div className="mt-5 pt-1">
                  <h3 className="text-lg font-bold text-neutral-950">
                    Maya Ortiz
                  </h3>
                  <p className="text-xs text-neutral-500 font-medium mt-0.5">
                    Founder and Senior Product Designer
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Statement Text + Trusted By + "More about me" Button */}
            <div className="lg:col-span-7 flex flex-col items-start justify-center">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-neutral-950 tracking-tight leading-[1.3] mb-8 max-w-xl">
                From first concept to final launch, I craft digital products that look considered, feel effortless and drive real, lasting results.
              </h2>

              <div className="mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-3">
                  TRUSTED BY CLIENTS
                </span>

                <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-neutral-600 font-semibold text-sm">
                  <span className="hover:text-black transition-colors">Northwind</span>
                  <span className="hover:text-black transition-colors">Lumen&amp;Co</span>
                  <span className="hover:text-black transition-colors">Parcelly</span>
                  <span className="hover:text-black transition-colors">Ostra</span>
                  <span className="hover:text-black transition-colors">Halcyon</span>
                </div>
              </div>

              <a
                href="#services"
                className="px-7 py-3.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-sm transition-all shadow-md active:scale-95 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>More about me</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION: WHAT I CAN HELP YOU WITH (4 Cards with Transform on Hover)       */}
      {/* ========================================================================= */}
      <section
        id="services"
        className="py-16 sm:py-24 border-t border-neutral-200/80 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          {/* Top Pink Alignment Line Guide (Exact from Reference Screenshot) */}
          <div className="w-full border-t border-pink-500 relative mb-8">
            <span className="w-[2px] h-6 bg-pink-500 absolute -top-6 left-0" />
            <span className="absolute -top-6 left-2 text-[10px] font-mono font-semibold text-pink-500">
              section: services
            </span>
          </div>

          {/* Section Header */}
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 font-sans mb-3">
              What I can help you with
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">
              From early research to polished interfaces, I cover the full design process so your product feels considered at every step.
            </p>
          </div>

          {/* 4 Cards Grid with Dynamic "Hover Becomes Last Card" Transformation */}
          <div
            onMouseLeave={() => setActiveServiceHover(3)}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch pt-2 pb-8"
          >
            {SERVICES_DATA.map((card, idx) => {
              const isActive = activeServiceHover === idx;

              return (
                <div
                  key={card.id}
                  onMouseEnter={() => setActiveServiceHover(idx)}
                  className={`rounded-2xl transition-all duration-300 relative flex flex-col justify-between cursor-pointer select-none group ${
                    isActive
                      ? "bg-[#18181b] text-white border-2 border-neutral-950 shadow-2xl scale-[1.02] p-5 z-20"
                      : "bg-white text-neutral-900 border border-neutral-200/90 shadow-2xs hover:border-neutral-400 p-5 z-10"
                  }`}
                >
                  {/* If Active: Render 8 Square Resize Handles (Figma Frame Style) */}
                  {isActive && (
                    <>
                      {/* Top Frame Tag: "# Service / <Name>" */}
                      <div className="text-[10px] font-mono text-neutral-400 mb-2 flex items-center justify-between">
                        <span className="font-semibold text-neutral-300">
                          {card.tag}
                        </span>
                        <span className="text-[9px] text-[#BFFF04] font-mono">
                          Active Frame
                        </span>
                      </div>

                      {/* 8 Handles */}
                      <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                      <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                      <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />

                      <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                      <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />

                      <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                      <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                      <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />

                      {/* Bottom Dimension Badge (Exact Screenshot: "388 × 490") */}
                      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                        <span className="px-2.5 py-0.5 rounded bg-[#BFFF04] text-neutral-950 font-mono text-[10px] font-bold shadow-xs select-none">
                          {card.dimension}
                        </span>
                      </div>
                    </>
                  )}

                  {/* Card Content Top: Image + Texts */}
                  <div>
                    {/* Top Image Preview */}
                    <div
                      className={`relative w-full rounded-xl overflow-hidden mb-4 border transition-all duration-300 ${
                        isActive
                          ? "border-neutral-700/80 shadow-md aspect-[4/3] bg-neutral-950"
                          : "border-neutral-100 aspect-[4/3] bg-neutral-50"
                      }`}
                    >
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className={`object-cover object-center transition-transform duration-500 ${
                          isActive ? "scale-105" : "group-hover:scale-105"
                        }`}
                      />
                    </div>

                    {/* Service Title */}
                    <h3
                      className={`text-lg sm:text-xl font-bold tracking-tight mb-2 transition-colors ${
                        isActive ? "text-white" : "text-neutral-950"
                      }`}
                    >
                      {card.title}
                    </h3>

                    {/* Service Description */}
                    <p
                      className={`text-xs leading-relaxed font-normal mb-6 transition-colors ${
                        isActive ? "text-neutral-300" : "text-neutral-600"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Card Content Bottom: Timeline Pill Badge */}
                  <div className="pt-2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full font-mono text-[11px] font-semibold transition-all select-none ${
                        isActive
                          ? "bg-[#BFFF04] text-neutral-950 font-bold shadow-xs"
                          : "bg-neutral-950 text-white"
                      }`}
                    >
                      {card.timeline}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION: THOUGHTS ON DESIGN AND CRAFT (Articles - Exact Screenshot)        */}
      {/* ========================================================================= */}
      <section
        id="articles"
        className="py-16 sm:py-24 border-t border-neutral-200/80 bg-[#FAFAFA]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          {/* Top Pink Alignment Line Guide (Exact from Screenshot) */}
          <div className="w-full border-t border-pink-500 relative mb-8">
            <span className="w-[2px] h-6 bg-pink-500 absolute -top-6 left-0" />
            <span className="absolute -top-6 left-2 text-[10px] font-mono font-semibold text-pink-500">
              section: articles
            </span>
          </div>

          {/* Section Header Row (Exact Screenshot: 2-line title, subtitle, "All articles" button) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight leading-[1.1] mb-3">
                Thoughts on <br className="hidden sm:inline" />
                design and craft
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 max-w-lg leading-relaxed">
                Essays and lessons on design, process and the small details that shape great products.
              </p>
            </div>

            <div>
              <button
                type="button"
                className="px-5 py-2.5 rounded-full border border-neutral-300 hover:border-black bg-white text-neutral-800 font-semibold text-xs transition-all shadow-2xs hover:shadow-xs cursor-pointer"
              >
                All articles
              </button>
            </div>
          </div>

          {/* 3 Articles Grid (Article 3 has active Figma Selection Frame by default) */}
          <div
            onMouseLeave={() => setActiveArticleHover(2)}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pt-2 pb-8"
          >
            {ARTICLES_DATA.map((article, idx) => {
              const isActive = activeArticleHover === idx;

              return (
                <article
                  key={article.id}
                  onMouseEnter={() => setActiveArticleHover(idx)}
                  className="flex flex-col group cursor-pointer"
                >
                  {/* Top Image Box with Figma Frame if Active */}
                  <div className="relative mb-4">
                    {/* Frame Tag: "# Article / Cover" if Active */}
                    {isActive && (
                      <div className="text-[10px] font-mono text-neutral-400 mb-1 flex items-center justify-between">
                        <span className="font-semibold text-neutral-600">
                          {article.tag}
                        </span>
                        <span className="text-[9px] text-[#BFFF04] font-mono bg-neutral-900 px-1.5 py-0.2 rounded">
                          Selected
                        </span>
                      </div>
                    )}

                    {/* Image Container with 8 Handles if Active */}
                    <div
                      className={`relative w-full aspect-[4/3] overflow-hidden transition-all duration-300 ${
                        isActive
                          ? "border border-neutral-900 shadow-xl"
                          : "rounded-xl border border-neutral-200/80 shadow-xs"
                      }`}
                    >
                      {isActive && (
                        <>
                          {/* 8 Square Resize Handles */}
                          <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                          <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />

                          <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />

                          <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                          <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-30" />
                        </>
                      )}

                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Dimension Badge (Exact Screenshot: "520 × 390") */}
                      {isActive && (
                        <div className="absolute bottom-2 right-2 z-30 pointer-events-none">
                          <span className="px-2 py-0.5 rounded bg-[#BFFF04] text-neutral-950 font-mono text-[10px] font-bold shadow-xs select-none">
                            {article.dimension}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Metadata Pill (Category · Date · Read Time) */}
                  <div className="flex items-center gap-2 mb-2 text-[11px] font-mono text-neutral-500">
                    <span className="font-semibold text-neutral-800">
                      {article.category}
                    </span>
                    <span className="text-neutral-300">·</span>
                    <span>{article.date}</span>
                    <span className="text-neutral-300">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  {/* Article Title */}
                  <h3 className="text-lg font-bold text-neutral-950 group-hover:text-neutral-700 transition-colors leading-snug mb-2">
                    {article.title}
                  </h3>

                  {/* Article Snippet */}
                  <p className="text-xs text-neutral-500 leading-relaxed font-normal">
                    {article.snippet}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION: EXACT COLLABORATIVE CANVAS FOOTER (Exact from Screenshot)        */}
      {/* ========================================================================= */}
      <footer
        id="contact"
        className="w-full bg-black text-white pt-20 pb-16 border-t border-neutral-900 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          {/* Top Pink Alignment Line Guide */}
          <div className="w-full border-t border-pink-500/60 relative mb-14">
            <span className="w-[2px] h-6 bg-pink-500 absolute -top-6 left-0" />
            <span className="absolute -top-6 left-2 text-[10px] font-mono font-semibold text-pink-500">
              footer: collaborate
            </span>
          </div>

          {/* Main Grid: Left CTA Statement + Right Directory Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-neutral-800/80">
            {/* Left CTA Column (Exact from Screenshot) */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] mb-4">
                Let&apos;s work together.
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed mb-8">
                Have a product that needs to feel simpler? Tell me about it and I&apos;ll reply within two working days.
              </p>

              {/* Two Action Buttons (Exact Screenshot: "Start a project" lime pill + "hello@mayaortiz.design" dark pill) */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleGetInTouch}
                  className="px-6 py-3 rounded-full bg-[#BFFF04] text-black font-bold text-xs sm:text-sm hover:bg-[#aee604] transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Start a project
                </button>

                <a
                  href="mailto:hello@mayaortiz.design"
                  className="px-6 py-3 rounded-full border border-neutral-700 bg-neutral-900/90 hover:border-neutral-500 text-white font-mono text-xs transition-all cursor-pointer"
                >
                  hello@mayaortiz.design
                </a>
              </div>
            </div>

            {/* Right Directory Columns: PAGES, INFO, SOCIAL (Exact from Screenshot) */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-6 sm:gap-8 pt-2">
              {/* PAGES */}
              <div>
                <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-4">
                  PAGES
                </h4>
                <ul className="space-y-2.5 text-xs">
                  <li>
                    <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#work" className="text-neutral-300 hover:text-white transition-colors">
                      Work
                    </a>
                  </li>
                  <li>
                    <a href="#about-card" className="text-neutral-300 hover:text-white transition-colors">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#articles" className="text-neutral-300 hover:text-white transition-colors">
                      Journal
                    </a>
                  </li>
                </ul>
              </div>

              {/* INFO */}
              <div>
                <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-4">
                  INFO
                </h4>
                <ul className="space-y-2.5 text-xs">
                  <li>
                    <button
                      type="button"
                      onClick={handleGetInTouch}
                      className="text-neutral-300 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Contact
                    </button>
                  </li>
                  <li>
                    <span className="text-neutral-300 hover:text-white transition-colors cursor-pointer">
                      Privacy
                    </span>
                  </li>
                  <li>
                    <span className="text-neutral-300 hover:text-white transition-colors cursor-pointer">
                      Terms
                    </span>
                  </li>
                  <li>
                    <span className="text-neutral-300 hover:text-white transition-colors cursor-pointer">
                      404
                    </span>
                  </li>
                </ul>
              </div>

              {/* SOCIAL */}
              <div>
                <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-4">
                  SOCIAL
                </h4>
                <ul className="space-y-2.5 text-xs">
                  <li>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://dribbble.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      Dribbble
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      X
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Info Strip: Copyright + Lisbon Time + Back to Top (Exact Screenshot) */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <div>
              &copy; {new Date().getFullYear()} Maya Ortiz
            </div>

            <div className="font-mono text-neutral-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#BFFF04] animate-pulse" />
              <span>{lisbonTime}</span>
            </div>

            <div>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1 font-semibold text-neutral-400 hover:text-[#BFFF04]"
              >
                <span>Back to top</span>
                <span>↑</span>
              </button>
            </div>
          </div>

          {/* Giant Background Watermark Text: "Maya Ortiz" (Exact from Screenshot) */}
          <div className="w-full text-center mt-12 sm:mt-16 -mb-10 sm:-mb-14 pointer-events-none select-none">
            <span className="text-6xl sm:text-8xl md:text-[140px] lg:text-[195px] font-black tracking-tighter text-[#141416] leading-none block">
              Maya Ortiz
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Canvas Controls & Template Switcher (1 to 10) */}
      <aside
        aria-label="Canvas quick switcher"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#141419]/95 backdrop-blur-md border border-[#292938] rounded-full px-4 py-2 shadow-2xl flex items-center gap-3 text-xs"
      >
        <button
          type="button"
          onClick={() => setCollabActive((prev) => !prev)}
          className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold transition-all flex items-center gap-1.5 ${
            collabActive
              ? "bg-[#BFFF04] text-black shadow-xs"
              : "bg-neutral-800 text-neutral-400 hover:text-white"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              collabActive ? "bg-black animate-pulse" : "bg-neutral-500"
            }`}
          />
          <span>{collabActive ? "Cursors Active" : "Cursors Paused"}</span>
        </button>

        <span className="text-neutral-500">|</span>

        <span className="text-neutral-400 font-mono text-[11px]">Dev:</span>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
          <Link
            key={num}
            href={`/template/developers-it/${num}`}
            className={`w-6 h-6 rounded-full flex items-center justify-center font-bold tabular-nums text-[11px] transition-all ${
              num === 2
                ? "bg-[#BFFF04] text-black shadow-xs font-extrabold"
                : "text-neutral-400 hover:text-white hover:bg-white/10"
            }`}
          >
            {num}
          </Link>
        ))}
      </aside>

      <FramerBadge />
    </div>
  );
}

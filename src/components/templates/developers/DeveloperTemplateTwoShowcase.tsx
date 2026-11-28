"use client";

/**
 * Developer & IT Template #2 — Maya Ortiz (Design Lead & Creative Engineer)
 * Framer / Figma Live Canvas Theme with Multiplayer Moving Cursors,
 * Typewriter Role Animation, Smart Alignment Guides, Interactive Resize Handles,
 * Projects Showcase, Work History, Sticky Notes, and Canvas Footer.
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
        className={`mt-1 ml-3 px-2.5 py-0.5 rounded-md text-[11px] font-bold shadow-md tracking-tight whitespace-nowrap flex items-center gap-1 select-none`}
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

export default function DeveloperTemplateTwoShowcase() {
  /* ========================================================================= */
  /* 1. TYPEWRITER EFFECT FOR "a Design Lead|"                                 */
  /* ========================================================================= */
  const [currentRoleText, setCurrentRoleText] = useState("a Design Lead");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCursorVisible, setIsCursorVisible] = useState(true);

  // Typewriter typing loop
  useEffect(() => {
    const fullText = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 40 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing characters
        if (currentRoleText.length < fullText.length) {
          setCurrentRoleText(fullText.slice(0, currentRoleText.length + 1));
        } else {
          // Pause at end of word before deleting
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        // Deleting characters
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

  // Blinking cursor pulse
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

  // Waypoints for Lena and Sam are defined as LENA_WAYPOINTS and SAM_WAYPOINTS above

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

  // Quick resize presets matching Figma/Framer presets
  const handleDimensionPreset = (w: number, h: number) => {
    setFrameDimensions({ width: w, height: h });
  };

  const handleGetInTouch = () => {
    try {
      navigator.clipboard.writeText("maya.ortiz@design.studio");
      setContactSuccess(true);
      setTimeout(() => setContactSuccess(false), 4000);
    } catch {
      alert("Contact: maya.ortiz@design.studio");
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
            <a href="#work" className="hover:text-black transition-colors">
              Selected Work
            </a>
            <a href="#capabilities" className="hover:text-black transition-colors">
              Capabilities
            </a>
            <a href="#experience" className="hover:text-black transition-colors">
              Experience
            </a>
            <a href="#canvas-notes" className="hover:text-black transition-colors">
              Notes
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
                {/* 1. Top-Left */}
                <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-nwse-resize" />
                {/* 2. Top-Center */}
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ns-resize" />
                {/* 3. Top-Right */}
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-nesw-resize" />

                {/* 4. Middle-Left */}
                <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ew-resize" />
                {/* 5. Middle-Right */}
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ew-resize" />

                {/* 6. Bottom-Left */}
                <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-nesw-resize" />
                {/* 7. Bottom-Center */}
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border border-neutral-950 shadow-xs z-20 cursor-ns-resize" />
                {/* 8. Bottom-Right (Active Drag handle) */}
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
                {/* Dimension Pill (Exact Screenshot: "460 × 575" in lime green) */}
                <span className="px-2 py-0.5 rounded bg-[#BFFF04] text-neutral-950 font-mono text-[11px] font-bold shadow-2xs select-none">
                  {frameDimensions.width} × {frameDimensions.height}
                </span>

                {/* Resize Hint Text (Exact Screenshot: "Drag a handle to resize me") */}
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
      {/* SECTION 2: SELECTED WORKS (Exact Layout from User Reference Screenshot)    */}
      {/* ========================================================================= */}
      <section
        id="work"
        className="py-16 sm:py-24 border-t border-neutral-200/80 bg-[#FAFAFA]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          {/* Top Pink Alignment Line Guide (Exact from Screenshot) */}
          <div className="w-full border-t border-pink-400/60 relative mb-8">
            <span className="w-[1.5px] h-6 bg-pink-500 absolute -top-6 left-0" />
            <span className="absolute -top-6 left-2 text-[10px] font-mono font-semibold text-pink-500">
              section: works
            </span>
          </div>

          {/* Section Header: "Selected works" on Left, "All works" on Right */}
          <div className="flex items-center justify-between gap-4 mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950 font-sans">
              Selected works
            </h2>

            <button
              type="button"
              onClick={() => alert("Showing all archive works")}
              className="px-4 py-1.5 rounded-full border border-neutral-300 bg-white hover:border-neutral-950 text-neutral-900 font-semibold text-xs sm:text-sm transition-all shadow-2xs active:scale-95 cursor-pointer"
            >
              All works
            </button>
          </div>

          {/* 2x2 Grid: Orbit, Pilot, Kite, Grid (Exact Screenshots) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
            {/* 1. Orbit (Web app · 2025) - Interactive Figma Selection Frame */}
            <div className="flex flex-col group cursor-pointer">
              {/* Figma Frame Top Label: "# Project / Cover" */}
              <div className="text-[11px] font-mono text-neutral-500 mb-1.5 flex items-center justify-between">
                <span className="font-semibold text-neutral-700">
                  # Project / Cover
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">
                  Cover · 100%
                </span>
              </div>

              {/* Bounding Box with 8 Resize Handles (Exact from Screenshot) */}
              <div className="relative border border-neutral-900 bg-neutral-950 rounded-xs overflow-visible shadow-lg">
                {/* 8 Resize Handles */}
                <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />
                <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />
                <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />
                <span className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />
                <span className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-neutral-950 shadow-xs z-20" />

                {/* Cropped Image: Orbit Desk Workspace */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image
                    src="/images/developers/project-orbit.jpg"
                    alt="Orbit — A calmer way for small teams to plan their cash flow"
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Bottom Dimension Pill (Exact from Screenshot: "700 × 500" in lime) */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20">
                  <span className="px-2 py-0.5 rounded bg-[#BFFF04] text-neutral-950 font-mono text-[10px] font-bold shadow-xs select-none">
                    700 × 500
                  </span>
                </div>
              </div>

              {/* Title, Subtitle & Meta Row */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 group-hover:text-black transition-colors">
                    Orbit
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 leading-normal">
                    A calmer way for small teams to plan their cash flow.
                  </p>
                </div>
                <span className="text-xs font-mono text-neutral-400 shrink-0 mt-0.5">
                  Web app · 2025
                </span>
              </div>
            </div>

            {/* 2. Pilot (Mobile app · 2026) - Exact from Screenshot */}
            <div className="flex flex-col group cursor-pointer">
              <div className="text-[11px] font-mono text-neutral-500 mb-1.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-semibold text-neutral-700">
                  # Project / Pilot
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">
                  Mobile · 100%
                </span>
              </div>

              {/* Image Frame */}
              <div className="relative border border-transparent group-hover:border-neutral-900 bg-neutral-950 rounded-xs overflow-hidden shadow-lg transition-colors">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image
                    src="/images/developers/project-pilot.jpg"
                    alt="Pilot — A medication companion that older patients actually keep using"
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                </div>
              </div>

              {/* Title, Subtitle & Meta Row */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 group-hover:text-black transition-colors">
                    Pilot
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 leading-normal">
                    A medication companion that older patients actually keep using.
                  </p>
                </div>
                <span className="text-xs font-mono text-neutral-400 shrink-0 mt-0.5">
                  Mobile app · 2026
                </span>
              </div>
            </div>

            {/* 3. Kite (Web app · 2025) - Exact from Screenshot */}
            <div className="flex flex-col group cursor-pointer">
              <div className="text-[11px] font-mono text-neutral-500 mb-1.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-semibold text-neutral-700">
                  # Project / Kite
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">
                  App · 100%
                </span>
              </div>

              {/* Image Frame */}
              <div className="relative border border-transparent group-hover:border-neutral-900 bg-neutral-950 rounded-xs overflow-hidden shadow-lg transition-colors">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image
                    src="/images/developers/project-kite.jpg"
                    alt="Kite — Live shipment tracking that dispatchers can read at a glance"
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                </div>
              </div>

              {/* Title, Subtitle & Meta Row */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 group-hover:text-black transition-colors">
                    Kite
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 leading-normal">
                    Live shipment tracking that dispatchers can read at a glance.
                  </p>
                </div>
                <span className="text-xs font-mono text-neutral-400 shrink-0 mt-0.5">
                  Web app · 2025
                </span>
              </div>
            </div>

            {/* 4. Grid (Design system · 2025) - Exact from Screenshot */}
            <div className="flex flex-col group cursor-pointer">
              <div className="text-[11px] font-mono text-neutral-500 mb-1.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-semibold text-neutral-700">
                  # Project / Grid
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">
                  System · 100%
                </span>
              </div>

              {/* Image Frame */}
              <div className="relative border border-transparent group-hover:border-neutral-900 bg-neutral-950 rounded-xs overflow-hidden shadow-lg transition-colors">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image
                    src="/images/developers/project-grid.jpg"
                    alt="Grid — One design system for four product teams and two platforms"
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                </div>
              </div>

              {/* Title, Subtitle & Meta Row */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-950 group-hover:text-black transition-colors">
                    Grid
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 leading-normal">
                    One design system for four product teams and two platforms.
                  </p>
                </div>
                <span className="text-xs font-mono text-neutral-400 shrink-0 mt-0.5">
                  Design system · 2025
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: CAPABILITIES & DESIGN TOKENS (Interactive Inspector)           */}
      {/* ========================================================================= */}
      <section
        id="capabilities"
        className="py-20 sm:py-28 border-t border-neutral-200/80 bg-[#FAFAFA]"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              Capabilities &amp; Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950">
              Where Design Meets Code
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-neutral-500 leading-relaxed">
              Every detail is shaped with design-system rigor, accessible typography, and production-grade frontend architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-8 rounded-3xl bg-white border border-neutral-200 shadow-2xs hover:border-neutral-400 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#BFFF04] flex items-center justify-center font-mono font-bold text-black mb-5">
                01
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">
                Design Systems &amp; Tokens
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Building scalable component libraries in Figma, mapped 1:1 with React &amp; Tailwind tokens for frictionless engineer handoffs.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-neutral-200 shadow-2xs hover:border-neutral-400 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#18181b] flex items-center justify-center font-mono font-bold text-white mb-5">
                02
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">
                Design Engineering
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Writing production TypeScript, CSS animations, and interactive gesture prototypes with high fidelity and zero layout jank.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-neutral-200 shadow-2xs hover:border-neutral-400 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-neutral-200 flex items-center justify-center font-mono font-bold text-black mb-5">
                03
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">
                Product Architecture
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Transforming ambiguous product specs into clear user flows, edge-case solutions, and delightful micro-interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: COLLABORATIVE CANVAS STICKY NOTES                              */}
      {/* ========================================================================= */}
      <section
        id="canvas-notes"
        className="py-20 sm:py-28 border-t border-neutral-200/80 bg-white"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              Peer Feedback · Live Canvas Notes
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-950">
              What Teams Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Note 1 */}
            <div className="p-7 rounded-2xl bg-[#FFFDE7] border border-amber-200/80 shadow-xs rotate-[-1deg] hover:rotate-0 transition-transform">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-neutral-900">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Lena Vance · VP Product</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                &ldquo;Maya bridged the gap between our high-level vision and engineering reality faster than anyone I&apos;ve worked with. The design system cut our sprint cycle times by 40%.&rdquo;
              </p>
            </div>

            {/* Note 2 */}
            <div className="p-7 rounded-2xl bg-[#E8F5E9] border border-emerald-200/80 shadow-xs rotate-[1.5deg] hover:rotate-0 transition-transform">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-neutral-900">
                <span className="w-2.5 h-2.5 rounded-full bg-[#BFFF04]" />
                <span>Sam Chen · Lead Engineer</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                &ldquo;A rare designer who understands DOM lifecycles, CSS variables, and accessibility out of the box. Her handoff specs are pure engineering gold.&rdquo;
              </p>
            </div>

            {/* Note 3 */}
            <div className="p-7 rounded-2xl bg-[#EDE7F6] border border-purple-200/80 shadow-xs rotate-[-1.5deg] hover:rotate-0 transition-transform">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-neutral-900">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                <span>Alex Rivera · Head of Design</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                &ldquo;Every interface Maya creates has a calm, deliberate clarity. She turned our convoluted multi-step checkout into an intuitive, joyful flow.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: CALL TO ACTION BANNER                                          */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 max-w-5xl mx-auto px-6 sm:px-10 text-center">
        <div className="rounded-[36px] sm:rounded-[44px] bg-neutral-950 text-white p-10 sm:p-16 lg:p-20 shadow-2xl relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-[#BFFF04] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#BFFF04] animate-pulse" />
            <span>Open for Q1 &amp; Q2 Projects</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Let&apos;s build something calm and clear.
          </h2>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto mb-8 leading-relaxed">
            Available for selected design leadership roles, design system sprints, and high-impact digital product builds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleGetInTouch}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#BFFF04] text-black font-bold text-sm hover:bg-[#aee604] transition-all shadow-md active:scale-95 cursor-pointer"
            >
              {contactSuccess ? "✓ Email Copied!" : "Get in touch"}
            </button>
            <a
              href="mailto:maya.ortiz@design.studio"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-neutral-700 bg-neutral-900/80 hover:bg-neutral-800 text-white font-medium text-sm transition-all text-center"
            >
              maya.ortiz@design.studio
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FOOTER BAR (Canvas Status Bar + Links)                                    */}
      {/* ========================================================================= */}
      <footer className="w-full border-t border-neutral-200 bg-neutral-950 text-neutral-400 py-12 text-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-lg font-black text-white">
              Maya<span className="text-[#BFFF04]">.</span>
            </span>
            <span className="text-neutral-600">|</span>
            <span className="font-mono text-[11px] text-neutral-500">
              Framer Canvas 100% · Grid 8pt
            </span>
          </div>

          <div className="flex items-center gap-6 font-medium text-neutral-300">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Twitter
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1 font-semibold text-[#BFFF04]"
            >
              Back to Top ↑
            </button>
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

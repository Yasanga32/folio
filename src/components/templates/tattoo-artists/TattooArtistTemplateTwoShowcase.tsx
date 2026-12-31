"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-bw-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-bw-mono",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET DATA                                 */
/* -------------------------------------------------------------------------- */

const HERO_IMG =
  "https://framerusercontent.com/images/Zn7QoGmFppRFsztEpnnZ879CGo.webp?width=1600&height=1422";

const PROCESS_IMG =
  "https://framerusercontent.com/images/94Vkz94mrQ3X0mkLg0bg1zEKO44.webp?width=1600&height=2400";

const STUDIO_SPECS = [
  { label: "Artists", value: "4 resident, 2 guest spots a month" },
  { label: "Rooms", value: "Private, one client at a time" },
  { label: "Styles", value: "Fine line, blackwork, dotwork, realism" },
  { label: "Since", value: "2014, same street, same chairs" },
];

const ARTISTS = [
  {
    num: "01",
    name: "Juno Hale",
    styles: "Fine line, botanical",
    nextOpening: "12 Nov",
    portrait:
      "https://framerusercontent.com/images/Q7JCIusCxZXRN5ZdDOGGDU1hE.webp?width=1600&height=2133",
    preview:
      "https://framerusercontent.com/images/JNavBELLmsK17Am18iw9YqCJtE.webp?width=1000&height=1503",
  },
  {
    num: "02",
    name: "Oskar Vane",
    styles: "Blackwork, ornamental",
    nextOpening: "19 Nov",
    portrait:
      "https://framerusercontent.com/images/zk0Q4xoPgf82QgD96FC0OL1ibA.webp?width=1600&height=2133",
    preview:
      "https://framerusercontent.com/images/s1qTHDtcqO8CPOSSUaC55ZIqDk0.webp?width=1000&height=1419",
  },
  {
    num: "03",
    name: "Ines Corvo",
    styles: "Realism, portraits",
    nextOpening: "Dec",
    portrait:
      "https://framerusercontent.com/images/TiJuDOzEtSxdTRPK9EUxDk1pwo.webp?width=1600&height=2400",
    preview:
      "https://framerusercontent.com/images/WV2LhPJkErm9KiAqeBCKiALMwA.webp?width=1000&height=1500",
  },
  {
    num: "04",
    name: "Dario Kest",
    styles: "Dotwork, geometric",
    nextOpening: "26 Nov",
    portrait:
      "https://framerusercontent.com/images/xmTXdfzzC2RodFDLw4igheSv8nE.webp?width=1600&height=2400",
    preview:
      "https://framerusercontent.com/images/HJYwcCvJM5cNsFO3FXelXTSHZUs.webp?width=1000&height=562",
  },
];

const PROCESS_STAGES = [
  {
    num: "01",
    key: "stencil" as const,
    title: "Stencil",
    desc: "The drawing goes on as a violet transfer. You look at it in the mirror, we move it until it sits right.",
  },
  {
    num: "02",
    key: "line" as const,
    title: "Line",
    desc: "One steady pass with a fine needle. The lines carry the piece, so they get the most time.",
  },
  {
    num: "03",
    key: "shade" as const,
    title: "Shade",
    desc: "Black and grey built up in dots or soft passes, light first, then the darkest parts.",
  },
];

const WORKS = [
  {
    title: "Full back, three sessions",
    style: "Blackwork",
    artist: "Oskar Vane",
    src: "https://framerusercontent.com/images/zW5qSV6mBs77CtxhklUvLXbk0.webp?width=1000&height=1379",
  },
  {
    title: "Clock and lion sleeve",
    style: "Realism",
    artist: "Ines Corvo",
    src: "https://framerusercontent.com/images/1kRbFpVAaQuC4aBflsrYNj2CjA.webp?width=1000&height=1500",
  },
  {
    title: "Rose on the shoulder",
    style: "Blackwork",
    artist: "Oskar Vane",
    src: "https://framerusercontent.com/images/Rn4YPbgPfy8Idr24pg5TOojqMI.webp?width=1000&height=1432",
  },
  {
    title: "Spine script",
    style: "Fine line",
    artist: "Juno Hale",
    src: "https://framerusercontent.com/images/6XGfnzgR2zpnh87omg5dCTZ8qtc.webp?width=1000&height=1500",
  },
  {
    title: "Wolf and peonies",
    style: "Fine line",
    artist: "Juno Hale",
    src: "https://framerusercontent.com/images/gvWdAyDxOOSlxaNbIJAixA7J1o.webp?width=1000&height=1767",
  },
  {
    title: "Compass rose",
    style: "Dotwork",
    artist: "Dario Kest",
    src: "https://framerusercontent.com/images/vjfRPWkz2vaUjzCYMD8RMVtdWw.webp?width=1000&height=1123",
  },
  {
    title: "Hand bloom",
    style: "Blackwork",
    artist: "Oskar Vane",
    src: "https://framerusercontent.com/images/Nw8vtxuPK5AHskdWZFxEGQ5uCug.webp?width=1000&height=1500",
  },
  {
    title: "Two sharks",
    style: "Fine line",
    artist: "Juno Hale",
    src: "https://framerusercontent.com/images/omQPGi3CuOyAyVNY7dXPoN6fO9E.webp?width=1000&height=1767",
  },
];

const FLASH_ITEMS = [
  {
    id: "f1",
    title: "Eyes sheet",
    artist: "Ines Corvo",
    price: "from 120 EUR",
    src: "https://framerusercontent.com/images/udFQWWCvQIahRM7cyFhy86edb3c.webp?width=1000&height=750",
  },
  {
    id: "f2",
    title: "Figure study",
    artist: "Juno Hale",
    price: "from 150 EUR",
    src: "https://framerusercontent.com/images/ZYO9l4vIUjqinrxhMkbg5oKP7Go.webp?width=1000&height=1250",
  },
  {
    id: "f3",
    title: "Lovers",
    artist: "Oskar Vane",
    price: "from 180 EUR",
    src: "https://framerusercontent.com/images/kUqtTtI44qc2FEbALAbb0bOAYTw.webp?width=1000&height=1500",
  },
  {
    id: "f4",
    title: "Portrait sketch",
    artist: "Ines Corvo",
    price: "from 200 EUR",
    src: "https://framerusercontent.com/images/2stRlGvYQUm8yjd5BwvdwgznwB0.webp?width=1000&height=1500",
  },
  {
    id: "f5",
    title: "Desk drawing",
    artist: "Dario Kest",
    price: "from 140 EUR",
    src: "https://framerusercontent.com/images/n1f5K1jDsINnqUkhqseksxsCazs.webp?width=1000&height=1333",
  },
];

const REVIEWS = [
  {
    num: "01",
    text: "I came in with a messy idea and three screenshots. Juno drew something I had not thought of and it was exactly right.",
    who: "Lena, forearm, fine line",
  },
  {
    num: "02",
    text: "Quiet room, no rush, and Oskar checked the stencil twice before the first line. Healed perfectly.",
    who: "Tom, back piece, blackwork",
  },
  {
    num: "03",
    text: "My third piece here. They tell you no when an idea will not age well, and I trust them more for it.",
    who: "Amira, shoulder, dotwork",
  },
];

const FAQS = [
  {
    num: "01",
    q: "How do I book?",
    a: "Send a request using the booking button with your idea, rough size, placement, and preferred artist. We reply within two studio days with available November dates and an estimate.",
  },
  {
    num: "02",
    q: "Is there a deposit?",
    a: "Yes — a 50 EUR deposit secures your drawing time and private room slot. It comes off the final price of your tattoo on the day of your session.",
  },
  {
    num: "03",
    q: "Can I bring my own design?",
    a: "References and sketches are welcome. Every piece is redrawn in our artist's hand so it fits your anatomy and heals cleanly years from now.",
  },
  {
    num: "04",
    q: "Do you take walk-ins?",
    a: "We work strictly by appointment so each client gets a quiet private room. Check our Flash on the wall section for ready drawings with quicker openings.",
  },
];

/* -------------------------------------------------------------------------- */
/*                            MOTION PRIMITIVE                                */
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
      { threshold: 0.12 }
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

/* -------------------------------------------------------------------------- */
/*                             MAIN SHOWCASE PAGE                             */
/* -------------------------------------------------------------------------- */

export default function TattooArtistTemplateTwoShowcase() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Interactive Stencil -> Line -> Shade stage
  const [stageIdx, setStageIdx] = useState(0);
  const [replaying, setReplaying] = useState(false);

  // Portfolio filter
  const [artistFilter, setArtistFilter] = useState("All");

  // Booking & Flash Claim modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState("Custom Session Request");
  const [modalArtist, setModalArtist] = useState("Juno Hale");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    placement: "",
    size: "",
    notes: "",
  });

  // FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Lightbox
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    meta: string;
  } | null>(null);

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

  const handleWatchAgain = () => {
    if (replaying) return;
    setReplaying(true);
    setStageIdx(0);
    setTimeout(() => setStageIdx(1), 1100);
    setTimeout(() => {
      setStageIdx(2);
      setReplaying(false);
    }, 2300);
  };

  const openBooking = (subject: string, artist: string) => {
    setModalSubject(subject);
    setModalArtist(artist);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
      setForm({ name: "", email: "", placement: "", size: "", notes: "" });
    }, 2000);
  };

  const filteredWorks =
    artistFilter === "All"
      ? WORKS
      : WORKS.filter((w) => w.artist === artistFilter);

  const activeStage = PROCESS_STAGES[stageIdx];

  return (
    <div
      className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-[#0f0e0d] text-[#ecebe6] antialiased selection:bg-[#8f7bff] selection:text-[#0f0e0d] overflow-x-clip`}
      style={{ fontFamily: "var(--font-bw-inter), sans-serif" }}
    >
      {/* Marketplace Dark Navbar */}
      <Navbar dark />

      {/* Stencil Violet Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#8f7bff] origin-left z-50 pointer-events-none transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <style jsx global>{`
        @keyframes bw-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bw-ken {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }
        .bw-fade-up {
          animation: bw-fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .bw-ken {
          animation: bw-ken 24s ease-in-out infinite;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                           STUDIO HEADER                            */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 bg-[#0f0e0d]/90 backdrop-blur-xl border-b border-[#ecebe6]/[0.14]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
          <a
            href="#bw-hero"
            className="text-base font-semibold tracking-[-0.02em] text-[#ecebe6]"
          >
            Blackwork
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[13px] text-[#8d8a84]">
            {[
              { label: "Artists", href: "#bw-artists" },
              { label: "Work", href: "#bw-work" },
              { label: "Flash", href: "#bw-flash" },
              { label: "Studio", href: "#bw-studio" },
              { label: "Aftercare", href: "#bw-faq" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#ecebe6] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openBooking("Custom Session Request", "Juno Hale")}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#ecebe6] hover:bg-[#8f7bff] text-[#0f0e0d] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <span>Book a session</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Menu"
              className="md:hidden text-xs uppercase tracking-widest border border-[#ecebe6]/20 px-3 py-1.5 text-[#ecebe6]"
            >
              {mobileMenu ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="md:hidden border-t border-[#ecebe6]/15 bg-[#0f0e0d] px-6 py-4 flex flex-col gap-3 text-sm">
            {[
              { label: "Artists", href: "#bw-artists" },
              { label: "Work", href: "#bw-work" },
              { label: "Flash", href: "#bw-flash" },
              { label: "Studio", href: "#bw-studio" },
              { label: "Aftercare", href: "#bw-faq" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMobileMenu(false)}
                className="text-[#8d8a84] hover:text-[#ecebe6]"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenu(false);
                openBooking("Custom Session Request", "Juno Hale");
              }}
              className="mt-2 py-2.5 bg-[#ecebe6] text-[#0f0e0d] text-xs font-semibold"
            >
              Book a session
            </button>
          </div>
        )}
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*                            INK HERO                                */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="bw-hero"
        className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#0b0b0a] border-b border-[#ecebe6]/[0.14]"
      >
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={HERO_IMG}
            alt="Black and grey dragon and peony back piece on a woman looking over her shoulder"
            className="w-full h-full object-cover object-center opacity-65 bw-ken"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(11,11,10,0.45) 0%, rgba(11,11,10,0.2) 45%, rgba(15,14,13,0.92) 100%)",
            }}
          />
        </div>

        {/* Top Availability Row */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pt-10 flex flex-wrap items-center justify-between gap-4 bw-fade-up">
          <div
            className="flex items-center gap-2.5 text-xs text-[#ecebe6]/90"
            style={{ fontFamily: "var(--font-bw-mono), monospace" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#8f7bff] shadow-[0_0_12px_#8f7bff] animate-pulse" />
            <span>Books open for November</span>
          </div>
          <p
            className="text-xs text-[#ecebe6]/75"
            style={{ fontFamily: "var(--font-bw-mono), monospace" }}
          >
            Since 2014
          </p>
        </div>

        {/* Bottom Monumental Title */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-12 pt-32">
          <h1 className="text-[14vw] sm:text-[11vw] lg:text-[138px] font-medium tracking-[-0.045em] leading-[0.88] text-[#ecebe6] bw-fade-up">
            Blackwork
          </h1>

          <div
            className="mt-8 pt-6 border-t border-[#ecebe6]/20 flex flex-col sm:flex-row sm:items-end justify-between gap-6 bw-fade-up"
            style={{ animationDelay: "140ms" }}
          >
            <div className="space-y-1">
              <p className="text-lg sm:text-xl font-medium text-[#ecebe6]">
                Tattoo studio
              </p>
              <p className="text-sm text-[#8d8a84]">
                Witte de Withstraat 58, Rotterdam
              </p>
            </div>

            <button
              type="button"
              onClick={() => openBooking("Request a date — November", "Juno Hale")}
              className="w-fit px-6 py-3 bg-[#ecebe6] hover:bg-[#8f7bff] text-[#0f0e0d] text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
            >
              Request a date →
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           THE STUDIO                               */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="bw-studio"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ecebe6]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <p
                className="text-xs uppercase tracking-[0.16em] text-[#8d8a84]"
                style={{ fontFamily: "var(--font-bw-mono), monospace" }}
              >
                The studio
              </p>
            </div>
            <div className="lg:col-span-9">
              <p className="text-2xl sm:text-4xl lg:text-[42px] leading-[1.22] tracking-[-0.025em] text-[#ecebe6] font-normal">
                Four artists, one quiet room each. Every tattoo is drawn for the
                body it goes on, stenciled, checked twice, then lined by hand.
              </p>

              <div className="mt-12 pt-8 border-t border-[#ecebe6]/[0.14] grid grid-cols-2 lg:grid-cols-4 gap-6">
                {STUDIO_SPECS.map((spec) => (
                  <div key={spec.label}>
                    <p
                      className="text-[11px] uppercase tracking-[0.14em] text-[#8d8a84] mb-1.5"
                      style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                    >
                      {spec.label}
                    </p>
                    <p className="text-sm text-[#ecebe6] leading-snug">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        RESIDENT ARTISTS                            */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="bw-artists"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ecebe6]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-end justify-between gap-4 mb-12">
            <Reveal>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#ecebe6]">
                Resident artists
              </h2>
            </Reveal>
            <a
              href="#bw-work"
              className="text-xs uppercase tracking-[0.12em] text-[#8d8a84] hover:text-[#ecebe6] border-b border-[#ecebe6]/25 pb-0.5 transition-colors"
            >
              All artists
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARTISTS.map((artist, idx) => (
              <Reveal key={artist.name} delay={idx * 70}>
                <div
                  onClick={() => openBooking(`Session with ${artist.name}`, artist.name)}
                  className="group bg-[#1b1a18] border border-[#ecebe6]/[0.12] hover:border-[#8f7bff]/60 transition-colors cursor-pointer"
                >
                  {/* Dual Layer Portrait -> Work Preview Crossfade on Hover */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-black">
                    <img
                      src={artist.portrait}
                      alt={artist.name}
                      className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                    />
                    <img
                      src={artist.preview}
                      alt={`${artist.name} work sample`}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500"
                    />
                    <span
                      className="absolute top-3 left-3 px-2 py-0.5 bg-[#0f0e0d]/85 text-[#ecebe6] text-[11px]"
                      style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                    >
                      {artist.num}
                    </span>
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#8f7bff] text-[#0f0e0d] text-[10px] font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                      View work sample
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-3">
                    <div>
                      <h3 className="text-lg font-medium text-[#ecebe6]">
                        {artist.name}
                      </h3>
                      <p className="text-xs text-[#8d8a84] mt-0.5">
                        {artist.styles}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#ecebe6]/[0.1] flex items-center justify-between text-xs">
                      <span className="text-[#8d8a84]">Next opening</span>
                      <span
                        className="text-[#8f7bff] font-medium"
                        style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                      >
                        {artist.nextOpening}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*              INK PROCESS: STENCIL -> LINE -> SHADE                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-5 sm:px-10 bg-[#141311] border-b border-[#ecebe6]/[0.14]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p
                className="text-xs uppercase tracking-[0.16em] text-[#8d8a84] mb-2"
                style={{ fontFamily: "var(--font-bw-mono), monospace" }}
              >
                How a session goes
              </p>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#ecebe6]">
                Stencil, line, shade
              </h2>
            </div>

            <button
              type="button"
              onClick={handleWatchAgain}
              className="w-fit px-5 py-2.5 border border-[#ecebe6]/25 hover:border-[#8f7bff] hover:text-[#8f7bff] text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
              style={{ fontFamily: "var(--font-bw-mono), monospace" }}
            >
              {replaying ? "Playing sequence..." : "Watch it again ↻"}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Visual Stage */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] max-w-lg mx-auto overflow-hidden bg-[#0b0b0a] border border-[#ecebe6]/[0.14]">
                <img
                  src={PROCESS_IMG}
                  alt="Snake and crescent moon tattooed down the spine"
                  className="w-full h-full object-cover transition-all duration-700"
                  style={{
                    filter:
                      activeStage.key === "stencil"
                        ? "grayscale(100%) contrast(155%) brightness(1.05)"
                        : activeStage.key === "line"
                        ? "grayscale(100%) contrast(195%) brightness(0.95)"
                        : "grayscale(20%) contrast(108%) brightness(1)",
                  }}
                />

                {/* Violet Stencil Transfer Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-700 mix-blend-multiply"
                  style={{
                    backgroundColor: "#8f7bff",
                    opacity: activeStage.key === "stencil" ? 0.55 : 0,
                  }}
                />

                {/* Active Stage Corner Tag */}
                <div
                  className="absolute top-4 left-4 px-3 py-1.5 bg-[#0f0e0d]/85 border border-[#ecebe6]/20 text-xs flex items-center gap-2"
                  style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      activeStage.key === "stencil"
                        ? "bg-[#8f7bff]"
                        : "bg-[#ecebe6]"
                    }`}
                  />
                  <span>
                    {activeStage.num} · {activeStage.title}
                  </span>
                </div>
              </div>
            </div>

            {/* Stage Selector List */}
            <div className="lg:col-span-6 divide-y divide-[#ecebe6]/[0.14] border-y border-[#ecebe6]/[0.14]">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === stageIdx;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`w-full py-7 text-left transition-all cursor-pointer ${
                      isActive ? "opacity-100" : "opacity-50 hover:opacity-85"
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs ${
                          isActive ? "text-[#8f7bff]" : "text-[#8d8a84]"
                        }`}
                        style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                      >
                        {stage.num}
                      </span>
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-medium text-[#ecebe6]">
                          {stage.title}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-[#8d8a84] max-w-md leading-relaxed">
                          {stage.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         HEALED AND FRESH                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="bw-work"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ecebe6]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#ecebe6]">
                Healed and fresh
              </h2>
            </Reveal>

            <div className="flex flex-wrap gap-2">
              {["All", ...ARTISTS.map((a) => a.name)].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setArtistFilter(name)}
                  className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                    artistFilter === name
                      ? "bg-[#ecebe6] text-[#0f0e0d] border-[#ecebe6] font-semibold"
                      : "border-[#ecebe6]/20 text-[#8d8a84] hover:text-[#ecebe6]"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredWorks.map((w, idx) => (
              <Reveal key={w.title} delay={(idx % 4) * 60}>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: w.src,
                      title: w.title,
                      meta: `${w.style}, ${w.artist}`,
                    })
                  }
                  className="group w-full text-left bg-[#1b1a18] border border-[#ecebe6]/[0.1] hover:border-[#8f7bff]/60 transition-colors cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-black">
                    <img
                      src={w.src}
                      alt={w.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-[#ecebe6]">
                      {w.title}
                    </p>
                    <p className="text-xs text-[#8d8a84] mt-0.5">
                      {w.style}, {w.artist}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        FLASH ON THE WALL                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="bw-flash"
        className="py-20 sm:py-28 px-5 sm:px-10 bg-[#141311] border-b border-[#ecebe6]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#ecebe6]">
                Flash on the wall
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#8d8a84]">
                Ready drawings, tattooed once. Claim one and it is yours alone.
              </p>
            </Reveal>
            <a
              href="#bw-flash"
              className="text-xs uppercase tracking-[0.12em] text-[#8d8a84] hover:text-[#ecebe6] border-b border-[#ecebe6]/25 pb-0.5 transition-colors w-fit"
            >
              All flash
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FLASH_ITEMS.map((flash, idx) => (
              <Reveal key={flash.id} delay={idx * 60}>
                <div className="group h-full bg-[#1b1a18] border border-[#ecebe6]/[0.12] hover:border-[#8f7bff]/60 transition-colors flex flex-col justify-between">
                  <div className="aspect-[3/4] overflow-hidden bg-black">
                    <img
                      src={flash.src}
                      alt={flash.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#ecebe6]">
                        {flash.title}
                      </p>
                      <p className="text-xs text-[#8d8a84] mt-0.5">
                        {flash.artist}, {flash.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBooking(`Claim flash: ${flash.title}`, flash.artist)
                      }
                      className="w-full py-2 border border-[#ecebe6]/25 hover:bg-[#8f7bff] hover:border-[#8f7bff] hover:text-[#0f0e0d] text-xs font-medium text-[#ecebe6] transition-colors cursor-pointer"
                    >
                      Claim this flash
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         COLLECTORS SAY                             */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ecebe6]/[0.14]">
        <div className="max-w-[1440px] mx-auto">
          <p
            className="text-xs uppercase tracking-[0.16em] text-[#8d8a84] mb-10"
            style={{ fontFamily: "var(--font-bw-mono), monospace" }}
          >
            Collectors say
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.num} delay={i * 70}>
                <div className="h-full bg-[#1b1a18] border border-[#ecebe6]/[0.12] p-7 flex flex-col justify-between min-h-[240px]">
                  <span
                    className="text-xs text-[#8f7bff]"
                    style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                  >
                    {r.num}
                  </span>
                  <p className="my-6 text-base sm:text-lg leading-relaxed text-[#ecebe6]">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <p className="text-xs text-[#8d8a84] pt-4 border-t border-[#ecebe6]/[0.1]">
                    {r.who}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        BEFORE YOU BOOK (FAQ)                       */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="bw-faq"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ecebe6]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#ecebe6]">
              Before you book
            </h2>
            <p className="mt-3 text-sm text-[#8d8a84]">
              Aftercare and full FAQ
            </p>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-[#ecebe6]/[0.14] border-y border-[#ecebe6]/[0.14]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.num}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className="text-xs text-[#8d8a84]"
                        style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                      >
                        {item.num}
                      </span>
                      <span className="text-lg sm:text-xl font-medium text-[#ecebe6]">
                        {item.q}
                      </span>
                    </div>
                    <span className="text-[#8f7bff] text-lg font-mono">
                      {isOpen ? "−" : "+"}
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
                      <p className="pb-6 pl-9 text-sm sm:text-base text-[#8d8a84] leading-relaxed max-w-xl">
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
      {/*                         CTA & FOOTER                               */}
      {/* ------------------------------------------------------------------ */}
      <footer className="bg-[#0b0b0a] pt-20 sm:pt-28 pb-10 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="pb-20 border-b border-[#ecebe6]/[0.14] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p
                className="text-xs text-[#8f7bff] mb-4 flex items-center gap-2"
                style={{ fontFamily: "var(--font-bw-mono), monospace" }}
              >
                <span className="w-2 h-2 rounded-full bg-[#8f7bff]" />
                <span>Books open for November</span>
              </p>
              <h2 className="text-3xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.06] text-[#ecebe6] max-w-3xl">
                Bring the idea. We draw it for your skin.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => openBooking("Custom Session Request", "Juno Hale")}
              className="w-fit px-8 py-4 bg-[#ecebe6] hover:bg-[#8f7bff] text-[#0f0e0d] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
            >
              Book a session
            </button>
          </div>

          <div className="py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-xs border-b border-[#ecebe6]/[0.12]">
            <div>
              <p
                className="uppercase tracking-[0.14em] text-[#8d8a84] mb-3"
                style={{ fontFamily: "var(--font-bw-mono), monospace" }}
              >
                Visit
              </p>
              <p className="text-[#ecebe6]">Witte de Withstraat 58, Rotterdam</p>
              <p className="text-[#8d8a84] mt-1">
                Tue to Sat, 11:00 to 19:00, by appointment
              </p>
            </div>
            <div>
              <p
                className="uppercase tracking-[0.14em] text-[#8d8a84] mb-3"
                style={{ fontFamily: "var(--font-bw-mono), monospace" }}
              >
                Write
              </p>
              <a
                href="mailto:studio@blackwork-tattoo.com"
                className="block text-[#ecebe6] hover:text-[#8f7bff] transition-colors"
              >
                studio@blackwork-tattoo.com
              </a>
              <a
                href="tel:+31104128830"
                className="block text-[#8d8a84] hover:text-[#ecebe6] mt-1"
              >
                +31 10 412 8830
              </a>
            </div>
            <div>
              <p
                className="uppercase tracking-[0.14em] text-[#8d8a84] mb-3"
                style={{ fontFamily: "var(--font-bw-mono), monospace" }}
              >
                Pages
              </p>
              <ul className="space-y-1.5 text-[#ecebe6]">
                <li><a href="#bw-artists" className="hover:text-[#8f7bff]">Artists</a></li>
                <li><a href="#bw-work" className="hover:text-[#8f7bff]">Work</a></li>
                <li><a href="#bw-flash" className="hover:text-[#8f7bff]">Flash</a></li>
                <li><a href="#bw-studio" className="hover:text-[#8f7bff]">Studio</a></li>
                <li><a href="#bw-faq" className="hover:text-[#8f7bff]">Aftercare</a></li>
              </ul>
            </div>
            <div>
              <p
                className="uppercase tracking-[0.14em] text-[#8d8a84] mb-3"
                style={{ fontFamily: "var(--font-bw-mono), monospace" }}
              >
                Follow
              </p>
              <a href="#bw-work" className="text-[#ecebe6] hover:text-[#8f7bff]">
                Instagram
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8d8a84]">
            <p>© 2026 Blackwork. All rights reserved.</p>
            <p>Witte de Withstraat 58, Rotterdam</p>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/*                      BOOKING / FLASH MODAL                         */}
      {/* ------------------------------------------------------------------ */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#1b1a18] border border-[#ecebe6]/20 p-6 sm:p-8 relative bw-fade-up"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-[#8d8a84] hover:text-[#ecebe6] text-sm cursor-pointer"
            >
              ✕
            </button>

            {submitted ? (
              <div className="py-10 text-center">
                <p
                  className="text-xs uppercase tracking-[0.16em] text-[#8f7bff] mb-2"
                  style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                >
                  Request received
                </p>
                <h3 className="text-xl font-medium text-[#ecebe6]">
                  We&apos;ll reply from Rotterdam within two studio days.
                </h3>
              </div>
            ) : (
              <>
                <p
                  className="text-xs uppercase tracking-[0.14em] text-[#8f7bff] mb-1"
                  style={{ fontFamily: "var(--font-bw-mono), monospace" }}
                >
                  Books open for November
                </p>
                <h3 className="text-xl font-medium text-[#ecebe6]">
                  {modalSubject}
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <select
                    value={modalArtist}
                    onChange={(e) => setModalArtist(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#0f0e0d] border border-[#ecebe6]/20 text-sm text-[#ecebe6] focus:outline-none focus:border-[#8f7bff]"
                  >
                    {ARTISTS.map((a) => (
                      <option key={a.name} value={a.name}>
                        {a.name} ({a.styles})
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-3 py-2.5 bg-[#0f0e0d] border border-[#ecebe6]/20 text-sm text-[#ecebe6] placeholder:text-[#8d8a84] focus:outline-none focus:border-[#8f7bff]"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email address"
                    className="w-full px-3 py-2.5 bg-[#0f0e0d] border border-[#ecebe6]/20 text-sm text-[#ecebe6] placeholder:text-[#8d8a84] focus:outline-none focus:border-[#8f7bff]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={form.placement}
                      onChange={(e) =>
                        setForm({ ...form, placement: e.target.value })
                      }
                      placeholder="Placement"
                      className="w-full px-3 py-2.5 bg-[#0f0e0d] border border-[#ecebe6]/20 text-sm text-[#ecebe6] placeholder:text-[#8d8a84] focus:outline-none focus:border-[#8f7bff]"
                    />
                    <input
                      type="text"
                      value={form.size}
                      onChange={(e) =>
                        setForm({ ...form, size: e.target.value })
                      }
                      placeholder="Size (cm)"
                      className="w-full px-3 py-2.5 bg-[#0f0e0d] border border-[#ecebe6]/20 text-sm text-[#ecebe6] placeholder:text-[#8d8a84] focus:outline-none focus:border-[#8f7bff]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder="Describe the idea or reference..."
                    className="w-full px-3 py-2.5 bg-[#0f0e0d] border border-[#ecebe6]/20 text-sm text-[#ecebe6] placeholder:text-[#8d8a84] focus:outline-none focus:border-[#8f7bff] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#ecebe6] hover:bg-[#8f7bff] text-[#0f0e0d] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    Send request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/*                           LIGHTBOX MODAL                           */}
      {/* ------------------------------------------------------------------ */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#1b1a18] border border-[#ecebe6]/20 overflow-hidden"
          >
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-[#ecebe6]/15">
              <div>
                <p className="text-sm font-medium text-[#ecebe6]">
                  {lightbox.title}
                </p>
                <p className="text-xs text-[#8d8a84]">{lightbox.meta}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="text-[#8d8a84] hover:text-[#ecebe6] text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[78vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}

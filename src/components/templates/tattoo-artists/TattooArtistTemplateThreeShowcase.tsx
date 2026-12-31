"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-burin-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-burin-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-burin-mono",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET DATA                                 */
/* -------------------------------------------------------------------------- */

const HERO_PLATES = [
  {
    title: "Serpent and ribbon",
    tag: "Engraving",
    src: "https://framerusercontent.com/images/JFwZQgdkaZjRPeiq35gsH0mA.png?width=832&height=1040",
  },
  {
    title: "Moth with crosshatched wings",
    tag: "Crosshatch",
    src: "https://framerusercontent.com/images/DFHHJZSq8Q3dcuabB175qxfvBU.png?width=832&height=1040",
  },
  {
    title: "Hand holding a key",
    tag: "Blackwork",
    src: "https://framerusercontent.com/images/fFyB1ridu6VG9xbWXkROubRPgs.png?width=832&height=1040",
  },
  {
    title: "Cut rose",
    tag: "Dotwork",
    src: "https://framerusercontent.com/images/dC0NXqw1NU0Vsfstaxz4KqcYU.png?width=832&height=1040",
  },
  {
    title: "Small bird skull",
    tag: "Engraving",
    src: "https://framerusercontent.com/images/KWC0gapWbfHmQ7YqYTr2EK9ap8A.png?width=832&height=1040",
  },
  {
    title: "Compass over a ridge",
    tag: "Cover-up",
    src: "https://framerusercontent.com/images/A3ytJY2iP3lcI42JFXmouseRx8.png?width=832&height=1040",
  },
];

const STUDIO_POINTS = [
  {
    title: "By appointment",
    text: "We work Tuesday to Saturday, 11:00 to 19:00. The studio is closed Sunday and Monday.",
  },
  {
    title: "Black ink only",
    text: "We use black ink, from fine dotwork to dense blackwork. No colour tattoos.",
  },
  {
    title: "A clean setup",
    text: "Needles are single-use. Equipment is sterilized to hospital-grade standards.",
  },
];

const DISCIPLINES = [
  "Blackwork",
  "Engraving",
  "Crosshatch",
  "Fine dotwork",
  "Cover-ups",
  "Custom flash",
];

const FLASH_WORKS = [
  {
    idx: "01",
    title: "Serpent and ribbon",
    style: "Engraving",
    src: "https://framerusercontent.com/images/W6vWfHMwAE06vnmh74BCrOrVWUI.png?width=1200&height=1200",
    alt: "Serpent and ribbon, engraving-style tattoo drawing in bone-white line work on black",
  },
  {
    idx: "02",
    title: "Moth with crosshatched wings",
    style: "Crosshatch",
    src: "https://framerusercontent.com/images/4hWoOubHCbG5OuiPhS12xpWD5A.png?width=1200&height=1200",
    alt: "Moth with crosshatched wings, engraving-style tattoo drawing in bone-white line work on black",
  },
  {
    idx: "03",
    title: "Hand holding a key",
    style: "Blackwork",
    src: "https://framerusercontent.com/images/vqi9XLYzS4G042Dzf7ujwZzRkk.png?width=1200&height=1200",
    alt: "Hand holding a key, engraving-style tattoo drawing in bone-white line work on black",
  },
  {
    idx: "04",
    title: "Cut rose",
    style: "Dotwork",
    src: "https://framerusercontent.com/images/ViL2tnxTdCg07YH2UDeFa0VUCig.png?width=1200&height=1200",
    alt: "Cut rose, engraving-style tattoo drawing in bone-white line work on black",
  },
  {
    idx: "05",
    title: "Small bird skull",
    style: "Engraving",
    src: "https://framerusercontent.com/images/e1gYFXSq5KoK6hwjw0sFFgJE8I.png?width=1200&height=1200",
    alt: "Small bird skull, engraving-style tattoo drawing in bone-white line work on black",
  },
  {
    idx: "06",
    title: "Compass over a ridge",
    style: "Cover-up",
    src: "https://framerusercontent.com/images/N0mABwAyIGWVbCuNLVdJHbPT1Ho.png?width=1200&height=1200",
    alt: "Compass over a ridge, engraving-style tattoo drawing in bone-white line work on black",
  },
];

const HEALED_WORK = [
  {
    title: "Serpent and dagger",
    meta: "Forearm, healed 8 weeks",
    src: "https://framerusercontent.com/images/rfuudSZG1u5aspyT0Y3uOrlAyo.jpg?width=1122&height=1402",
  },
  {
    title: "Moth, left shoulder",
    meta: "Upper back, healed 12 weeks",
    src: "https://framerusercontent.com/images/jK6JF3StxVJlb6NCJFIIjB5J0I.jpg?width=1122&height=1402",
  },
  {
    title: "Key and wrist",
    meta: "Hand, healed 6 weeks",
    src: "https://framerusercontent.com/images/hzACgzl3fzMNC6gffBB2b6e3TX0.jpg?width=1122&height=1402",
  },
  {
    title: "Ribbon line",
    meta: "Calf, healed 10 weeks",
    src: "https://framerusercontent.com/images/z0NRISqsgmm8a9w8vEKQpqm7Ng.jpg?width=1122&height=1402",
  },
  {
    title: "Cut rose",
    meta: "Upper arm, healed 14 weeks",
    src: "https://framerusercontent.com/images/T1i7Yp60WL1bvina4Qq4TRlYcf8.jpg?width=1122&height=1402",
  },
  {
    title: "Compass and ridge",
    meta: "Ribs, healed 9 weeks",
    src: "https://framerusercontent.com/images/ftdBb3yF7oWiG62VQrXUBxb8ZqI.jpg?width=1122&height=1402",
  },
];

const ARTISTS = [
  {
    name: "Lotte Vermeulen",
    role: "Blackwork and botanicals",
    bio: "Lotte builds plants and natural forms from spare outlines, close hatching and patient dotwork.",
    portrait:
      "https://framerusercontent.com/images/ho29xqSYvvTZkVjbhVB7f6D5Su8.png?width=1200&height=1200",
  },
  {
    name: "Milan De Smet",
    role: "Engraving and cover-ups",
    bio: "Milan works in compressed black and fine lines, planning cover-ups around existing ink.",
    portrait:
      "https://framerusercontent.com/images/cyr1BgLyJwk4MBVhjE6a93QG5jk.png?width=1200&height=1200",
  },
  {
    name: "Noor Haddad",
    role: "Fine line and symbols",
    bio: "Noor draws small objects and symbolic forms with clear silhouettes and room for skin to show.",
    portrait:
      "https://framerusercontent.com/images/nigyD83Mx4yxR4IHlr35SRJc68.png?width=1200&height=1200",
  },
];

const PROCESS_STEPS = [
  {
    numeral: "I",
    title: "Send the idea",
    copy: "Share the subject, placement, rough size and any reference images. Tell us about existing ink.",
  },
  {
    numeral: "II",
    title: "Set the plan",
    copy: "We reply within two working days with questions, an artist, an estimate and available dates.",
  },
  {
    numeral: "III",
    title: "Draw and tattoo",
    copy: "A EUR 60 deposit holds your appointment and comes off the final price. We refine placement together.",
  },
  {
    numeral: "IV",
    title: "Check healing",
    copy: "Follow the aftercare notes. Send us a healed photo after 6 weeks so we can check the result.",
  },
];

const SIZE_STUDY_IMG =
  "https://framerusercontent.com/images/FL7JzneZpNquDmdawjHlanUPWI.png?width=1200&height=900";
const FOOTER_ENGRAVING_IMG =
  "https://framerusercontent.com/images/TW5yAEGy9SJbqkTYFfmpGe43Y8.png?width=1200&height=399";

const PRICING = [
  {
    kicker: "Small mark",
    value: "€120",
    unit: "minimum",
    copy: "Allow about 1 hour for a simple, small design with a clear outline.",
  },
  {
    kicker: "Palm",
    value: "€280",
    unit: "from",
    copy: "About 2 hours. Suits a compact motif with line work and light stippling.",
  },
  {
    kicker: "Forearm",
    value: "€560",
    unit: "from",
    copy: "About 4 hours. A larger motif can include open areas and layered hatching.",
  },
  {
    kicker: "Extended session",
    value: "€140",
    unit: "per hour",
    copy: "Allow 6 or more hours for a larger piece. We confirm the estimate before booking.",
  },
];

const FAQS = [
  {
    num: "01",
    q: "How do booking and the deposit work?",
    a: "Send us your idea, placement, rough size and references. We reply within two working days. A EUR 60 deposit reserves your date and is deducted from the final price.",
  },
  {
    num: "02",
    q: "Will it hurt, and can I take a break?",
    a: "Tattooing feels different by placement and person. We can pause when needed. Eat beforehand, bring water and tell your artist if you need a moment.",
  },
  {
    num: "03",
    q: "How should I care for it while it heals?",
    a: "Keep the area clean and follow the written aftercare instructions from your artist. Healing varies. Send a healed photo after 6 weeks for a check.",
  },
  {
    num: "04",
    q: "Can I book if I am under 18?",
    a: "No. Every client must be 18 or older. We check valid ID at the appointment.",
  },
  {
    num: "05",
    q: "Are touch-ups included?",
    a: "We check a healed photo after 6 weeks and advise from there. If a small adjustment is needed, we will explain the options before arranging it.",
  },
  {
    num: "06",
    q: "Can you cover an existing tattoo?",
    a: "Some tattoos can be covered with blackwork. Send a clear, recent photo and its approximate dimensions. Your artist will assess what is possible.",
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

export default function TattooArtistTemplateThreeShowcase() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [styleFilter, setStyleFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    meta: string;
  } | null>(null);

  const [consultOpen, setConsultOpen] = useState(false);
  const [consultSent, setConsultSent] = useState(false);
  const [consultForm, setConsultForm] = useState({
    name: "",
    email: "",
    artist: "Lotte Vermeulen",
    placement: "",
    size: "",
    idea: "",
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

  const filteredFlash =
    styleFilter === "All"
      ? FLASH_WORKS
      : FLASH_WORKS.filter((w) => w.style === styleFilter);

  const openConsult = (artist = "Lotte Vermeulen", idea = "") => {
    setConsultForm((prev) => ({ ...prev, artist, idea }));
    setConsultOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultSent(true);
    setTimeout(() => {
      setConsultSent(false);
      setConsultOpen(false);
      setConsultForm({
        name: "",
        email: "",
        artist: "Lotte Vermeulen",
        placement: "",
        size: "",
        idea: "",
      });
    }, 2200);
  };

  return (
    <div
      className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-[#0c0c0b] text-[#ece8de] antialiased selection:bg-[#c4361c] selection:text-[#ece8de] overflow-x-clip`}
      style={{ fontFamily: "var(--font-burin-inter), sans-serif" }}
    >
      {/* Marketplace Dark Navbar */}
      <Navbar dark />

      {/* Vermilion Scroll Engraving Line */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#c4361c] origin-left z-50 pointer-events-none transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <style jsx global>{`
        @keyframes burin-marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes burin-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .burin-marquee {
          animation: burin-marquee 38s linear infinite;
        }
        .burin-marquee:hover {
          animation-play-state: paused;
        }
        .burin-fade-up {
          animation: burin-fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                           BURIN HEADER                             */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 bg-[#0c0c0b]/92 backdrop-blur-xl border-b border-[#ece8de]/[0.14]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
          <a
            href="#burin-top"
            className="text-lg font-semibold tracking-[0.28em] uppercase text-[#ece8de]"
            style={{ fontFamily: "var(--font-burin-serif), serif" }}
          >
            BURIN
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.14em] text-[#9d998d]">
            {[
              { label: "Works", href: "#burin-works" },
              { label: "Studio", href: "#burin-studio" },
              { label: "Prices", href: "#burin-prices" },
              { label: "FAQ", href: "#burin-faq" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#ece8de] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openConsult()}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#c4361c] hover:bg-[#d84126] text-[#ece8de] text-xs font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer"
            >
              Book a consultation
            </button>
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Menu"
              className="md:hidden text-xs uppercase tracking-widest border border-[#ece8de]/20 px-3 py-1.5"
            >
              {mobileMenu ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="md:hidden border-t border-[#ece8de]/15 bg-[#0c0c0b] px-6 py-4 flex flex-col gap-3 text-xs uppercase tracking-[0.16em]">
            {[
              { label: "Works", href: "#burin-works" },
              { label: "Studio", href: "#burin-studio" },
              { label: "Prices", href: "#burin-prices" },
              { label: "FAQ", href: "#burin-faq" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMobileMenu(false)}
                className="text-[#c8c4b8] hover:text-[#ece8de]"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenu(false);
                openConsult();
              }}
              className="mt-1 py-2.5 bg-[#c4361c] text-[#ece8de] text-xs uppercase tracking-wider"
            >
              Book a consultation
            </button>
          </div>
        )}
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*                            HERO SECTION                            */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="burin-top"
        className="relative pt-14 sm:pt-20 pb-14 overflow-hidden border-b border-[#ece8de]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 text-center">
          <p
            className="text-[11px] uppercase tracking-[0.26em] text-[#c4361c] mb-5 burin-fade-up"
            style={{ fontFamily: "var(--font-burin-mono), monospace" }}
          >
            PRIVATE STUDIO, ANTWERP
          </p>

          <h1
            className="text-5xl sm:text-7xl lg:text-[98px] font-medium tracking-[-0.025em] leading-[0.95] text-[#ece8de] burin-fade-up"
            style={{ fontFamily: "var(--font-burin-serif), serif" }}
          >
            Black ink.
            <br />
            <span className="italic text-[#c8c4b8]">Measured lines.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#9d998d] max-w-xl mx-auto leading-relaxed burin-fade-up">
            Engraving-style blackwork, drawn for your skin and made by
            appointment in Antwerp.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 burin-fade-up">
            <button
              type="button"
              onClick={() => openConsult()}
              className="px-7 py-3.5 bg-[#c4361c] hover:bg-[#d84126] text-[#ece8de] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Book a consultation
            </button>
            <a
              href="#burin-works"
              className="px-7 py-3.5 border border-[#ece8de]/25 hover:border-[#ece8de] text-[#ece8de] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              See the work
            </a>
          </div>
        </div>

        {/* Continuous Engraving Plate Marquee */}
        <div
          className="mt-14 overflow-hidden py-3"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div className="flex gap-5 w-max burin-marquee">
            {[...HERO_PLATES, ...HERO_PLATES].map((plate, idx) => (
              <div
                key={`${plate.title}-${idx}`}
                className="group relative w-[210px] sm:w-[250px] aspect-[4/5] overflow-hidden bg-[#151513] border border-[#ece8de]/[0.14] hover:border-[#c4361c]/70 transition-all shrink-0"
              >
                <img
                  src={plate.src}
                  alt={plate.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end justify-between">
                  <p className="text-xs font-medium text-[#ece8de]">
                    {plate.title}
                  </p>
                  <span
                    className="text-[10px] uppercase tracking-wider text-[#c4361c]"
                    style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                  >
                    {plate.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                            01 STUDIO                               */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="burin-studio"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ece8de]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#ece8de]/[0.14]">
            <div className="lg:col-span-3">
              <p
                className="text-xs uppercase tracking-[0.18em] text-[#c4361c]"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                01 Studio
              </p>
            </div>
            <div className="lg:col-span-9">
              <p
                className="text-3xl sm:text-5xl leading-[1.16] tracking-[-0.015em] text-[#ece8de]"
                style={{ fontFamily: "var(--font-burin-serif), serif" }}
              >
                Every line has a job. We draw each piece with its placement,
                scale and healing in mind, then put it down with care.
              </p>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#ece8de]/[0.14]">
                {STUDIO_POINTS.map((pt) => (
                  <div key={pt.title}>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#ece8de]">
                      {pt.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#9d998d] leading-relaxed">
                      {pt.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Client Voice Quote + Discipline Strip */}
          <Reveal className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3">
              <p
                className="text-xs uppercase tracking-[0.16em] text-[#9d998d]"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                Client voice
              </p>
            </div>
            <div className="lg:col-span-9">
              <blockquote
                className="text-2xl sm:text-4xl italic leading-snug text-[#ece8de]"
                style={{ fontFamily: "var(--font-burin-serif), serif" }}
              >
                &ldquo;The drawing felt considered, and the appointment was calm
                from start to finish.&rdquo;
              </blockquote>
              <p
                className="mt-4 text-xs uppercase tracking-[0.14em] text-[#9d998d]"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                Mara V. · Client since 2022
              </p>

              <div className="mt-10 flex flex-wrap gap-2.5">
                {DISCIPLINES.map((d) => (
                  <span
                    key={d}
                    className="px-3.5 py-1.5 border border-[#ece8de]/[0.14] text-xs uppercase tracking-[0.12em] text-[#c8c4b8]"
                    style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        02 FLASH AND WORK                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="burin-works"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ece8de]/[0.14] bg-[#111210]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal>
              <p
                className="text-xs uppercase tracking-[0.18em] text-[#c4361c] mb-3"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                02 Flash and work
              </p>
              <h2
                className="text-4xl sm:text-6xl font-medium tracking-[-0.02em] text-[#ece8de]"
                style={{ fontFamily: "var(--font-burin-serif), serif" }}
              >
                Marks made to settle in
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9d998d] max-w-lg">
                Six recent pieces show how line, spacing and black ink can carry
                an idea.
              </p>
            </Reveal>

            <div className="flex flex-wrap gap-2">
              {["All", "Engraving", "Crosshatch", "Blackwork", "Dotwork", "Cover-up"].map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStyleFilter(tab)}
                    className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                      styleFilter === tab
                        ? "bg-[#c4361c] text-[#ece8de] border-[#c4361c]"
                        : "border-[#ece8de]/20 text-[#9d998d] hover:text-[#ece8de]"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFlash.map((piece, i) => (
              <Reveal key={piece.idx} delay={(i % 3) * 70}>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: piece.src,
                      title: piece.title,
                      meta: `Plate ${piece.idx} · ${piece.style}`,
                    })
                  }
                  className="group w-full text-left bg-[#0c0c0b] border border-[#ece8de]/[0.14] hover:border-[#c4361c]/70 transition-colors cursor-pointer"
                >
                  <div className="aspect-square overflow-hidden bg-black p-4">
                    <img
                      src={piece.src}
                      alt={piece.alt}
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-5 py-4 border-t border-[#ece8de]/[0.1] flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className="text-xs text-[#c4361c]"
                        style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                      >
                        {piece.idx}
                      </span>
                      <p className="text-sm font-medium text-[#ece8de]">
                        {piece.title}
                      </p>
                    </div>
                    <span
                      className="text-[11px] uppercase tracking-wider text-[#9d998d]"
                      style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                    >
                      {piece.style}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        03 HEALED WORK                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ece8de]/[0.14]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p
              className="text-xs uppercase tracking-[0.18em] text-[#c4361c] mb-3"
              style={{ fontFamily: "var(--font-burin-mono), monospace" }}
            >
              03 Healed work
            </p>
            <h2
              className="text-4xl sm:text-6xl font-medium tracking-[-0.02em] text-[#ece8de]"
              style={{ fontFamily: "var(--font-burin-serif), serif" }}
            >
              Seen on skin, healed
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#9d998d] max-w-lg">
              Photographs of finished pieces after healing, as they sit on skin
              in daylight.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HEALED_WORK.map((h, i) => (
              <Reveal key={h.title} delay={(i % 3) * 70}>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: h.src,
                      title: h.title,
                      meta: h.meta,
                    })
                  }
                  className="group w-full text-left border border-[#ece8de]/[0.14] hover:border-[#c4361c]/70 bg-[#151513] transition-colors cursor-pointer"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-black">
                    <img
                      src={h.src}
                      alt={`${h.title}, ${h.meta}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[#ece8de]">
                      {h.title}
                    </p>
                    <p
                      className="text-[11px] text-[#9d998d]"
                      style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                    >
                      {h.meta}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           04 ARTISTS                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ece8de]/[0.14] bg-[#111210]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p
              className="text-xs uppercase tracking-[0.18em] text-[#c4361c] mb-3"
              style={{ fontFamily: "var(--font-burin-mono), monospace" }}
            >
              04 Artists
            </p>
            <h2
              className="text-4xl sm:text-6xl font-medium tracking-[-0.02em] text-[#ece8de]"
              style={{ fontFamily: "var(--font-burin-serif), serif" }}
            >
              Three pairs of hands
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#9d998d]">
              Each artist brings a steady hand and a distinct way of building a
              drawing.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTISTS.map((a, i) => (
              <Reveal key={a.name} delay={i * 80}>
                <div className="group h-full bg-[#0c0c0b] border border-[#ece8de]/[0.14] hover:border-[#c4361c]/70 transition-colors flex flex-col justify-between">
                  <div className="aspect-square overflow-hidden bg-black p-4">
                    <img
                      src={a.portrait}
                      alt={`Engraved portrait of ${a.name}`}
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 border-t border-[#ece8de]/[0.12] flex flex-col gap-3 flex-1">
                    <p
                      className="text-[11px] uppercase tracking-[0.14em] text-[#c4361c]"
                      style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                    >
                      {a.role}
                    </p>
                    <h3
                      className="text-2xl sm:text-3xl font-medium text-[#ece8de]"
                      style={{ fontFamily: "var(--font-burin-serif), serif" }}
                    >
                      {a.name}
                    </h3>
                    <p className="text-sm text-[#9d998d] leading-relaxed flex-1">
                      {a.bio}
                    </p>
                    <button
                      type="button"
                      onClick={() => openConsult(a.name)}
                      className="mt-2 w-fit text-xs uppercase tracking-[0.14em] text-[#ece8de] border-b border-[#ece8de]/30 hover:border-[#c4361c] hover:text-[#c4361c] pb-0.5 transition-colors cursor-pointer"
                    >
                      Request {a.name.split(" ")[0]} →
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           05 PROCESS                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ece8de]/[0.14]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-14">
            <p
              className="text-xs uppercase tracking-[0.18em] text-[#c4361c] mb-3"
              style={{ fontFamily: "var(--font-burin-mono), monospace" }}
            >
              05 Process
            </p>
            <h2
              className="text-4xl sm:text-6xl font-medium tracking-[-0.02em] text-[#ece8de]"
              style={{ fontFamily: "var(--font-burin-serif), serif" }}
            >
              From note to healed line
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.numeral} delay={i * 70}>
                <div className="h-full border border-[#ece8de]/[0.14] bg-[#151513] p-7 flex flex-col justify-between min-h-[240px]">
                  <span
                    className="text-4xl italic text-[#c4361c]"
                    style={{ fontFamily: "var(--font-burin-serif), serif" }}
                  >
                    {step.numeral}
                  </span>
                  <div className="mt-8">
                    <h3 className="text-lg font-medium text-[#ece8de]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#9d998d] leading-relaxed">
                      {step.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                      06 SIZES AND PRICES                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="burin-prices"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ece8de]/[0.14] bg-[#111210]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
            <Reveal className="lg:col-span-6">
              <p
                className="text-xs uppercase tracking-[0.18em] text-[#c4361c] mb-3"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                06 Sizes and prices
              </p>
              <h2
                className="text-4xl sm:text-6xl font-medium tracking-[-0.02em] text-[#ece8de]"
                style={{ fontFamily: "var(--font-burin-serif), serif" }}
              >
                A clear place to start
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#9d998d] max-w-lg leading-relaxed">
                Minimum EUR 120. Rate EUR 140 per hour. EUR 60 deposit deducted
                from the final price.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openConsult()}
                  className="px-6 py-3 bg-[#c4361c] hover:bg-[#d84126] text-[#ece8de] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Request an estimate
                </button>
                <a
                  href="#burin-works"
                  className="px-6 py-3 border border-[#ece8de]/25 hover:border-[#ece8de] text-[#ece8de] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  See the work
                </a>
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-6">
              <div className="border border-[#ece8de]/[0.14] bg-[#0c0c0b] overflow-hidden">
                <img
                  src={SIZE_STUDY_IMG}
                  alt="Engraved study of a forearm and open hand with scale ticks"
                  className="w-full h-auto object-cover"
                />
                <p
                  className="px-4 py-3 border-t border-[#ece8de]/[0.1] text-[11px] uppercase tracking-[0.12em] text-[#9d998d]"
                  style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                >
                  Sheet 04. Size study, forearm and hand.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRICING.map((p, i) => (
              <Reveal key={p.kicker} delay={i * 70}>
                <div className="h-full border border-[#ece8de]/[0.14] bg-[#0c0c0b] p-7 flex flex-col justify-between">
                  <div>
                    <p
                      className="text-[11px] uppercase tracking-[0.14em] text-[#c4361c]"
                      style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                    >
                      {p.kicker}
                    </p>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span
                        className="text-5xl font-medium text-[#ece8de]"
                        style={{ fontFamily: "var(--font-burin-serif), serif" }}
                      >
                        {p.value}
                      </span>
                      <span
                        className="text-xs text-[#9d998d]"
                        style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                      >
                        {p.unit}
                      </span>
                    </div>
                  </div>
                  <p className="mt-6 text-sm text-[#9d998d] leading-relaxed">
                    {p.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                          07 QUESTIONS                              */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="burin-faq"
        className="py-20 sm:py-28 px-5 sm:px-10 border-b border-[#ece8de]/[0.14]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <p
              className="text-xs uppercase tracking-[0.18em] text-[#c4361c] mb-3"
              style={{ fontFamily: "var(--font-burin-mono), monospace" }}
            >
              07 Questions
            </p>
            <h2
              className="text-4xl sm:text-6xl font-medium tracking-[-0.02em] text-[#ece8de]"
              style={{ fontFamily: "var(--font-burin-serif), serif" }}
            >
              Before you book
            </h2>
            <button
              type="button"
              onClick={() => openConsult()}
              className="mt-6 text-xs uppercase tracking-[0.14em] text-[#ece8de] border-b border-[#ece8de]/30 hover:border-[#c4361c] hover:text-[#c4361c] pb-0.5 transition-colors cursor-pointer"
            >
              Ask the studio a question →
            </button>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-[#ece8de]/[0.14] border-y border-[#ece8de]/[0.14]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.num}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="text-xs text-[#c4361c]"
                        style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                      >
                        {item.num}
                      </span>
                      <span className="text-base sm:text-lg font-medium text-[#ece8de]">
                        {item.q}
                      </span>
                    </div>
                    <span className="text-[#c4361c] font-mono text-lg">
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
                      <p className="pb-6 pl-9 text-sm text-[#9d998d] leading-relaxed max-w-xl">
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
      {/*                      08 BOOKING & FOOTER                           */}
      {/* ------------------------------------------------------------------ */}
      <footer className="bg-[#0c0c0b] pt-20 sm:pt-28 pb-10 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="pb-20 border-b border-[#ece8de]/[0.14] text-center max-w-2xl mx-auto">
            <p
              className="text-xs uppercase tracking-[0.18em] text-[#c4361c] mb-4"
              style={{ fontFamily: "var(--font-burin-mono), monospace" }}
            >
              08 Booking
            </p>
            <h2
              className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.02em] text-[#ece8de]"
              style={{ fontFamily: "var(--font-burin-serif), serif" }}
            >
              Bring us the first line
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#9d998d] leading-relaxed">
              Books are open 3 to 4 weeks ahead. Send the idea, placement and
              rough size to begin a considered conversation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => openConsult()}
                className="px-7 py-3.5 bg-[#c4361c] hover:bg-[#d84126] text-[#ece8de] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Book a consultation
              </button>
              <a
                href="#burin-works"
                className="px-7 py-3.5 border border-[#ece8de]/25 hover:border-[#ece8de] text-[#ece8de] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                See the work
              </a>
            </div>
          </div>

          <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs border-b border-[#ece8de]/[0.12]">
            <div>
              <p
                className="text-base font-semibold tracking-[0.26em] text-[#ece8de]"
                style={{ fontFamily: "var(--font-burin-serif), serif" }}
              >
                BURIN
              </p>
              <p className="mt-2 text-[#9d998d]">
                Private tattoo studio, Antwerp.
              </p>
            </div>
            <div>
              <p
                className="uppercase tracking-[0.14em] text-[#9d998d] mb-3"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                Studio
              </p>
              <ul className="space-y-1.5 text-[#ece8de]">
                <li><a href="#burin-works" className="hover:text-[#c4361c]">Works</a></li>
                <li><a href="#burin-studio" className="hover:text-[#c4361c]">Studio</a></li>
                <li><a href="#burin-prices" className="hover:text-[#c4361c]">Prices</a></li>
              </ul>
            </div>
            <div>
              <p
                className="uppercase tracking-[0.14em] text-[#9d998d] mb-3"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                Visit
              </p>
              <p className="text-[#ece8de]">Hoefijzerstraat 18</p>
              <p className="text-[#9d998d] mt-1">Tue to Sat, 11 to 19</p>
              <a
                href="mailto:hello@burin.example"
                className="block text-[#c8c4b8] hover:text-[#c4361c] mt-1"
              >
                hello@burin.example
              </a>
            </div>
            <div>
              <p
                className="uppercase tracking-[0.14em] text-[#9d998d] mb-3"
                style={{ fontFamily: "var(--font-burin-mono), monospace" }}
              >
                Follow
              </p>
              <ul className="space-y-1.5 text-[#ece8de]">
                <li><a href="#burin-works" className="hover:text-[#c4361c]">Instagram</a></li>
                <li><a href="#burin-faq" className="hover:text-[#c4361c]">Aftercare guide</a></li>
              </ul>
            </div>
          </div>

          {/* Monumental Engraved Plate Wordmark */}
          <div className="py-10 text-center">
            <img
              src={FOOTER_ENGRAVING_IMG}
              alt="BURIN Engraving Plate"
              className="w-full max-w-4xl mx-auto h-auto object-contain opacity-90"
            />
            <p
              className="mt-4 text-[10px] uppercase tracking-[0.34em] text-[#9d998d]"
              style={{ fontFamily: "var(--font-burin-mono), monospace" }}
            >
              ENGRAVING THE PAGE
            </p>
          </div>

          <div className="pt-6 border-t border-[#ece8de]/[0.1] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9d998d]">
            <p>© 2026 BURIN, Antwerp</p>
            <p>Privacy · Terms</p>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/*                       CONSULTATION MODAL                           */}
      {/* ------------------------------------------------------------------ */}
      {consultOpen && (
        <div
          onClick={() => setConsultOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#151513] border border-[#ece8de]/20 p-6 sm:p-8 relative burin-fade-up"
          >
            <button
              type="button"
              onClick={() => setConsultOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-[#9d998d] hover:text-[#ece8de] text-sm cursor-pointer"
            >
              ✕
            </button>

            {consultSent ? (
              <div className="py-10 text-center">
                <p
                  className="text-xs uppercase tracking-[0.16em] text-[#c4361c] mb-2"
                  style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                >
                  Note received
                </p>
                <h3
                  className="text-2xl text-[#ece8de]"
                  style={{ fontFamily: "var(--font-burin-serif), serif" }}
                >
                  We&apos;ll reply within two working days.
                </h3>
              </div>
            ) : (
              <>
                <p
                  className="text-[11px] uppercase tracking-[0.16em] text-[#c4361c] mb-1"
                  style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                >
                  Antwerp · By appointment
                </p>
                <h3
                  className="text-2xl text-[#ece8de]"
                  style={{ fontFamily: "var(--font-burin-serif), serif" }}
                >
                  Book a consultation
                </h3>

                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <select
                    value={consultForm.artist}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, artist: e.target.value })
                    }
                    className="w-full px-3 py-2.5 bg-[#0c0c0b] border border-[#ece8de]/20 text-sm text-[#ece8de] focus:outline-none focus:border-[#c4361c]"
                  >
                    {ARTISTS.map((a) => (
                      <option key={a.name} value={a.name}>
                        {a.name} — {a.role}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    value={consultForm.name}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full px-3 py-2.5 bg-[#0c0c0b] border border-[#ece8de]/20 text-sm text-[#ece8de] placeholder:text-[#9d998d] focus:outline-none focus:border-[#c4361c]"
                  />
                  <input
                    required
                    type="email"
                    value={consultForm.email}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, email: e.target.value })
                    }
                    placeholder="Email address"
                    className="w-full px-3 py-2.5 bg-[#0c0c0b] border border-[#ece8de]/20 text-sm text-[#ece8de] placeholder:text-[#9d998d] focus:outline-none focus:border-[#c4361c]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={consultForm.placement}
                      onChange={(e) =>
                        setConsultForm({
                          ...consultForm,
                          placement: e.target.value,
                        })
                      }
                      placeholder="Placement"
                      className="w-full px-3 py-2.5 bg-[#0c0c0b] border border-[#ece8de]/20 text-sm text-[#ece8de] placeholder:text-[#9d998d] focus:outline-none focus:border-[#c4361c]"
                    />
                    <input
                      type="text"
                      value={consultForm.size}
                      onChange={(e) =>
                        setConsultForm({ ...consultForm, size: e.target.value })
                      }
                      placeholder="Rough size (cm)"
                      className="w-full px-3 py-2.5 bg-[#0c0c0b] border border-[#ece8de]/20 text-sm text-[#ece8de] placeholder:text-[#9d998d] focus:outline-none focus:border-[#c4361c]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={consultForm.idea}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, idea: e.target.value })
                    }
                    placeholder="Share your idea and any existing ink..."
                    className="w-full px-3 py-2.5 bg-[#0c0c0b] border border-[#ece8de]/20 text-sm text-[#ece8de] placeholder:text-[#9d998d] focus:outline-none focus:border-[#c4361c] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#c4361c] hover:bg-[#d84126] text-[#ece8de] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Send consultation note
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
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#151513] border border-[#ece8de]/20 overflow-hidden"
          >
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-[#ece8de]/15">
              <div>
                <p className="text-sm font-medium text-[#ece8de]">
                  {lightbox.title}
                </p>
                <p
                  className="text-xs text-[#9d998d]"
                  style={{ fontFamily: "var(--font-burin-mono), monospace" }}
                >
                  {lightbox.meta}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="text-[#9d998d] hover:text-[#ece8de] text-sm cursor-pointer"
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

"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-elora-inter",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET DATA                                 */
/* -------------------------------------------------------------------------- */

const HERO_IMAGE =
  "https://framerusercontent.com/images/px9fiRBZLCTmu9j8IXpPuAQJluM.png?width=1024&height=1536";

const STUDIO_VIDEO =
  "https://framerusercontent.com/assets/YlObDnwvf0UC2zh4cleVsTo9pMw.mp4";

const ABOUT_GALLERY = [
  {
    src: "https://framerusercontent.com/images/5N3HNOozj5cagKKDcFWHZg6EBFo.jpg?width=736&height=1308",
    caption: "Studio Interior · Orchard Street",
  },
  {
    src: "https://framerusercontent.com/images/bnK7MCCPVczbbzbFTQ5MoBpbrRc.jpg?width=736&height=920",
    caption: "Fine Line & Precision Session",
  },
  {
    src: "https://framerusercontent.com/images/FMfX08wpkePxVEb49cDbRUv6TUY.jpg?width=736&height=1104",
    caption: "Original Ink & Flash Archive",
  },
  {
    src: "https://framerusercontent.com/images/ies3m2mp7RMeKjTpk1KZTfNcfc.jpg?width=736&height=1104",
    caption: "Lower East Side Gallery Space",
  },
];

const WORK_ITEMS = [
  {
    id: "w1",
    title: "Monochrome Botanical Sleeve",
    style: "Blackwork",
    artist: "Marcus Reed",
    src: "https://framerusercontent.com/images/px9fiRBZLCTmu9j8IXpPuAQJluM.png?width=1024&height=1536",
  },
  {
    id: "w2",
    title: "Neo-Japanese Dragon Study",
    style: "Japanese Traditional",
    artist: "Marcus Reed",
    src: "https://framerusercontent.com/images/1IHaa7bIhA91MFC0D5TMNbH9X0E.png?width=1024&height=1536",
  },
  {
    id: "w3",
    title: "Sculptural Realism Portrait",
    style: "Realistic",
    artist: "Victoria Lane",
    src: "https://framerusercontent.com/images/Z8kJ399fM5eEIQ9GEWsHxUMPU.png?width=1122&height=1402",
  },
  {
    id: "w4",
    title: "Sacred Symmetry Composition",
    style: "Geometric",
    artist: "Isabella Rose",
    src: "https://framerusercontent.com/images/9VwnHJulSOAxXPxgLAvrHjhgvyY.png?width=1254&height=1254",
  },
  {
    id: "w5",
    title: "Fine Line Editorial Backpiece",
    style: "Graphic",
    artist: "Victoria Lane",
    src: "https://framerusercontent.com/images/wh7gnbteT5fGqM0uKzScQ8rqT18.png?width=1024&height=1536",
  },
  {
    id: "w6",
    title: "Charcoal Sketch Ornamental",
    style: "Sketch",
    artist: "Nathan Brooks",
    src: "https://framerusercontent.com/images/GDiYtbUcSBOEw34ACiAV1RvJs.png?width=963&height=1633",
  },
  {
    id: "w7",
    title: "Contemporary Neotrad Piece",
    style: "Neotraditional",
    artist: "Isabella Rose",
    src: "https://framerusercontent.com/images/NVGyL3Mvb8kNsuvL2WuRKBk4kMU.png?width=1122&height=1402",
  },
];

const SERVICES = [
  {
    name: "Japanese Traditional",
    desc: "Bold outlines, flowing wind-bars, dragons, koi, and timeless Irezumi storytelling designed to move with the body.",
    image: WORK_ITEMS[1].src,
    sessions: "Multi-session custom sleeves & backpieces",
  },
  {
    name: "Neotraditional",
    desc: "Refined line weights paired with rich shading, ornamental framing, and expressive botanical or figurative motifs.",
    image: WORK_ITEMS[6].src,
    sessions: "Custom medium to large-scale placements",
  },
  {
    name: "Graphic",
    desc: "High-contrast editorial compositions blending contemporary illustration, negative space, and sharp visual rhythm.",
    image: WORK_ITEMS[4].src,
    sessions: "Bespoke concept-to-skin commissions",
  },
  {
    name: "Realistic",
    desc: "Photographic black-and-grey depth, smooth tonal gradients, and lifelike portraiture built to heal with clarity.",
    image: WORK_ITEMS[2].src,
    sessions: "Full-day dedicated studio sessions",
  },
  {
    name: "Geometric",
    desc: "Precision dotwork, sacred symmetry, and architectural line patterns mapped specifically to your anatomy.",
    image: WORK_ITEMS[3].src,
    sessions: "Precision stencil mapping & dotwork",
  },
  {
    name: "Blackwork",
    desc: "Deep saturated blacks, ornamental woodcut textures, and commanding silhouettes with lasting visual impact.",
    image: WORK_ITEMS[0].src,
    sessions: "Single & multi-session bold statements",
  },
  {
    name: "Sketch",
    desc: "Raw expressive charcoal and pen-line energy captured on skin, balancing spontaneity with intentional composition.",
    image: WORK_ITEMS[5].src,
    sessions: "Freehand & custom flash studies",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Marcus Reed",
    role: "Founder & Master Artist",
    specialty: "Japanese Traditional · Blackwork",
    experience: "15+ years",
    image:
      "https://framerusercontent.com/images/1IHaa7bIhA91MFC0D5TMNbH9X0E.png?width=1024&height=1536",
  },
  {
    name: "Victoria Lane",
    role: "Senior Resident Artist",
    specialty: "Realistic · Graphic",
    experience: "9 years",
    image:
      "https://framerusercontent.com/images/6EgFT8F3SqBpEtIPGWAUFxCD4Og.png?width=1024&height=1536",
  },
  {
    name: "Isabella Rose",
    role: "Resident Artist",
    specialty: "Neotraditional · Geometric",
    experience: "7 years",
    image:
      "https://framerusercontent.com/images/lOO9NYVf7q7nTVpmAoGogm3HU.png?width=1024&height=1536",
  },
  {
    name: "Nathan Brooks",
    role: "Resident Artist",
    specialty: "Sketch · Fine Line",
    experience: "6 years",
    image:
      "https://framerusercontent.com/images/uGrWmTEdaVokJPQm1qaSlzTPZDU.png?width=1024&height=1536",
  },
];

const PLACEMENTS = [
  "Neck",
  "Shoulder",
  "Arm",
  "Chest",
  "Ribs",
  "Back",
  "Thigh",
  "Calf",
  "Knee",
  "Ankle/foot",
];

const FORM_SERVICES = [
  "Japanese Irezumi",
  "Neotraditional",
  "Graphic",
  "Realistic",
  "Geometric",
  "Blackwork",
  "Sketch",
];

const FORM_ARTISTS = [
  "Marcus Reed",
  "Victoria Lane",
  "Isabella Rose",
  "Ethan Hayes",
  "Olivia Bennett",
  "Nathan Brooks",
  "Sophia Bennett",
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
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN SHOWCASE PAGE                             */
/* -------------------------------------------------------------------------- */

export default function TattooArtistTemplateOneShowcase() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [aboutIdx, setAboutIdx] = useState(0);
  const [workFilter, setWorkFilter] = useState<string>("All");
  const [showAllWorks, setShowAllWorks] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  const [selectedPlacements, setSelectedPlacements] = useState<string[]>([
    "Arm",
  ]);
  const [formSent, setFormSent] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    artist: "",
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

  const togglePlacement = (p: string) => {
    setSelectedPlacements((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setForm({
        fullName: "",
        email: "",
        phone: "",
        service: "",
        artist: "",
        idea: "",
      });
      setSelectedPlacements(["Arm"]);
    }, 2800);
  };

  const filteredWork =
    workFilter === "All"
      ? showAllWorks
        ? WORK_ITEMS
        : WORK_ITEMS.slice(0, 6)
      : WORK_ITEMS.filter((w) => w.style === workFilter);

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#0a0a0a] text-white antialiased selection:bg-white selection:text-[#0a0a0a] overflow-x-clip`}
      style={{ fontFamily: "var(--font-elora-inter), sans-serif" }}
    >
      {/* Marketplace Dark Navbar */}
      <Navbar dark />

      {/* Minimal White Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-50 pointer-events-none transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <style jsx global>{`
        @keyframes elora-marquee-text {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes elora-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .elora-marquee-text {
          animation: elora-marquee-text 48s linear infinite;
          will-change: transform;
        }
        .elora-fade-up {
          animation: elora-fade-up 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                         ELORA STUDIO NAV                           */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-md">
        <div className="max-w-[1480px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Stacked Brand Logo */}
          <a
            href="#elora-home"
            className="flex flex-col leading-none text-white group"
          >
            <span className="text-[20px] font-bold uppercase tracking-[-0.03em]">
              ELORA
            </span>
            <span className="text-[7px] font-semibold uppercase tracking-[0.22em] text-white/90 mt-0.5">
              TATTOO STUDIO
            </span>
          </a>

          {/* Right Links + Split Rectangular White CTA */}
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex items-center gap-5 text-[11px] font-bold uppercase tracking-[0.06em] text-white">
              {[
                { label: "HOME", href: "#elora-home" },
                { label: "ABOUT", href: "#elora-about" },
                { label: "WORK", href: "#elora-work" },
                { label: "SERVICES", href: "#elora-services" },
                { label: "TEAM", href: "#elora-team" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="border-b border-white/75 pb-[2px] hover:border-white hover:opacity-75 transition-all"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#elora-consult"
              className="group inline-flex items-stretch bg-white text-black hover:bg-[#e8e8e8] transition-colors h-[38px]"
            >
              <span className="px-4 flex items-center text-[11px] font-bold uppercase tracking-[0.06em]">
                Book a consultation
              </span>
              <span className="w-[38px] border-l border-black/15 flex items-center justify-center text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle studio menu"
            className="md:hidden w-9 h-9 border border-white/30 flex items-center justify-center text-white text-sm"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black px-6 py-4 flex flex-col gap-3 text-xs font-bold uppercase tracking-[0.14em]">
            {[
              { label: "HOME", href: "#elora-home" },
              { label: "ABOUT", href: "#elora-about" },
              { label: "WORK", href: "#elora-work" },
              { label: "SERVICES", href: "#elora-services" },
              { label: "TEAM", href: "#elora-team" },
              { label: "BOOK A CONSULTATION", href: "#elora-consult" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-white/90 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*                HERO SECTION (MOVING TEXT BEHIND PORTRAIT)          */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="elora-home"
        className="relative min-h-[calc(100vh-72px)] bg-black text-white overflow-hidden flex flex-col justify-between"
      >
        {/* Top Row: Left Socials + Center White Square Accent + Right Quote */}
        <div className="relative z-30 max-w-[1480px] w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left: Stacked Underlined Links */}
          <div className="md:col-span-4 flex flex-col items-start gap-2 text-[11px] font-bold uppercase tracking-[0.06em] text-white elora-fade-up">
            <a
              href="#elora-work"
              className="border-b border-white/75 pb-[2px] hover:opacity-75 transition-opacity"
            >
              INSTAGRAM
            </a>
            <a
              href="#elora-work"
              className="border-b border-white/75 pb-[2px] hover:opacity-75 transition-opacity"
            >
              YOUTUBE
            </a>
            <a
              href="tel:+1234567890"
              className="border-b border-white/75 pb-[2px] hover:opacity-75 transition-opacity tabular-nums"
            >
              +1 234 567 890
            </a>
          </div>

          {/* Center-Top Minimal White Square Accent */}
          <div className="hidden md:flex md:col-span-4 justify-center pt-1">
            <span className="w-4 h-4 bg-white block" />
          </div>

          {/* Right: Compact Uppercase Manifesto Quote */}
          <div
            className="md:col-span-4 md:flex md:justify-end elora-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            <p className="max-w-[270px] text-[10.5px] sm:text-[11px] font-bold uppercase leading-[1.45] tracking-[0.04em] text-white/95">
              EVERY LINE I CREATE CARRIES A PIECE OF WHO I AM. TATTOOING IS NOT
              WHAT I DO FOR A LIVING—IT&apos;S WHAT I LIVE FOR.
            </p>
          </div>
        </div>

        {/* GIANT CONTINUOUSLY MOVING MARQUEE TEXT (BEHIND THE FIGURE) */}
        <div
          className="pointer-events-none select-none absolute inset-x-0 top-[54%] -translate-y-1/2 z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="flex whitespace-nowrap w-max elora-marquee-text">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="text-[20vw] sm:text-[17vw] lg:text-[15.5vw] font-medium uppercase tracking-[-0.03em] leading-none text-white pr-[0.4em]"
              >
                ELORA TATTOO STUDIO
              </span>
            ))}
          </div>
        </div>

        {/* CENTERED FOREGROUND CUTOUT PORTRAIT (OVER THE MOVING TEXT) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[-26%] sm:bottom-[-30%] lg:bottom-[-34%] z-20 flex justify-center items-end h-[128%] sm:h-[138%] lg:h-[148%]">
          <img
            src={HERO_IMAGE}
            alt="Elora Tattoo Studio — Backpiece Artistry"
            className="h-full w-auto object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Bottom Row: Subtle Location (left) + SEE WORK Thumbnail Card (right) */}
        <div className="relative z-30 max-w-[1480px] w-full mx-auto px-5 sm:px-8 pb-0 pt-28 flex items-end justify-between gap-4">
          <p className="hidden sm:block pb-6 text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
            Based in Manhattan, New York
          </p>

          {/* Bottom-Right SEE WORK ↗ Preview Card */}
          <a
            href="#elora-work"
            className="group ml-auto w-[180px] sm:w-[220px] bg-black/80 backdrop-blur-sm border-t border-l border-white/15 block overflow-hidden"
          >
            <div className="px-3 py-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-white">
              <span>SEE WORK</span>
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </div>
            <div className="h-[74px] sm:h-[88px] overflow-hidden bg-[#111]">
              <img
                src={ABOUT_GALLERY[1].src}
                alt="See Elora Tattoo Work"
                className="w-full h-full object-cover object-center grayscale group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </a>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                          ABOUT SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="elora-about"
        className="py-20 sm:py-32 px-5 sm:px-10 bg-white text-[#0a0a0a]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <h2 className="text-4xl sm:text-6xl font-medium uppercase tracking-[-0.04em] leading-none">
                About
              </h2>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#6d6d6d]">
                Orchard Street · Lower East Side
              </p>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-8 space-y-6">
              <p className="text-xl sm:text-2xl lg:text-[28px] leading-[1.38] tracking-[-0.015em] font-normal text-[#0a0a0a]">
                Elora Tattoo Studio is located in the heart of Manhattan&apos;s
                Lower East Side, on Orchard Street, surrounded by stylish
                boutiques, historic buildings, and a vibrant artistic
                atmosphere. Built on passion, professionalism, and a welcoming
                environment, our studio is a place where creativity thrives—and
                where our clients always feel comfortable, inspired, and at
                home.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-black/10 text-sm sm:text-[15px] leading-relaxed text-[#525252]">
                <p>
                  Elora Tattoo Studio was founded by{" "}
                  <strong className="text-[#0a0a0a]">Marcus Reed</strong>, a
                  tattoo artist with over 15 years of experience. His dedication
                  to exceptional craftsmanship and his careful selection of
                  talented artists have shaped a studio built on creativity,
                  precision, and trust.
                </p>
                <p>
                  <strong className="text-[#0a0a0a]">
                    Elora Tattoo Studio
                  </strong>{" "}
                  is more than a place to get tattooed—it&apos;s a creative
                  space where art extends beyond the skin. Alongside exceptional
                  tattoo craftsmanship, we showcase original paintings,
                  illustrations, and graphic designs that inspire our artists
                  and clients alike.
                </p>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#6d6d6d] max-w-3xl">
                Our gallery is designed to spark imagination, encourage
                creativity, and immerse you in the world of contemporary tattoo
                art. Every piece represents what Elora Tattoo Studio stands
                for—a team of skilled professionals committed to exceptional
                craftsmanship, artistic expression, and an experience you can
                trust.
              </p>
            </Reveal>
          </div>

          {/* Studio Photo Gallery Carousel */}
          <Reveal delay={120} className="mt-16">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs uppercase tracking-[0.16em] text-[#6d6d6d]">
                Inside the Studio · 0{aboutIdx + 1} / 0{ABOUT_GALLERY.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setAboutIdx(
                      (prev) =>
                        (prev - 1 + ABOUT_GALLERY.length) % ABOUT_GALLERY.length
                    )
                  }
                  aria-label="Previous studio photo"
                  className="w-10 h-10 rounded-full border border-black/15 hover:bg-[#0a0a0a] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAboutIdx((prev) => (prev + 1) % ABOUT_GALLERY.length)
                  }
                  aria-label="Next studio photo"
                  className="w-10 h-10 rounded-full border border-black/15 hover:bg-[#0a0a0a] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ABOUT_GALLERY.map((photo, idx) => {
                const isActive = idx === aboutIdx;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => {
                      setAboutIdx(idx);
                      setLightboxItem({
                        src: photo.src,
                        title: photo.caption,
                        subtitle: "Elora Tattoo Studio · Manhattan",
                      });
                    }}
                    className={`group relative aspect-[3/4] overflow-hidden bg-neutral-100 text-left transition-all duration-500 cursor-pointer ${
                      isActive
                        ? "ring-2 ring-[#0a0a0a] scale-[1.01]"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-xs font-medium text-white">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           WORK SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="elora-work"
        className="py-20 sm:py-32 px-5 sm:px-10 bg-[#0a0a0a] text-white"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal>
              <h2 className="text-4xl sm:text-6xl font-medium uppercase tracking-[-0.04em] leading-none">
                Work
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#919191] max-w-lg leading-relaxed">
                Every tattoo begins with a vision and is brought to life through
                precision, creativity, and years of artistic craftsmanship.
              </p>
            </Reveal>

            <div className="flex flex-wrap gap-2">
              {["All", "Japanese Traditional", "Blackwork", "Realistic", "Geometric", "Neotraditional"].map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setWorkFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                      workFilter === tab
                        ? "bg-white text-[#0a0a0a] border-white font-semibold"
                        : "border-white/15 text-[#919191] hover:text-white hover:border-white/40"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Editorial Tattoo Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredWork.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 70}>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: item.src,
                      title: item.title,
                      subtitle: `${item.style} · by ${item.artist}`,
                    })
                  }
                  className="group w-full text-left overflow-hidden bg-[#141414] border border-white/[0.08] hover:border-white/35 transition-all cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-black">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                      <span className="text-xs uppercase tracking-[0.14em] text-white/90">
                        View piece
                      </span>
                      <span className="text-white">↗</span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#919191] mt-0.5">
                        {item.style} · {item.artist}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {workFilter === "All" && !showAllWorks && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setShowAllWorks(true)}
                className="px-7 py-3 rounded-full border border-white/25 hover:bg-white hover:text-[#0a0a0a] text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
              >
                See all works
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         SERVICES SECTION                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="elora-services"
        className="py-20 sm:py-32 px-5 sm:px-10 bg-white text-[#0a0a0a]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <Reveal>
              <h2 className="text-4xl sm:text-6xl font-medium uppercase tracking-[-0.04em] leading-none">
                Services
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-sm sm:text-base text-[#6d6d6d] max-w-md leading-relaxed">
                From first sketch to final session, every tattoo is designed
                with precision, creativity, and lasting craftsmanship.
              </p>
            </Reveal>
          </div>

          {/* Interactive 7-Style Switcher */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 divide-y divide-black/15 border-y border-black/15">
              {SERVICES.map((svc, idx) => {
                const active = activeServiceIdx === idx;
                return (
                  <button
                    key={svc.name}
                    type="button"
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left transition-all cursor-pointer ${
                      active
                        ? "text-[#0a0a0a] pl-2"
                        : "text-[#919191] hover:text-[#0a0a0a]"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono tabular-nums text-[#919191]">
                        0{idx + 1}
                      </span>
                      <span className="text-2xl sm:text-4xl font-medium tracking-[-0.025em]">
                        {svc.name}
                      </span>
                    </div>
                    <span
                      className={`text-lg transition-transform duration-300 ${
                        active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Service Preview */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="overflow-hidden bg-[#0a0a0a] text-white">
                <div className="aspect-[4/4.6] overflow-hidden bg-black">
                  <img
                    key={SERVICES[activeServiceIdx].image}
                    src={SERVICES[activeServiceIdx].image}
                    alt={SERVICES[activeServiceIdx].name}
                    className="w-full h-full object-cover elora-fade-up"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#919191]">
                    {SERVICES[activeServiceIdx].sessions}
                  </p>
                  <h3 className="text-xl font-medium">
                    {SERVICES[activeServiceIdx].name}
                  </h3>
                  <p className="text-sm text-[#d1d1d1] leading-relaxed">
                    {SERVICES[activeServiceIdx].desc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Craftsmanship & Hygiene Statement */}
          <Reveal className="mt-16 pt-12 border-t border-black/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <p className="text-base sm:text-lg text-[#3b3b3b] max-w-3xl leading-relaxed">
              Choosing Elora Tattoo Studio means investing in artistry that
              lasts. Our experienced artists combine creativity, precision, and
              attention to detail to create custom tattoos of exceptional
              quality, while maintaining the highest hygiene standards through
              sterile, single-use equipment, premium inks, and professional
              aftercare products—ensuring a safe, comfortable experience from
              start to finish.
            </p>
            <a
              href="#elora-consult"
              className="shrink-0 px-7 py-3.5 rounded-full bg-[#0a0a0a] hover:bg-[#3b3b3b] text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              Book a consultation
            </a>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           OUR TEAM                                 */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="elora-team"
        className="py-20 sm:py-32 px-5 sm:px-10 bg-[#0a0a0a] text-white"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <Reveal>
              <h2 className="text-4xl sm:text-6xl font-medium uppercase tracking-[-0.04em] leading-none">
                Our Team
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-sm sm:text-base text-[#919191] max-w-md leading-relaxed">
                Meet the artists behind every custom design, bringing years of
                experience, creativity, and precision to every tattoo.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 70}>
                <div className="group border border-white/[0.08] hover:border-white/30 bg-[#111111] transition-colors">
                  <div className="aspect-[3/4] overflow-hidden bg-black">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-medium text-white">
                        {member.name}
                      </h3>
                      <span className="text-[11px] font-mono text-[#919191]">
                        {member.experience}
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#919191] mt-1">
                      {member.role}
                    </p>
                    <p className="text-xs text-[#d1d1d1] mt-2">
                      {member.specialty}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="#elora-consult"
              className="inline-block px-7 py-3 rounded-full border border-white/25 hover:bg-white hover:text-[#0a0a0a] text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              View all artists
            </a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                   CONSULTATION FORM WITH VIDEO BG                  */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="elora-consult"
        className="relative py-20 sm:py-32 px-5 sm:px-10 overflow-hidden bg-black text-white"
      >
        {/* Ambient Autoplaying Studio Video Backdrop */}
        <div className="absolute inset-0 pointer-events-none">
          <video
            src={STUDIO_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d1d1d1]">
              <span className="w-2 h-2 rounded-full bg-[#1aa37a] animate-pulse" />
              <span>In adding to consultation</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
              A team of masters will help you create a free sketch
            </h2>
            <p className="text-sm sm:text-base text-[#b5b5b5] leading-relaxed">
              We will select a suitable artist who is ready to realise even the
              most daring ideas of your tattoo.
            </p>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-7">
            <div className="border border-white/15 bg-[#0a0a0a]/85 backdrop-blur-xl p-6 sm:p-10">
              {formSent ? (
                <div className="py-14 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#1aa37a] font-semibold mb-3">
                    Consultation Confirmed
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-medium">
                    Thank you. Our studio will reach out within 24 hours.
                  </h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#919191] mb-2">
                      Full name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3 bg-transparent border-b border-white/25 focus:border-white text-sm text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-[#919191] mb-2">
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-transparent border-b border-white/25 focus:border-white text-sm text-white placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-[#919191] mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+1 234 567 890"
                        className="w-full px-4 py-3 bg-transparent border-b border-white/25 focus:border-white text-sm text-white placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-[#919191] mb-2">
                        Service
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) =>
                          setForm({ ...form, service: e.target.value })
                        }
                        className="w-full px-3 py-3 bg-[#111111] border-b border-white/25 focus:border-white text-sm text-white focus:outline-none"
                      >
                        <option value="">Select…</option>
                        {FORM_SERVICES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-[#919191] mb-2">
                        Artist
                      </label>
                      <select
                        value={form.artist}
                        onChange={(e) =>
                          setForm({ ...form, artist: e.target.value })
                        }
                        className="w-full px-3 py-3 bg-[#111111] border-b border-white/25 focus:border-white text-sm text-white focus:outline-none"
                      >
                        <option value="">Select…</option>
                        {FORM_ARTISTS.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Interactive Placement Multi-Select Pills */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#919191] mb-3">
                      Placement of tattoo
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PLACEMENTS.map((p) => {
                        const selected = selectedPlacements.includes(p);
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => togglePlacement(p)}
                            className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                              selected
                                ? "bg-white text-[#0a0a0a] border-white font-semibold"
                                : "border-white/20 text-[#d1d1d1] hover:border-white/50"
                            }`}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#919191] mb-2">
                      Describe your idea (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={form.idea}
                      onChange={(e) =>
                        setForm({ ...form, idea: e.target.value })
                      }
                      placeholder="Size, reference notes, preferred dates..."
                      className="w-full px-4 py-3 bg-transparent border-b border-white/25 focus:border-white text-sm text-white placeholder:text-white/30 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-white hover:bg-[#d1d1d1] text-[#0a0a0a] text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    Book a consultation
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                              FOOTER                                */}
      {/* ------------------------------------------------------------------ */}
      <footer className="bg-[#0a0a0a] text-white border-t border-white/10 pt-16 pb-10 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-16 border-b border-white/10 text-xs">
            <div>
              <p className="uppercase tracking-[0.18em] text-[#919191] mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-[#d1d1d1]">
                <li><a href="#elora-home" className="hover:text-white">Home</a></li>
                <li><a href="#elora-about" className="hover:text-white">About</a></li>
                <li><a href="#elora-work" className="hover:text-white">Work</a></li>
                <li><a href="#elora-services" className="hover:text-white">Services</a></li>
                <li><a href="#elora-team" className="hover:text-white">Team</a></li>
              </ul>
            </div>

            <div>
              <p className="uppercase tracking-[0.18em] text-[#919191] mb-4">
                Social media
              </p>
              <ul className="space-y-2.5 text-[#d1d1d1]">
                <li><a href="#elora-work" className="hover:text-white">Instagram</a></li>
                <li><a href="#elora-work" className="hover:text-white">Youtube</a></li>
                <li><a href="#elora-work" className="hover:text-white">Facebook</a></li>
              </ul>
            </div>

            <div>
              <p className="uppercase tracking-[0.18em] text-[#919191] mb-4">
                Contact
              </p>
              <ul className="space-y-2.5 text-[#d1d1d1]">
                <li><a href="mailto:elora@gmail.com" className="hover:text-white">elora@gmail.com</a></li>
                <li><a href="tel:+1234567890" className="hover:text-white">+1 234 567 890</a></li>
                <li className="text-[#919191]">Lower East Side, Manhattan, New York</li>
              </ul>
            </div>

            <div className="flex flex-col items-start justify-between gap-4">
              <div>
                <p className="uppercase tracking-[0.18em] text-[#919191] mb-2">
                  Take a seat
                </p>
                <a
                  href="#elora-consult"
                  className="inline-block mt-2 px-5 py-2.5 rounded-full bg-white text-[#0a0a0a] hover:bg-[#d1d1d1] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  Book a consultation
                </a>
              </div>
            </div>
          </div>

          <h2 className="py-10 text-center text-[11vw] sm:text-[9vw] lg:text-[116px] font-medium uppercase tracking-[-0.045em] leading-[0.88] text-white select-none">
            Elora tattoo studio
          </h2>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.12em] text-[#919191]">
            <p>Elora 2026© all rights reserved</p>
            <p>Lower East Side, Manhattan, New York</p>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/*                           LIGHTBOX MODAL                           */}
      {/* ------------------------------------------------------------------ */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#111111] border border-white/15 overflow-hidden"
          >
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-white/10">
              <div>
                <p className="text-sm font-medium text-white">
                  {lightboxItem.title}
                </p>
                <p className="text-xs text-[#919191]">{lightboxItem.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="w-8 h-8 rounded-full border border-white/20 hover:bg-white hover:text-[#0a0a0a] text-white text-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className="w-full max-h-[76vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}

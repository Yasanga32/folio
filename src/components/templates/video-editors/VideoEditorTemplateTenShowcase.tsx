"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Inter, Libre_Franklin } from "next/font/google";
import Navbar from "@/components/Navbar";

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-sf-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sf-body",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET DATA                                 */
/* -------------------------------------------------------------------------- */

const EZRA_AVATAR =
  "https://framerusercontent.com/images/KsTKmY7byUAQ7NVngUaH9ljm6Q.jpg?width=3907&height=5860";
const EZRA_COVER =
  "https://framerusercontent.com/images/PtPXwX7bpqhf6V4adKJgJxTOFw.jpg?width=5472&height=3648";

const CLIENT_AVATARS = [
  {
    initials: "HE",
    alt: "Client at Halde Energy",
    src: "https://framerusercontent.com/images/Pcdz3GdRhQYlPb4XGtxjshAKcJs.jpg?width=1280&height=1280",
  },
  {
    initials: "PC",
    alt: "Client at Pell Cycles",
    src: "https://framerusercontent.com/images/24BGKUxNDM1IK1Hc03QetEEMDI.jpg?width=400&height=400",
  },
  {
    initials: "HL",
    alt: "Client at Harbour Line Ferries",
    src: "https://framerusercontent.com/images/DD7ehpmtk8lsuiU4OE2B8ejTGFM.jpg?width=400&height=400",
  },
  {
    initials: "KS",
    alt: "Client at Kessel Steelworks",
    src: "https://framerusercontent.com/images/bzl9vAWsj1kC8ho9yBMW8p4Y8.jpg?width=4516&height=5622",
  },
];

const FILM_STILLS = [
  {
    src: "https://framerusercontent.com/images/4bVYgfstGMzH5lou80KJcshQ1aI.jpg?width=1280&height=720",
    caption: "Halde Energy — Twelve Windows, Bilbao",
    timecode: "00:34",
  },
  {
    src: "https://framerusercontent.com/images/HVraMWxIyE5mKytH4Q0wWYBMiDk.jpg?width=710&height=1280",
    caption: "Pell Cycles — The Ride Home",
    timecode: "01:12",
  },
  {
    src: "https://framerusercontent.com/images/ciuqK0FFFxIFuld1aogj2KsbOc.jpg?width=1280&height=710",
    caption: "Harbour Line Ferries — 06:00 Crossing",
    timecode: "01:58",
  },
  {
    src: "https://framerusercontent.com/images/N43XbylQbhKdLgzveHbPrlV36wI.jpg?width=1280&height=720",
    caption: "Lowspin Hi-Fi — All the Way Through",
    timecode: "02:41",
  },
  {
    src: "https://framerusercontent.com/images/hDx16qEbbFWi2nQwaXlDFEcb6X8.jpg?width=1280&height=710",
    caption: "Marrow Art Supply — Open Window",
    timecode: "03:19",
  },
  {
    src: "https://framerusercontent.com/images/YQAZe1K5xwxmTt5WDXTxOQehM.jpg?width=1280&height=720",
    caption: "Eastline Railways — Last Train Home",
    timecode: "03:54",
  },
];

const CHAPTERS = [
  { id: "sf-about", label: "About", timecode: "00:00", progress: 12 },
  { id: "sf-experience", label: "Experience", timecode: "00:48", progress: 28 },
  { id: "sf-services", label: "Services", timecode: "01:36", progress: 46 },
  { id: "sf-clients", label: "Clients", timecode: "02:18", progress: 64 },
  { id: "sf-reviews", label: "Reviews", timecode: "03:04", progress: 84 },
  { id: "sf-awards", label: "Awards", timecode: "03:52", progress: 100 },
] as const;

const EXPERIENCE = [
  {
    monogram: "NA",
    role: "Director and editor",
    org: "Freelance, Bilbao",
    period: "2019 to now",
    desc: "Brand films and commercials for energy, transport and consumer brands; short films with independent producers.",
  },
  {
    monogram: "MF",
    role: "Editor",
    org: "Morrow Films",
    period: "2016 to 2019",
    desc: "Cut 40+ commercials and brand films, from 6-second social cuts to two-minute launch films.",
  },
  {
    monogram: "NP",
    role: "Assistant editor",
    org: "Northbound Pictures",
    period: "2014 to 2016",
    desc: "Logging, syncing and first assemblies on short films and documentaries.",
  },
];

const SERVICES = [
  {
    name: "Brand films",
    desc: "Real places, real people and a small crew",
    price: "from €8k",
    duration: "3 weeks",
  },
  {
    name: "Commercials",
    desc: "One shoot, with cuts for wide screens and phones",
    price: "from €5k",
    duration: "2 weeks",
  },
  {
    name: "Edit and colour",
    desc: "Send me your footage. I’ll cut it and grade it.",
    price: "€900 a day",
    duration: "1 week",
  },
];

const CLIENTS = [
  {
    name: "Halde Energy",
    type: "Brand film",
    logo: "https://framerusercontent.com/images/m4CdgvkaCtxWddxlt7eeIpOwGkE.png?width=612&height=222",
  },
  {
    name: "Pell Cycles",
    type: "Commercial",
    logo: "https://framerusercontent.com/images/m8nnUEhTyAiE5uU2Q1HtApRWBJs.png?width=843&height=198",
  },
  {
    name: "Harbour Line Ferries",
    type: "Brand film",
    logo: "https://framerusercontent.com/images/KwhKDG065n0JDlsufhEm9QvrAMY.png?width=816&height=213",
  },
  {
    name: "Kessel Steelworks",
    type: "Brand film",
    logo: "https://framerusercontent.com/images/PyAG4MnCGzIjVBwq36fgkumQQ.png?width=576&height=252",
  },
  {
    name: "Eastline Railways",
    type: "Documentary",
    logo: "https://framerusercontent.com/images/VX6yoRPRntzEHi9N3rEKDIzIpQ.png?width=654&height=180",
  },
  {
    name: "Lowspin Hi-Fi",
    type: "Commercial",
    logo: "https://framerusercontent.com/images/NrpqL9bMs1Q71QbyCVVhVJ02mM.png?width=909&height=180",
  },
  {
    name: "Meridian Radio",
    type: "Commercial",
    logo: "https://framerusercontent.com/images/2PfAuCqds617J0Him4fY1tc8n44.png?width=747&height=216",
  },
  {
    name: "Marrow Art Supply",
    type: "Commercial",
    logo: "https://framerusercontent.com/images/n5wQ91tLF1tD418c8PaUY27zKCU.png?width=579&height=219",
  },
];

const REVIEWS = [
  {
    id: "r1",
    initials: "RJ",
    name: "Ruud Janssen",
    role: "Communications lead, Eastline Railways",
    avatar:
      "https://framerusercontent.com/images/mdyfg5CGgzgNTVuhAyi1173moR0.jpg?width=783&height=783",
    body: "I remember asking Ezra when he was going to start filming. He’d already spent four mornings on the platform, just watching where people went. By the time the camera came out, the drivers went about their day like he’d always been there. That made a difference. We’d asked for a safety film, and our staff ended up sending it to their families. He delivered the cut two days early, with an extra version for the station screens. I was very glad we had it. 🚆",
    likes: 24,
  },
  {
    id: "r2",
    initials: "IW",
    name: "Isak Wren",
    role: "Director of Brumel Ostra, Kessel Steelworks",
    avatar:
      "https://framerusercontent.com/images/p2GN2GTcN2FFqoXkFgC7ePaA.jpg?width=1003&height=1003",
    body: "We gave Ezra four days of misty footage and asked him to get it down to ninety seconds. I was worried the quieter shots would be the first to go. Instead he kept the walk in, the stop by the food cart and the last bus out, so it still feels like the shift we filmed. My favourite shot is the one at the end. He took it while we were packing up. A few people on the crew asked for copies to show at home, which meant a lot. 🤍",
    likes: 31,
  },
  {
    id: "r3",
    initials: "BW",
    name: "Bram de Wit",
    role: "Head of marketing, Pell Cycles",
    avatar:
      "https://framerusercontent.com/images/Pcdz3GdRhQYlPb4XGtxjshAKcJs.jpg?width=1280&height=1280",
    body: "The three boys were from a local cycling club. We had two days, so I was glad Ezra filmed them on the streets they already used. The bit just before they let go of the handlebars still makes me hold my breath. You can tell they’re working up to it. We got all six cuts when we needed them, and then parents started passing the film around because it reminded them of how they used to ride home. That was my favourite part of the whole thing. 🚲",
    likes: 19,
  },
  {
    id: "r4",
    initials: "JH",
    name: "Joost Hendriks",
    role: "Brand manager, Harbour Line Ferries",
    avatar:
      "https://framerusercontent.com/images/atbA4ivBCkYuq0DGfyYO02fAbgQ.jpg?width=626&height=626",
    body: "I’d seen enough films of the ferry on a sunny day. I wanted this one to feel like the crossing our crew actually makes at six in the morning. Ezra got on that first boat every day for a week, and by the end everyone just got on with their morning around him. You can hear the cabin hum in the finished cut. That’s the little detail that did it for me. We still open sales meetings with the film, and the crew still ask when he’s coming back. ⛴️",
    reply:
      "Thanks, Joost. I’m glad we took the early ferry more than once. By the end of the week we knew where to stand, and the deckhands could just get on with their morning. That’s the part of the film I like most.",
    likes: 42,
  },
  {
    id: "r5",
    initials: "DK",
    name: "Daan Kuipers",
    role: "Campaign lead, Halde Energy",
    avatar:
      "https://framerusercontent.com/images/WCzi5soicqaz0DT2ub2ypyFG5Q.jpg?width=890&height=890",
    body: "I was worried about everything we had to get right in one night. Ezra went round the week before and spoke to the families in the building. By the time we set up across the street, they knew what we were doing and when to switch off. I remember counting the windows the first time I watched the cut. All twelve were there. I’m glad he kept the camera still and let the moment play out. It takes me right back to standing on that pavement. 💡",
    reply:
      "Thanks, Daan. I’m glad we met the neighbours first. By the time we filmed, it felt like everyone on the street was making the film with us.",
    likes: 37,
  },
  {
    id: "r6",
    initials: "TL",
    name: "Tomas Lindqvist",
    role: "Founder, Lowspin Hi-Fi",
    avatar:
      "https://framerusercontent.com/images/8iU6jnivBncZI9yMPoz4GTRTBzQ.jpg?width=991&height=991",
    body: "Ezra spent the first afternoon at the shop listening to records. I remember wondering when he was going to move a lamp or take the camera out. In the edit I could see what he’d been listening for. The film takes its time in the same way people do when they find a record they want to hear all the way through. I’m glad he left out the specs and the voiceover. It feels like spending a little time in our shop, which is what I wanted. 🎶",
    likes: 28,
  },
];

const AWARDS = [
  {
    title: "Short film festival, official selection",
    event: "Sottel Nera, 2025",
  },
  {
    title: "Staff pick on a film platform",
    event: "Fenna Carmil, 2026",
  },
  {
    title: "Directors' showcase, shortlisted",
    event: "Estiva Rolle, 2026",
  },
];

const SIDEBAR_LINKS = [
  { label: "Home", href: "#sf-top", icon: "home" as const },
  { label: "Work", href: "#sf-clients", icon: "work" as const },
  { label: "Albums", href: "#sf-about", icon: "albums" as const },
  { label: "Watch", href: "#sf-about", icon: "watch" as const },
  { label: "Journal", href: "#sf-reviews", icon: "journal" as const },
  { label: "About", href: "#sf-top", icon: "about" as const, active: true },
  { label: "Contact", href: "#sf-services", icon: "contact" as const },
];

/* -------------------------------------------------------------------------- */
/*                                 ICONS & UI                                 */
/* -------------------------------------------------------------------------- */

function NavIcon({
  type,
  className = "w-[18px] h-[18px]",
}: {
  type: (typeof SIDEBAR_LINKS)[number]["icon"];
  className?: string;
}) {
  switch (type) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        </svg>
      );
    case "work":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      );
    case "albums":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      );
    case "watch":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" />
        </svg>
      );
    case "journal":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case "about":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );
  }
}

function VerifiedBadge() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px] text-[#2e54ff] shrink-0"
      fill="currentColor"
      aria-label="Verified"
    >
      <path d="M12 2l2.4 2.1 3.1-.4.9 3 2.7 1.6-.9 3 1.4 2.8-2.3 2.1-.3 3.1-3.1.5L13.5 22 12 20.4 10.5 22l-2.4-2.2-3.1-.5-.3-3.1-2.3-2.1 1.4-2.8-.9-3 2.7-1.6.9-3 3.1.4L12 2zm-1.1 13.4l5-5-1.4-1.4-3.6 3.6-1.7-1.7-1.4 1.4 3.1 3.1z" />
    </svg>
  );
}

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
      { threshold: 0.1 }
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
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN SHOWCASE PAGE                             */
/* -------------------------------------------------------------------------- */

export default function VideoEditorTemplateTenShowcase() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeChapter, setActiveChapter] = useState<string>("sf-about");
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Brand films");
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    details: "",
  });
  const [activeStill, setActiveStill] = useState<
    (typeof FILM_STILLS)[number] | null
  >(null);

  const isDark = theme === "dark";

  // Observe chapter sections on scroll to drive the 00:00 / 04:12 chapter scrubber
  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const currentChapter =
    CHAPTERS.find((c) => c.id === activeChapter) || CHAPTERS[0];

  const openProjectWithService = (serviceName: string) => {
    setSelectedService(serviceName);
    setProjectModalOpen(true);
  };

  const handleToggleLike = (id: string) => {
    setLikedReviews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setProjectModalOpen(false);
      setFormData({ name: "", email: "", company: "", details: "" });
    }, 1700);
  };

  const cardClass = isDark
    ? "bg-[#121214] border-white/[0.09] text-white"
    : "bg-white border-[#14161b]/[0.08] text-[#14161b]";
  const subTextClass = isDark ? "text-neutral-400" : "text-[#525660]";
  const softSurfaceClass = isDark
    ? "bg-white/[0.05] hover:bg-white/[0.09] border-white/[0.08] text-neutral-200"
    : "bg-[#f2f3f6] hover:bg-[#e7e9ee] border-[#14161b]/[0.06] text-[#14161b]";

  return (
    <div
      className={`${libreFranklin.variable} ${inter.variable} min-h-screen transition-colors duration-300 ${
        isDark ? "bg-[#08080a] text-white" : "bg-[#f2f3f6] text-[#14161b]"
      }`}
      style={{
        fontFamily:
          "var(--font-sf-body), var(--font-sf-display), -apple-system, sans-serif",
      }}
    >
      {/* Marketplace Top Navbar */}
      <Navbar dark={isDark} />

      <style jsx global>{`
        @keyframes sf-pop {
          0% {
            transform: scale(0.95);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .sf-pop {
          animation: sf-pop 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                      SOCIAL-FEED APP SHELL                         */}
      {/* ------------------------------------------------------------------ */}
      <div
        id="sf-top"
        className="max-w-[1160px] mx-auto px-4 sm:px-6 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-6 items-start"
      >
        {/* ---------------------------------------------------------------- */}
        {/*                        LEFT SIDEBAR NAV                          */}
        {/* ---------------------------------------------------------------- */}
        <aside className="lg:sticky lg:top-6 space-y-3">
          {/* Profile Compact Card */}
          <div
            className={`rounded-2xl border p-3.5 shadow-[0_2px_10px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={EZRA_AVATAR}
                    alt="Ezra Novak"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#16a34a] border-2 border-white" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-semibold truncate">Ezra Novak</p>
                    <VerifiedBadge />
                  </div>
                  <p className={`text-xs truncate ${subTextClass}`}>
                    @ezranovak
                  </p>
                </div>
              </div>
              <span className="shrink-0 w-5 h-5 rounded-full bg-[#ff3040] text-white text-[11px] font-bold flex items-center justify-center">
                2
              </span>
            </div>

            {/* Sidebar Nav Items */}
            <nav className="mt-4 space-y-0.5">
              {SIDEBAR_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-[13.5px] font-medium transition-all ${
                    item.active
                      ? isDark
                        ? "bg-white/[0.1] text-white font-semibold"
                        : "bg-[#f2f3f6] text-[#14161b] font-semibold"
                      : isDark
                      ? "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                      : "text-[#525660] hover:bg-[#f6f7f9] hover:text-[#14161b]"
                  }`}
                >
                  <NavIcon type={item.icon} />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Booking + Client Stack + Theme Pill */}
          <div
            className={`rounded-2xl border p-4 space-y-4 shadow-[0_2px_10px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
          >
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse" />
              <span>Booking from February</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2">
                {CLIENT_AVATARS.map((c) => (
                  <img
                    key={c.initials}
                    src={c.src}
                    alt={c.alt}
                    className={`w-7 h-7 rounded-full object-cover border-2 ${
                      isDark ? "border-[#121214]" : "border-white"
                    }`}
                  />
                ))}
              </div>
              <span className={`text-xs font-medium ${subTextClass}`}>
                31 clients
              </span>
            </div>

            <button
              type="button"
              onClick={() => openProjectWithService("Brand films")}
              className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isDark
                  ? "bg-white text-[#14161b] hover:bg-neutral-200"
                  : "bg-[#14161b] text-white hover:bg-[#2a2e38]"
              }`}
            >
              Start a project
            </button>

            {/* Light / Dark Theme Pill */}
            <div
              className={`p-1 rounded-xl grid grid-cols-2 gap-1 text-xs font-semibold ${
                isDark ? "bg-white/[0.06]" : "bg-[#f2f3f6]"
              }`}
            >
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                  !isDark
                    ? "bg-white text-[#14161b] shadow-xs"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                  isDark
                    ? "bg-[#222228] text-white shadow-xs"
                    : "text-[#525660] hover:text-[#14161b]"
                }`}
              >
                Dark
              </button>
            </div>
          </div>
        </aside>

        {/* ---------------------------------------------------------------- */}
        {/*                        MAIN FEED COLUMN                          */}
        {/* ---------------------------------------------------------------- */}
        <main className="space-y-5 min-w-0">
          {/* ---------------- PROFILE HEADER CARD ---------------- */}
          <section
            className={`rounded-[26px] border overflow-hidden shadow-[0_4px_20px_rgba(20,22,27,0.04)] transition-colors ${cardClass}`}
          >
            {/* Cover Banner */}
            <div className="relative h-44 sm:h-56 overflow-hidden bg-neutral-900">
              <img
                src={EZRA_COVER}
                alt="Ezra Novak filming with DSLR camera"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-medium border border-white/15">
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                <span>Booking February</span>
              </div>
            </div>

            {/* Profile Content */}
            <div className="px-5 sm:px-7 pb-7">
              {/* Avatar + Top Buttons */}
              <div className="flex flex-wrap items-end justify-between gap-4 -mt-12 sm:-mt-14 relative z-10">
                <div className="relative">
                  <img
                    src={EZRA_AVATAR}
                    alt="Ezra Novak"
                    className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 shadow-md ${
                      isDark ? "border-[#121214]" : "border-white"
                    }`}
                  />
                  <span
                    className={`absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full bg-[#16a34a] border-2 ${
                      isDark ? "border-[#121214]" : "border-white"
                    }`}
                  />
                </div>

                <div className="flex items-center gap-2 pt-3">
                  <a
                    href="mailto:hello@ezranovak.com"
                    className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold transition-colors ${softSurfaceClass}`}
                  >
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={() => openProjectWithService("Brand films")}
                    className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isDark
                        ? "bg-white text-[#14161b] hover:bg-neutral-200"
                        : "bg-[#14161b] text-white hover:bg-[#2a2e38]"
                    }`}
                  >
                    Start a project
                  </button>
                </div>
              </div>

              {/* Name & Bio */}
              <div className="mt-4">
                <div className="flex items-center gap-1.5">
                  <h1
                    className="text-2xl sm:text-[28px] font-bold tracking-tight"
                    style={{ fontFamily: "var(--font-sf-display), sans-serif" }}
                  >
                    Ezra Novak
                  </h1>
                  <VerifiedBadge />
                </div>
                <p className={`text-sm ${subTextClass}`}>@ezranovak</p>
                <p className="mt-3 text-[15px] leading-relaxed max-w-2xl">
                  Director and editor. I make short films, brand films and
                  commercials that people watch to the end.
                </p>

                {/* Metadata Chips */}
                <div
                  className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium ${subTextClass}`}
                >
                  <span>🎬 Short films, brand films and commercials</span>
                  <span>📍 Bilbao, works across Europe</span>
                  <span className="text-[#16a34a] font-semibold">
                    ● Available for work, booking from February
                  </span>
                  <a
                    href="mailto:hello@ezranovak.com"
                    className="text-[#2e54ff] hover:underline"
                  >
                    hello@ezranovak.com
                  </a>
                </div>

                {/* Stats Row */}
                <div
                  className={`mt-5 pt-5 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-sm ${
                    isDark ? "border-white/[0.08]" : "border-[#14161b]/[0.07]"
                  }`}
                >
                  <div>
                    <span className="font-bold">20</span>{" "}
                    <span className={subTextClass}>films</span>
                  </div>
                  <div>
                    <span className="font-bold">31</span>{" "}
                    <span className={subTextClass}>clients</span>
                  </div>
                  <div>
                    <span className="font-bold">8</span>{" "}
                    <span className={subTextClass}>years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>
                      <span className="font-bold">1.2M</span>{" "}
                      <span className={subTextClass}>views</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#16a34a]/15 text-[#16a34a] text-[11px] font-semibold">
                      +18% this year
                    </span>
                  </div>
                </div>

                {/* Worked With Proof Strip */}
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {CLIENT_AVATARS.map((c) => (
                      <img
                        key={c.initials}
                        src={c.src}
                        alt={c.alt}
                        className={`w-7 h-7 rounded-full object-cover border-2 ${
                          isDark ? "border-[#121214]" : "border-white"
                        }`}
                      />
                    ))}
                    <span
                      className={`w-7 h-7 rounded-full text-[10px] font-bold flex items-center justify-center border-2 ${
                        isDark
                          ? "bg-[#222228] text-white border-[#121214]"
                          : "bg-[#eceef2] text-[#14161b] border-white"
                      }`}
                    >
                      +27
                    </span>
                  </div>
                  <p className={`text-xs ${subTextClass}`}>
                    Worked with{" "}
                    <span
                      className={
                        isDark
                          ? "text-white font-semibold"
                          : "text-[#14161b] font-semibold"
                      }
                    >
                      Halde Energy
                    </span>
                    ,{" "}
                    <span
                      className={
                        isDark
                          ? "text-white font-semibold"
                          : "text-[#14161b] font-semibold"
                      }
                    >
                      Pell Cycles
                    </span>{" "}
                    and 29 more
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- CHAPTER SCRUBBER BAR ---------------- */}
          <div
            className={`sticky top-3 z-30 rounded-2xl border px-4 py-3 backdrop-blur-xl shadow-sm transition-colors ${
              isDark
                ? "bg-[#121214]/90 border-white/[0.1]"
                : "bg-white/90 border-[#14161b]/[0.08]"
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#2e54ff]" />
                <span>{currentChapter.label}</span>
              </div>
              <span
                className={`text-xs font-mono tabular-nums ${subTextClass}`}
              >
                {currentChapter.timecode} / 04:12
              </span>
            </div>

            {/* Scrubber Track */}
            <div
              className={`w-full h-1 rounded-full overflow-hidden mb-2.5 ${
                isDark ? "bg-white/10" : "bg-[#eceef2]"
              }`}
            >
              <div
                className="h-full bg-[#2e54ff] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${currentChapter.progress}%` }}
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {CHAPTERS.map((ch) => {
                const isCurrent = activeChapter === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    onClick={() => setActiveChapter(ch.id)}
                    className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      isCurrent
                        ? isDark
                          ? "bg-white text-[#14161b] font-semibold"
                          : "bg-[#14161b] text-white font-semibold"
                        : isDark
                        ? "text-neutral-400 hover:bg-white/[0.08] hover:text-white"
                        : "text-[#525660] hover:bg-[#f2f3f6] hover:text-[#14161b]"
                    }`}
                  >
                    {ch.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* ---------------- CARD 1: ABOUT ---------------- */}
          <Reveal>
            <section
              id="sf-about"
              className={`scroll-mt-32 rounded-[26px] border p-6 sm:p-8 shadow-[0_4px_20px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
            >
              <h2
                className="text-lg font-bold tracking-tight mb-4"
                style={{ fontFamily: "var(--font-sf-display), sans-serif" }}
              >
                About
              </h2>
              <p className="text-base sm:text-lg font-medium leading-relaxed mb-4">
                I&apos;m a director and editor in Bilbao. I&apos;ve spent the
                last eight years making films for brands and for the big screen.
              </p>
              <div className={`space-y-3.5 text-[15px] leading-relaxed ${subTextClass}`}>
                <p>
                  I like filming the moments you could walk right past. The last
                  train home, the start of a shift, the second a kid lets go of
                  the handlebars. Even on a commercial, I like to start with a
                  real place and give people room to be themselves.
                </p>
                <p>
                  I direct, edit and often pick up the camera too. A typical
                  project stays in one city and takes about three weeks from our
                  first chat to the finished film.
                </p>
              </div>

              {/* 6-Frame Film Stills Contact Sheet */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {FILM_STILLS.map((still) => (
                  <button
                    key={still.src}
                    type="button"
                    onClick={() => setActiveStill(still)}
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden bg-neutral-900 cursor-pointer text-left"
                  >
                    <img
                      src={still.src}
                      alt={still.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2.5">
                      <span className="text-[11px] font-medium text-white line-clamp-1">
                        {still.caption}
                      </span>
                      <span className="text-[10px] font-mono text-white/80 shrink-0 ml-1">
                        {still.timecode}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </Reveal>

          {/* ---------------- CARD 2: EXPERIENCE ---------------- */}
          <Reveal>
            <section
              id="sf-experience"
              className={`scroll-mt-32 rounded-[26px] border p-6 sm:p-8 shadow-[0_4px_20px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
            >
              <h2
                className="text-lg font-bold tracking-tight mb-6"
                style={{ fontFamily: "var(--font-sf-display), sans-serif" }}
              >
                Experience
              </h2>

              <div className="space-y-6">
                {EXPERIENCE.map((exp, idx) => (
                  <div
                    key={exp.org}
                    className={`flex items-start gap-4 ${
                      idx !== EXPERIENCE.length - 1
                        ? isDark
                          ? "pb-6 border-b border-white/[0.07]"
                          : "pb-6 border-b border-[#14161b]/[0.06]"
                        : ""
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl shrink-0 font-bold text-xs flex items-center justify-center border ${
                        isDark
                          ? "bg-white/[0.06] border-white/[0.1] text-white"
                          : "bg-[#f2f3f6] border-[#14161b]/[0.06] text-[#14161b]"
                      }`}
                    >
                      {exp.monogram}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[15px] font-semibold">
                          {exp.role}
                        </h3>
                        <span className={`text-xs font-mono ${subTextClass}`}>
                          {exp.period}
                        </span>
                      </div>
                      <p className={`text-xs font-medium mt-0.5 ${subTextClass}`}>
                        {exp.org}
                      </p>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${subTextClass}`}
                      >
                        {exp.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* ---------------- CARD 3: SERVICES ---------------- */}
          <Reveal>
            <section
              id="sf-services"
              className={`scroll-mt-32 rounded-[26px] border p-6 sm:p-8 shadow-[0_4px_20px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
            >
              <h2
                className="text-lg font-bold tracking-tight mb-5"
                style={{ fontFamily: "var(--font-sf-display), sans-serif" }}
              >
                Services
              </h2>

              <div className="divide-y divide-current/10">
                {SERVICES.map((svc) => (
                  <div
                    key={svc.name}
                    className={`py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isDark ? "border-white/[0.08]" : "border-[#14161b]/[0.06]"
                    }`}
                  >
                    <div>
                      <h3 className="text-[15px] font-semibold">{svc.name}</h3>
                      <p className={`text-sm mt-0.5 ${subTextClass}`}>
                        {svc.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-left sm:text-right">
                        <p className="text-sm font-bold">{svc.price}</p>
                        <p className={`text-xs ${subTextClass}`}>
                          {svc.duration}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openProjectWithService(svc.name)}
                        className={`px-4 py-1.5 rounded-full border text-xs font-semibold transition-all cursor-pointer ${softSurfaceClass}`}
                      >
                        Ask
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* ---------------- CARD 4: CLIENTS ---------------- */}
          <Reveal>
            <section
              id="sf-clients"
              className={`scroll-mt-32 rounded-[26px] border p-6 sm:p-8 shadow-[0_4px_20px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
            >
              <h2
                className="text-lg font-bold tracking-tight mb-5"
                style={{ fontFamily: "var(--font-sf-display), sans-serif" }}
              >
                Clients
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CLIENTS.map((client) => (
                  <div
                    key={client.name}
                    className={`group rounded-2xl border p-4 flex flex-col justify-between min-h-[118px] transition-all hover:-translate-y-0.5 ${
                      isDark
                        ? "bg-white/[0.03] border-white/[0.08] hover:border-white/20"
                        : "bg-[#f8f9fb] border-[#14161b]/[0.06] hover:border-[#14161b]/20"
                    }`}
                  >
                    <div className="h-7 flex items-center">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        className={`max-h-6 w-auto object-contain transition-opacity opacity-85 group-hover:opacity-100 ${
                          isDark ? "invert brightness-200" : ""
                        }`}
                      />
                    </div>
                    <div className="mt-4">
                      <p className="text-xs font-semibold leading-snug">
                        {client.name}
                      </p>
                      <p className={`text-[11px] ${subTextClass}`}>
                        {client.type}
                      </p>
                    </div>
                  </div>
                ))}

                {/* 9th Card: Add Client */}
                <button
                  type="button"
                  onClick={() => openProjectWithService("Brand films")}
                  className={`rounded-2xl border border-dashed p-4 flex flex-col items-center justify-center text-center min-h-[118px] transition-all cursor-pointer ${
                    isDark
                      ? "border-white/20 hover:border-[#2e54ff] hover:bg-[#2e54ff]/10 text-neutral-300"
                      : "border-[#14161b]/20 hover:border-[#2e54ff] hover:bg-[#2e54ff]/5 text-[#525660]"
                  }`}
                >
                  <span className="w-7 h-7 rounded-full bg-[#2e54ff]/15 text-[#2e54ff] font-bold flex items-center justify-center mb-1.5">
                    +
                  </span>
                  <span className="text-xs font-semibold">Your brand next</span>
                </button>
              </div>
            </section>
          </Reveal>

          {/* ---------------- CARD 5: REVIEWS (THREADED FEED) ---------------- */}
          <Reveal>
            <section
              id="sf-reviews"
              className={`scroll-mt-32 rounded-[26px] border p-6 sm:p-8 shadow-[0_4px_20px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
            >
              <div className="flex items-center justify-between mb-6">
                <h2
                  className="text-lg font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-sf-display), sans-serif" }}
                >
                  Reviews
                </h2>
                <span className={`text-xs font-medium ${subTextClass}`}>
                  {REVIEWS.length} client notes
                </span>
              </div>

              <div className="space-y-6">
                {REVIEWS.map((rev, idx) => {
                  const liked = !!likedReviews[rev.id];
                  return (
                    <article
                      key={rev.id}
                      className={
                        idx !== REVIEWS.length - 1
                          ? isDark
                            ? "pb-6 border-b border-white/[0.08]"
                            : "pb-6 border-b border-[#14161b]/[0.07]"
                          : ""
                      }
                    >
                      <div className="flex items-start gap-3.5">
                        <img
                          src={rev.avatar}
                          alt={rev.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold leading-tight">
                                {rev.name}
                              </p>
                              <p className={`text-xs mt-0.5 ${subTextClass}`}>
                                {rev.role}
                              </p>
                            </div>
                            {/* 5 Amber Stars */}
                            <div
                              className="flex items-center gap-0.5 text-[#e0a100]"
                              aria-label="5 out of 5 stars"
                            >
                              {Array.from({ length: 5 }).map((_, s) => (
                                <svg
                                  key={s}
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                  className="w-3.5 h-3.5"
                                >
                                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                              ))}
                            </div>
                          </div>

                          <p className="mt-3 text-[14.5px] leading-relaxed">
                            {rev.body}
                          </p>

                          {/* Interactive Like Pill */}
                          <div className="mt-3 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleToggleLike(rev.id)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                                liked
                                  ? "bg-[#ff3040]/15 text-[#ff3040]"
                                  : isDark
                                  ? "bg-white/[0.05] text-neutral-400 hover:text-white"
                                  : "bg-[#f2f3f6] text-[#525660] hover:text-[#14161b]"
                              }`}
                            >
                              <span>{liked ? "♥" : "♡"}</span>
                              <span className="tabular-nums">
                                {rev.likes + (liked ? 1 : 0)}
                              </span>
                            </button>
                          </div>

                          {/* Nested Ezra Novak Reply */}
                          {rev.reply && (
                            <div
                              className={`mt-4 pl-4 border-l-2 ${
                                isDark
                                  ? "border-white/15"
                                  : "border-[#14161b]/12"
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <img
                                  src={EZRA_AVATAR}
                                  alt="Ezra Novak"
                                  className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5"
                                />
                                <div>
                                  <div className="flex items-center gap-1.5 text-xs">
                                    <span className="font-semibold">
                                      Ezra Novak
                                    </span>
                                    <VerifiedBadge />
                                    <span className={subTextClass}>replied</span>
                                  </div>
                                  <p
                                    className={`mt-1 text-[13.5px] leading-relaxed ${subTextClass}`}
                                  >
                                    {rev.reply}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </Reveal>

          {/* ---------------- CARD 6: AWARDS ---------------- */}
          <Reveal>
            <section
              id="sf-awards"
              className={`scroll-mt-32 rounded-[26px] border p-6 sm:p-8 shadow-[0_4px_20px_rgba(20,22,27,0.03)] transition-colors ${cardClass}`}
            >
              <h2
                className="text-lg font-bold tracking-tight mb-5"
                style={{ fontFamily: "var(--font-sf-display), sans-serif" }}
              >
                Awards
              </h2>

              <div className="divide-y divide-current/10">
                {AWARDS.map((aw) => (
                  <div
                    key={aw.event}
                    className={`py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
                      isDark ? "border-white/[0.08]" : "border-[#14161b]/[0.06]"
                    }`}
                  >
                    <p className="text-[15px] font-medium">{aw.title}</p>
                    <span className={`text-xs font-mono ${subTextClass}`}>
                      {aw.event}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Footer Note */}
          <footer
            className={`pt-2 pb-10 flex flex-wrap items-center justify-between gap-3 text-xs ${subTextClass}`}
          >
            <p>© 2026 Ezra Novak · Bilbao, Spain</p>
            <button
              type="button"
              onClick={() => openProjectWithService("Brand films")}
              className="font-semibold text-[#2e54ff] hover:underline cursor-pointer"
            >
              Start a project →
            </button>
          </footer>
        </main>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*                      START A PROJECT MODAL                         */}
      {/* ------------------------------------------------------------------ */}
      {projectModalOpen && (
        <div
          onClick={() => setProjectModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-3xl border p-6 sm:p-7 shadow-2xl relative sf-pop ${cardClass}`}
          >
            <button
              type="button"
              onClick={() => setProjectModalOpen(false)}
              aria-label="Close modal"
              className={`absolute top-5 right-5 w-8 h-8 rounded-full border flex items-center justify-center text-xs cursor-pointer ${softSurfaceClass}`}
            >
              ✕
            </button>

            {formSent ? (
              <div className="py-10 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#16a34a]/15 text-[#16a34a] flex items-center justify-center text-xl font-bold mb-3">
                  ✓
                </div>
                <h3 className="text-xl font-bold">Note sent to Ezra</h3>
                <p className={`mt-1.5 text-sm ${subTextClass}`}>
                  Thanks for reaching out — I&apos;ll reply from Bilbao within
                  24 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2.5 mb-4">
                  <img
                    src={EZRA_AVATAR}
                    alt="Ezra Novak"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold flex items-center gap-1">
                      <span>Start a project</span>
                      <VerifiedBadge />
                    </p>
                    <p className={`text-xs ${subTextClass}`}>
                      Booking from February · hello@ezranovak.com
                    </p>
                  </div>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-3.5">
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${subTextClass}`}>
                      Service
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#2e54ff] ${
                        isDark
                          ? "bg-[#1a1a1f] border-white/10 text-white"
                          : "bg-[#f8f9fb] border-[#14161b]/10 text-[#14161b]"
                      }`}
                    >
                      <option>Brand films (from €8k)</option>
                      <option>Commercials (from €5k)</option>
                      <option>Edit and colour (€900 a day)</option>
                    </select>
                  </div>

                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#2e54ff] ${
                      isDark
                        ? "bg-[#1a1a1f] border-white/10 text-white placeholder:text-neutral-500"
                        : "bg-[#f8f9fb] border-[#14161b]/10 text-[#14161b]"
                    }`}
                  />
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Email address"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#2e54ff] ${
                      isDark
                        ? "bg-[#1a1a1f] border-white/10 text-white placeholder:text-neutral-500"
                        : "bg-[#f8f9fb] border-[#14161b]/10 text-[#14161b]"
                    }`}
                  />
                  <textarea
                    rows={3}
                    required
                    value={formData.details}
                    onChange={(e) =>
                      setFormData({ ...formData, details: e.target.value })
                    }
                    placeholder="Tell me about the place, people, or timeline..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#2e54ff] resize-none ${
                      isDark
                        ? "bg-[#1a1a1f] border-white/10 text-white placeholder:text-neutral-500"
                        : "bg-[#f8f9fb] border-[#14161b]/10 text-[#14161b]"
                    }`}
                  />
                  <button
                    type="submit"
                    className={`w-full py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isDark
                        ? "bg-white text-[#14161b] hover:bg-neutral-200"
                        : "bg-[#14161b] text-white hover:bg-[#2a2e38]"
                    }`}
                  >
                    Send inquiry
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/*                      FILM STILL LIGHTBOX MODAL                     */}
      {/* ------------------------------------------------------------------ */}
      {activeStill && (
        <div
          onClick={() => setActiveStill(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl overflow-hidden bg-[#121214] border border-white/15 shadow-2xl sf-pop"
          >
            <div className="px-4 py-3 flex items-center justify-between border-b border-white/10 text-white">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono text-[#2e54ff]">
                  {activeStill.timecode}
                </span>
                <p className="text-sm font-medium">{activeStill.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStill(null)}
                aria-label="Close still"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            <img
              src={activeStill.src}
              alt={activeStill.caption}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Geist,
  Geist_Mono,
} from "next/font/google";
import Navbar from "@/components/Navbar";
import FramerBadge from "@/components/FramerBadge";

const bricolage = Bricolage_Grotesque({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const geist = Geist({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

/* ============================================================================
 * HOOKLINE — Short-Form Video Editing Agency Clone (hookline.framer.website)
 * Deep velvet rose-black (#0a0607 / #120a0c), coral-pink (#ff4d6d / #ffa3b4),
 * mint green (#3ee08f), gold stars (#ffd24a). Features live pausing hero reel
 * marquee, interactive drop-off playhead, interactive 5-layer Edit Lab with
 * live retention calculator, 5-service phone switcher, filterable Work grid,
 * 4 Before/After Case Studies, 3-step Process, 2-row Testimonials ticker,
 * Monthly/Quarterly (-15%) Pricing toggle, FAQ & Strategy Call modal.
 * ============================================================================ */

const HERO_AVATARS = [
  "https://framerusercontent.com/images/iABb6ejla3A5ZzE4zgxiPqBaYHI.jpg?width=3000&height=4499",
  "https://framerusercontent.com/images/adA3ca5MJSdYVtT9ZmtqJigs.jpg?width=3276&height=4096",
  "https://framerusercontent.com/images/7ckekOZAa0J28C2T3IfYTvNDv5U.jpg?width=3744&height=5616",
  "https://framerusercontent.com/images/oUkBi1c8nERocfQrJWNLxZ9Fipw.jpg?width=3974&height=5000",
];

const HERO_REELS = [
  {
    platform: "Reels",
    time: "0:12",
    hook: "this changed everything",
    handle: "@emma.makes",
    views: "1.2M",
    img: "https://framerusercontent.com/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg?width=3744&height=5616",
  },
  {
    platform: "TikTok",
    time: "0:19",
    hook: "day 30 of lifting",
    handle: "@pulsefit",
    views: "2.4M",
    img: "https://framerusercontent.com/images/xBKDrvegXh46gvlQ5U8et93Y9Cg.jpg?width=4672&height=7008",
  },
  {
    platform: "Reels",
    time: "0:26",
    hook: "the $12 secret",
    handle: "@nova.skin",
    views: "980K",
    img: "https://framerusercontent.com/images/KehZ2eXDh8OkEjOKC4Swc5ckM4U.jpg?width=4160&height=6240",
  },
  {
    platform: "Shorts",
    time: "0:33",
    hook: "stop doing this",
    handle: "@ravi.builds",
    views: "640K",
    img: "https://framerusercontent.com/images/8jpvtN1LhtGTLfO40jCfOWkYilI.jpg?width=2363&height=3992",
  },
  {
    platform: "TikTok",
    time: "0:40",
    hook: "5 minute dinner",
    handle: "@oat.ember",
    views: "1.6M",
    img: "https://framerusercontent.com/images/yw9ICNWfpKR5QC2CFdvgkO3bxaE.jpg?width=3648&height=5472",
  },
  {
    platform: "Reels",
    time: "0:47",
    hook: "new drop friday",
    handle: "@mare.studio",
    views: "930K",
    img: "https://framerusercontent.com/images/FGcsIyu9WAAfaxOlDbuDdYvX4.jpg?width=3253&height=4880",
  },
  {
    platform: "Shorts",
    time: "0:54",
    hook: "he said WHAT",
    handle: "@fieldnotes",
    views: "758K",
    img: "https://framerusercontent.com/images/tORSfPHc9NSBK3EmAJ3SKj7ZU0E.jpg?width=2000&height=3000",
  },
  {
    platform: "TikTok",
    time: "0:14",
    hook: "wait for it",
    handle: "@nate.films",
    views: "3.1M",
    img: "https://framerusercontent.com/images/we34HGPQGopKlya5kVUZkLgVho.jpg?width=4032&height=6048",
  },
];

const BRAND_WORDMARKS = [
  "nova.skin",
  "ATLAS SUPPLY",
  "Fieldnotes",
  "kinetic/",
  "Oat & Ember",
  "PULSEFIT",
  "the daily cut",
  "Maré",
];

const DROP_POINTS = [
  {
    step: 1,
    sec: 3,
    timeLabel: "0:03",
    stat: "−62%",
    statSub: "viewers gone",
    retentionLeft: 38,
    title: "The hook misses",
    body: "No reason to stay, so people swipe. Low watch time tells the algorithm to stop pushing your video.",
  },
  {
    step: 2,
    sec: 12,
    timeLabel: "0:12",
    stat: "3%",
    statSub: "engage",
    retentionLeft: 19,
    title: "Views, but no action",
    body: "No story and no clear ask. You collect likes, not followers, leads or sales.",
  },
  {
    step: 3,
    sec: 27,
    timeLabel: "0:27",
    stat: "3 of 10",
    statSub: "posts shipped",
    retentionLeft: 8,
    title: "No system behind it",
    body: "Editing eats your week, so posting gets random. The algorithm rewards rhythm, and rhythm is hard to keep alone.",
  },
];

const EDIT_LAYERS = [
  {
    id: "hook",
    title: "Hook in 0.8s",
    desc: "A scroll-stopping first line, on screen",
    boost: 14,
  },
  {
    id: "captions",
    title: "Animated captions",
    desc: "Most people watch with the sound off",
    boost: 11,
  },
  {
    id: "cuts",
    title: "Punch-in cuts",
    desc: "A zoom or cut every 2–3 seconds",
    boost: 9,
  },
  {
    id: "color",
    title: "Color grade",
    desc: "A consistent look that's unmistakably yours",
    boost: 5,
  },
  {
    id: "sound",
    title: "Sound design",
    desc: "Risers, hits and trending audio",
    boost: 6,
  },
];

const SERVICES_TABS = [
  {
    num: "01",
    title: "Instagram Reels",
    sub: "Built for Reels & Explore",
    platform: "Reels",
    caption: "watch till the end",
    handle: "emma.makes",
    desc: "Scroll-stopping Reels with captions, pacing and cover frames made for the feed and Explore.",
    chips: ["Cover frames", "Trending audio", "Collab-ready"],
    likes: "24.8K",
    comments: "1.2K",
    shares: "860",
  },
  {
    num: "02",
    title: "TikTok videos",
    sub: "Native, trend-fast cuts",
    platform: "TikTok",
    caption: "day 30 of lifting",
    handle: "pulsefit",
    desc: "Fast, native TikTok cuts tuned to sound trends, rapid pattern interrupts, and For You retention.",
    chips: ["FYP hooks", "Kinetic text", "24h trend turn"],
    likes: "148K",
    comments: "3.4K",
    shares: "9.2K",
  },
  {
    num: "03",
    title: "YouTube Shorts",
    sub: "Loops that feed long-form",
    platform: "Shorts",
    caption: "he said WHAT",
    handle: "fieldnotes",
    desc: "Seamless loopable Shorts engineered to maximize average view duration and funnel viewers to your channel.",
    chips: ["Seamless loops", "Subscribe cues", "Retention curves"],
    likes: "42.1K",
    comments: "1.9K",
    shares: "2.1K",
  },
  {
    num: "04",
    title: "Long-form to short-form",
    sub: "One episode, a month of clips",
    platform: "Shorts",
    caption: "the real reason",
    handle: "kinetic.co",
    desc: "Send one 45-minute podcast or keynote and receive 18 standalone viral clips ready for every channel.",
    chips: ["18 clips / ep", "Multi-cam cuts", "B-roll overlays"],
    likes: "19.5K",
    comments: "640",
    shares: "1.4K",
  },
  {
    num: "05",
    title: "Content strategy",
    sub: "Hooks, series & calendar",
    platform: "Reels",
    caption: "the $12 secret",
    handle: "nova.skin",
    desc: "Repeatable series formats, tested 3-second hooks, and a monthly performance report showing what to double down on.",
    chips: ["Hook scripts", "Series bible", "Monthly audit"],
    likes: "61.2K",
    comments: "2.2K",
    shares: "4.7K",
  },
];

type PlatformFilter = "All" | "Reels" | "TikTok" | "Shorts";

const WORK_CARDS: {
  id: string;
  platform: Exclude<PlatformFilter, "All">;
  views: string;
  result: string;
  handle: string;
  cover: string;
  avatar: string;
}[] = [
  {
    id: "w1",
    platform: "Reels",
    views: "1.2M views",
    result: "2.3× engagement",
    handle: "nova.skin",
    cover: "https://framerusercontent.com/images/TL07g24UuJdInawtMyk64jMe4.jpg?width=3456&height=4608",
    avatar: "https://framerusercontent.com/images/adA3ca5MJSdYVtT9ZmtqJigs.jpg?width=3276&height=4096",
  },
  {
    id: "w2",
    platform: "TikTok",
    views: "2.4M views",
    result: "+18K followers",
    handle: "pulsefit",
    cover: "https://framerusercontent.com/images/HqJudd8mbkTZaEIIAS07W3P2nF4.jpg?width=4000&height=6000",
    avatar: "https://framerusercontent.com/images/f0xTwK2sFT7WC47RQXuNuTiQAQ.jpg?width=2586&height=3891",
  },
  {
    id: "w3",
    platform: "Shorts",
    views: "758K views",
    result: "71% retention",
    handle: "fieldnotes",
    cover: "https://framerusercontent.com/images/aJrM0V71UuS07TBzMTfPRXF7R0.jpg?width=4000&height=6000",
    avatar: "https://framerusercontent.com/images/iABb6ejla3A5ZzE4zgxiPqBaYHI.jpg?width=3000&height=4499",
  },
  {
    id: "w4",
    platform: "Reels",
    views: "930K views",
    result: "sold out in 6h",
    handle: "mare.studio",
    cover: "https://framerusercontent.com/images/FGcsIyu9WAAfaxOlDbuDdYvX4.jpg?width=3253&height=4880",
    avatar: "https://framerusercontent.com/images/LZYY71GfAAmwFGFURcEc4dfpoY.jpg?width=2550&height=3188",
  },
  {
    id: "w5",
    platform: "TikTok",
    views: "1.6M views",
    result: "41K saves",
    handle: "oat.ember",
    cover: "https://framerusercontent.com/images/cpGoMO5R7qjmq83onMUkK85YY.jpg?width=2591&height=3772",
    avatar: "https://framerusercontent.com/images/oUkBi1c8nERocfQrJWNLxZ9Fipw.jpg?width=3974&height=5000",
  },
  {
    id: "w6",
    platform: "Shorts",
    views: "512K views",
    result: "2.5× leads",
    handle: "kinetic.co",
    cover: "https://framerusercontent.com/images/TgxdctypH4bsn2zYlZWajR9eAWU.jpg?width=3648&height=5472",
    avatar: "https://framerusercontent.com/images/7ckekOZAa0J28C2T3IfYTvNDv5U.jpg?width=3744&height=5616",
  },
  {
    id: "w7",
    platform: "Reels",
    views: "684K views",
    result: "320 sign-ups",
    handle: "coach.lena",
    cover: "https://framerusercontent.com/images/lVS3pla4LWsvB60LnAuUK7xUgk.jpg?width=4160&height=5547",
    avatar: "https://framerusercontent.com/images/HYPRw0ksFzccX5dJgnmxTmnmLM.jpg?width=4160&height=6240",
  },
  {
    id: "w8",
    platform: "TikTok",
    views: "3.1M views",
    result: "2.8× sales",
    handle: "atlas.supply",
    cover: "https://framerusercontent.com/images/OaIhNdoK2ywJwkEcy8KgL9OMVvQ.jpg?width=4000&height=6000",
    avatar: "https://framerusercontent.com/images/d4SpmpLmhUfMZkWsTOukrdAmhg.jpg?width=4912&height=7360",
  },
];

const CASE_STUDIES = [
  {
    index: "01 / 04",
    client: "pulsefit",
    niche: "Fitness creator",
    avatar: "https://framerusercontent.com/images/iABb6ejla3A5ZzE4zgxiPqBaYHI.jpg?width=3000&height=4499",
    metric: "+18K",
    metricLabel: "followers in 30 days",
    story:
      "A three-a-week series with one repeatable hook turned one-off views into an audience that comes back.",
    pills: ["2.4M views", "71% retention", "12 videos"],
    baCaption: "Average views per video",
    before: "3.2K",
    beforePct: 12,
    after: "96K",
    afterPct: 92,
    phoneImg: "https://framerusercontent.com/images/xBKDrvegXh46gvlQ5U8et93Y9Cg.jpg?width=4672&height=7008",
    phoneCaption: "day 30 of lifting",
    stickers: ["♥ 248K", "+1,204 followers today", "🔥 For You page"],
  },
  {
    index: "02 / 04",
    client: "nova.skin",
    niche: "DTC beauty",
    avatar: "https://framerusercontent.com/images/adA3ca5MJSdYVtT9ZmtqJigs.jpg?width=3276&height=4096",
    metric: "1.2M",
    metricLabel: "views on a single reel",
    story:
      "Product-first hooks and clean ASMR visuals put a launch reel on the Explore page. The first batch sold out in four days.",
    pills: ["41K saves", "2.3× engagement", "4 days to sell out"],
    baCaption: "Average views per reel",
    before: "8.4K",
    beforePct: 15,
    after: "312K",
    afterPct: 95,
    phoneImg: "https://framerusercontent.com/images/KehZ2eXDh8OkEjOKC4Swc5ckM4U.jpg?width=4160&height=6240",
    phoneCaption: "the $12 secret",
    stickers: ["✦ Explore page", "41K saves", "Sold out ✓"],
  },
  {
    index: "03 / 04",
    client: "fieldnotes",
    niche: "Podcast",
    avatar: "https://framerusercontent.com/images/7ckekOZAa0J28C2T3IfYTvNDv5U.jpg?width=3744&height=5616",
    metric: "3×",
    metricLabel: "engagement in 60 days",
    story:
      "We cut every episode into 18 tightly told clips. Watch time climbed, and the algorithm followed.",
    pills: ["+9K subscribers", "18 clips / month", "758K top clip"],
    baCaption: "Average watch time per clip",
    before: "6s",
    beforePct: 28,
    after: "19s",
    afterPct: 88,
    phoneImg: "https://framerusercontent.com/images/q2v8svYC0zFL7pldag8J5aVyFw.jpg?width=4672&height=7008",
    phoneCaption: "he said WHAT",
    stickers: ["▶ 758K views", "+9K subscribers", "71% watched to end"],
  },
  {
    index: "04 / 04",
    client: "kinetic.co",
    niche: "B2B SaaS",
    avatar: "https://framerusercontent.com/images/oUkBi1c8nERocfQrJWNLxZ9Fipw.jpg?width=3974&height=5000",
    metric: "2.5×",
    metricLabel: "inbound demo requests",
    story:
      "Founder-led clips with one clear call to action turned a quiet social presence into a steady demo pipeline.",
    pills: ["64 demos / month", "512K views", "1 clear CTA"],
    baCaption: "Demo requests per month",
    before: "26",
    beforePct: 36,
    after: "64",
    afterPct: 90,
    phoneImg: "https://framerusercontent.com/images/uzFkwi7hRTCZ2XYYut7gz7tJlU.jpg?width=6000&height=4000",
    phoneCaption: "the real reason",
    stickers: ["📅 New demo booked", "+38 this week", "512K views"],
  },
];

const TESTIMONIALS_ROW_1 = [
  {
    quote:
      "We were posting randomly. Now every video has a job. Reach went up in week two and hasn't come back down.",
    name: "Emma Ruiz",
    role: "Founder, atlas.supply",
    result: "3× engagement",
    avatar: "https://framerusercontent.com/images/d4SpmpLmhUfMZkWsTOukrdAmhg.jpg?width=4912&height=7360",
  },
  {
    quote:
      "The hooks are unreal. They found angles in my footage I didn't know were there.",
    name: "Marcus Hale",
    role: "Fitness creator",
    result: "+18K followers",
    avatar: "https://framerusercontent.com/images/7v4WdtPyOMVhdYYC7vsHkjgQDCQ.jpg?width=800&height=1200",
  },
  {
    quote:
      "I got 11 hours of my week back. I film on Sunday and the edits just appear.",
    name: "Priya Nair",
    role: "Food creator",
    result: "41K saves",
    avatar: "https://framerusercontent.com/images/oUkBi1c8nERocfQrJWNLxZ9Fipw.jpg?width=3974&height=5000",
  },
  {
    quote:
      "Our first reel with them did more than the previous six months combined.",
    name: "Sofie Lind",
    role: "CMO, nova.skin",
    result: "1.2M views",
    avatar: "https://framerusercontent.com/images/adA3ca5MJSdYVtT9ZmtqJigs.jpg?width=3276&height=4096",
  },
];

const TESTIMONIALS_ROW_2 = [
  {
    quote:
      "Clear communication, insane turnaround, and they actually care about the numbers.",
    name: "Daniel Cho",
    role: "Host, Fieldnotes",
    result: "71% retention",
    avatar: "https://framerusercontent.com/images/iABb6ejla3A5ZzE4zgxiPqBaYHI.jpg?width=3000&height=4499",
  },
  {
    quote:
      "Finally an editor who understands B2B. Our demo bookings from social more than doubled.",
    name: "Ravi Mehta",
    role: "CEO, kinetic.co",
    result: "2.5× leads",
    avatar: "https://framerusercontent.com/images/7ckekOZAa0J28C2T3IfYTvNDv5U.jpg?width=3744&height=5616",
  },
  {
    quote:
      "The monthly report alone is worth it. We know exactly which hooks to double down on.",
    name: "Lena Brooks",
    role: "Online coach",
    result: "320 sign-ups",
    avatar: "https://framerusercontent.com/images/HYPRw0ksFzccX5dJgnmxTmnmLM.jpg?width=4160&height=6240",
  },
  {
    quote:
      "Six sold-out drops in a row. They're part of our launch playbook now.",
    name: "Theo Marin",
    role: "Co-founder, Maré",
    result: "Sold out in 6h",
    avatar: "https://framerusercontent.com/images/kNGdPlbSxscvESbfHacdCnhFivE.jpg?width=800&height=533",
  },
];

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    desc: "For creators building a posting habit",
    monthly: 790,
    quarterly: 670,
    note: "8 videos · $99 each",
    popular: false,
    features: [
      "8 videos a month",
      "Hooks + animated captions",
      "Up to 60s per video",
      "Formatted for Reels, TikTok & Shorts",
      "72-hour delivery",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    desc: "For creators and brands ready to scale",
    monthly: 1590,
    quarterly: 1350,
    note: "20 videos · $79 each",
    popular: true,
    features: [
      "20 videos a month",
      "Dedicated lead editor + Slack channel",
      "Custom hooks, sound design & color grade",
      "48-hour delivery",
      "Unlimited revisions + monthly report",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    desc: "For teams shipping daily across channels",
    monthly: 2990,
    quarterly: 2540,
    note: "40 videos · $74 each",
    popular: false,
    features: [
      "40 videos a month",
      "Podcast & long-form repurposing",
      "Creative director & hook scripting",
      "24-hour priority turnaround",
      "Dedicated brand style bible",
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: "How fast do I get my first edit?",
    a: "Send your raw footage today and your first polished edit lands in your inbox within 48 hours on Growth (72 hours on Starter).",
  },
  {
    q: "What if I want changes on an edit?",
    a: "Every plan includes unlimited revisions. Leave frame-accurate notes directly on the video preview and we turn updates around in 24 hours.",
  },
  {
    q: "Do you help write hooks and scripts?",
    a: "Yes — we don't just cut what you send. We rewrite openings for the first 0.8 seconds and share weekly hook ideas based on what's winning in your niche.",
  },
  {
    q: "Can I pause or cancel anytime?",
    a: "Yes, zero long-term contracts. Upgrade, pause, or cancel directly from your client portal before your next billing cycle.",
  },
];

/* --- Timecode Section Chip --- */
function TimecodeChip({ code, label }: { code: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffeaee]/[0.06] border border-[#ffeaee]/[0.14] text-xs">
      <span className={`${geistMono.className} text-[#ff4d6d] font-semibold`}>
        {code}
      </span>
      <span className="text-[#c0b0b3] font-medium">{label}</span>
    </div>
  );
}

/* --- Scroll Reveal --- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShow(true);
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
      className={`transition-all duration-700 will-change-transform ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function VideoEditorTemplateSevenShowcase() {
  /* Hero Showreel Pause State */
  const [reelPaused, setReelPaused] = useState(false);

  /* Problem Drop-Off Interactive State */
  const [dropSec, setDropSec] = useState(0);
  const [dropPlaying, setDropPlaying] = useState(false);

  /* Edit Lab Interactive Layers */
  const [activeLayers, setActiveLayers] = useState<string[]>(["hook"]);

  /* Services Interactive Tab */
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  /* Work Platform Filter */
  const [workFilter, setWorkFilter] = useState<PlatformFilter>("All");

  /* Pricing Billing Toggle */
  const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");

  /* FAQ & Modal */
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Growth");
  const [sent, setSent] = useState(false);

  /* Drop-Off Playhead Timer */
  useEffect(() => {
    if (!dropPlaying) return;
    const id = setInterval(() => {
      setDropSec((prev) => {
        if (prev >= 30) {
          setDropPlaying(false);
          return 30;
        }
        return prev + 1;
      });
    }, 180);
    return () => clearInterval(id);
  }, [dropPlaying]);

  const retentionRemaining =
    dropSec === 0
      ? 100
      : dropSec < 3
      ? Math.max(42, 100 - dropSec * 20)
      : dropSec < 12
      ? Math.max(19, 38 - Math.floor((dropSec - 3) * 2))
      : Math.max(8, 19 - Math.floor((dropSec - 12) * 0.6));

  /* Edit Lab Calculated Retention (base 31% + active layers) */
  const predictedRetention =
    31 +
    EDIT_LAYERS.reduce(
      (sum, l) => (activeLayers.includes(l.id) ? sum + l.boost : sum),
      0
    );

  const toggleLayer = (id: string) => {
    setActiveLayers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredWork =
    workFilter === "All"
      ? WORK_CARDS
      : WORK_CARDS.filter((w) => w.platform === workFilter);

  const activeService = SERVICES_TABS[activeServiceIdx];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openModal = (plan = "Growth") => {
    setSelectedPlan(plan);
    setSent(false);
    setModalOpen(true);
  };

  return (
    <div
      className={`min-h-screen bg-[#0a0607] text-[#f9f1f2] ${geist.className} selection:bg-[#ff4d6d] selection:text-white relative overflow-x-hidden`}
    >
      <style jsx global>{`
        @keyframes hookline-marquee-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes hookline-marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-hl-left {
          animation: hookline-marquee-left 34s linear infinite;
        }
        .animate-hl-right {
          animation: hookline-marquee-right 36s linear infinite;
        }
        .hl-paused {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* Top Marketplace Navbar */}
      <Navbar dark />

      {/* ================================================================= */}
      {/* HOOKLINE FLOATING PILL NAV */}
      {/* ================================================================= */}
      <div className="sticky top-4 z-40 max-w-4xl mx-auto px-4 mt-3">
        <div className="rounded-full bg-[#120a0c]/85 backdrop-blur-xl border border-[#ffeaee]/15 px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-[0_14px_45px_rgba(0,0,0,0.65)]">
          <button
            type="button"
            onClick={() => scrollTo("hl-hero")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="w-7 h-7 rounded-full bg-[#ff4d6d] text-white flex items-center justify-center text-[10px] shadow-[0_0_18px_rgba(255,77,109,0.6)]">
              ▶
            </span>
            <span
              className={`${bricolage.className} text-base sm:text-lg font-bold tracking-tight text-white`}
            >
              Hookline
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm text-[#c0b0b3]">
            {[
              { label: "Work", id: "hl-work" },
              { label: "Services", id: "hl-services" },
              { label: "Process", id: "hl-process" },
              { label: "Pricing", id: "hl-pricing" },
              { label: "FAQ", id: "hl-faq" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => openModal("Growth")}
            className="px-4 py-2 rounded-full bg-[#ff4d6d] hover:bg-[#ff6682] text-white text-xs font-bold shadow-[0_8px_24px_rgba(255,77,109,0.45)] transition-all active:scale-95 cursor-pointer"
          >
            Book a call
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* HERO SECTION + LIVE REEL STRIP */}
      {/* ================================================================= */}
      <section
        id="hl-hero"
        className="relative pt-14 sm:pt-20 pb-20 overflow-hidden"
      >
        {/* Ambient Velvet Coral Glow */}
        <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[760px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,77,109,0.28)_0%,rgba(194,23,58,0.14)_45%,rgba(10,6,7,0)_75%)] blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1f040b] border border-[#ff4d6d]/35 text-xs font-medium text-[#ffa3b4] mb-7">
            <span className="w-2 h-2 rounded-full bg-[#3ee08f] animate-pulse" />
            <span>Taking on new clients this month</span>
          </div>

          <h1
            className={`${bricolage.className} text-4xl sm:text-6xl lg:text-[74px] font-extrabold tracking-[-0.035em] leading-[1.03] text-[#f9f1f2]`}
          >
            Edits that stop the scroll
            <span
              className={`${instrumentSerif.className} italic font-normal block text-[#ffa3b4] mt-1`}
            >
              and keep them watching
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-lg text-[#c0b0b3] max-w-2xl mx-auto leading-relaxed">
            Send us raw footage. Get back Reels, TikToks and Shorts that hold
            attention — hooks, captions, pacing and sound, ready in 48 hours.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openModal("Growth")}
              className="px-7 py-3.5 rounded-full bg-[#ff4d6d] hover:bg-[#ff6682] text-white text-sm font-bold shadow-[0_12px_36px_-6px_rgba(255,77,109,0.6)] transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              Book a free strategy call ↗
            </button>
            <button
              type="button"
              onClick={() => scrollTo("hl-work")}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#ffeaee]/[0.06] hover:bg-[#ffeaee]/[0.12] border border-[#ffeaee]/15 text-sm font-semibold text-white transition-all cursor-pointer"
            >
              <span className="w-5 h-5 rounded-full bg-white text-[#0a0607] flex items-center justify-center text-[9px]">
                ▶
              </span>
              <span>See the work</span>
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <div className="flex -space-x-2.5">
              {HERO_AVATARS.map((src, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#0a0607] relative"
                >
                  <Image
                    src={src}
                    alt={`Creator ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-xs sm:text-sm text-[#c0b0b3]">
              <span className="text-[#ffd24a] mr-1.5">★★★★★</span>
              Rated <span className="text-white font-bold">4.9/5</span> by 120+
              creators &amp; brands
            </div>
          </div>
        </div>

        {/* Camera HUD + Live Moving Showreel Strip */}
        <div className="relative z-10 mt-14">
          {/* HUD Bar */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-4 flex flex-wrap items-center justify-between gap-3 text-[11px]">
            <div
              className={`${geistMono.className} flex items-center gap-3 text-[#968789]`}
            >
              <span className="inline-flex items-center gap-1.5 text-[#ff4d6d] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#ff4d6d] animate-pulse" />
                REC
              </span>
              <span>00:00:12:04</span>
              <span className="hidden sm:inline">4K · 24 FPS · ISO 800</span>
            </div>

            <button
              type="button"
              onClick={() => setReelPaused((p) => !p)}
              className={`${geistMono.className} px-3 py-1 rounded-full bg-[#120a0c] border border-[#ffeaee]/15 text-[#c0b0b3] hover:text-white cursor-pointer`}
            >
              {reelPaused ? "▶ Resume showreel" : "❚❚ Pause showreel"}
            </button>
          </div>

          <div className="relative overflow-hidden py-2">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#0a0607] to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#0a0607] to-transparent z-10" />
            <div
              className={`flex items-center gap-4 w-max animate-hl-left ${
                reelPaused ? "hl-paused" : ""
              }`}
            >
              {[...HERO_REELS, ...HERO_REELS].map((reel, idx) => (
                <div
                  key={`${reel.handle}-${idx}`}
                  className="relative w-[205px] sm:w-[230px] aspect-[9/15] rounded-[24px] overflow-hidden border border-[#ffeaee]/15 bg-[#120a0c] shrink-0 group shadow-xl"
                >
                  <Image
                    src={reel.img}
                    alt={reel.handle}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px]">
                    <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white font-semibold">
                      {reel.platform}
                    </span>
                    <span
                      className={`${geistMono.className} text-white/80 bg-black/50 px-2 py-0.5 rounded-full`}
                    >
                      {reel.time}
                    </span>
                  </div>

                  {/* Center Caption Hook */}
                  <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 text-center">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-[#ff4d6d] text-white text-xs font-extrabold uppercase tracking-tight shadow-lg -rotate-2">
                      {reel.hook}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      {reel.handle}
                    </span>
                    <span
                      className={`${geistMono.className} text-[#3ee08f] font-bold`}
                    >
                      ▶ {reel.views}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* TRUSTED BY LOGO STRIP */}
      {/* ================================================================= */}
      <section className="py-10 border-y border-[#ffeaee]/10 bg-[#120a0c]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs text-[#968789] mb-6">
            Trusted by creators and brands with{" "}
            <span className="text-white font-bold">48M+</span> combined
            followers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {BRAND_WORDMARKS.map((brand) => (
              <span
                key={brand}
                className="text-sm sm:text-base font-bold tracking-tight text-[#c0b0b3]/70 hover:text-white transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:03 THE PROBLEM — INTERACTIVE DROP-OFF SIMULATOR */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <Reveal className="max-w-2xl">
          <TimecodeChip code="00:03" label="The problem" />
          <h2
            className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]`}
          >
            Great content.{" "}
            <span
              className={`${instrumentSerif.className} italic font-normal text-[#ffa3b4]`}
            >
              Nobody stays
            </span>{" "}
            past second three.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#c0b0b3]">
            Most videos lose half their viewers in three seconds. Press play on
            a typical unedited video and watch it happen.
          </p>
        </Reveal>

        {/* Interactive Drop-Off Bar */}
        <div className="mt-10 rounded-[28px] bg-[#120a0c] border border-[#ffeaee]/12 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="text-xs text-[#968789]">Still watching</div>
              <div
                className={`${bricolage.className} text-4xl sm:text-5xl font-extrabold tabular-nums ${
                  retentionRemaining > 50 ? "text-[#3ee08f]" : "text-[#ff4d6d]"
                }`}
              >
                {retentionRemaining}%
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`${geistMono.className} text-xs text-[#c0b0b3]`}>
                0:{String(dropSec).padStart(2, "0")} / 0:30
              </span>
              <button
                type="button"
                onClick={() => {
                  if (dropSec >= 30) setDropSec(0);
                  setDropPlaying((p) => !p);
                }}
                className="px-5 py-2.5 rounded-full bg-[#ff4d6d] hover:bg-[#ff6682] text-white text-xs font-bold cursor-pointer"
              >
                {dropPlaying ? "Pause" : "▶ Play the drop-off"}
              </button>
            </div>
          </div>

          {/* Retention Curve Bar */}
          <div className="h-3 rounded-full bg-[#ffeaee]/10 overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-[#3ee08f] via-[#ffd24a] to-[#ff4d6d] transition-all duration-200"
              style={{ width: `${retentionRemaining}%` }}
            />
          </div>
          <div
            className={`${geistMono.className} flex justify-between text-[10px] text-[#968789] mb-8`}
          >
            <span>0:00</span>
            <span>0:10</span>
            <span>0:20</span>
            <span>0:30</span>
          </div>

          {/* 3 Clickable Jump Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DROP_POINTS.map((pt) => {
              const active = dropSec >= pt.sec;
              return (
                <button
                  key={pt.step}
                  type="button"
                  onClick={() => {
                    setDropPlaying(false);
                    setDropSec(pt.sec);
                  }}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#1f040b] border-[#ff4d6d]/55"
                      : "bg-[#ffeaee]/[0.03] border-[#ffeaee]/10 hover:border-[#ffeaee]/25"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span
                      className={`${geistMono.className} px-2 py-0.5 rounded-md bg-white/10 text-[#ffa3b4]`}
                    >
                      {pt.timeLabel}
                    </span>
                    <span className="text-[#ff4d6d] font-extrabold">
                      {pt.stat}{" "}
                      <span className="font-normal text-[#c0b0b3]">
                        {pt.statSub}
                      </span>
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">{pt.title}</h3>
                  <p className="mt-1.5 text-xs text-[#c0b0b3] leading-relaxed">
                    {pt.body}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:12 THE FIX — INTERACTIVE EDIT LAB */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-[#ffeaee]/10">
        <Reveal className="max-w-2xl mb-12">
          <TimecodeChip code="00:12" label="The fix" />
          <h2
            className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]`}
          >
            Same footage.{" "}
            <span
              className={`${instrumentSerif.className} italic font-normal text-[#3ee08f]`}
            >
              Completely different
            </span>{" "}
            video.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#c0b0b3]">
            Every layer of our edit earns one more second of attention. Switch
            them on and watch retention climb.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 5 Toggle Switches */}
          <div className="lg:col-span-7 space-y-3">
            {EDIT_LAYERS.map((layer) => {
              const on = activeLayers.includes(layer.id);
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => toggleLayer(layer.id)}
                  className={`w-full rounded-2xl p-4 sm:p-5 border flex items-center justify-between gap-4 text-left transition-all cursor-pointer ${
                    on
                      ? "bg-[#1f040b] border-[#ff4d6d]/55 shadow-lg"
                      : "bg-[#120a0c] border-[#ffeaee]/10 hover:border-[#ffeaee]/25"
                  }`}
                >
                  <div>
                    <div className="text-sm sm:text-base font-bold text-white">
                      {layer.title}
                    </div>
                    <div className="text-xs text-[#c0b0b3] mt-0.5">
                      {layer.desc}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`${geistMono.className} text-xs font-bold ${
                        on ? "text-[#3ee08f]" : "text-[#968789]"
                      }`}
                    >
                      +{layer.boost}%
                    </span>
                    <span
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                        on ? "bg-[#3ee08f] justify-end" : "bg-white/15 justify-start"
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                    </span>
                  </div>
                </button>
              );
            })}

            <div className="pt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveLayers(EDIT_LAYERS.map((l) => l.id))}
                className="px-5 py-2.5 rounded-full bg-[#3ee08f] text-[#0a0607] text-xs font-bold cursor-pointer"
              >
                Apply the full edit
              </button>
              <button
                type="button"
                onClick={() => setActiveLayers([])}
                className="px-5 py-2.5 rounded-full bg-white/10 text-white text-xs font-semibold cursor-pointer"
              >
                Back to raw
              </button>
            </div>
          </div>

          {/* Right Live Reactive Phone Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-[260px] sm:w-[290px] aspect-[9/16] rounded-[34px] overflow-hidden border-4 border-[#ffeaee]/15 bg-[#120a0c] shadow-2xl">
              <Image
                src="https://framerusercontent.com/images/Uzjz4wtpjzoLtT1fhAQAAxH6kc.jpg?width=3696&height=5544"
                alt="Edit lab creator preview"
                fill
                className={`object-cover transition-all duration-500 ${
                  activeLayers.includes("color")
                    ? "saturate-135 contrast-115"
                    : "saturate-60 contrast-90"
                } ${activeLayers.includes("cuts") ? "scale-110" : "scale-100"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45" />

              {/* Top Raw File Chip */}
              <div
                className={`${geistMono.className} absolute top-4 left-4 px-2.5 py-1 rounded-md bg-black/65 text-[10px] text-white/80`}
              >
                RAW_CLIP_014.MOV
              </div>

              {/* Hook Banner Overlay */}
              {activeLayers.includes("hook") && (
                <div className="absolute top-16 inset-x-4 rounded-xl bg-white text-[#0a0607] px-3 py-2 text-center text-xs font-extrabold shadow-xl">
                  I quit my job to post daily. Here&apos;s month 1.
                </div>
              )}

              {/* Animated Captions Overlay */}
              {activeLayers.includes("captions") && (
                <div className="absolute bottom-24 inset-x-4 text-center">
                  <span className="inline-block px-3 py-1 rounded-lg bg-[#ffd24a] text-[#0a0607] text-sm font-black uppercase tracking-tight shadow-lg">
                    nobody tells you THIS
                  </span>
                </div>
              )}

              {/* Sound Equalizer Indicator */}
              {activeLayers.includes("sound") && (
                <div className="absolute bottom-4 left-4 px-2.5 py-1 rounded-full bg-[#3ee08f]/20 border border-[#3ee08f]/50 text-[#3ee08f] text-[10px] font-mono">
                  ♫ SFX + Riser Active
                </div>
              )}

              {/* Social Icons */}
              <div className="absolute right-3 bottom-16 flex flex-col items-center gap-3 text-white text-xs font-bold">
                <div>♥ 24K</div>
                <div>✦ 1.2K</div>
                <div>➦ 860</div>
              </div>
            </div>

            {/* Predicted Retention Meter */}
            <div className="mt-5 w-full max-w-[290px] rounded-2xl bg-[#120a0c] border border-[#ffeaee]/12 p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#c0b0b3]">Predicted retention</span>
                <span
                  className={`${bricolage.className} text-xl font-extrabold text-[#3ee08f] tabular-nums`}
                >
                  {predictedRetention}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#3ee08f] transition-all duration-400"
                  style={{ width: `${predictedRetention}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:18 THE RESULTS — 4 STAT CARDS */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-[#ffeaee]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <TimecodeChip code="00:18" label="The results" />
            <h2
              className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white`}
            >
              Done-for-you editing that{" "}
              <span
                className={`${instrumentSerif.className} italic font-normal text-[#ffa3b4]`}
              >
                pays for itself
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#c0b0b3] max-w-sm">
            You film. We handle everything else — hooks, edits, captions,
            thumbnails and a posting plan.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[
            { label: "Average retention", val: "68%", body: "Viewers who stay well past the hook." },
            { label: "Videos delivered", val: "2,400+", body: "For creators, coaches, brands and agencies." },
            { label: "Engagement lift", val: "3.1×", body: "More comments, shares and saves. Not just views." },
            { label: "First edit in", val: "48h", body: "Send footage today. Review your edit in two days." },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-[26px] bg-[#120a0c] border border-[#ffeaee]/12 hover:border-[#ff4d6d]/50 p-6 transition-colors"
            >
              <div className="text-xs text-[#968789]">{s.label}</div>
              <div
                className={`${bricolage.className} mt-2 text-4xl sm:text-5xl font-extrabold text-white`}
              >
                {s.val}
              </div>
              <p className="mt-3 text-xs text-[#c0b0b3] leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:24 WHAT WE DO — INTERACTIVE SERVICES SWITCHER */}
      {/* ================================================================= */}
      <section
        id="hl-services"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-[#ffeaee]/10"
      >
        <div className="max-w-2xl mb-12">
          <TimecodeChip code="00:24" label="What we do" />
          <h2
            className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white`}
          >
            Everything between{" "}
            <span
              className={`${instrumentSerif.className} italic font-normal text-[#ffa3b4]`}
            >
              raw clip
            </span>{" "}
            and posted
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2.5">
            {SERVICES_TABS.map((srv, idx) => {
              const active = idx === activeServiceIdx;
              return (
                <button
                  key={srv.num}
                  type="button"
                  onClick={() => setActiveServiceIdx(idx)}
                  className={`w-full rounded-2xl p-5 text-left border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    active
                      ? "bg-[#1f040b] border-[#ff4d6d]/55"
                      : "bg-[#120a0c] border-[#ffeaee]/10 hover:border-[#ffeaee]/25"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`${geistMono.className} text-xs font-bold ${
                        active ? "text-[#ff4d6d]" : "text-[#968789]"
                      }`}
                    >
                      {srv.num}
                    </span>
                    <div>
                      <div className="text-base font-bold text-white">
                        {srv.title}
                      </div>
                      <div className="text-xs text-[#c0b0b3]">{srv.sub}</div>
                    </div>
                  </div>
                  <span className="text-[#ffa3b4]">→</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-[30px] bg-[#120a0c] border border-[#ffeaee]/12 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-[180px] aspect-[9/16] rounded-[24px] overflow-hidden border border-[#ffeaee]/15 shrink-0">
              <Image
                src="https://framerusercontent.com/images/8fvTm0I6hhdxcKQEba2vF58giE.jpg?width=4160&height=6240"
                alt={activeService.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-bold text-white">
                {activeService.platform}
              </div>
              <div className="absolute bottom-4 inset-x-3 text-center">
                <div className="inline-block px-2 py-0.5 rounded-md bg-[#ff4d6d] text-white text-[10px] font-extrabold uppercase">
                  {activeService.caption}
                </div>
                <div className="mt-1 text-[10px] text-white/80">
                  @{activeService.handle}
                </div>
              </div>
            </div>

            <div>
              <div
                className={`${geistMono.className} text-[10px] text-[#968789] uppercase tracking-widest`}
              >
                PREVIEW · 1080 × 1920 · 9:16
              </div>
              <h3
                className={`${bricolage.className} mt-2 text-2xl font-extrabold text-white`}
              >
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#c0b0b3] leading-relaxed">
                {activeService.desc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeService.chips.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1 rounded-full bg-[#ffeaee]/[0.07] border border-[#ffeaee]/15 text-xs text-[#ffa3b4]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:31 SELECTED WORK — FILTERABLE PORTFOLIO GRID */}
      {/* ================================================================= */}
      <section
        id="hl-work"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-[#ffeaee]/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <TimecodeChip code="00:31" label="Selected work" />
            <h2
              className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white`}
            >
              Real videos.{" "}
              <span
                className={`${instrumentSerif.className} italic font-normal text-[#3ee08f]`}
              >
                Real numbers.
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#120a0c] border border-[#ffeaee]/12">
            {(["All", "Reels", "TikTok", "Shorts"] as PlatformFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setWorkFilter(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    workFilter === tab
                      ? "bg-[#ff4d6d] text-white"
                      : "text-[#c0b0b3] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredWork.map((card) => (
            <div
              key={card.id}
              className="group relative aspect-[9/14] rounded-[24px] overflow-hidden border border-[#ffeaee]/12 bg-[#120a0c] shadow-lg"
            >
              <Image
                src={card.cover}
                alt={card.handle}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/35" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-black/65 text-white font-semibold">
                  {card.platform}
                </span>
                <span
                  className={`${geistMono.className} px-2.5 py-0.5 rounded-full bg-[#3ee08f]/20 text-[#3ee08f] font-bold`}
                >
                  {card.result}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-lg font-extrabold text-white">
                  {card.views}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden relative ring-1 ring-white/40">
                    <Image
                      src={card.avatar}
                      alt={card.handle}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-xs text-[#c0b0b3]">@{card.handle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:38 CASE STUDIES — BEFORE / AFTER BARS */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-[#ffeaee]/10">
        <div className="max-w-2xl mb-14">
          <TimecodeChip code="00:38" label="Case studies" />
          <h2
            className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white`}
          >
            We don&apos;t just make it look good.{" "}
            <span
              className={`${instrumentSerif.className} italic font-normal text-[#ffa3b4]`}
            >
              We make it work.
            </span>
          </h2>
        </div>

        <div className="space-y-6">
          {CASE_STUDIES.map((cs) => (
            <Reveal key={cs.index}>
              <div className="rounded-[30px] bg-[#120a0c] border border-[#ffeaee]/12 p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden relative ring-2 ring-[#ff4d6d]/50">
                        <Image
                          src={cs.avatar}
                          alt={cs.client}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-sm font-bold text-white">
                        {cs.client}{" "}
                        <span className="text-[#968789] font-normal">
                          · {cs.niche}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`${geistMono.className} text-xs text-[#968789]`}
                    >
                      {cs.index}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span
                      className={`${bricolage.className} text-5xl sm:text-6xl font-extrabold text-[#3ee08f]`}
                    >
                      {cs.metric}
                    </span>
                    <span className="text-base sm:text-lg text-[#f9f1f2] font-semibold">
                      {cs.metricLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-sm sm:text-base text-[#c0b0b3] leading-relaxed">
                    {cs.story}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cs.pills.map((p) => (
                      <span
                        key={p}
                        className={`${geistMono.className} px-3 py-1 rounded-full bg-white/[0.06] text-xs text-white/85`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  {/* Before / After Bar */}
                  <div className="mt-6 pt-5 border-t border-[#ffeaee]/10 space-y-2.5">
                    <div className="text-xs text-[#968789]">{cs.baCaption}</div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-12 text-[#968789]">Before</span>
                      <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#968789] rounded-full"
                          style={{ width: `${cs.beforePct}%` }}
                        />
                      </div>
                      <span className={`${geistMono.className} w-12 text-right text-[#c0b0b3]`}>
                        {cs.before}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-12 text-[#3ee08f] font-bold">After</span>
                      <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#3ee08f] rounded-full"
                          style={{ width: `${cs.afterPct}%` }}
                        />
                      </div>
                      <span className={`${geistMono.className} w-12 text-right text-[#3ee08f] font-bold`}>
                        {cs.after}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Phone Preview + Floating Stickers */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-[210px] aspect-[9/15] rounded-[26px] overflow-hidden border border-[#ffeaee]/20 shadow-2xl">
                    <Image
                      src={cs.phoneImg}
                      alt={cs.client}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
                    <div className="absolute bottom-4 inset-x-3 text-center">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-white text-[#0a0607] text-xs font-extrabold">
                        {cs.phoneCaption}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {cs.stickers.map((st) => (
                      <span
                        key={st}
                        className="px-3 py-1 rounded-full bg-[#1f040b] border border-[#ff4d6d]/35 text-[11px] font-semibold text-[#ffa3b4]"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:45 PROCESS — 3 VISUAL STEPS */}
      {/* ================================================================= */}
      <section
        id="hl-process"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-[#ffeaee]/10"
      >
        <div className="max-w-2xl mb-12">
          <TimecodeChip code="00:45" label="How it works" />
          <h2
            className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white`}
          >
            From raw clips to{" "}
            <span
              className={`${instrumentSerif.className} italic font-normal text-[#3ee08f]`}
            >
              ready to post
            </span>{" "}
            in three steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="rounded-[28px] bg-[#120a0c] border border-[#ffeaee]/12 p-7 flex flex-col justify-between">
            <div>
              <span className={`${geistMono.className} text-xs text-[#ff4d6d] font-bold`}>
                01
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">
                Send your footage
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#c0b0b3]">
                Upload raw clips from your phone or laptop. Have an idea? Add a
                voice note.
              </p>
            </div>
            <div className="mt-6 space-y-2.5 text-xs">
              {[
                { f: "IMG_4021.MOV", st: "✓", pct: 100 },
                { f: "IMG_4022.MOV", st: "✓", pct: 100 },
                { f: "voice-note.m4a", st: "64%", pct: 64 },
              ].map((row) => (
                <div
                  key={row.f}
                  className="rounded-xl bg-white/[0.04] p-2.5 border border-white/10"
                >
                  <div className={`${geistMono.className} flex justify-between text-[11px] mb-1.5`}>
                    <span>{row.f}</span>
                    <span className="text-[#3ee08f]">{row.st}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#3ee08f]"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div className="rounded-[28px] bg-[#120a0c] border border-[#ffeaee]/12 p-7 flex flex-col justify-between">
            <div>
              <span className={`${geistMono.className} text-xs text-[#ff4d6d] font-bold`}>
                02
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">
                We edit for retention
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#c0b0b3]">
                Your editor writes the hook, cuts the story and adds captions,
                motion and sound.
              </p>
            </div>
            <div className="mt-6 rounded-xl bg-[#0a0607] border border-white/10 p-4 space-y-2">
              <div className={`${geistMono.className} flex justify-between text-[10px] text-[#968789]`}>
                <span>00:00</span>
                <span>00:10</span>
                <span>00:20</span>
                <span>00:30</span>
              </div>
              <div className="h-6 rounded-md bg-[#ff4d6d]/30 border border-[#ff4d6d] px-2 flex items-center text-[10px] font-bold text-white w-1/3">
                HOOK
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                <div className="h-5 rounded-sm bg-white/15" />
                <div className="h-5 rounded-sm bg-white/20" />
                <div className="h-5 rounded-sm bg-white/15" />
                <div className="h-5 rounded-sm bg-white/25" />
              </div>
              <div className="h-4 rounded-sm bg-[#ffd24a]/25 border border-[#ffd24a]/50 w-5/6" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="rounded-[28px] bg-[#120a0c] border border-[#ffeaee]/12 p-7 flex flex-col justify-between">
            <div>
              <span className={`${geistMono.className} text-xs text-[#ff4d6d] font-bold`}>
                03
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">
                Approve, post, grow
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#c0b0b3]">
                Approve in one click and get files ready for every platform.
              </p>
            </div>
            <div className="mt-6 rounded-xl bg-[#0a0607] border border-white/10 p-4">
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className={`${geistMono.className} text-[#968789]`}>
                  LAST 30 DAYS
                </span>
                <span className="text-[#3ee08f] font-bold">▲ 212%</span>
              </div>
              <div className={`${bricolage.className} text-2xl font-extrabold text-white mb-3`}>
                1.48M views
              </div>
              <Image
                src="https://framerusercontent.com/images/MuWIYTMCicvg1oTSZhaOTUI13o.svg?width=400&height=88"
                alt="Views growth chart"
                width={320}
                height={70}
                unoptimized
                className="w-full h-14 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:52 TESTIMONIALS — 2-ROW OPPOSING MARQUEE */}
      {/* ================================================================= */}
      <section className="py-24 border-t border-[#ffeaee]/10 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mb-14">
          <TimecodeChip code="00:52" label="Testimonials" />
          <h2
            className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white`}
          >
            What clients say{" "}
            <span
              className={`${instrumentSerif.className} italic font-normal text-[#ffa3b4]`}
            >
              after month one
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden">
            <div className="flex gap-4 w-max animate-hl-left">
              {[...TESTIMONIALS_ROW_1, ...TESTIMONIALS_ROW_1].map((t, i) => (
                <div
                  key={`r1-${i}`}
                  className="w-[340px] sm:w-[390px] rounded-2xl bg-[#120a0c] border border-[#ffeaee]/12 p-6 shrink-0 flex flex-col justify-between"
                >
                  <p className="text-sm text-[#f9f1f2] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#ffeaee]/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full overflow-hidden relative">
                        <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{t.name}</div>
                        <div className="text-[11px] text-[#968789]">{t.role}</div>
                      </div>
                    </div>
                    <span className={`${geistMono.className} px-2.5 py-1 rounded-full bg-[#3ee08f]/15 text-[#3ee08f] text-[10px] font-bold`}>
                      {t.result}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="flex gap-4 w-max animate-hl-right">
              {[...TESTIMONIALS_ROW_2, ...TESTIMONIALS_ROW_2].map((t, i) => (
                <div
                  key={`r2-${i}`}
                  className="w-[340px] sm:w-[390px] rounded-2xl bg-[#120a0c] border border-[#ffeaee]/12 p-6 shrink-0 flex flex-col justify-between"
                >
                  <p className="text-sm text-[#f9f1f2] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#ffeaee]/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full overflow-hidden relative">
                        <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{t.name}</div>
                        <div className="text-[11px] text-[#968789]">{t.role}</div>
                      </div>
                    </div>
                    <span className={`${geistMono.className} px-2.5 py-1 rounded-full bg-[#3ee08f]/15 text-[#3ee08f] text-[10px] font-bold`}>
                      {t.result}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 00:58 PRICING WITH MONTHLY / QUARTERLY (-15%) TOGGLE */}
      {/* ================================================================= */}
      <section
        id="hl-pricing"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-24 border-t border-[#ffeaee]/10"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <TimecodeChip code="00:58" label="Pricing" />
          <h2
            className={`${bricolage.className} mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white`}
          >
            Simple plans.{" "}
            <span
              className={`${instrumentSerif.className} italic font-normal text-[#ffa3b4]`}
            >
              No contracts.
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#c0b0b3]">
            Pick a monthly volume. Upgrade, pause or cancel anytime. Unlimited
            revisions on every plan.
          </p>

          {/* Billing Switcher */}
          <div className="mt-7 inline-flex items-center gap-1 p-1 rounded-full bg-[#120a0c] border border-[#ffeaee]/15">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                billing === "monthly"
                  ? "bg-white text-[#0a0607]"
                  : "text-[#c0b0b3] hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("quarterly")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                billing === "quarterly"
                  ? "bg-white text-[#0a0607]"
                  : "text-[#c0b0b3] hover:text-white"
              }`}
            >
              <span>Quarterly</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#3ee08f] text-[#0a0607] text-[10px] font-extrabold">
                −15%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan) => {
            const price =
              billing === "monthly" ? plan.monthly : plan.quarterly;
            return (
              <div
                key={plan.id}
                className={`rounded-[30px] p-8 flex flex-col justify-between border transition-all ${
                  plan.popular
                    ? "bg-gradient-to-b from-[#250710] via-[#15080b] to-[#120a0c] border-[#ff4d6d]/60 shadow-[0_24px_70px_-15px_rgba(255,77,109,0.3)]"
                    : "bg-[#120a0c] border-[#ffeaee]/12"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="px-3 py-1 rounded-full bg-[#ff4d6d] text-white text-[10px] font-bold uppercase tracking-wider">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-[#c0b0b3]">{plan.desc}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span
                      className={`${bricolage.className} text-5xl font-extrabold text-white tabular-nums`}
                    >
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#968789]">/ month</span>
                  </div>
                  <div className={`${geistMono.className} text-[11px] text-[#ffa3b4] mt-1`}>
                    {plan.note}
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(plan.name)}
                    className={`mt-6 w-full py-3 rounded-full text-sm font-bold transition-all cursor-pointer ${
                      plan.popular
                        ? "bg-[#ff4d6d] hover:bg-[#ff6682] text-white shadow-lg"
                        : "bg-white/10 hover:bg-white text-white hover:text-[#0a0607]"
                    }`}
                  >
                    Get started
                  </button>

                  <ul className="mt-7 pt-6 border-t border-[#ffeaee]/10 space-y-3 text-sm text-[#f9f1f2]/90">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <span className="text-[#3ee08f] font-bold">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* FAQ & FOOTER */}
      {/* ================================================================= */}
      <section
        id="hl-faq"
        className="max-w-4xl mx-auto px-4 sm:px-6 py-20 border-t border-[#ffeaee]/10"
      >
        <h2
          className={`${bricolage.className} text-3xl sm:text-5xl font-extrabold text-white text-center mb-12`}
        >
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-[#120a0c] border border-[#ffeaee]/12 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white">
                    {faq.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold transition-transform ${
                      open
                        ? "bg-[#ff4d6d] text-white rotate-45"
                        : "bg-white/10 text-[#ffa3b4]"
                    }`}
                  >
                    +
                  </span>
                </button>
                {open && (
                  <div className="px-6 pb-5 text-sm text-[#c0b0b3] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-12 border-t border-[#ffeaee]/10 text-center">
        <h2
          className={`${bricolage.className} text-3xl sm:text-5xl font-extrabold text-white`}
        >
          Ready for edits that{" "}
          <span
            className={`${instrumentSerif.className} italic font-normal text-[#ffa3b4]`}
          >
            hold attention?
          </span>
        </h2>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => openModal("Growth")}
            className="px-8 py-4 rounded-full bg-[#ff4d6d] hover:bg-[#ff6682] text-white text-sm font-bold shadow-[0_12px_36px_rgba(255,77,109,0.5)] cursor-pointer"
          >
            Book a free strategy call ↗
          </button>
        </div>
        <div className="mt-12 pt-6 border-t border-[#ffeaee]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#968789]">
          <span>© 2026 Hookline · Short-form video editing agency</span>
          <span>First edit delivered in 48 hours</span>
        </div>
      </footer>

      {/* Strategy Call Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#120a0c] border border-[#ff4d6d]/40 p-7 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-[#ff4d6d] text-white font-bold cursor-pointer"
            >
              ×
            </button>
            {!sent ? (
              <div>
                <span className="text-xs font-bold text-[#ff4d6d] uppercase tracking-wider">
                  Hookline Strategy Call
                </span>
                <h3
                  className={`${bricolage.className} mt-2 text-2xl font-extrabold text-white`}
                >
                  Let&apos;s plan your first 48h edit
                </h3>
                <p className="mt-1 text-xs text-[#c0b0b3]">
                  Selected plan:{" "}
                  <span className="text-[#3ee08f] font-bold">{selectedPlan}</span>
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="mt-5 space-y-3.5"
                >
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0607] border border-[#ffeaee]/15 text-sm text-white focus:outline-hidden focus:border-[#ff4d6d]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="you@brand.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0607] border border-[#ffeaee]/15 text-sm text-white focus:outline-hidden focus:border-[#ff4d6d]"
                  />
                  <textarea
                    rows={3}
                    placeholder="Share your social handle and monthly goal..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0607] border border-[#ffeaee]/15 text-sm text-white focus:outline-hidden focus:border-[#ff4d6d]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#ff4d6d] hover:bg-[#ff6682] text-white text-sm font-bold cursor-pointer"
                  >
                    Book My Strategy Call ↗
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-[#3ee08f]/20 text-[#3ee08f] flex items-center justify-center mx-auto text-xl font-bold mb-3">
                  ✓
                </div>
                <h4 className="text-xl font-bold text-white">You&apos;re in!</h4>
                <p className="mt-1.5 text-xs text-[#c0b0b3]">
                  We&apos;ll send your calendar link for {selectedPlan} within a
                  few hours.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-5 px-6 py-2 rounded-full bg-white text-[#0a0607] text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <FramerBadge />
    </div>
  );
}

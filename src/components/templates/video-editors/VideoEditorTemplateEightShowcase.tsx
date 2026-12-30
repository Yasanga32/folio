"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useRef, useEffect } from "react";
import { Geist, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-recut-geist",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-recut-inter",
});

/* -------------------------------------------------------------------------- */
/*                                 ASSET URLS                                 */
/* -------------------------------------------------------------------------- */

const LOGO_DARK =
  "https://framerusercontent.com/images/3jgHI5j2Unatu5BX56rC2K40zZY.png?width=2000&height=2000";
const LOGO_MARK =
  "https://framerusercontent.com/images/lt6UJgXaxx17LtAtR7lhG0bivBc.png?width=2000&height=2000";
const LOGO_LIGHT =
  "https://framerusercontent.com/images/2Bm1r8oWSudaLw9nC2FBQPytAc.png?width=2000&height=2000";

const HERO_VIDEOS = [
  {
    id: "v1",
    src: "https://framerusercontent.com/assets/Gc4VfslGPTg7wQNByTWAY8yArGA.mp4",
    title: "Creator Documentary Edit",
    tag: "YouTube Long-Form",
    views: "1.4M Views",
  },
  {
    id: "v2",
    src: "https://framerusercontent.com/assets/WLEO8L1zElLNhljZ3LfKhLURXO8.mp4",
    title: "High-Retention Breakdown",
    tag: "YouTube Essay",
    views: "890K Views",
  },
  {
    id: "v3",
    src: "https://framerusercontent.com/assets/s8JxXH76eZpi3V62o9eCt3Pgzdg.mp4",
    title: "Brand Story & Pacing Reel",
    tag: "Commercial Edit",
    views: "2.1M Views",
  },
  {
    id: "v4",
    src: "https://framerusercontent.com/assets/wv2l0ajYxbg4xiK26YrIJSyDAw.mp4",
    title: "Founder Podcast Highlights",
    tag: "Podcast Video",
    views: "640K Views",
  },
  {
    id: "v5",
    src: "https://framerusercontent.com/assets/wYmNzG9GD4XXVbNeP4FLa814I.mp4",
    title: "Dynamic Kinetic Cut",
    tag: "Short-Form Hook",
    views: "3.2M Views",
  },
];

const TOP_CLIENTS = [
  {
    name: "Callum Ashford",
    role: "Bestselling Author",
    image:
      "https://framerusercontent.com/images/EAjPsGodqnXchdZsRtcLW6CZcRQ.jpg?width=7952&height=5304",
  },
  {
    name: "Danny Leeman",
    role: "Finance YouTuber",
    image:
      "https://framerusercontent.com/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg?width=3648&height=3648",
  },
  {
    name: "Elliot Nakamura",
    role: "TikToker",
    image:
      "https://framerusercontent.com/images/UkAdV4s1ebvMANwEaXlD7Zvi9ro.jpg?width=2555&height=2300",
  },
  {
    name: "Eze Wonder",
    role: "Gaming Creator",
    image:
      "https://framerusercontent.com/images/fsAMRKVjYvMTckqoBxL7tnhZ4Y.jpg?width=4000&height=6000",
  },
  {
    name: "Dollar Diary",
    role: "Business Podcast",
    image:
      "https://framerusercontent.com/images/H1PdXJcM55j00tbsUXii9AmzZzQ.jpg?width=4773&height=3580",
  },
  {
    name: "Jenco Properties",
    role: "Real Estate Agents",
    image:
      "https://framerusercontent.com/images/moO9pZbrsunRZfPGDpFWDmH5wA.jpg?width=3496&height=4656",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Long-Form Video Editing",
    description:
      "Professional editing for YouTube videos, interviews, podcasts, and more. Every cut is made with retention in mind, so viewers stay longer, subscribe faster, and come back for more.",
    features: [
      "YouTube Video Editing",
      "Podcast Video Editing",
      "Online Course Editing",
      "Brand Promotional Videos",
    ],
    video:
      "https://framerusercontent.com/assets/s8JxXH76eZpi3V62o9eCt3Pgzdg.mp4",
  },
  {
    number: "02",
    title: "Short-Form Video Editing",
    description:
      "Scroll-stopping vertical videos engineered for TikTok, Instagram Reels, and YouTube Shorts. Punchy hooks, rhythmic pacing, and crisp captions that maximize completion rate.",
    features: [
      "TikTok & Reels Editing",
      "YouTube Shorts",
      "Custom Dynamic Captions",
      "Hook & Retention Pacing",
    ],
    video:
      "https://framerusercontent.com/assets/wYmNzG9GD4XXVbNeP4FLa814I.mp4",
  },
  {
    number: "03",
    title: "Thumbnail Design",
    description:
      "Click-worthy thumbnails built on visual hierarchy, curiosity gaps, and bold contrast. Designed to stand out in crowded feeds and lift your click-through rate from day one.",
    features: [
      "High-CTR YouTube Thumbnails",
      "A/B Concept Variations",
      "Consistent Channel Branding",
      "Custom Photo Compositing",
    ],
    video:
      "https://framerusercontent.com/assets/Gc4VfslGPTg7wQNByTWAY8yArGA.mp4",
  },
  {
    number: "04",
    title: "Motion Graphics",
    description:
      "Bespoke 2D and 3D motion graphics that elevate complex ideas into effortless visual storytelling. From kinetic typography to data callouts and branded lower thirds.",
    features: [
      "Kinetic Typography",
      "Animated Data Callouts",
      "Custom Lower Thirds & Intros",
      "Branded Transition Packs",
    ],
    video:
      "https://framerusercontent.com/assets/WLEO8L1zElLNhljZ3LfKhLURXO8.mp4",
  },
  {
    number: "05",
    title: "Content Repurposing",
    description:
      "Multiply the ROI of every recording. We extract the highest-impact moments from your podcasts, webinars, and YouTube uploads and transform them into multi-platform clips.",
    features: [
      "Podcast-to-Shorts Pipeline",
      "Multi-Platform Aspect Framing",
      "Highlight Reel Extraction",
      "Weekly Clip Libraries",
    ],
    video:
      "https://framerusercontent.com/assets/wv2l0ajYxbg4xiK26YrIJSyDAw.mp4",
  },
  {
    number: "06",
    title: "App/Software Promo Video",
    description:
      "Crisp, conversion-focused launch trailers and UI walkthroughs that simplify complex SaaS products, spotlight key features, and turn curious visitors into paying users.",
    features: [
      "SaaS Launch Trailers",
      "Animated UI Walkthroughs",
      "Feature Release Videos",
      "Landing Page Hero Demos",
    ],
    video:
      "https://framerusercontent.com/assets/qTcreuRwhWEa2wzK2uIADrtSj0.mp4",
  },
];

const TIMECODES = [
  "00:00",
  "00:10",
  "00:15",
  "00:20",
  "00:30",
  "00:40",
  "00:50",
  "01:00",
  "01:10",
  "01:20",
  "01:30",
  "01:40",
  "01:50",
  "02:00",
  "02:10",
  "02:20",
];

const TIMELINE_TRACKS = [
  {
    id: "V1",
    color: "#b400f5",
    bgTint: "rgba(180, 0, 245, 0.14)",
    borderTint: "rgba(180, 0, 245, 0.45)",
    direction: "left" as const,
    duration: 42,
    items: [
      {
        title: "YouTube Creators",
        desc: "Publish engaging long-form videos without the editing bottleneck.",
      },
      {
        title: "TikToker Influencers",
        desc: "Create scroll-stopping short videos that boost reach and engagement.",
      },
      {
        title: "Reels Creators",
        desc: "Turn ideas into high-performing Instagram Reels effortlessly.",
      },
      {
        title: "Instagram Influencers",
        desc: "Elevate your content quality to grow and monetize your audience.",
      },
      {
        title: "Podcast Hosts",
        desc: "Repurpose episodes into engaging videos for all platforms.",
      },
      {
        title: "Twitch Streamers",
        desc: "Turn streams into highlight clips that grow your fanbase.",
      },
      {
        title: "Personal Vloggers",
        desc: "Share your story with polished, cinematic edits.",
      },
      {
        title: "Course Creators",
        desc: "Turn your knowledge into polished, professional videos.",
      },
    ],
  },
  {
    id: "V2",
    color: "#2c9143",
    bgTint: "rgba(44, 145, 67, 0.15)",
    borderTint: "rgba(44, 145, 67, 0.45)",
    direction: "right" as const,
    duration: 48,
    items: [
      {
        title: "LinkedIn Influencers",
        desc: "Build authority with clean, impactful professional content.",
      },
      {
        title: "X (Twitter) Creators",
        desc: "Transform ideas into engaging video content for your audience.",
      },
      {
        title: "Personal Brands",
        desc: "Build a strong online presence with consistent, high-quality videos.",
      },
      {
        title: "Online Coaches",
        desc: "Deliver value-packed content that attracts and converts clients.",
      },
      {
        title: "Real Estate Agencies",
        desc: "Showcase properties with high-converting video presentations.",
      },
      {
        title: "E-commerce Brands",
        desc: "Drive sales with product-focused, conversion-driven videos.",
      },
      {
        title: "SaaS Companies",
        desc: "Explain your product clearly with engaging promo and demo videos.",
      },
      {
        title: "Startup Owners",
        desc: "Stand out with compelling storytelling and brand-driven video content.",
      },
    ],
  },
  {
    id: "A1",
    color: "#eb5600",
    bgTint: "rgba(235, 86, 0, 0.16)",
    borderTint: "rgba(235, 86, 0, 0.5)",
    direction: "left" as const,
    duration: 45,
    items: [
      {
        title: "Restaurants & Cafes",
        desc: "Attract customers with mouth-watering, visually engaging videos.",
      },
      {
        title: "Local Small Businesses",
        desc: "Promote your services with professional, attention-grabbing content.",
      },
      {
        title: "Travel Agencies",
        desc: "Inspire bookings with cinematic destination and experience videos.",
      },
      {
        title: "Corporate Businesses",
        desc: "Communicate your brand with polished, professional video content.",
      },
      {
        title: "Digital Marketing Agencies",
        desc: "Deliver better results for clients with high-quality video assets.",
      },
      {
        title: "Content Marketing Teams",
        desc: "Scale content production without sacrificing quality.",
      },
      {
        title: "Social Media Managers",
        desc: "Keep your clients consistent with ready-to-publish video content.",
      },
      {
        title: "Advertising Agencies",
        desc: "Enhance campaigns with high-converting video creatives.",
      },
    ],
  },
  {
    id: "A2",
    color: "#e00791",
    bgTint: "rgba(224, 7, 145, 0.14)",
    borderTint: "rgba(224, 7, 145, 0.45)",
    direction: "right" as const,
    duration: 50,
    items: [
      {
        title: "Influencer Marketing Agencies",
        desc: "Maximize campaign impact with polished creator content.",
      },
      {
        title: "Event Organizers",
        desc: "Capture and promote events with engaging highlight videos.",
      },
      {
        title: "Conference Hosts",
        desc: "Turn events into valuable, shareable content assets.",
      },
      {
        title: "Wellness Brands",
        desc: "Build trust with calming, aesthetic, and informative videos.",
      },
      {
        title: "Luxury Brands",
        desc: "Reflect premium quality through sleek, high-end video content.",
      },
      {
        title: "Hospitality Brands",
        desc: "Showcase experiences that attract and convert guests.",
      },
      {
        title: "Webinar Hosts",
        desc: "Repurpose webinars into engaging, bite-sized content.",
      },
      {
        title: "Non-Profits & NGOs",
        desc: "Tell impactful stories that inspire action and support.",
      },
    ],
  },
];

const PORTFOLIO_TABS = [
  "All Projects",
  "Long-Form Video Editing",
  "Short-Form Video Editing",
  "Thumbnail Design",
  "Motion Graphics",
  "Content Repurposing",
  "App/Software Promo Video",
] as const;

type PortfolioTab = (typeof PORTFOLIO_TABS)[number];

const PORTFOLIO_ITEMS: {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioTab, "All Projects">;
  src: string;
  metric: string;
}[] = [
  {
    id: "p1",
    title: "Founder Podcast Documentary",
    client: "Dollar Diary",
    category: "Long-Form Video Editing",
    src: "https://framerusercontent.com/assets/wv2l0ajYxbg4xiK26YrIJSyDAw.mp4",
    metric: "68% Avg Retention",
  },
  {
    id: "p2",
    title: "Deep-Dive Finance Breakdown",
    client: "Danny Leeman",
    category: "Long-Form Video Editing",
    src: "https://framerusercontent.com/assets/WLEO8L1zElLNhljZ3LfKhLURXO8.mp4",
    metric: "1.2M Views",
  },
  {
    id: "p3",
    title: "FlowDesk Product Launch",
    client: "FlowDesk SaaS",
    category: "App/Software Promo Video",
    src: "https://framerusercontent.com/assets/qTcreuRwhWEa2wzK2uIADrtSj0.mp4",
    metric: "2.8x Signups",
  },
  {
    id: "p4",
    title: "High-Velocity Reel Hook",
    client: "Elliot Nakamura",
    category: "Short-Form Video Editing",
    src: "https://framerusercontent.com/assets/KHODEPJSoGeVRZsHoHzgyosms.mp4",
    metric: "3.4M Plays",
  },
  {
    id: "p5",
    title: "Kinetic Motion Identity",
    client: "Nova Essentials",
    category: "Motion Graphics",
    src: "https://framerusercontent.com/assets/NAq8ILpOZKJK1UF9b9GUIJwJE.mp4",
    metric: "3.8x ROAS",
  },
  {
    id: "p6",
    title: "Multi-Angle Clip Pipeline",
    client: "Callum Ashford",
    category: "Content Repurposing",
    src: "https://framerusercontent.com/assets/f2s7RjvJN2KloTGAg6A3MZUx7kQ.mp4",
    metric: "24 Clips / Ep",
  },
  {
    id: "p7",
    title: "Creator Channel Relaunch",
    client: "Eze Wonder",
    category: "Thumbnail Design",
    src: "https://framerusercontent.com/assets/Gc4VfslGPTg7wQNByTWAY8yArGA.mp4",
    metric: "11.4% CTR",
  },
  {
    id: "p8",
    title: "Luxury Listing Showcase",
    client: "Jenco Properties",
    category: "Motion Graphics",
    src: "https://framerusercontent.com/assets/zg1AFhwxVeKWHuNkDzXmLuI9io.mp4",
    metric: "4.1x Inquiries",
  },
  {
    id: "p9",
    title: "Viral Short-Form Cutdown",
    client: "James Benjamin",
    category: "Short-Form Video Editing",
    src: "https://framerusercontent.com/assets/kIfZyf3GzyOrPgcjJNOS2EOlZN4.mp4",
    metric: "1.9M Reach",
  },
];

const CASE_STUDIES = [
  {
    id: "cs1",
    title: "High-Converting Video Ads for an E-commerce Brand",
    subtitle:
      "Created performance-driven ads focused on conversions and clicks.",
    image:
      "https://framerusercontent.com/images/UoUjVlWXwfPTddvJPj8wtWR7Ws.png?width=1280&height=720",
    metrics: [
      { value: "3.8x+", label: "ROAS Increase" },
      { value: "2.4M+", label: "Impressions" },
    ],
    challenge:
      "Nova Essentials was burning ad spend on static creatives and slow-paced UGC that failed to stop the scroll in the first 2 seconds.",
    solution:
      "We engineered 18 modular hook variations with rapid visual pattern interrupts, crisp motion-graphic benefit callouts, and punchy sound design tailored for Meta and TikTok placements.",
    outcome:
      "Return on ad spend jumped 3.8x within 30 days while generating over 2.4M qualified impressions and cutting CPA by 41%.",
  },
  {
    id: "cs2",
    title: "Explainer Videos That Simplify Complex SaaS Products",
    subtitle: "Clear, engaging edits designed to educate and convert users.",
    image:
      "https://framerusercontent.com/images/0iiYWZGjGZWAgntrCFhhgo1kOg.png?width=1280&height=720",
    metrics: [
      { value: "2.8x+", label: "Registrations" },
      { value: "35%+", label: "Conversion Lift" },
    ],
    challenge:
      "FlowDesk had a powerful workflow platform, but prospects bounced off the homepage because written copy couldn't convey how fast the product actually felt.",
    solution:
      "We rebuilt their product narrative into a 75-second kinetic UI explainer plus 6 micro-feature clips with smooth cursor choreography, zoom focal points, and clean voiceover pacing.",
    outcome:
      "Homepage registrations climbed 2.8x and overall trial-to-signup conversion lifted by 35%+ in the first quarter.",
  },
];

const OTHER_EDITORS_CONS = [
  "Generic, template-style edits",
  "Inconsistent quality across videos",
  "Slow turnaround times with delays",
  "Limited scalability with no workflow",
  "Complicated back-and-forth communication",
];

const RECUT_PROS = [
  "Custom edits optimized for views & conversion",
  "Consistent, high-quality editing every time",
  "Fast 24–48 hour average delivery",
  "Built to scale with your content",
  "Simple, streamlined workflow",
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn about your content, goals, and style to ensure every edit aligns with your vision.",
    icon: "video" as const,
  },
  {
    number: "02",
    title: "Submission",
    description:
      "Upload your footage and requirements—we make it easy to get started.",
    icon: "upload" as const,
  },
  {
    number: "03",
    title: "Editing",
    description:
      "Our team edits your video with precision, pacing, and performance in mind.",
    icon: "scissors" as const,
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Receive your finished video, request revisions if needed, and publish with confidence.",
    icon: "send" as const,
  },
];

const TESTIMONIALS = [
  {
    variant: "small" as const,
    quote:
      "“The quality and speed are unmatched. Our content output has doubled, and engagement has improved across all platforms.”",
    name: "James Benjamin",
    role: "YouTuber",
    image:
      "https://framerusercontent.com/images/MmGrf8ysKLgt7WYL0OdoM7ZbOQ.jpg?width=6000&height=4000",
  },
  {
    variant: "large" as const,
    quote:
      '"My watch time exploded and retention skyrocketed. Recut changed everything. My good content finally met great editing"',
    name: "James Benjamin",
    role: "YouTuber",
    image:
      "https://framerusercontent.com/images/mVHtZf68I8rQ2DSsJ4eCTOyTw6M.jpg?width=3648&height=3066",
  },
  {
    variant: "small" as const,
    quote:
      '“We were spending on ads, but the results just weren’t there. The team at Recut completely changed our approach to creatives. Our ads started converting now"',
    name: "Alex Carter",
    role: "Marketer at Nova Essentials",
    image:
      "https://framerusercontent.com/images/LKoT7sOc08fCBPoCVoVC7dJjeNU.jpg?width=3001&height=2000",
  },
  {
    variant: "large" as const,
    quote:
      '“We always had great properties, but our videos didn’t do them justice. After working with Recut, the difference is incredible."',
    name: "Jenco Properties",
    role: "Real Estate Agents",
    image:
      "https://framerusercontent.com/images/afbmmKyI3agRdmXGYs71pvf3yfI.jpg?width=5096&height=3387",
  },
  {
    variant: "small" as const,
    quote:
      '“Our product isn’t simple to explain, and that’s where we were struggling. The team at Recut completely transformed how we present it."',
    name: "FlowDesk",
    role: "SaaS Agency",
    image:
      "https://framerusercontent.com/images/Lcq5rOZ6PjFqbl6rOneWaoDHFac.jpg?width=6000&height=4000",
  },
  {
    variant: "large" as const,
    quote:
      '“We were sitting on hours of great podcast content but didn’t know how to turn it into clips that actually perform. After working with Recut, everything changed."',
    name: "Dollar Diary",
    role: "Business Podcast",
    image:
      "https://framerusercontent.com/images/E7PMk9Av0FTgVPBSD69nltD3g.jpg?width=4773&height=3243",
  },
];

const FAQS = [
  {
    q: "How does your pricing works?",
    a: "You can order a single video or choose a discounted bundle. Pricing is based on the amount of raw footage provided (up to 60 minutes and 20GB for long-form content.) Additional footage may incur extra fees.",
  },
  {
    q: "How fast is the turnaround time?",
    a: "Most videos are delivered within 24–48 hours, depending on complexity and scope.",
  },
  {
    q: "Can I request revisions?",
    a: "Yes, we offer revisions to ensure your video meets your expectations.",
  },
  {
    q: "What types of videos do you edit?",
    a: "We handle both short-form (TikTok, Reels, Shorts) and long-form (YouTube, podcasts, courses) content.",
  },
  {
    q: "Do you offer ongoing editing support?",
    a: "Yes, we’re built to support creators and teams producing content consistently.",
  },
  {
    q: "How do I submit my footage?",
    a: "You can easily upload your files and instructions through our streamlined submission process.",
  },
];

/* -------------------------------------------------------------------------- */
/*                               INLINE SVG ICONS                             */
/* -------------------------------------------------------------------------- */

function IconArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function IconPlay({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

function IconPause({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function IconVolumeOn({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function IconVolumeOff({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  );
}

function IconChevronLeft({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function IconChevronRight({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function IconStar({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function IconLock({ locked, className = "w-3.5 h-3.5" }: { locked: boolean; className?: string }) {
  return locked ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  );
}

function IconEye({ hidden, className = "w-3.5 h-3.5" }: { hidden: boolean; className?: string }) {
  return hidden ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconCheck({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconX({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconPlus({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconMinus({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconMaximize({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  );
}

function IconMenu({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function IconPhone({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconMail({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function ProcessIcon({ type }: { type: "video" | "upload" | "scissors" | "send" }) {
  if (type === "video") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    );
  }
  if (type === "upload") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    );
  }
  if (type === "scissors") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function FourPointStar({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                       SCROLL REVEAL MOTION PRIMITIVE                       */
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
      { threshold: 0.14 }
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

function SectionBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffead5] border border-[#ffd5ac] text-[#bf480a] text-xs font-semibold tracking-wide uppercase">
      <span className="w-2 h-2 rounded-full bg-[#ff4c00]" />
      <span>{label}</span>
    </div>
  );
}

function PortfolioVideoCard({
  item,
  onExpand,
}: {
  item: (typeof PORTFOLIO_ITEMS)[number];
  onExpand: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <div
      onClick={onExpand}
      onMouseEnter={() => {
        const v = videoRef.current;
        if (v && v.paused) {
          void v.play().catch(() => {});
          setIsPlaying(true);
        }
      }}
      onMouseLeave={() => {
        const v = videoRef.current;
        if (v && !v.paused && isMuted) {
          v.pause();
          setIsPlaying(false);
        }
      }}
      className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#150801] border border-[#f0dcc8] shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#ff4c00]/45 transition-all duration-300 cursor-pointer"
    >
      <video
        ref={videoRef}
        src={item.src}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#150801]/85 via-[#150801]/15 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-[11px] font-medium text-white/95 border border-white/15">
          {item.metric}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="w-8 h-8 rounded-full bg-black/60 hover:bg-[#ff4c00] backdrop-blur-md text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
          >
            {isPlaying ? (
              <IconPause className="w-3.5 h-3.5" />
            ) : (
              <IconPlay className="w-3.5 h-3.5 ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="w-8 h-8 rounded-full bg-black/60 hover:bg-[#ff4c00] backdrop-blur-md text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
          >
            {isMuted ? (
              <IconVolumeOff className="w-3.5 h-3.5" />
            ) : (
              <IconVolumeOn className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand();
            }}
            aria-label="Expand video"
            className="w-8 h-8 rounded-full bg-black/60 hover:bg-[#ff4c00] backdrop-blur-md text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
          >
            <IconMaximize className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-[#ff9d6e] uppercase tracking-wider">
            {item.client}
          </p>
          <h4 className="text-sm sm:text-base font-semibold text-white leading-snug">
            {item.title}
          </h4>
        </div>
        <span className="shrink-0 w-7 h-7 rounded-full bg-white/15 group-hover:bg-[#ff4c00] text-white flex items-center justify-center transition-colors">
          <IconArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN SHOWCASE PAGE                             */
/* -------------------------------------------------------------------------- */

export default function VideoEditorTemplateEightShowcase() {
  const [heroMode, setHeroMode] = useState<"long" | "short">("long");
  const [activeSlide, setActiveSlide] = useState(2);
  const [heroMuted, setHeroMuted] = useState(true);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const centerVideoRef = useRef<HTMLVideoElement | null>(null);

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const [lockedTracks, setLockedTracks] = useState<Record<string, boolean>>({});
  const [hiddenTracks, setHiddenTracks] = useState<Record<string, boolean>>({});
  const [playheadPercent, setPlayheadPercent] = useState(28);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const [activeTab, setActiveTab] = useState<PortfolioTab>("All Projects");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);

  const [callModalOpen, setCallModalOpen] = useState(false);
  const [callSubmitted, setCallSubmitted] = useState(false);
  const [callForm, setCallForm] = useState({
    name: "",
    email: "",
    channel: "",
    format: "Long-Form YouTube",
    volume: "4–8 videos / month",
  });
  const [activeCaseStudy, setActiveCaseStudy] = useState<
    (typeof CASE_STUDIES)[number] | null
  >(null);
  const [lightboxVideo, setLightboxVideo] = useState<{
    src: string;
    title: string;
    client: string;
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

  useEffect(() => {
    const v = centerVideoRef.current;
    if (!v) return;
    v.muted = heroMuted;
    if (heroPlaying) {
      void v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [activeSlide, heroMuted, heroPlaying, heroMode]);

  const filteredPortfolio =
    activeTab === "All Projects"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeTab);

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_VIDEOS.length) % HERO_VIDEOS.length
    );
  };

  const handleTimelineMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = timelineRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.max(
      6,
      Math.min(96, ((e.clientX - rect.left) / rect.width) * 100)
    );
    setPlayheadPercent(pct);
  };

  const toggleTrackLock = (id: string) => {
    setLockedTracks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTrackVisibility = (id: string) => {
    setHiddenTracks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCallSubmitted(true);
    setTimeout(() => {
      setCallSubmitted(false);
      setCallModalOpen(false);
      setCallForm({
        name: "",
        email: "",
        channel: "",
        format: "Long-Form YouTube",
        volume: "4–8 videos / month",
      });
    }, 1800);
  };

  return (
    <div
      className={`${geist.variable} ${inter.variable} min-h-screen bg-[#fff7ed] text-[#150801] antialiased selection:bg-[#ff4c00] selection:text-white overflow-x-clip`}
      style={{
        fontFamily:
          "var(--font-recut-geist), var(--font-recut-inter), sans-serif",
      }}
    >
      {/* Marketplace Top Navbar */}
      <Navbar />

      {/* Orange Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#ff4c00] via-[#f4722e] to-[#ff8c42] origin-left z-50 pointer-events-none transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Custom Motion Keyframes */}
      <style jsx global>{`
        @keyframes recut-marquee-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes recut-marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        @keyframes recut-spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes recut-fade-up {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .recut-track-left {
          animation: recut-marquee-left var(--track-duration, 42s) linear infinite;
        }
        .recut-track-right {
          animation: recut-marquee-right var(--track-duration, 46s) linear infinite;
        }
        .recut-paused {
          animation-play-state: paused !important;
        }
        .recut-disc-spin {
          animation: recut-spin-slow 18s linear infinite;
        }
        .recut-fade-up {
          animation: recut-fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/*                           RECUT HEADER                             */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-3 z-40 px-4 sm:px-6 pt-3">
        <div className="max-w-6xl mx-auto rounded-full bg-[#fffaf4]/90 backdrop-blur-xl border border-[#f2dfd0] shadow-[0_8px_30px_rgba(21,8,1,0.06)] px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#recut-top"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <img
              src={LOGO_DARK}
              alt="Recut Logo"
              className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#4a3527]">
            <a href="#portfolio" className="hover:text-[#ff4c00] transition-colors">
              Portfolio
            </a>
            <a href="#clients" className="hover:text-[#ff4c00] transition-colors">
              Our Clients
            </a>
            <a href="#services" className="hover:text-[#ff4c00] transition-colors">
              Services
            </a>
            <a href="#case-studies" className="hover:text-[#ff4c00] transition-colors">
              Case Studies
            </a>
            <a href="#faq" className="hover:text-[#ff4c00] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCallModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#150801] hover:bg-[#ff4c00] text-white text-sm font-medium transition-all duration-300 shadow-sm cursor-pointer"
            >
              <span>Book a Call</span>
              <IconArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden w-10 h-10 rounded-full bg-[#ffead5] text-[#150801] flex items-center justify-center"
            >
              {mobileMenuOpen ? (
                <IconX className="w-5 h-5" />
              ) : (
                <IconMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-2 max-w-6xl mx-auto rounded-3xl bg-[#fffaf4] border border-[#f2dfd0] shadow-xl p-5 flex flex-col gap-3 recut-fade-up">
            {[
              { label: "Portfolio", href: "#portfolio" },
              { label: "Our Clients", href: "#clients" },
              { label: "Services", href: "#services" },
              { label: "Case Studies", href: "#case-studies" },
              { label: "FAQ", href: "#faq" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-[#150801] hover:bg-[#ffead5]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setCallModalOpen(true);
              }}
              className="mt-1 w-full py-3 rounded-full bg-[#ff4c00] text-white text-sm font-semibold"
            >
              Book a Call
            </button>
          </div>
        )}
      </header>

      {/* ------------------------------------------------------------------ */}
      {/*                           HERO SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="recut-top"
        className="relative pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,152,82,0.28) 0%, rgba(255,234,213,0.12) 55%, transparent 75%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Interactive Long-Form / Short-Form Toggle Switch */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#ffead5] border border-[#ffd5ac] shadow-inner mb-8 recut-fade-up">
            {(
              [
                { key: "long", label: "Long-Form Editing" },
                { key: "short", label: "Short-Form Editing" },
              ] as const
            ).map((opt) => {
              const isActive = heroMode === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setHeroMode(opt.key)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#ff4c00] text-white shadow-md"
                      : "text-[#6b4832] hover:text-[#150801]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Animated Headline */}
          <div key={heroMode} className="recut-fade-up">
            <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.04em] leading-[1.04] text-[#150801] max-w-4xl mx-auto">
              {heroMode === "long" ? (
                <>
                  Engaging{" "}
                  <span className="text-[#ff4c00] relative inline-block">
                    YouTube
                    <svg
                      viewBox="0 0 220 14"
                      fill="none"
                      className="absolute -bottom-1 left-0 w-full h-3 text-[#ff4c00]/35"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 10C55 3 165 2 217 10"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  Videos That Convert
                </>
              ) : (
                <>
                  Scroll-Stopping{" "}
                  <span className="text-[#ff4c00] relative inline-block">
                    Short-Form
                    <svg
                      viewBox="0 0 260 14"
                      fill="none"
                      className="absolute -bottom-1 left-0 w-full h-3 text-[#ff4c00]/35"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 10C65 3 195 2 257 10"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  Videos That Convert
                </>
              )}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#5e4434] max-w-2xl mx-auto leading-relaxed">
              {heroMode === "long"
                ? "We transform your raw footage into polished, high-retention videos optimized for YouTube, podcasts, and online platforms."
                : "We turn raw clips into viral-ready TikToks, Instagram Reels, and YouTube Shorts engineered with punchy hooks and crisp captions."}
            </p>
          </div>

          {/* Hero CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 recut-fade-up">
            <button
              type="button"
              onClick={() => setCallModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#150801] hover:bg-[#ff4c00] text-white text-sm sm:text-base font-semibold transition-all duration-300 shadow-[0_12px_28px_rgba(21,8,1,0.18)] hover:shadow-[0_12px_28px_rgba(255,76,0,0.32)] flex items-center gap-2 cursor-pointer"
            >
              <span>Get Your First Edit</span>
              <IconArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="#portfolio"
              className="px-7 py-3.5 rounded-full bg-white hover:bg-[#ffead5] text-[#150801] border border-[#e7d1be] text-sm sm:text-base font-semibold transition-colors"
            >
              See Our Work
            </a>
          </div>

          {/* Interactive 5-Video Carousel */}
          <div className="mt-14 relative recut-fade-up">
            <div className="relative flex items-center justify-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous video"
                className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-white hover:bg-[#150801] hover:text-white text-[#150801] border border-[#ecd5c0] shadow-md items-center justify-center transition-all cursor-pointer z-20"
              >
                <IconChevronLeft className="w-5 h-5" />
              </button>

              <div className="relative w-full max-w-4xl flex items-center justify-center">
                <div className="grid grid-cols-1 md:grid-cols-[0.7fr_1.6fr_0.7fr] gap-4 items-center w-full">
                  {[-1, 0, 1].map((offset) => {
                    const idx =
                      (activeSlide + offset + HERO_VIDEOS.length) %
                      HERO_VIDEOS.length;
                    const vid = HERO_VIDEOS[idx];
                    const isCenter = offset === 0;

                    return (
                      <div
                        key={`${vid.id}-${offset}`}
                        onClick={() => {
                          if (!isCenter) setActiveSlide(idx);
                        }}
                        className={`relative rounded-[26px] overflow-hidden bg-[#150801] border-2 transition-all duration-500 ${
                          isCenter
                            ? "border-[#ff4c00]/60 shadow-[0_24px_60px_rgba(21,8,1,0.24)] scale-100 opacity-100 z-10"
                            : "hidden md:block border-[#e7d1be] scale-[0.9] opacity-60 cursor-pointer hover:opacity-85"
                        } ${
                          heroMode === "short" && isCenter
                            ? "aspect-[9/14] max-w-[330px] mx-auto w-full"
                            : "aspect-video w-full"
                        }`}
                      >
                        <video
                          ref={isCenter ? centerVideoRef : undefined}
                          src={vid.src}
                          muted={isCenter ? heroMuted : true}
                          autoPlay={isCenter}
                          loop
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

                        {isCenter && (
                          <>
                            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                              <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-xs font-medium text-white border border-white/15">
                                {vid.tag} · {vid.views}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setHeroPlaying((p) => !p)}
                                  aria-label={heroPlaying ? "Pause" : "Play"}
                                  className="w-9 h-9 rounded-full bg-black/60 hover:bg-[#ff4c00] backdrop-blur-md text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
                                >
                                  {heroPlaying ? (
                                    <IconPause className="w-4 h-4" />
                                  ) : (
                                    <IconPlay className="w-4 h-4 ml-0.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setHeroMuted((m) => !m)}
                                  aria-label={heroMuted ? "Unmute" : "Mute"}
                                  className="w-9 h-9 rounded-full bg-black/60 hover:bg-[#ff4c00] backdrop-blur-md text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
                                >
                                  {heroMuted ? (
                                    <IconVolumeOff className="w-4 h-4" />
                                  ) : (
                                    <IconVolumeOn className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                            </div>

                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-left">
                              <p className="text-sm sm:text-base font-semibold text-white">
                                {vid.title}
                              </p>
                              <button
                                type="button"
                                onClick={() =>
                                  setLightboxVideo({
                                    src: vid.src,
                                    title: vid.title,
                                    client: vid.tag,
                                  })
                                }
                                className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-[#ff4c00] backdrop-blur-md text-xs font-medium text-white transition-colors cursor-pointer"
                              >
                                Fullscreen
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next video"
                className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-white hover:bg-[#150801] hover:text-white text-[#150801] border border-[#ecd5c0] shadow-md items-center justify-center transition-all cursor-pointer z-20"
              >
                <IconChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Carousel Dots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous"
                className="sm:hidden w-9 h-9 rounded-full bg-white border border-[#ecd5c0] flex items-center justify-center"
              >
                <IconChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {HERO_VIDEOS.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveSlide(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === activeSlide
                        ? "w-8 bg-[#ff4c00]"
                        : "w-2 bg-[#e2c6ad] hover:bg-[#c8a384]"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next"
                className="sm:hidden w-9 h-9 rounded-full bg-white border border-[#ecd5c0] flex items-center justify-center"
              >
                <IconChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                   TRUSTED BY CREATORS (DISC STRIP)                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-12 sm:py-16 border-y border-[#f0dcc8] bg-[#fcf3ee]/70 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#f0dcc8] shadow-xs mb-4">
            <div className="flex items-center gap-0.5 text-[#ff4c00]">
              {Array.from({ length: 5 }).map((_, i) => (
                <IconStar key={i} className="w-3.5 h-3.5" />
              ))}
            </div>
            <span className="text-xs font-semibold text-[#150801]">
              4.9/5 based on 450+ reviews
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#150801]">
            Trusted by Creators Across Every Platform
          </h2>
        </div>

        <div className="relative flex overflow-hidden">
          <div
            className="flex gap-5 recut-track-left hover:recut-paused"
            style={{ ["--track-duration" as string]: "34s" }}
          >
            {[...TOP_CLIENTS, ...TOP_CLIENTS, ...TOP_CLIENTS].map(
              (client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="group shrink-0 w-[230px] rounded-3xl bg-white border border-[#f0dcc8] p-4 flex flex-col items-center text-center shadow-xs hover:shadow-lg hover:border-[#ff4c00]/40 transition-all"
                >
                  <div className="relative w-28 h-28 rounded-full p-1.5 bg-gradient-to-tr from-[#ff4c00] via-[#ffead5] to-[#150801] mb-3.5 group-hover:scale-105 transition-transform">
                    <div className="relative w-full h-full rounded-full overflow-hidden recut-disc-spin group-hover:[animation-play-state:paused]">
                      <img
                        src={client.image}
                        alt={client.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-5 h-5 rounded-full bg-[#fff7ed] border-2 border-[#150801]/80 shadow-inner" />
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-[#150801]">
                    {client.name}
                  </p>
                  <p className="text-xs text-[#7d5f4c] mt-0.5">{client.role}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           ABOUT SECTION                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 sm:py-28 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-5xl mx-auto rounded-[32px] bg-white border border-[#f0dcc8] p-8 sm:p-14 shadow-[0_20px_60px_rgba(21,8,1,0.05)]">
            <div className="flex items-center gap-3 mb-6">
              <img
                src={LOGO_MARK}
                alt="Recut Icon"
                className="w-9 h-9 rounded-xl object-contain"
              />
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#bf480a]">
                Redefining Video Editing
              </span>
            </div>

            <p className="text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.24] text-[#150801]">
              Most editors deliver files. We deliver results. With over{" "}
              <span className="text-[#ff4c00] font-bold">1,500+</span> videos
              edited,{" "}
              <span className="text-[#ff4c00] font-bold">300M+</span> views
              generated, and{" "}
              <span className="text-[#ff4c00] font-bold">500+</span> clients
              served, we know exactly what makes content perform.
            </p>

            <p className="mt-6 text-lg sm:text-2xl text-[#6b4e3c] leading-relaxed font-medium">
              Every edit we make is backed by strategy, not guesswork. Our
              videos don&apos;t just look good;{" "}
              <span className="text-[#150801] underline decoration-[#ff4c00] decoration-2 underline-offset-4">
                they hook, retain, and convert.
              </span>
            </p>

            <div className="mt-10 pt-8 border-t border-[#f3e3d4] grid grid-cols-3 gap-4 sm:gap-8">
              {[
                { value: "1,500+", label: "Videos Edited" },
                { value: "300M+", label: "Views Generated" },
                { value: "500+", label: "Clients Served" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-4xl font-bold text-[#ff4c00] tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#6b4e3c] mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                         SERVICES SECTION                           */}
      {/* ------------------------------------------------------------------ */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <SectionBadge label="Our Services" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              Everything Your Content Need
            </h2>
            <p className="mt-3.5 text-base text-[#5e4434]">
              No more hunting for different editors for different formats.
              Everything your video strategy needs lives right here.
            </p>
          </Reveal>

          <div className="flex flex-col lg:flex-row gap-3">
            {SERVICES.map((service, index) => {
              const isOpen = activeServiceIdx === index;
              return (
                <div
                  key={service.number}
                  onClick={() => setActiveServiceIdx(index)}
                  className={`relative rounded-[28px] border transition-all duration-500 overflow-hidden cursor-pointer ${
                    isOpen
                      ? "lg:flex-[4.5] bg-white border-[#ff4c00]/45 shadow-[0_20px_50px_rgba(21,8,1,0.08)]"
                      : "lg:flex-[0.65] bg-[#ffead5]/65 hover:bg-[#ffead5] border-[#f0d5bc]"
                  }`}
                >
                  {isOpen ? (
                    <div className="p-6 sm:p-8 flex flex-col justify-between h-full gap-6 recut-fade-up">
                      <div className="flex items-start justify-between gap-4">
                        <span className="text-3xl sm:text-4xl font-bold text-[#ff4c00] tabular-nums">
                          {service.number}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCallModalOpen(true);
                          }}
                          className="px-4 py-2 rounded-full border border-[#150801] text-[#150801] hover:bg-[#150801] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          Work With Us
                        </button>
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#150801] tracking-tight">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-[#5e4434] leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center pt-2">
                        <ul className="space-y-2.5">
                          {service.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2.5 text-sm font-medium text-[#150801]"
                            >
                              <span className="text-[#ff4c00]">
                                <FourPointStar className="w-4 h-4" />
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#150801] border border-[#f0dcc8]">
                          <video
                            key={service.video}
                            src={service.video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 lg:py-8 lg:px-4 flex lg:flex-col items-center justify-between lg:h-full gap-3">
                      <span className="text-xl lg:text-2xl font-bold text-[#bf480a] tabular-nums">
                        {service.number}
                      </span>
                      <span className="text-sm font-semibold text-[#150801] lg:[writing-mode:vertical-rl] lg:rotate-180 tracking-tight truncate">
                        {service.title}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-white/80 text-[#bf480a] flex items-center justify-center shrink-0">
                        <IconPlus className="w-4 h-4" />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*           CLIENT BASE — INTERACTIVE VIDEO TIMELINE NLE             */}
      {/* ------------------------------------------------------------------ */}
      <section id="clients" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <SectionBadge label="Our Client Base" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              Who We Work With
            </h2>
            <p className="mt-3.5 text-base text-[#5e4434]">
              Whether you&apos;re building a personal brand or scaling a content
              business, if video is central to your growth strategy, you&apos;re
              who we work with.
            </p>
          </Reveal>

          <div
            ref={timelineRef}
            onMouseMove={handleTimelineMouseMove}
            className="relative rounded-[30px] bg-[#150801] text-white border border-[#3a2114] shadow-[0_30px_80px_rgba(21,8,1,0.22)] overflow-hidden"
          >
            {/* Top NLE Header + Timecode Ruler */}
            <div className="flex items-center border-b border-white/10 bg-[#1e0e06]">
              <div className="shrink-0 w-24 sm:w-28 px-3 py-3 border-r border-white/10 flex items-center justify-between text-[11px] font-mono text-[#ff9d6e]">
                <span>NLE 24fps</span>
                <span className="w-2 h-2 rounded-full bg-[#ff4c00] animate-pulse" />
              </div>

              <div className="flex-1 overflow-hidden px-3 py-2.5">
                <div className="flex items-end justify-between gap-4 min-w-[780px]">
                  {TIMECODES.slice(0, 12).map((tc) => (
                    <div key={tc} className="flex flex-col items-start gap-1">
                      <span className="text-[10px] font-mono text-white/55">
                        {tc}
                      </span>
                      <div className="flex items-end gap-1">
                        <span className="w-[1px] h-2.5 bg-white/45" />
                        <span className="w-[1px] h-1.5 bg-white/20" />
                        <span className="w-[1px] h-1.5 bg-white/20" />
                        <span className="w-[1px] h-1.5 bg-white/20" />
                        <span className="w-[1px] h-1.5 bg-white/20" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Orange Playhead Needle */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 z-20 transition-[left] duration-75 ease-out"
              style={{ left: `${playheadPercent}%` }}
            >
              <div className="w-3 h-3 -ml-[5.5px] bg-[#ff4c00] rotate-45 translate-y-1 shadow-[0_0_12px_#ff4c00]" />
              <div className="w-[1.5px] h-full bg-[#ff4c00]/80 shadow-[0_0_10px_rgba(255,76,0,0.6)]" />
            </div>

            {/* 4 Interactive Client Tracks */}
            <div className="divide-y divide-white/10">
              {TIMELINE_TRACKS.map((track) => {
                const isLocked = !!lockedTracks[track.id];
                const isHidden = !!hiddenTracks[track.id];

                return (
                  <div key={track.id} className="flex items-stretch">
                    <div className="shrink-0 w-24 sm:w-28 px-3 py-4 bg-[#1a0c05] border-r border-white/10 flex items-center justify-between gap-1.5 z-10">
                      <span
                        className="text-xs font-mono font-bold px-1.5 py-0.5 rounded"
                        style={{
                          color: track.color,
                          backgroundColor: track.bgTint,
                        }}
                      >
                        {track.id}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleTrackLock(track.id)}
                          title={isLocked ? "Unlock track" : "Lock track"}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                            isLocked
                              ? "bg-[#ff4c00] text-white"
                              : "bg-white/5 hover:bg-white/15 text-white/70"
                          }`}
                        >
                          <IconLock locked={isLocked} className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleTrackVisibility(track.id)}
                          title={isHidden ? "Show track" : "Hide track"}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                            isHidden
                              ? "bg-white/20 text-white"
                              : "bg-white/5 hover:bg-white/15 text-white/70"
                          }`}
                        >
                          <IconEye hidden={isHidden} className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div
                      className={`flex-1 overflow-hidden py-3.5 transition-opacity duration-300 ${
                        isHidden ? "opacity-20" : "opacity-100"
                      }`}
                    >
                      <div
                        className={`flex gap-3 w-max ${
                          track.direction === "left"
                            ? "recut-track-left"
                            : "recut-track-right"
                        } ${isLocked ? "recut-paused" : "hover:recut-paused"}`}
                        style={{
                          ["--track-duration" as string]: `${track.duration}s`,
                        }}
                      >
                        {[...track.items, ...track.items].map((item, i) => (
                          <div
                            key={`${item.title}-${i}`}
                            className="w-[260px] sm:w-[290px] rounded-xl px-4 py-3 border backdrop-blur-sm transition-transform hover:-translate-y-0.5"
                            style={{
                              backgroundColor: track.bgTint,
                              borderColor: track.borderTint,
                            }}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <p className="text-sm font-semibold text-white truncate">
                                {item.title}
                              </p>
                              <span
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: track.color }}
                              />
                            </div>
                            <p className="text-xs text-white/75 leading-relaxed line-clamp-2">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-4 py-2.5 bg-[#1e0e06] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/50">
              <span>Move cursor to scrub playhead · Hover any clip to pause</span>
              <span>Click Lock / Eye icons to control timeline tracks</span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                        PORTFOLIO SECTION                           */}
      {/* ------------------------------------------------------------------ */}
      <section id="portfolio" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <SectionBadge label="Portfolio" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              Some of Our Best Work
            </h2>
            <p className="mt-3.5 text-base text-[#5e4434]">
              We combine storytelling, pacing, and precision editing to create
              videos that keep audiences watching from start to finish.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {PORTFOLIO_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#150801] text-white shadow-md"
                      : "bg-white text-[#5e4434] border border-[#edd8c4] hover:border-[#ff4c00] hover:text-[#150801]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPortfolio.map((item) => (
              <PortfolioVideoCard
                key={item.id}
                item={item}
                onExpand={() =>
                  setLightboxVideo({
                    src: item.src,
                    title: item.title,
                    client: item.client,
                  })
                }
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setActiveTab("All Projects")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#150801] hover:bg-[#ff4c00] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>View All Projects</span>
              <IconArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                       CASE STUDIES SECTION                         */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="case-studies"
        className="py-16 sm:py-24 px-4 sm:px-6 bg-[#fcf3ee]/80 border-y border-[#f0dcc8]"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge label="Results" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              Case Studies
            </h2>
            <p className="mt-3.5 text-base text-[#5e4434]">
              See how our work helps creators and brands grow their audience,
              increase engagement, and get more out of every video.
            </p>
          </Reveal>

          <div className="space-y-8">
            {CASE_STUDIES.map((cs, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={cs.id} delay={idx * 90}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center rounded-[30px] bg-white border border-[#f0dcc8] p-6 sm:p-9 shadow-[0_14px_40px_rgba(21,8,1,0.04)]">
                    <div
                      className={`flex flex-col justify-between h-full ${
                        reversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#150801] leading-snug">
                          {cs.title}
                        </h3>
                        <p className="mt-3 text-base text-[#5e4434] leading-relaxed">
                          {cs.subtitle}
                        </p>

                        <button
                          type="button"
                          onClick={() => setActiveCaseStudy(cs)}
                          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#150801] text-[#150801] hover:bg-[#150801] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <span>Read Case Study</span>
                          <IconArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-8 pt-6 border-t border-[#f3e3d4] grid grid-cols-2 gap-6">
                        {cs.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-3xl sm:text-4xl font-bold text-[#ff4c00] tracking-tight">
                              {m.value}
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[#6b4e3c] mt-1">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      onClick={() => setActiveCaseStudy(cs)}
                      className={`group relative aspect-video rounded-2xl overflow-hidden bg-[#150801] border border-[#f0dcc8] cursor-pointer ${
                        reversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setActiveCaseStudy(CASE_STUDIES[0])}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#150801] hover:bg-[#ff4c00] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>See All Case Studies</span>
              <IconArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                      WHY CHOOSE US SECTION                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <SectionBadge label="Benefits" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              Why Choose Recut?
            </h2>
            <p className="mt-3.5 text-base text-[#5e4434]">
              Not all editing services are built the same. Here&apos;s how we
              compare.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-[28px] bg-white/80 border border-[#edd8c4] p-7 sm:p-9">
                <h3 className="text-xl font-bold text-[#6b4e3c] pb-5 border-b border-[#f0dcc8]">
                  Other Editors
                </h3>
                <ul className="mt-6 space-y-4">
                  {OTHER_EDITORS_CONS.map((item) => (
                    <li key={item} className="flex items-start gap-3.5">
                      <span className="mt-0.5 w-6 h-6 rounded-full bg-[#f5e7dc] text-[#9b6a52] flex items-center justify-center shrink-0">
                        <IconX className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm sm:text-base text-[#6b4e3c]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="h-full rounded-[28px] bg-[#150801] text-white border border-[#ff4c00]/40 p-7 sm:p-9 shadow-[0_24px_60px_rgba(21,8,1,0.18)] relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-35 blur-3xl"
                  style={{ background: "#ff4c00" }}
                />
                <div className="relative flex items-center justify-between pb-5 border-b border-white/15">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                    <span>Recut</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ff4c00] text-[11px] font-semibold uppercase tracking-wider">
                      Recommended
                    </span>
                  </h3>
                </div>
                <ul className="relative mt-6 space-y-4">
                  {RECUT_PROS.map((item) => (
                    <li key={item} className="flex items-start gap-3.5">
                      <span className="mt-0.5 w-6 h-6 rounded-full bg-[#ff4c00] text-white flex items-center justify-center shrink-0">
                        <IconCheck className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm sm:text-base text-white/95 font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                       HOW IT WORKS SECTION                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#fcf3ee]/80 border-y border-[#f0dcc8]">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge label="Our Process" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              How It Works
            </h2>
            <p className="mt-3.5 text-base text-[#5e4434]">
              A simple, streamlined process designed to get your videos edited
              and delivered—fast.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 70}>
                <div className="group h-full rounded-[26px] bg-white border border-[#f0dcc8] hover:border-[#ff4c00]/50 p-6 flex flex-col justify-between min-h-[250px] shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-[#ffead5] group-hover:bg-[#ff4c00] text-[#ff4c00] group-hover:text-white flex items-center justify-center transition-colors">
                    <ProcessIcon type={step.icon} />
                  </div>

                  <div className="mt-8">
                    <p className="text-sm text-[#5e4434] leading-relaxed mb-5">
                      {step.description}
                    </p>
                    <div className="pt-4 border-t border-[#f3e3d4] flex items-center justify-between">
                      <h3 className="text-lg font-bold text-[#150801]">
                        {step.title}
                      </h3>
                      <span className="text-sm font-mono font-bold text-[#ff4c00]">
                        {step.number}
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
      {/*                       TESTIMONIALS SECTION                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge label="Testimonials" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              Trusted by Creators &amp; Brands
            </h2>
            <p className="mt-3.5 text-base text-[#5e4434]">
              Hundreds of creators, brands, and agencies trust us with their
              most important content. Here&apos;s what they have to say about
              working with us.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, idx) =>
              t.variant === "large" ? (
                <Reveal key={`${t.name}-${idx}`} delay={(idx % 3) * 70}>
                  <div className="group relative rounded-[28px] overflow-hidden min-h-[340px] h-full flex flex-col justify-end p-6 border border-[#f0dcc8] shadow-sm">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#150801]/95 via-[#150801]/50 to-transparent" />

                    <div className="relative z-10 text-white">
                      <div className="flex items-center gap-0.5 text-[#ff844b] mb-3">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <IconStar key={s} className="w-3.5 h-3.5" />
                        ))}
                      </div>
                      <p className="text-sm sm:text-base leading-relaxed font-medium text-white/95">
                        {t.quote}
                      </p>
                      <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center gap-2 text-xs">
                        <span className="font-semibold text-white">
                          {t.name}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-[#ff4c00]" />
                        <span className="text-white/75">{t.role}</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ) : (
                <Reveal key={`${t.name}-${idx}`} delay={(idx % 3) * 70}>
                  <div className="rounded-[28px] bg-white border border-[#f0dcc8] p-7 flex flex-col justify-between min-h-[340px] h-full shadow-xs hover:shadow-md transition-shadow">
                    <div>
                      <div className="flex items-center gap-0.5 text-[#ff4c00] mb-4">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <IconStar key={s} className="w-4 h-4" />
                        ))}
                      </div>
                      <p className="text-base text-[#150801] leading-relaxed font-medium">
                        {t.quote}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#f3e3d4] flex items-center gap-3.5">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-11 h-11 rounded-full object-cover border border-[#f0dcc8]"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#150801]">
                          {t.name}
                        </p>
                        <p className="text-xs text-[#6b4e3c]">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                            FAQ SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-12">
            <SectionBadge label="FAQ" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#150801]">
              Got Questions?
            </h2>
            <p className="mt-3 text-base text-[#5e4434]">
              Here are some quick answers to help you get started.
            </p>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-[#f0dcc8] overflow-hidden transition-colors hover:border-[#ff4c00]/40"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#150801]">
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#ff4c00] text-white"
                          : "bg-[#ffead5] text-[#bf480a]"
                      }`}
                    >
                      {isOpen ? (
                        <IconMinus className="w-4 h-4" />
                      ) : (
                        <IconPlus className="w-4 h-4" />
                      )}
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
                      <p className="px-6 pb-5 text-sm sm:text-base text-[#5e4434] leading-relaxed">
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
      {/*                   TIMELINE CTA SECTION                             */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-6xl mx-auto rounded-[34px] bg-[#150801] text-white border border-[#3a2114] overflow-hidden shadow-[0_30px_80px_rgba(21,8,1,0.22)] relative">
            <div className="px-5 py-3 border-b border-white/10 bg-[#1e0e06] overflow-hidden">
              <div className="flex items-end justify-between gap-4 min-w-[780px]">
                {TIMECODES.slice(0, 12).map((tc) => (
                  <div key={tc} className="flex flex-col items-start gap-1">
                    <span className="text-[10px] font-mono text-white/45">
                      {tc}
                    </span>
                    <div className="flex items-end gap-1">
                      <span className="w-[1px] h-2 bg-white/35" />
                      <span className="w-[1px] h-1 bg-white/15" />
                      <span className="w-[1px] h-1 bg-white/15" />
                      <span className="w-[1px] h-1 bg-white/15" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full opacity-35 blur-3xl"
              style={{ background: "#ff4c00" }}
            />

            <div className="relative z-10 px-6 py-16 sm:py-20 text-center max-w-2xl mx-auto">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 border border-white/15 p-2.5 flex items-center justify-center mb-6">
                <img
                  src={LOGO_MARK}
                  alt="Recut Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
                Ready to Scale Your Content?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/75">
                Get high-quality video editing without the stress.
              </p>

              <button
                type="button"
                onClick={() => setCallModalOpen(true)}
                className="mt-8 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#ff4c00] hover:bg-[#ff611d] text-white text-sm sm:text-base font-semibold transition-all shadow-[0_14px_34px_rgba(255,76,0,0.4)] hover:scale-[1.02] cursor-pointer"
              >
                <FourPointStar className="w-4 h-4" />
                <span>Book a Free Discovery Call</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                              FOOTER                                */}
      {/* ------------------------------------------------------------------ */}
      <footer className="mt-8 bg-[#150801] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-5">
              <img
                src={LOGO_LIGHT}
                alt="Recut Light Logo"
                className="h-8 w-auto object-contain"
              />
              <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                Premium video editing studio for brands and content creators.
              </p>
              <div className="flex flex-col gap-2.5 text-sm text-white/85 pt-1">
                <a
                  href="tel:+1234569854"
                  className="inline-flex items-center gap-2.5 hover:text-[#ff4c00] transition-colors w-fit"
                >
                  <IconPhone className="w-4 h-4 text-[#ff4c00]" />
                  <span>+1 234 569 854</span>
                </a>
                <a
                  href="mailto:contact@recut.media"
                  className="inline-flex items-center gap-2.5 hover:text-[#ff4c00] transition-colors w-fit"
                >
                  <IconMail className="w-4 h-4 text-[#ff4c00]" />
                  <span>contact@recut.media</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff4c00]" />
                <span>Navigation</span>
              </div>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs font-semibold tracking-wider text-white/80">
                {[
                  { label: "HOME", href: "#recut-top" },
                  { label: "SERVICES", href: "#services" },
                  { label: "OUR WORK", href: "#portfolio" },
                  { label: "PRICING", href: "#faq" },
                  { label: "BLOG", href: "#case-studies" },
                  { label: "ABOUT US", href: "#clients" },
                  { label: "CASE STUDIES", href: "#case-studies" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-[#ff4c00] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff4c00]" />
                <span>Legal</span>
              </div>
              <ul className="space-y-2.5 text-xs font-semibold tracking-wider text-white/80">
                <li>
                  <a
                    href="#recut-top"
                    className="hover:text-[#ff4c00] transition-colors"
                  >
                    TERMS &amp; CONDITION
                  </a>
                </li>
                <li>
                  <a
                    href="#recut-top"
                    className="hover:text-[#ff4c00] transition-colors"
                  >
                    PRIVACY POLICY
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
            <p>
              © 2026 Recut Template | Designed by Sodiq Kareem | Made in Framer
            </p>
            <button
              type="button"
              onClick={() => setCallModalOpen(true)}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-[#ff4c00] text-white font-semibold transition-colors cursor-pointer"
            >
              Book a Call →
            </button>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/*                         BOOK A CALL MODAL                          */}
      {/* ------------------------------------------------------------------ */}
      {callModalOpen && (
        <div
          onClick={() => setCallModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[28px] bg-[#fffaf4] border border-[#f0dcc8] p-6 sm:p-8 shadow-2xl relative recut-fade-up"
          >
            <button
              type="button"
              onClick={() => setCallModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#ffead5] hover:bg-[#ff4c00] hover:text-white text-[#150801] flex items-center justify-center transition-colors cursor-pointer"
            >
              <IconX className="w-4 h-4" />
            </button>

            {callSubmitted ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#ff4c00] text-white flex items-center justify-center mb-4">
                  <IconCheck className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-[#150801]">
                  Discovery Call Requested!
                </h3>
                <p className="mt-2 text-sm text-[#5e4434]">
                  Our producer will reach out within 2 hours with available
                  slots.
                </p>
              </div>
            ) : (
              <>
                <SectionBadge label="Free Discovery Call" />
                <h3 className="mt-3 text-2xl font-bold text-[#150801]">
                  Let&apos;s Scale Your Content
                </h3>
                <p className="mt-1.5 text-sm text-[#5e4434]">
                  Tell us about your channel or brand and we&apos;ll prepare a
                  tailored editing plan.
                </p>

                <form onSubmit={handleCallSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#4a3527] mb-1">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={callForm.name}
                        onChange={(e) =>
                          setCallForm({ ...callForm, name: e.target.value })
                        }
                        placeholder="Alex Carter"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e7d1be] text-sm text-[#150801] focus:outline-none focus:border-[#ff4c00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4a3527] mb-1">
                        Work Email
                      </label>
                      <input
                        required
                        type="email"
                        value={callForm.email}
                        onChange={(e) =>
                          setCallForm({ ...callForm, email: e.target.value })
                        }
                        placeholder="alex@brand.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e7d1be] text-sm text-[#150801] focus:outline-none focus:border-[#ff4c00]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4a3527] mb-1">
                      YouTube / Website URL
                    </label>
                    <input
                      type="text"
                      value={callForm.channel}
                      onChange={(e) =>
                        setCallForm({ ...callForm, channel: e.target.value })
                      }
                      placeholder="https://youtube.com/@yourchannel"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e7d1be] text-sm text-[#150801] focus:outline-none focus:border-[#ff4c00]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#4a3527] mb-1">
                        Primary Format
                      </label>
                      <select
                        value={callForm.format}
                        onChange={(e) =>
                          setCallForm({ ...callForm, format: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e7d1be] text-sm text-[#150801] focus:outline-none focus:border-[#ff4c00]"
                      >
                        <option>Long-Form YouTube</option>
                        <option>Short-Form Reels &amp; TikTok</option>
                        <option>Podcast Repurposing</option>
                        <option>SaaS / Ad Creatives</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4a3527] mb-1">
                        Monthly Volume
                      </label>
                      <select
                        value={callForm.volume}
                        onChange={(e) =>
                          setCallForm({ ...callForm, volume: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e7d1be] text-sm text-[#150801] focus:outline-none focus:border-[#ff4c00]"
                      >
                        <option>1–3 videos / month</option>
                        <option>4–8 videos / month</option>
                        <option>12+ videos / month</option>
                        <option>Ongoing Agency Retainer</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3.5 rounded-full bg-[#ff4c00] hover:bg-[#150801] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Book Free Discovery Call
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/*                        CASE STUDY MODAL                            */}
      {/* ------------------------------------------------------------------ */}
      {activeCaseStudy && (
        <div
          onClick={() => setActiveCaseStudy(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#fffaf4] border border-[#f0dcc8] p-6 sm:p-8 shadow-2xl relative recut-fade-up"
          >
            <button
              type="button"
              onClick={() => setActiveCaseStudy(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#ffead5] hover:bg-[#ff4c00] hover:text-white text-[#150801] flex items-center justify-center transition-colors cursor-pointer"
            >
              <IconX className="w-4 h-4" />
            </button>

            <SectionBadge label="Case Study" />
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-[#150801] pr-10">
              {activeCaseStudy.title}
            </h3>

            <div className="mt-5 aspect-video rounded-2xl overflow-hidden border border-[#f0dcc8]">
              <img
                src={activeCaseStudy.image}
                alt={activeCaseStudy.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {activeCaseStudy.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-white border border-[#f0dcc8] p-4"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-[#ff4c00]">
                    {m.value}
                  </p>
                  <p className="text-xs font-medium text-[#6b4e3c] mt-0.5">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-[#4a3527] leading-relaxed">
              <div>
                <h4 className="font-bold text-[#150801] mb-1">The Challenge</h4>
                <p>{activeCaseStudy.challenge}</p>
              </div>
              <div>
                <h4 className="font-bold text-[#150801] mb-1">Our Approach</h4>
                <p>{activeCaseStudy.solution}</p>
              </div>
              <div>
                <h4 className="font-bold text-[#150801] mb-1">The Results</h4>
                <p>{activeCaseStudy.outcome}</p>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveCaseStudy(null);
                  setCallModalOpen(true);
                }}
                className="px-6 py-3 rounded-full bg-[#150801] hover:bg-[#ff4c00] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Get Similar Results →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/*                        VIDEO LIGHTBOX MODAL                        */}
      {/* ------------------------------------------------------------------ */}
      {lightboxVideo && (
        <div
          onClick={() => setLightboxVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl overflow-hidden bg-[#150801] border border-white/15 shadow-2xl recut-fade-up"
          >
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#ff9d6e] font-semibold">
                  {lightboxVideo.client}
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {lightboxVideo.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxVideo(null)}
                aria-label="Close video"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#ff4c00] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <IconX className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src={lightboxVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

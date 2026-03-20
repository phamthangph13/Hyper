"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ═══════════════════════════════════════════════════════
   Sidebar data
   ═══════════════════════════════════════════════════════ */
interface SidebarItem {
  label: string;
  href?: string;
  external?: boolean;
  children?: SidebarItem[];
}

const sidebarSections: { title: string; items: SidebarItem[] }[] = [
  {
    title: "Quick Start",
    items: [
      { label: "Installation", href: "#installation" },
      { label: "Video Lessons", href: "#", external: true },
      { label: "Demos", href: "/demos" },
      { label: "Cheatsheet", href: "#" },
    ],
  },
  {
    title: "Fundamentals",
    items: [
      {
        label: "Hyper",
        children: [
          { label: "gsap.to()", href: "#gsap-to" },
          { label: "gsap.from()", href: "#gsap-from" },
          { label: "gsap.fromTo()", href: "#gsap-fromTo" },
          { label: "gsap.set()", href: "#gsap-set" },
        ],
      },
      {
        label: "Tween",
        children: [
          { label: "Properties", href: "#" },
          { label: "Callbacks", href: "#" },
          { label: "Control Methods", href: "#" },
        ],
      },
      {
        label: "Timeline",
        children: [
          { label: "Position Parameter", href: "#" },
          { label: "Timeline Methods", href: "#" },
          { label: "Nested Timelines", href: "#" },
        ],
      },
      { label: "CSS", href: "#" },
      {
        label: "Easing",
        children: [
          { label: "Power Eases", href: "#" },
          { label: "Bounce & Elastic", href: "#" },
          { label: "Custom Eases", href: "#" },
        ],
      },
    ],
  },
  {
    title: "Plugins",
    items: [
      { label: "What's a plugin?", href: "#" },
      {
        label: "ScrollTrigger",
        children: [
          { label: "Basics", href: "#" },
          { label: "Pinning", href: "#" },
          { label: "Scrubbing", href: "#" },
          { label: "Snapping", href: "#" },
        ],
      },
      { label: "ScrollSmoother", href: "#" },
      {
        label: "SplitText",
        children: [
          { label: "Split Types", href: "#" },
          { label: "Revert", href: "#" },
        ],
      },
      { label: "Flip", href: "#" },
      { label: "Draggable", href: "#" },
      { label: "MorphSVG", href: "#" },
      { label: "DrawSVG", href: "#" },
      { label: "MotionPath", href: "#" },
      { label: "Observer", href: "#" },
    ],
  },
  {
    title: "Useful features & tools",
    items: [
      { label: "Utility Methods", href: "#" },
      { label: "Staggers", href: "#" },
      { label: "Helper Functions", href: "#" },
      { label: "matchMedia()", href: "#" },
      { label: "context()", href: "#" },
    ],
  },
];

/* ═══════════════════════════════════════════════════════
   Learning sidebar data (separate from Docs)
   ═══════════════════════════════════════════════════════ */
const learningSidebarSections: { title: string; items: SidebarItem[] }[] = [
  {
    title: "Quick Start",
    items: [
      { label: "Installation", href: "#installation" },
      { label: "YouTube Channel", href: "#", external: true },
      { label: "Demos", href: "/demos", external: true },
      { label: "Cheatsheet", href: "#" },
    ],
  },
  {
    title: "Getting Started",
    items: [
      { label: "Your first animation", href: "#first-animation" },
      { label: "Easing", href: "#easing" },
      { label: "Staggers", href: "#staggers" },
      { label: "Sequencing animations", href: "#sequencing" },
      { label: "Control and Callbacks", href: "#control" },
    ],
  },
  {
    title: "Plugins",
    items: [
      { label: "What's a plugin?", href: "#plugins" },
      { label: "ScrollTrigger tips & mistakes", href: "#scrolltrigger-tips" },
    ],
  },
  {
    title: "Diving deeper",
    items: [
      { label: "Accessibility", href: "#accessibility" },
      { label: "Handling conflicting tweens", href: "#conflicting" },
      { label: "Avoiding FOUC", href: "#fouc" },
      { label: "immediateRender", href: "#immediate-render" },
      { label: "Common mistakes", href: "#mistakes" },
      { label: "The Position Parameter", href: "#position" },
    ],
  },
];

/* ── YouTube tutorial data ── */
interface YouTubeVideo {
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  href: string;
}

const youtubeTutorials: YouTubeVideo[] = [
  {
    title: "Getting Started with Hyper",
    description: "Learn the basics of Hyper animation library in this comprehensive beginner tutorial.",
    duration: "21 min",
    thumbnail: "linear-gradient(135deg, #0ae448, #06b6d4)",
    href: "#",
  },
  {
    title: "ScrollTrigger Deep Dive",
    description: "Master scroll-driven animations with ScrollTrigger plugin.",
    duration: "34 min",
    thumbnail: "linear-gradient(135deg, #a855f7, #06b6d4)",
    href: "#",
  },
  {
    title: "Timeline Mastery",
    description: "Build complex animation sequences with Timeline and position parameter.",
    duration: "28 min",
    thumbnail: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    href: "#",
  },
  {
    title: "SplitText Animations",
    description: "Create stunning text reveal effects with the SplitText plugin.",
    duration: "18 min",
    thumbnail: "linear-gradient(135deg, #f97316, #ef4444)",
    href: "#",
  },
  {
    title: "SVG Animation Techniques",
    description: "DrawSVG, MorphSVG and MotionPath — animate any SVG element.",
    duration: "25 min",
    thumbnail: "linear-gradient(135deg, #14b8a6, #22c55e)",
    href: "#",
  },
  {
    title: "FLIP Animations",
    description: "Smoothly animate layout changes with the Flip plugin.",
    duration: "16 min",
    thumbnail: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    href: "#",
  },
];

/* ── Community resource data ── */
interface CommunityResource {
  title: string;
  author: string;
  description: string;
  tag: string;
  href: string;
  gradient: string;
}

const communityResources: CommunityResource[] = [
  {
    title: "Creative Coding Club",
    author: "Carl Schooff",
    description: "Premium video course covering Hyper from beginner to advanced with real-world projects.",
    tag: "Course",
    href: "#",
    gradient: "linear-gradient(135deg, #0ae448, #06b6d4)",
  },
  {
    title: "Hyper + React — The Complete Guide",
    author: "Community",
    description: "Curated collection of patterns for using Hyper with React, Next.js and other modern frameworks.",
    tag: "Guide",
    href: "#",
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
  },
  {
    title: "Motion Design Principles",
    author: "Sarah Chen",
    description: "Learn the design principles behind great web animations.",
    tag: "Article",
    href: "#",
    gradient: "linear-gradient(135deg, #f97316, #ef4444)",
  },
  {
    title: "Advanced ScrollTrigger Patterns",
    author: "Community",
    description: "Real-world scroll animation examples with performance tips.",
    tag: "Tutorial",
    href: "#",
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
  },
];

/* ═══════════════════════════════════════════════════════
   Overview data (matching GSAP screenshot layout)
   ═══════════════════════════════════════════════════════ */
const coreAnimateAnything = [
  "CSS properties",
  "Attributes",
  "Array Values",
  "Canvas & WebGL",
  "and more…",
];

const coreEases = [
  ['"none"', '"power1"'],
  ['"power2"', '"power3"'],
  ['"power4"', '"back"'],
  ['"bounce"', '"circ"'],
  ['"elastic"', '"expo"'],
  ['"sine"', '"steps(n)"'],
];

const coreAnimateEfficiently = [
  "Staggers",
  "Callbacks",
  "Snapping",
  "Modifiers",
  "Keyframes",
  "Ticker with lag smoothing",
  "Cleanup – context() & revert()",
  "Responsivity & Accessibility – matchMedia()",
];

const utilityMethods = [
  "checkPrefix()",
  "clamp()",
  "distribute()",
  "getUnit()",
  "interpolate()",
  "mapRange()",
  "normalize()",
  "pipe()",
  "random()",
  "selector()",
  "shuffle()",
  "snap()",
  "splitColor()",
  "toArray()",
  "unitize()",
  "wrap()",
  "wrapYoyo()",
];

/* ── Plugin sections (colored cards below the core) ── */
interface PluginCard {
  name: string;
  href: string;
  popular?: boolean;
  cdn?: boolean;
  requires?: string;
  note?: string;
}

interface PluginSection {
  title: string;
  gradient: string;
  cards: PluginCard[];
}

const pluginSections: PluginSection[] = [
  {
    title: "Scroll Plugins",
    gradient: "linear-gradient(135deg, #a855f7, #06b6d4)",
    cards: [
      { name: "ScrollTrigger", href: "/scroll", popular: true, cdn: true },
      { name: "ScrollTo", href: "#", cdn: true },
      {
        name: "ScrollSmoother",
        href: "#",
        cdn: true,
        requires: "ScrollTrigger",
      },
    ],
  },
  {
    title: "Text Plugins",
    gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    cards: [
      { name: "SplitText", href: "/text", popular: true, cdn: true },
      { name: "ScrambleText", href: "#", cdn: true },
      { name: "Text Replacement", href: "#", cdn: true },
    ],
  },
  {
    title: "SVG Plugins",
    gradient: "linear-gradient(135deg, #f97316, #ef4444)",
    cards: [
      { name: "DrawSVG", href: "/svg", popular: true, cdn: true },
      { name: "MorphSVG", href: "/svg", cdn: true },
      { name: "MotionPath", href: "#", cdn: true },
      { name: "MotionPathHelper", href: "#", cdn: true },
    ],
  },
  {
    title: "UI Plugins",
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    cards: [
      { name: "Flip", href: "/ui", popular: true, cdn: true },
      { name: "Draggable", href: "/ui", cdn: true },
      { name: "Inertia", href: "#", cdn: true },
      { name: "Observer", href: "#", cdn: true },
    ],
  },
  {
    title: "Other Plugins",
    gradient: "linear-gradient(135deg, #14b8a6, #22c55e)",
    cards: [
      { name: "Physics2D", href: "#", cdn: true },
      { name: "PhysicsProps", href: "#", cdn: true },
      { name: "GSDevTools", href: "#", cdn: true },
      { name: "Easel", href: "#" },
      { name: "Pixi", href: "#" },
    ],
  },
  {
    title: "Eases",
    gradient: "linear-gradient(135deg, #c084fc, #f472b6)",
    cards: [
      { name: "CustomEase", href: "#", popular: true, cdn: true },
      {
        name: "EasePack",
        href: "#",
        cdn: true,
        note: "rough, slow, and expoScale",
      },
      { name: "CustomWiggle", href: "#", cdn: true, requires: "CustomEase" },
      { name: "CustomBounce", href: "#", cdn: true, requires: "CustomEase" },
    ],
  },
];

/* ═══════════════════════════════════════════════════════
   Sidebar Nav Item Component
   ═══════════════════════════════════════════════════════ */
function SidebarNavItem({
  item,
  filter,
}: {
  item: SidebarItem;
  filter: string;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const matchesFilter = filter
    ? item.label.toLowerCase().includes(filter.toLowerCase()) ||
      item.children?.some((c) =>
        c.label.toLowerCase().includes(filter.toLowerCase())
      )
    : true;

  useEffect(() => {
    if (filter && matchesFilter && hasChildren) setOpen(true);
  }, [filter, matchesFilter, hasChildren]);

  if (!matchesFilter && filter) return null;

  return (
    <div>
      {hasChildren ? (
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between text-left text-sm text-hyper-cream/70 hover:text-hyper-cream transition-colors py-1.5 group"
        >
          <span>{item.label}</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`transition-transform duration-200 opacity-40 group-hover:opacity-70 ${
              open ? "rotate-90" : ""
            }`}
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      ) : (
        <Link
          href={item.href || "#"}
          target={item.external ? "_blank" : undefined}
          className="flex items-center gap-2 text-sm text-hyper-cream/70 hover:text-hyper-green transition-colors py-1.5"
        >
          <span>{item.label}</span>
          {item.external && (
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-40"
            >
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
              <path d="M15 3h6v6" />
              <path d="M10 14L21 3" />
            </svg>
          )}
        </Link>
      )}

      {hasChildren && open && (
        <div className="ml-3 pl-3 border-l border-hyper-border">
          {item.children!.map((child) => (
            <Link
              key={child.label}
              href={child.href || "#"}
              className="block text-xs text-hyper-cream/50 hover:text-hyper-green transition-colors py-1.5"
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Main Docs Page
   ═══════════════════════════════════════════════════════ */
export default function DocsPage() {
  const [sidebarFilter, setSidebarFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"docs" | "learning">("docs");
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  /* ── GSAP hero animation ── */
  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".docs-tagline",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5 }
      )
        .fromTo(
          ".docs-title",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7 }
        )
        .fromTo(
          ".docs-search",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3"
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />

      <div className="flex min-h-screen pt-16 bg-hyper-bg">
        {/* ═══ SIDEBAR ═══ */}
        <aside
          className={`fixed top-16 left-0 bottom-0 z-30 bg-hyper-bg border-r border-hyper-border overflow-y-auto transition-all duration-300 ${
            sidebarOpen ? "w-[260px]" : "w-0 overflow-hidden"
          }`}
          style={{ scrollbarWidth: "thin", scrollbarColor: "#333 #0e100f" }}
        >
          <div
            className={`w-[260px] ${sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"} transition-opacity duration-200`}
          >
            {/* Tabs: Docs | Learning */}
            <div className="flex border-b border-hyper-border">
              <button
                onClick={() => setActiveTab("docs")}
                className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                  activeTab === "docs"
                    ? "text-hyper-green border-b-2 border-hyper-green"
                    : "text-hyper-cream/50 hover:text-hyper-cream/70"
                }`}
              >
                Docs
              </button>
              <button
                onClick={() => setActiveTab("learning")}
                className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                  activeTab === "learning"
                    ? "text-hyper-green border-b-2 border-hyper-green"
                    : "text-hyper-cream/50 hover:text-hyper-cream/70"
                }`}
              >
                Learning
              </button>
            </div>

            {/* Filter input */}
            <div className="px-4 py-3">
              <div className="relative">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-hyper-cream/30"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="14" y2="12" />
                  <line x1="4" y1="18" x2="10" y2="18" />
                </svg>
                <input
                  type="text"
                  placeholder="Filter sidebar..."
                  value={sidebarFilter}
                  onChange={(e) => setSidebarFilter(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-hyper-card border border-hyper-border rounded-lg text-hyper-cream placeholder:text-hyper-cream/30 focus:outline-none focus:border-hyper-green/50 transition-colors"
                />
              </div>
            </div>

            {/* Nav sections — switch between Docs and Learning */}
            <nav className="px-4 pb-24">
              {(activeTab === "docs" ? sidebarSections : learningSidebarSections).map((section) => (
                <div key={section.title} className="mb-5">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-hyper-cream/40 mb-2 font-mono">
                    {section.title}
                  </h4>
                  <div className="space-y-0.5">
                    {section.items.map((item) => (
                      <SidebarNavItem
                        key={item.label}
                        item={item}
                        filter={sidebarFilter}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Sidebar toggle button — always visible, positioned outside sidebar */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-20 z-40 bg-hyper-card border border-hyper-border rounded-r-lg p-1.5 hover:bg-hyper-card/80 transition-all"
          style={{ left: sidebarOpen ? "260px" : "0px", transition: "left 0.3s" }}
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-hyper-cream/50">
            {sidebarOpen ? (
              <path d="M15 18l-6-6 6-6" />
            ) : (
              <path d="M9 18l6-6-6-6" />
            )}
          </svg>
        </button>

        {/* ═══ MAIN CONTENT ═══ */}
        <main
          className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-[260px]" : "ml-0"}`}
        >
          {activeTab === "docs" ? (
            /* ═══════════════════════════════════════════════════════
               DOCS TAB CONTENT
               ═══════════════════════════════════════════════════════ */
            <>
              {/* ── Hero ── */}
              <div ref={heroRef} className="relative overflow-hidden">
                <div className="max-w-[900px] mx-auto px-6 py-20 md:py-28 text-center">
                  <p className="docs-tagline text-sm text-hyper-cream/50 mb-4 font-mono">
                    {"{"},
                    <span className="text-hyper-cream/70 mx-1">
                      A wildly robust JavaScript animation library. Built for
                      professionals.
                    </span>
                    {"}"}
                  </p>

                  <h1 className="docs-title text-6xl md:text-8xl font-bold text-hyper-cream tracking-tight mb-10">
                    Animate Anything
                  </h1>

                  <div className="docs-search relative max-w-[600px] mx-auto">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-hyper-cream/30"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-20 py-3.5 bg-hyper-card/50 border border-hyper-border rounded-xl text-hyper-cream placeholder:text-hyper-cream/30 focus:outline-none focus:border-hyper-green/40 focus:bg-hyper-card transition-all text-base"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                      <kbd className="px-1.5 py-0.5 text-[10px] text-hyper-cream/30 border border-hyper-border rounded font-mono">
                        Ctrl
                      </kbd>
                      <kbd className="px-1.5 py-0.5 text-[10px] text-hyper-cream/30 border border-hyper-border rounded font-mono">
                        K
                      </kbd>
                    </div>
                  </div>
                </div>
              </div>

              {/* ═══ HYPER OVERVIEW ═══ */}
              <div ref={cardsRef} className="max-w-[1100px] mx-auto px-6 pb-8">
                <h2 className="text-3xl font-bold text-hyper-cream mb-3">
                  Hyper Overview
                </h2>
                <p className="text-hyper-cream/60 leading-relaxed max-w-3xl mb-8">
                  The Core contains{" "}
                  <span className="text-hyper-cream font-bold">everything</span> you
                  need to create blazingly fast, responsive animations for all
                  browsers. Additional capabilities, like{" "}
                  <Link href="/ui" className="text-hyper-green hover:underline">
                    Dragging
                  </Link>
                  ,{" "}
                  <Link href="/scroll" className="text-hyper-green hover:underline">
                    Scroll Animation
                  </Link>{" "}
                  or{" "}
                  <Link href="/svg" className="text-hyper-green hover:underline">
                    Morphing
                  </Link>{" "}
                  are tucked away in plugins. This allows the core to remain
                  relatively small and lets you add features only when you need them.
                </p>

                {/* "Included in Hyper's Core" card */}
                <div
                  className="rounded-xl overflow-hidden mb-8"
                  style={{
                    border: "2px solid transparent",
                    backgroundClip: "padding-box",
                    position: "relative",
                  }}
                >
                  <div
                    className="rounded-xl overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(#0e100f, #0e100f) padding-box, linear-gradient(135deg, #0ae448, #06b6d4, #a855f7) border-box",
                      border: "2px solid transparent",
                    }}
                  >
                    <div className="text-center py-3 border-b border-hyper-border">
                      <h3 className="text-base font-semibold text-hyper-cream">
                        Included in Hyper&apos;s Core
                      </h3>
                    </div>

                    <div className="px-5 pt-4 pb-2 flex items-center justify-between">
                      <span className="text-xl font-bold text-hyper-green">
                        Hyper
                      </span>
                      <span className="text-[10px] font-mono text-hyper-cream/30 border border-hyper-border rounded px-2 py-0.5">
                        CDN
                      </span>
                    </div>

                    <div className="px-5 pb-3">
                      <p className="text-sm">
                        <Link href="#" className="text-hyper-green hover:underline">Tween</Link>
                        <span className="text-hyper-cream/40"> and </span>
                        <Link href="#" className="text-hyper-green hover:underline">Timeline</Link>
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-0 border-t border-hyper-border">
                      <div className="p-5 border-r border-hyper-border">
                        <h4 className="text-sm font-bold text-hyper-cream mb-3">Animate anything</h4>
                        <ul className="space-y-1">
                          {coreAnimateAnything.map((item) => (
                            <li key={item} className="text-sm text-hyper-cream/60">{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-5 border-r border-hyper-border">
                        <h4 className="text-sm font-bold text-hyper-cream mb-3">Eases</h4>
                        <div className="space-y-1">
                          {coreEases.map((row, i) => (
                            <div key={i} className="flex gap-6">
                              {row.map((ease) => (
                                <span key={ease} className="text-sm text-hyper-green/80">{ease}</span>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="p-5">
                        <h4 className="text-sm font-bold text-hyper-cream mb-3">Animate efficiently</h4>
                        <ul className="space-y-1">
                          {coreAnimateEfficiently.map((item) => (
                            <li key={item} className="text-sm text-hyper-cream/60">{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-hyper-border p-5">
                      <h4 className="text-sm font-bold text-hyper-cream mb-3">Utility Methods</h4>
                      <div className="flex flex-wrap gap-x-6 gap-y-1.5">
                        {utilityMethods.map((method) => (
                          <Link key={method} href="#" className="text-sm text-hyper-green/70 hover:text-hyper-green font-mono transition-colors">
                            {method}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Plugin sections grid */}
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {pluginSections.slice(0, 3).map((section) => (
                    <PluginSectionCard key={section.title} section={section} />
                  ))}
                </div>
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {pluginSections.slice(3, 6).map((section) => (
                    <PluginSectionCard key={section.title} section={section} />
                  ))}
                </div>

                {/* React section */}
                <div
                  className="rounded-xl overflow-hidden mb-16"
                  style={{
                    background:
                      "linear-gradient(#0e100f, #0e100f) padding-box, linear-gradient(135deg, #06b6d4, #3b82f6, #8b5cf6) border-box",
                    border: "2px solid transparent",
                  }}
                >
                  <div className="text-center py-3" style={{ background: "linear-gradient(135deg, #06b6d4, #3b82f6)" }}>
                    <h3 className="text-base font-bold text-hyper-bg">React</h3>
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Link href="#" className="text-sm font-semibold text-[#06b6d4] hover:underline">useGSAP()</Link>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-hyper-green bg-hyper-green/10 px-2 py-0.5 rounded-full">popular</span>
                    </div>
                    <span className="text-[10px] font-mono text-hyper-cream/30 border border-hyper-border rounded px-2 py-0.5">NPM</span>
                  </div>
                </div>

                {/* Framework guides */}
                <div className="mb-16">
                  <h3 className="text-lg font-bold text-hyper-cream mb-4">Frameworks</h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { name: "React", description: "useGSAP() hook, refs, cleanup" },
                      { name: "Next.js", description: "SSR-safe animations, App Router" },
                      { name: "Vue", description: "Composition API, transitions" },
                    ].map((fw) => (
                      <Link key={fw.name} href="#" className="group bg-hyper-card/40 border border-hyper-border rounded-xl p-5 hover:border-hyper-green/30 transition-colors">
                        <span className="font-semibold text-hyper-cream group-hover:text-hyper-green transition-colors">{fw.name}</span>
                        <p className="text-sm text-hyper-cream/40 mt-1">{fw.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Next: Installation banner */}
                <div className="mb-16">
                  <Link href="#installation" className="group flex items-center justify-between bg-hyper-card/40 border border-hyper-border rounded-xl p-6 hover:border-hyper-green/30 transition-all">
                    <div>
                      <p className="text-xs text-hyper-cream/30 uppercase tracking-wider mb-1">Next</p>
                      <p className="text-lg font-bold text-hyper-cream group-hover:text-hyper-green transition-colors">Installation</p>
                    </div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-hyper-cream/30 group-hover:text-hyper-green group-hover:translate-x-1 transition-all">
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </>
          ) : (
            /* ═══════════════════════════════════════════════════════
               LEARNING TAB CONTENT
               ═══════════════════════════════════════════════════════ */
            <>
              {/* ── Learning Hero ── */}
              <div className="relative overflow-hidden">
                {/* Decorative shapes */}
                <div className="absolute top-20 left-[15%] w-12 h-12 rotate-45 bg-gradient-to-br from-hyper-green to-emerald-400 opacity-30 blur-sm" />
                <div className="absolute top-32 right-[10%] text-purple-400/30 text-6xl font-bold select-none">✦</div>

                <div className="max-w-[900px] mx-auto px-6 py-20 md:py-28 text-center">
                  <h1 className="text-6xl md:text-8xl font-bold text-hyper-cream tracking-tight mb-6 leading-[0.95]">
                    Unlock the<br />
                    power of{" "}
                    <span className="bg-gradient-to-r from-hyper-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                      Hyper
                    </span>
                  </h1>

                  <p className="text-hyper-cream/50 text-lg mb-10 max-w-xl mx-auto">
                    Tutorials, guides, and community resources to help you master professional-grade web animations.
                  </p>

                  <div className="relative max-w-[600px] mx-auto">
                    <svg
                      width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-hyper-cream/30"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-20 py-3.5 bg-hyper-card/50 border border-hyper-border rounded-xl text-hyper-cream placeholder:text-hyper-cream/30 focus:outline-none focus:border-hyper-green/40 focus:bg-hyper-card transition-all text-base"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                      <kbd className="px-1.5 py-0.5 text-[10px] text-hyper-cream/30 border border-hyper-border rounded font-mono">Ctrl</kbd>
                      <kbd className="px-1.5 py-0.5 text-[10px] text-hyper-cream/30 border border-hyper-border rounded font-mono">K</kbd>
                    </div>
                  </div>
                </div>
              </div>

              <div className="max-w-[1100px] mx-auto px-6 pb-8">

                {/* ── Getting Started — Video Feature ── */}
                <section className="mb-16">
                  <div
                    className="rounded-xl overflow-hidden"
                    style={{
                      background: "linear-gradient(#0e100f, #0e100f) padding-box, linear-gradient(135deg, #0ae448, #06b6d4) border-box",
                      border: "2px solid transparent",
                    }}
                  >
                    {/* Video header bar */}
                    <div className="flex items-center justify-between px-5 py-3 border-b border-hyper-border">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-hyper-green">Hyper</span>
                        <span className="text-sm text-hyper-cream/80">Hyper Showreel 2025</span>
                      </div>
                      <button className="text-xs text-hyper-cream/40 hover:text-hyper-cream transition-colors flex items-center gap-1">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" />
                          <polyline points="16 6 12 2 8 6" />
                          <line x1="12" y1="2" x2="12" y2="15" />
                        </svg>
                        Share
                      </button>
                    </div>

                    {/* Video placeholder — large hero thumbnail */}
                    <div
                      className="aspect-video flex items-center justify-center cursor-pointer group relative"
                      style={{ background: "linear-gradient(135deg, #0e100f 0%, #1a1f1a 50%, #0e100f 100%)" }}
                    >
                      {/* Large green HYPER text in center */}
                      <div className="text-center">
                        <h2 className="text-7xl md:text-9xl font-black text-hyper-green tracking-tighter">
                          HYPER
                        </h2>
                        <div className="flex items-center justify-center gap-4 mt-4 text-hyper-cream/30">
                          <span className="text-sm uppercase tracking-[0.3em]">Showreel 2025</span>
                          <span className="text-sm">✦</span>
                          <span className="text-sm uppercase tracking-[0.3em]">Showreel 2025</span>
                        </div>
                      </div>

                      {/* Play button overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-20 h-20 rounded-full bg-hyper-green/20 backdrop-blur-sm flex items-center justify-center border border-hyper-green/30">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-hyper-green ml-1">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick start links below video */}
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {[
                      { label: "CodePen Starter Template", tag: "Starter" },
                      { label: "StackBlitz Starter", tag: "Starter" },
                      { label: "React + Hyper Starter", tag: "React" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href="#"
                        className="group bg-hyper-card/40 border border-hyper-border rounded-lg p-4 hover:border-hyper-green/30 transition-colors"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-hyper-green/60 mb-1 block">{item.tag}</span>
                        <span className="text-sm text-hyper-cream/70 group-hover:text-hyper-cream transition-colors">{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </section>

                {/* ── Community Resources ── */}
                <section className="mb-16">
                  <h2 className="text-2xl font-bold text-hyper-cream mb-2">Recommended Community Resources</h2>
                  <p className="text-hyper-cream/40 mb-6">Curated tutorials, courses, and articles from the Hyper community.</p>

                  <div className="grid md:grid-cols-2 gap-4">
                    {communityResources.map((resource) => (
                      <Link
                        key={resource.title}
                        href={resource.href}
                        className="group rounded-xl overflow-hidden hover:ring-1 hover:ring-hyper-green/20 transition-all"
                        style={{
                          background: "linear-gradient(#0e100f, #0e100f) padding-box, linear-gradient(135deg, #333, #222) border-box",
                          border: "1px solid transparent",
                        }}
                      >
                        {/* Gradient top bar */}
                        <div className="h-1" style={{ background: resource.gradient }} />

                        <div className="p-5">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-base font-semibold text-hyper-cream group-hover:text-hyper-green transition-colors">
                              {resource.title}
                            </h3>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-hyper-cream/30 border border-hyper-border rounded px-2 py-0.5 shrink-0 ml-3">
                              {resource.tag}
                            </span>
                          </div>
                          <p className="text-sm text-hyper-cream/40 mb-2">
                            {resource.description}
                          </p>
                          <p className="text-xs text-hyper-cream/25">by {resource.author}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>

                {/* ── YouTube Tutorials ── */}
                <section className="mb-16">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-hyper-cream/30 font-mono">{"{ "}</span>
                    <h2 className="text-2xl font-bold text-hyper-cream">YouTube Tutorials</h2>
                    <span className="text-hyper-cream/30 font-mono">{" }"}</span>
                  </div>

                  <div className="grid md:grid-cols-3 gap-5">
                    {youtubeTutorials.map((video) => (
                      <Link
                        key={video.title}
                        href={video.href}
                        className="group rounded-xl overflow-hidden bg-hyper-card/30 border border-hyper-border hover:border-hyper-green/30 transition-all"
                      >
                        {/* Thumbnail */}
                        <div
                          className="aspect-video relative flex items-center justify-center"
                          style={{ background: video.thumbnail }}
                        >
                          {/* Play button */}
                          <div className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white ml-0.5">
                              <polygon points="5 3 19 12 5 21 5 3" />
                            </svg>
                          </div>

                          {/* Duration badge */}
                          <span className="absolute bottom-2 right-2 px-2 py-0.5 text-[10px] font-mono bg-black/60 backdrop-blur-sm text-white rounded">
                            {video.duration}
                          </span>
                        </div>

                        {/* Text content */}
                        <div className="p-4">
                          <h3 className="text-sm font-semibold text-hyper-cream group-hover:text-hyper-green transition-colors mb-1">
                            {video.title}
                          </h3>
                          <p className="text-xs text-hyper-cream/40 mb-3 line-clamp-2">
                            {video.description}
                          </p>
                          <span className="text-xs text-hyper-green/60 group-hover:text-hyper-green flex items-center gap-1 transition-colors">
                            Go to {video.title}
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-0.5 transition-transform">
                              <path d="M5 12h14" />
                              <path d="M12 5l7 7-7 7" />
                            </svg>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>

                {/* ── Tips & Tricks / More Resources ── */}
                <section className="mb-16">
                  <h2 className="text-2xl font-bold text-hyper-cream mb-6">Tips & Tricks</h2>

                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { title: "Accessibility & Animations", desc: "How to respect prefers-reduced-motion and build inclusive experiences.", tag: "a11y" },
                      { title: "Avoiding FOUC", desc: "Prevent Flash of Unstyled Content when using Hyper on page load.", tag: "Performance" },
                      { title: "Handling Conflicting Tweens", desc: "What happens when multiple tweens target the same property.", tag: "Core" },
                      { title: "The Position Parameter", desc: "The secret to building complex sequences — timeline positioning explained.", tag: "Timeline" },
                      { title: "Common Mistakes", desc: "The most common pitfalls and how to avoid them.", tag: "Guide" },
                      { title: "immediateRender", desc: "Understanding when and why from() tweens render immediately.", tag: "Advanced" },
                    ].map((tip) => (
                      <Link
                        key={tip.title}
                        href="#"
                        className="group flex items-start gap-4 bg-hyper-card/30 border border-hyper-border rounded-xl p-5 hover:border-hyper-green/30 transition-all"
                      >
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-hyper-cream group-hover:text-hyper-green transition-colors mb-1">
                            {tip.title}
                          </h3>
                          <p className="text-xs text-hyper-cream/40">{tip.desc}</p>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-hyper-cream/25 border border-hyper-border rounded px-2 py-0.5 shrink-0">
                          {tip.tag}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>

                {/* ── Getting Started CTA ── */}
                <div className="mb-16">
                  <Link
                    href="#first-animation"
                    className="group flex items-center justify-between bg-gradient-to-r from-hyper-green/5 to-transparent border border-hyper-green/20 rounded-xl p-6 hover:border-hyper-green/40 transition-all"
                  >
                    <div>
                      <p className="text-xs text-hyper-green/50 uppercase tracking-wider mb-1">Start Learning</p>
                      <p className="text-lg font-bold text-hyper-cream group-hover:text-hyper-green transition-colors">
                        Your first animation
                      </p>
                    </div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-hyper-green/40 group-hover:text-hyper-green group-hover:translate-x-1 transition-all">
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </>
          )}

          {/* ── Next: Installation banner ── */}
          <div className="max-w-[900px] mx-auto px-6 mb-16">
            <Link
              href="#installation"
              className="group flex items-center justify-between bg-hyper-card/40 border border-hyper-border rounded-xl p-6 hover:border-hyper-green/30 transition-all"
            >
              <div>
                <p className="text-xs text-hyper-cream/30 uppercase tracking-wider mb-1">
                  Next
                </p>
                <p className="text-lg font-bold text-hyper-cream group-hover:text-hyper-green transition-colors">
                  Installation
                </p>
              </div>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-hyper-cream/30 group-hover:text-hyper-green group-hover:translate-x-1 transition-all"
              >
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <Footer />
        </main>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   Plugin Section Card Component
   ═══════════════════════════════════════════════════════ */
function PluginSectionCard({ section }: { section: PluginSection }) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background:
          `linear-gradient(#0e100f, #0e100f) padding-box, ${section.gradient} border-box`,
        border: "2px solid transparent",
      }}
    >
      {/* Colored header */}
      <div className="py-2.5 px-4 text-center" style={{ background: section.gradient }}>
        <h4 className="text-sm font-bold text-hyper-bg">{section.title}</h4>
      </div>

      {/* Cards */}
      <div className="divide-y divide-hyper-border">
        {section.cards.map((card) => (
          <Link
            key={card.name}
            href={card.href}
            className="group flex items-center justify-between px-4 py-2.5 hover:bg-hyper-card/50 transition-colors"
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="text-sm text-hyper-cream/80 group-hover:text-hyper-cream transition-colors truncate">
                {card.name}
              </span>
              {card.popular && (
                <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-hyper-green bg-hyper-green/10 px-1.5 py-0.5 rounded-full">
                  popular
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0 ml-2">
              {card.requires && (
                <span className="text-[9px] text-hyper-cream/25 font-mono">
                  requires {card.requires}
                </span>
              )}
              {card.note && (
                <span className="text-[9px] text-hyper-cream/25">
                  {card.note}
                </span>
              )}
              {card.cdn && (
                <span className="text-[10px] font-mono text-hyper-cream/20 border border-hyper-border rounded px-1.5 py-0.5">
                  CDN
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

/* ─── Types ─── */
interface DemoCard {
  id: string;
  title: string;
  image: string;
  tags: string[];
}

/* ─── Demo Data ─── */
const spotlightDemos: (DemoCard & { subtitle: string })[] = [
  {
    id: "cursor-trail",
    title: "Cursor Trail",
    subtitle: "wiggle your mouse around.",
    image: "/demos/cursor_trail.png",
    tags: ["Cursor Trail", "Cursor Animations", "Fun Stuff"],
  },
  {
    id: "canvas-particles-spot",
    title: "Canvas Particles",
    subtitle: "interactive particle field.",
    image: "/demos/particles.png",
    tags: ["Canvas", "Particles", "WebGL"],
  },
  {
    id: "morph-spot",
    title: "Dynamic Morphing",
    subtitle: "SVG path morphing in real-time.",
    image: "/demos/morphing.png",
    tags: ["MorphSVG", "SVG", "Creative"],
  },
  {
    id: "hyper-card-spot",
    title: "Perspective Tilt",
    subtitle: "cursor-driven 3D card.",
    image: "/demos/hyper_card.png",
    tags: ["3D", "Cursor", "Hover Effects"],
  },
  {
    id: "curve-spot",
    title: "Curve Swipe",
    subtitle: "smooth page transitions.",
    image: "/demos/curve.png",
    tags: ["Page Transitions", "SVG", "Creative"],
  },
];

const latestDemos: DemoCard[] = [
  {
    id: "canvas-particles",
    title: "Canvas particles",
    image: "/demos/particles.png",
    tags: ["Canvas particles", "Fun Stuff"],
  },
  {
    id: "rolling-text",
    title: "Rolling text",
    image: "/demos/splittext.png",
    tags: ["Rolling text", "Text Effects", "Fun Stuff"],
  },
  {
    id: "hyper-perspective",
    title: "Cursor-driven perspective tilt",
    image: "/demos/hyper_card.png",
    tags: ["Cursor-driven perspective tilt", "Cursor Animations", "Hover Effects", "Fun Stuff"],
  },
  {
    id: "curve-swipe",
    title: "Curve swipe",
    image: "/demos/curve.png",
    tags: ["Curve swipe", "Page Transitions", "Fun Stuff"],
  },
];

const scrollTriggerDemos: DemoCard[] = [
  {
    id: "scrubbed-gallery",
    title: "Scrubbed bento gallery",
    image: "/demos/scroll_gallery.png",
    tags: ["Scrubbed bento gallery"],
  },
  {
    id: "horizontal-text",
    title: "Horizontal Text",
    image: "/demos/horizontal_text.png",
    tags: ["Horizontal Text"],
  },
  {
    id: "horizontal-scroll",
    title: "Horizontal scrolling gallery",
    image: "/demos/balloons.png",
    tags: ["Horizontal scrolling gallery"],
  },
  {
    id: "shader-scroll",
    title: "Shader on Scroll",
    image: "/demos/scroll_gallery.png",
    tags: ["Shader on Scroll"],
  },
];

const splitTextDemos: DemoCard[] = [
  {
    id: "rolling-text-2",
    title: "Rolling text",
    image: "/demos/splittext.png",
    tags: ["Rolling text"],
  },
  {
    id: "animate-text",
    title: "Animate Text",
    image: "/demos/horizontal_text.png",
    tags: ["Animate Text"],
  },
  {
    id: "horizontal-text-2",
    title: "Horizontal Text",
    image: "/demos/horizontal_text.png",
    tags: ["Horizontal Text"],
  },
  {
    id: "revert-animation",
    title: "Revert after animation",
    image: "/demos/curve.png",
    tags: ["Revert after animation"],
  },
];

const svgDemos: DemoCard[] = [
  {
    id: "canvas-morphs",
    title: "Canvas Morphs",
    image: "/demos/canvas_morph.png",
    tags: ["Canvas Morphs"],
  },
  {
    id: "curve-swipe-svg",
    title: "Curve swipe",
    image: "/demos/curve.png",
    tags: ["Curve swipe"],
  },
  {
    id: "draw-path",
    title: "Draw a path",
    image: "/demos/draw_path.png",
    tags: ["Draw a path"],
  },
  {
    id: "dynamic-morphing",
    title: "Dynamic Morphing",
    image: "/demos/morphing.png",
    tags: ["Dynamic Morphing"],
  },
];

/* ─── All Demos aggregation ─── */
const allDemos: DemoCard[] = [
  ...latestDemos,
  ...scrollTriggerDemos,
  ...splitTextDemos,
  ...svgDemos,
];

/* ─── Plugin categories for plugins view ─── */
const pluginCategories = [
  { name: "ScrollTrigger", demos: scrollTriggerDemos, color: "#0ae448" },
  { name: "SplitText", demos: splitTextDemos, color: "#61dafb" },
  { name: "MorphSVG", demos: svgDemos, color: "#ff3e00" },
];

/* ─── Sidebar Categories ─── */
const exploreLinks = [
  { icon: "✦", label: "Featured" },
  { icon: "≡", label: "All Demos" },
  { icon: "↗", label: "Getting Started" },
];

const buildWithLinks = [
  { icon: "W", label: "Webflow", color: "#4353ff" },
  { icon: "⚛", label: "React", color: "#61dafb" },
  { icon: "N", label: "Next", color: "#ffffff" },
  { icon: "S", label: "Svelte", color: "#ff3e00" },
  { icon: "V", label: "Vue", color: "#42b883" },
];

/* ─── Icons (inline SVG) ─── */
const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const PluginsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CollapseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
  </svg>
);

const ArrowRightIcon = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

/* ─── Demo Card Component ─── */
function DemoCardItem({
  demo,
  size = "sm",
}: {
  demo: DemoCard;
  size?: "sm" | "md" | "lg";
}) {
  const heightClass =
    size === "lg"
      ? "h-[420px]"
      : size === "md"
      ? "h-[320px]"
      : "h-[220px]";

  return (
    <div
      className={`group relative overflow-hidden rounded-xl ${heightClass} bg-[#1a1c1b] cursor-pointer transition-transform duration-300 hover:scale-[1.02]`}
    >
      {/* Thumbnail */}
      <Image
        src={demo.image}
        alt={demo.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Hover Heart */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1.5 rounded-full bg-black/50 text-white/70 hover:text-red-400 transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-3 flex items-end justify-between">
        <div className="flex flex-wrap gap-1.5">
          {demo.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[11px] font-medium bg-black/70 backdrop-blur-sm text-white rounded-full border border-white/10"
            >
              {tag}
            </span>
          ))}
          {demo.tags.length > 2 && (
            <span className="px-2 py-1 text-[11px] font-medium bg-black/50 backdrop-blur-sm text-white/60 rounded-full">
              +{demo.tags.length - 2}
            </span>
          )}
        </div>
        {(size === "md" || size === "lg") && (
          <div className="w-7 h-7 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white text-[11px] font-bold">
            H
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Section Header Component ─── */
function SectionHeader({
  title,
  viewAllHref = "#",
}: {
  title: string;
  viewAllHref?: string;
}) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-2xl md:text-3xl font-bold text-[#ede7df] tracking-tight">
        {title}
      </h2>
      <Link
        href={viewAllHref}
        className="flex items-center gap-2 text-sm text-[#ede7df]/60 hover:text-[#ede7df] transition-colors group/link"
      >
        View all
        <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover/link:bg-white/20 transition-colors">
          <ArrowRightIcon className="w-3 h-3" />
        </span>
      </Link>
    </div>
  );
}
/* ─── Spotlight Vertical Slider ─── */
function SpotlightSlider() {
  const SLIDE_HEIGHT = 480; // px – matches the card height
  const total = spotlightDemos.length;
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const dragging = useRef(false);
  const dragDelta = useRef(0);
  const [visualDelta, setVisualDelta] = useState(0);

  const goTo = useCallback(
    (idx: number) => {
      if (isAnimating) return;
      const next = Math.max(0, Math.min(total - 1, idx));
      if (next === current) return;
      setIsAnimating(true);
      setCurrent(next);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [current, isAnimating, total]
  );

  const goUp = useCallback(() => goTo(current - 1), [current, goTo]);
  const goDown = useCallback(() => goTo(current + 1), [current, goTo]);

  /* Mouse-wheel */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let cooldown = false;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      if (cooldown) return;
      cooldown = true;
      if (e.deltaY > 30) goDown();
      else if (e.deltaY < -30) goUp();
      setTimeout(() => (cooldown = false), 600);
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [goUp, goDown]);

  /* Touch / mouse drag */
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    touchStartY.current = e.clientY;
    dragDelta.current = 0;
    setVisualDelta(0);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragDelta.current = e.clientY - touchStartY.current;
    setVisualDelta(dragDelta.current * 0.3); // dampened preview
  }, []);

  const onPointerUp = useCallback(() => {
    if (!dragging.current) return;
    dragging.current = false;
    setVisualDelta(0);
    const delta = dragDelta.current;
    if (delta < -50) goDown();
    else if (delta > 50) goUp();
  }, [goDown, goUp]);

  return (
    <section className="mb-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Spotlight
        </h2>
        <Link
          href="#"
          className="flex items-center gap-2 text-sm text-[#ede7df]/60 hover:text-[#ede7df] transition-colors group/link"
        >
          View all
          <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover/link:bg-white/20 transition-colors">
            <ArrowRightIcon className="w-3 h-3" />
          </span>
        </Link>
      </div>

      {/* Slider viewport */}
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl bg-[#1a1c1b] cursor-grab active:cursor-grabbing select-none"
        style={{ height: SLIDE_HEIGHT }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* Track – moves vertically */}
        <div
          className="absolute inset-x-0 transition-transform duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
          style={{
            height: total * SLIDE_HEIGHT,
            transform: `translateY(${-current * SLIDE_HEIGHT + visualDelta}px)`,
          }}
        >
          {spotlightDemos.map((demo, i) => (
            <div
              key={demo.id}
              className="relative w-full"
              style={{ height: SLIDE_HEIGHT }}
            >
              <Image
                src={demo.image}
                alt={demo.title}
                fill
                className="object-cover"
                priority={i === 0}
              />

              {/* Green checkbox top-right */}
              <div className="absolute top-4 right-4 z-10">
                <div className="w-5 h-5 rounded border border-[#0ae448]/40 flex items-center justify-center">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0ae448"
                    strokeWidth="3"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>

              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                <div className="w-4 h-4 border border-[#ede7df]/30 rounded-sm mb-2 flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[5px] border-l-[#ede7df]/50 border-y-[3px] border-y-transparent ml-0.5" />
                </div>
                <p className="text-[#ede7df]/50 text-sm">{demo.subtitle}</p>
              </div>

              {/* Bottom tags */}
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {demo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-xs font-medium bg-black/70 backdrop-blur-sm text-white rounded-full border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white text-sm font-bold">
                  H
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slide counter (top-left) */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <span className="text-xs text-[#ede7df]/40 tabular-nums">
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Filmstrip indicator */}
      <div className="mt-4 flex items-center justify-center gap-1.5 overflow-hidden">
        {spotlightDemos.map((demo, i) => (
          <button
            key={demo.id}
            onClick={() => goTo(i)}
            className={`h-[30px] rounded-md flex-shrink-0 transition-all duration-300 overflow-hidden ${
              i === current
                ? "w-[60px] ring-1 ring-[#0ae448]/50"
                : "w-[30px] opacity-40 hover:opacity-70"
            }`}
          >
            <Image
              src={demo.image}
              alt=""
              width={60}
              height={30}
              className="w-full h-full object-cover rounded-md"
            />
          </button>
        ))}
      </div>

      {/* Paginator arrows */}
      <div className="flex items-center justify-center gap-2 mt-3">
        <button
          onClick={goUp}
          disabled={current === 0}
          className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#ede7df]/50 hover:bg-white/10 disabled:opacity-20 transition-colors"
        >
          <ChevronUpIcon />
        </button>
        <button
          onClick={goDown}
          disabled={current === total - 1}
          className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#ede7df]/50 hover:bg-white/10 disabled:opacity-20 transition-colors"
        >
          <ChevronDownIcon />
        </button>
      </div>
    </section>
  );
}

/* ─── Main Page ─── */
export default function DemosPage() {
  const [activeExplore, setActiveExplore] = useState("Featured");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeView, setActiveView] = useState<"main" | "search" | "plugins" | "favorites">("main");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  /* Filtered demos for search */
  const filteredDemos = searchQuery.trim()
    ? allDemos.filter(
        (d) =>
          d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : allDemos;

  /* Toggle search overlay */
  const toggleSearch = useCallback(() => {
    setActiveView((v) => {
      const next = v === "search" ? "main" : "search";
      if (next === "search") setTimeout(() => searchInputRef.current?.focus(), 100);
      return next;
    });
    setSearchQuery("");
  }, []);

  return (
    <div className="flex h-screen bg-[#0e100f] text-[#ede7df] overflow-hidden">
      {/* ──────── LEFT SIDEBAR ──────── */}
      <aside
        className={`flex flex-shrink-0 h-full transition-all duration-300 ${
          sidebarCollapsed ? "w-[52px]" : "w-[220px]"
        }`}
      >
        {/* Icon Rail */}
        <div className="w-[52px] flex flex-col items-center py-4 border-r border-white/5 bg-[#0e100f]">
          {/* Logo */}
          <Link href="/" className="mb-6">
            <span className="text-[#0ae448] font-bold text-base tracking-tight">
              H<span className="text-[#ede7df]">+</span>
            </span>
          </Link>

          {/* Nav Icons */}
          <div className="flex flex-col items-center gap-1">
            {/* Home */}
            <Link
              href="/"
              title="Home"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-[#ede7df]/50 hover:text-[#ede7df] hover:bg-white/5 transition-colors"
            >
              <HomeIcon />
            </Link>

            {/* Search */}
            <button
              onClick={toggleSearch}
              title="Search"
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                activeView === "search"
                  ? "bg-[#0ae448]/15 text-[#0ae448]"
                  : "text-[#ede7df]/50 hover:text-[#ede7df] hover:bg-white/5"
              }`}
            >
              <SearchIcon />
            </button>

            {/* Plugins */}
            <button
              onClick={() => { setActiveView((v) => v === "plugins" ? "main" : "plugins"); setActiveExplore(""); }}
              title="Plugins"
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                activeView === "plugins"
                  ? "bg-[#0ae448]/15 text-[#0ae448]"
                  : "text-[#ede7df]/50 hover:text-[#ede7df] hover:bg-white/5"
              }`}
            >
              <PluginsIcon />
            </button>

            {/* Favorites */}
            <button
              onClick={() => { setActiveView((v) => v === "favorites" ? "main" : "favorites"); setActiveExplore(""); }}
              title="Favorites"
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                activeView === "favorites"
                  ? "bg-[#0ae448]/15 text-[#0ae448]"
                  : "text-[#0ae448] hover:bg-[#0ae448]/10"
              }`}
            >
              <HeartIcon />
            </button>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Bottom Icons */}
          <div className="flex flex-col items-center gap-1 mb-2">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg text-[#ede7df]/50 hover:text-[#ede7df] hover:bg-white/5 transition-colors">
              <UserIcon />
            </button>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-[#ede7df]/50 hover:text-[#ede7df] hover:bg-white/5 transition-colors"
            >
              <CollapseIcon />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg text-[#ede7df]/50 hover:text-[#ede7df] hover:bg-white/5 transition-colors">
              <GridIcon />
            </button>
          </div>
        </div>

        {/* Text Panel */}
        {!sidebarCollapsed && (
          <div className="flex-1 py-4 px-3 overflow-y-auto bg-[#0e100f] border-r border-white/5">
            {/* Explore */}
            <div className="mb-6">
              <p className="text-[11px] text-[#ede7df]/40 tracking-widest uppercase mb-3 px-2">
                {"{ Explore }"}
              </p>
              <div className="flex flex-col gap-0.5">
                {exploreLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => { setActiveExplore(link.label); setActiveView("main"); }}
                    className={`flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm transition-colors ${
                      activeExplore === link.label && activeView === "main"
                        ? "bg-[#0ae448]/15 text-[#ede7df]"
                        : "text-[#ede7df]/70 hover:text-[#ede7df] hover:bg-white/5"
                    }`}
                  >
                    <span className="text-xs w-4 text-center opacity-60">
                      {link.icon}
                    </span>
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Build With */}
            <div>
              <p className="text-[11px] text-[#ede7df]/40 tracking-widest uppercase mb-3 px-2">
                {"{ Build with }"}
              </p>
              <div className="flex flex-col gap-0.5">
                {buildWithLinks.map((link) => (
                  <button
                    key={link.label}
                    className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm text-[#ede7df]/70 hover:text-[#ede7df] hover:bg-white/5 transition-colors"
                  >
                    <span
                      className="text-xs w-4 text-center font-bold"
                      style={{ color: link.color }}
                    >
                      {link.icon}
                    </span>
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* ──────── MAIN CONTENT ──────── */}
      <main className="flex-1 overflow-y-auto relative">

        {/* ═══ Search Overlay ═══ */}
        {activeView === "search" && (
          <div className="absolute inset-0 z-50 bg-[#0e100f]/95 backdrop-blur-md flex flex-col">
            {/* Search header */}
            <div className="flex items-center gap-4 px-6 py-5 border-b border-white/5">
              <SearchIcon />
              <input
                ref={searchInputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search demos by name or tag…"
                className="flex-1 bg-transparent text-lg text-[#ede7df] placeholder-[#ede7df]/30 focus:outline-none"
              />
              <button
                onClick={toggleSearch}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-[#ede7df]/50 hover:text-[#ede7df] hover:bg-white/5 transition-colors"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Search results */}
            <div className="flex-1 overflow-y-auto p-6">
              {searchQuery.trim() === "" ? (
                <div className="text-center mt-20">
                  <p className="text-[#ede7df]/30 text-lg">Start typing to search demos…</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {["ScrollTrigger", "SplitText", "SVG", "Canvas", "Cursor", "Hover Effects"].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3 py-1.5 text-xs rounded-full bg-white/5 text-[#ede7df]/50 hover:bg-white/10 hover:text-[#ede7df] transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredDemos.length === 0 ? (
                <div className="text-center mt-20">
                  <p className="text-[#ede7df]/30 text-lg">No demos found for "{searchQuery}"</p>
                  <p className="text-[#ede7df]/20 text-sm mt-2">Try a different search term</p>
                </div>
              ) : (
                <>
                  <p className="text-xs text-[#ede7df]/40 mb-4">{filteredDemos.length} result{filteredDemos.length !== 1 ? "s" : ""}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredDemos.map((demo) => (
                      <DemoCardItem key={demo.id} demo={demo} size="sm" />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        <div className="p-6 md:p-8 max-w-[1400px]">

          {/* ═══ FEATURED VIEW (default) ═══ */}
          {activeView === "main" && activeExplore === "Featured" && (
            <>
              <SpotlightSlider />

              <section className="mb-12">
                <SectionHeader title="Latest" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {latestDemos.map((demo) => (
                    <DemoCardItem key={demo.id} demo={demo} size="md" />
                  ))}
                </div>
              </section>

              <section className="mb-12">
                <SectionHeader title="ScrollTrigger" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {scrollTriggerDemos.map((demo) => (
                    <DemoCardItem key={demo.id} demo={demo} size="sm" />
                  ))}
                </div>
              </section>

              <section className="mb-12">
                <SectionHeader title="SplitText" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {splitTextDemos.map((demo) => (
                    <DemoCardItem key={demo.id} demo={demo} size="sm" />
                  ))}
                </div>
              </section>

              <section className="mb-12">
                <SectionHeader title="SVG" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {svgDemos.map((demo) => (
                    <DemoCardItem key={demo.id} demo={demo} size="sm" />
                  ))}
                </div>
              </section>
            </>
          )}

          {/* ═══ ALL DEMOS VIEW ═══ */}
          {activeView === "main" && activeExplore === "All Demos" && (
            <section className="mb-12">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">All Demos</h2>
                <p className="text-[#ede7df]/40 text-sm mt-2">{allDemos.length} demos available</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {allDemos.map((demo) => (
                  <DemoCardItem key={demo.id} demo={demo} size="md" />
                ))}
              </div>
            </section>
          )}

          {/* ═══ GETTING STARTED VIEW ═══ */}
          {activeView === "main" && activeExplore === "Getting Started" && (
            <section className="mb-12">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Getting Started</h2>
                <p className="text-[#ede7df]/40 text-sm mt-2">Learn the basics and build your first animation</p>
              </div>

              {/* Quick-start cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
                {[
                  { step: "01", title: "Install Hyper", desc: "Add Hyper to your project via npm, yarn, or CDN." },
                  { step: "02", title: "Create Your First Tween", desc: "Animate any DOM element with a single function call." },
                  { step: "03", title: "Explore Plugins", desc: "Unlock ScrollTrigger, SplitText, MorphSVG, and more." },
                ].map((item) => (
                  <div key={item.step} className="bg-[#141615] rounded-2xl p-6 border border-white/5 hover:border-[#0ae448]/20 transition-colors cursor-pointer group">
                    <span className="text-[#0ae448] text-xs font-mono">{item.step}</span>
                    <h3 className="text-lg font-semibold mt-3 mb-2 group-hover:text-[#0ae448] transition-colors">{item.title}</h3>
                    <p className="text-sm text-[#ede7df]/50">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Code example */}
              <div className="bg-[#141615] rounded-2xl p-6 border border-white/5 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <BookIcon />
                  <h3 className="text-lg font-semibold">Quick Example</h3>
                </div>
                <pre className="bg-[#0e100f] rounded-xl p-5 text-sm text-[#ede7df]/80 overflow-x-auto font-mono leading-relaxed">
{`import { hyper } from "hyper";

// Animate a box to the right
hyper.to(".box", {
  x: 200,
  rotation: 360,
  duration: 1,
  ease: "power2.out",
});

// Create a scroll-triggered animation
hyper.to(".hero-title", {
  scrollTrigger: ".hero-title",
  y: 0,
  opacity: 1,
  duration: 0.8,
});`}
                </pre>
              </div>

              {/* Recommended first demos */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Recommended First Demos</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {latestDemos.slice(0, 4).map((demo) => (
                    <DemoCardItem key={demo.id} demo={demo} size="sm" />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ═══ PLUGINS VIEW ═══ */}
          {activeView === "plugins" && (
            <section className="mb-12">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Plugins</h2>
                <p className="text-[#ede7df]/40 text-sm mt-2">Browse demos grouped by plugin</p>
              </div>

              {pluginCategories.map((cat) => (
                <div key={cat.name} className="mb-10">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                    <h3 className="text-xl font-bold">{cat.name}</h3>
                    <span className="text-xs text-[#ede7df]/30">({cat.demos.length} demos)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {cat.demos.map((demo) => (
                      <DemoCardItem key={demo.id} demo={demo} size="sm" />
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* ═══ FAVORITES VIEW ═══ */}
          {activeView === "favorites" && (
            <section className="mb-12">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Favorites</h2>
                <p className="text-[#ede7df]/40 text-sm mt-2">Demos you&apos;ve saved for later</p>
              </div>

              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#0ae448]/30 mb-5">
                  <HeartIcon />
                </div>
                <h3 className="text-lg font-semibold text-[#ede7df]/60 mb-2">No Favorites Yet</h3>
                <p className="text-sm text-[#ede7df]/30 max-w-md text-center mb-6">
                  Click the heart icon on any demo card to save it here for quick access.
                </p>
                <button
                  onClick={() => { setActiveView("main"); setActiveExplore("Featured"); }}
                  className="px-5 py-2.5 text-sm font-medium bg-[#0ae448]/10 text-[#0ae448] rounded-lg hover:bg-[#0ae448]/20 transition-colors"
                >
                  Browse Demos
                </button>
              </div>
            </section>
          )}

          {/* ── Footer CTA (always visible in non-search views) ── */}
          {activeView !== "search" && (
            <>
              <section className="mb-16">
                <div className="flex items-center justify-between py-8 border-t border-white/5">
                  <div>
                    <p className="text-lg text-[#ede7df]/50">
                      Can&apos;t find what you&apos;re looking for?
                    </p>
                    <h3 className="text-2xl md:text-3xl font-bold mt-1">
                      Get in touch.
                    </h3>
                  </div>
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-sm text-[#ede7df]/60 hover:text-[#ede7df] transition-colors group/link"
                  >
                    Contact Us
                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover/link:bg-white/20 transition-colors">
                      <ArrowRightIcon className="w-3 h-3" />
                    </span>
                  </Link>
                </div>
              </section>

              <section className="pb-12">
                <div className="bg-[#141615] rounded-2xl p-8 md:p-10">
                  <h3 className="text-xl md:text-2xl font-bold mb-6">
                    Keep in the loop with the Hyper® newsletter.
                  </h3>
                  <div className="flex gap-3 max-w-md">
                    <input
                      type="email"
                      placeholder="Email address"
                      className="flex-1 bg-[#0e100f] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-[#ede7df] placeholder-[#ede7df]/30 focus:outline-none focus:border-[#0ae448]/50 transition-colors"
                    />
                    <button className="px-5 py-2.5 bg-[#0ae448] text-[#0e100f] text-sm font-semibold rounded-lg hover:bg-[#0ae448]/90 transition-colors">
                      Submit
                    </button>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 sm:grid-cols-3 gap-6">
                    <div>
                      <p className="text-xs text-[#ede7df]/40 uppercase tracking-wider mb-3 font-medium">Hyper</p>
                      <div className="flex flex-col gap-2">
                        {["Blog", "Showcase", "Learn Hyper", "Hyper & Webflow", "Contact Us"].map((link) => (
                          <Link key={link} href="#" className="text-sm text-[#ede7df]/50 hover:text-[#ede7df] transition-colors">{link}</Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-[#ede7df]/40 uppercase tracking-wider mb-3 font-medium">Connect</p>
                      <div className="flex flex-col gap-2">
                        {["Forums", "Codepen", "LinkedIn", "GitHub", "X"].map((link) => (
                          <Link key={link} href="#" className="text-sm text-[#ede7df]/50 hover:text-[#ede7df] transition-colors">{link}</Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5">
                    <p className="text-xs text-[#ede7df]/30">
                      ©2026 Hyper — A Professional Animation Library. All rights reserved.{" "}
                      <Link href="#" className="hover:text-[#ede7df]/50">Terms of Use</Link>.{" "}
                      <Link href="#" className="hover:text-[#ede7df]/50">Privacy Policy</Link>
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

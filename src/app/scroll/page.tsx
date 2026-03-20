import ToolPageLayout from "@/components/ToolPageLayout";
import type { ToolPageConfig } from "@/components/ToolPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scroll — Hyper Animation Library",
  description:
    "Link any animation to scroll. Pin, scrub, snap, and create immersive scroll-driven experiences.",
};

const config: ToolPageConfig = {
  heading: "Scroll",
  tagline: "Scroll-driven experiences, limitless creativity",
  accentGradient: "linear-gradient(135deg, #a855f7, #6366f1, #ec4899)",
  accent: "#a855f7",
  introBg: "#ede0f5",
  introText:
    "Slide, zoom, morph, draw — link any Hyper animation to scroll. ScrollTrigger delivers buttery-smooth, responsive scroll-driven experiences with minimal code.",

  features: [
    {
      title: "ScrollTrigger Linking",
      description:
        "Connect any tween or timeline to the scroll position. Define exactly when animations start, end, and how they progress — with pixel-perfect precision.",
      code: `gsap.to(".panel", {
  x: -300,
  scrollTrigger: {
    trigger: ".container",
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
    pin: true,
    snap: 1 / 4,
  }
});`,
      highlights: [
        "Trigger on any element",
        "Custom start/end points",
        "Smooth scrubbing",
        "Scroll-linked progress",
      ],
    },
    {
      title: "Pin & Scrub",
      description:
        "Pin elements in place during scroll, then scrub through animations frame-by-frame. Perfect for horizontal scrolling, parallax layers, and storytelling.",
      code: `const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".horizontal",
    pin: true,
    scrub: 0.5,
    end: "+=3000",
  }
});

tl.to(".slides", {
  xPercent: -75,
  ease: "none",
});`,
      highlights: [
        "Pin elements during scroll",
        "Horizontal scroll panels",
        "Parallax depth layers",
        "Configurable scrub smoothing",
      ],
    },
    {
      title: "Snap & Callbacks",
      description:
        "Snap to specific progress values when users stop scrolling. Fire callbacks at any point during the scroll lifecycle for analytics, lazy-loading, or state changes.",
      code: `gsap.to(".section", {
  scrollTrigger: {
    snap: {
      snapTo: "labels",
      duration: 0.4,
      ease: "power1.inOut",
    },
    onEnter: () => trackView(),
    onLeave: () => pauseVideo(),
    onToggle: (self) => {
      console.log(self.isActive);
    },
  }
});`,
      highlights: [
        "Snap to labels or values",
        "Enter / leave callbacks",
        "Progress-based callbacks",
        "Directional awareness",
      ],
    },
    {
      title: "Responsive Breakpoints",
      description:
        "ScrollTrigger integrates with matchMedia so your scroll-driven animations gracefully adapt to any viewport — or disable entirely on mobile.",
      code: `ScrollTrigger.matchMedia({
  // Desktop-only parallax
  "(min-width: 1024px)": () => {
    gsap.to(".bg-layer", {
      yPercent: -30,
      scrollTrigger: {
        scrub: true,
      },
    });
  },

  // Mobile: simple fade
  "(max-width: 1023px)": () => {
    gsap.from(".content", {
      opacity: 0,
      scrollTrigger: {
        start: "top 80%",
      },
    });
  },
});`,
      highlights: [
        "Per-breakpoint animations",
        "Auto-cleanup on resize",
        "Mobile-optimized patterns",
        "Container query support",
      ],
    },
  ],

  plugins: [
    {
      name: "Observer",
      description: "Detect scroll, touch, and pointer events with normalized cross-device support.",
      href: "/ui",
      color: "#06b6d4",
    },
    {
      name: "Core",
      description: "The foundation — animate any property with tweens, timelines, and stagger.",
      href: "/core",
      color: "#0ae448",
    },
    {
      name: "SplitText",
      description: "Split text into chars, words, and lines for scroll-triggered text reveals.",
      href: "/text",
      color: "#8b5cf6",
    },
    {
      name: "Flip",
      description: "Animate between layout states triggered by scroll position changes.",
      href: "/ui",
      color: "#ec4899",
    },
  ],
};

export default function ScrollPage() {
  return <ToolPageLayout config={config} />;
}

import ToolPageLayout from "@/components/ToolPageLayout";
import type { ToolPageConfig } from "@/components/ToolPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Core — Hyper Animation Library",
  description:
    "Everything you need to create blazingly fast, responsive animations for all browsers.",
};

const config: ToolPageConfig = {
  heading: "Core",
  tagline: "One library, unlimited inspiration",
  accentGradient: "linear-gradient(135deg, #0ae448, #00b4d8)",
  accent: "#0ae448",
  introBg: "#d4f5dc",
  introText:
    "Hyper Core — everything you need to create blazingly fast, responsive animations for all browsers. Lightweight, flexible, and endlessly powerful.",

  features: [
    {
      title: "Animate Anything",
      description:
        "CSS properties, SVG attributes, React state, Canvas, WebGL uniforms — if JavaScript can touch it, Hyper can animate it with buttery-smooth performance.",
      code: `gsap.to(".box", {
  x: 200,
  rotation: 360,
  duration: 1,
  ease: "power2.out"
});

// Animate any numeric value
gsap.to(myObject, {
  value: 100,
  onUpdate: () => render()
});`,
      highlights: [
        "CSS transforms & properties",
        "SVG attributes & shapes",
        "Canvas & WebGL values",
        "Any JavaScript object",
      ],
    },
    {
      title: "Timeline Sequencing",
      description:
        "Chain, overlap, and orchestrate complex animation sequences with surgical precision. Timelines make even the most intricate choreography manageable.",
      code: `const tl = gsap.timeline();

tl.to(".heading", { y: -20, opacity: 1 })
  .to(".subtext", { y: -10, opacity: 1 }, "-=0.3")
  .to(".cta", { scale: 1, opacity: 1 }, "+=0.1")
  .to(".bg", { backgroundColor: "#0e100f" }, "<");

// Control the whole sequence
tl.pause();
tl.play();
tl.reverse();`,
      highlights: [
        "Precise position control",
        "Nested timelines",
        "Labels & callbacks",
        "Playback control (pause, reverse, seek)",
      ],
    },
    {
      title: "Stagger Everything",
      description:
        "Apply beautiful stagger effects to any group of elements. Create cascading reveals, wave-like motions, and grid-based animations with a single property.",
      code: `gsap.from(".card", {
  y: 60,
  opacity: 0,
  duration: 0.8,
  stagger: {
    each: 0.15,
    from: "center",
    grid: "auto",
    ease: "power2.out"
  }
});`,
      highlights: [
        "Sequential or grid-based",
        "Start from any position",
        "Custom ease per stagger",
        "Works with any tween",
      ],
    },
    {
      title: "Responsive with matchMedia()",
      description:
        "Create responsive, accessible animations that adapt to screen size and respect user preferences like reduced motion — all built into the core.",
      code: `gsap.matchMedia().add({
  // Desktop
  "(min-width: 800px)": () => {
    gsap.to(".hero", { x: 200 });
  },
  // Mobile
  "(max-width: 799px)": () => {
    gsap.to(".hero", { y: 100 });
  },
  // Reduced motion
  "(prefers-reduced-motion: reduce)": () => {
    gsap.set(".hero", { opacity: 1 });
  }
});`,
      highlights: [
        "Auto-cleanup on breakpoint change",
        "Reduced motion support",
        "No manual resize listeners",
        "Accessibility-first design",
      ],
    },
  ],

  plugins: [
    {
      name: "ScrollTrigger",
      description: "Link any animation to scroll position with pinning, scrubbing, and snapping.",
      href: "/scroll",
      color: "#a855f7",
    },
    {
      name: "Draggable",
      description: "Make any element draggable with momentum, bounds, and snap-to-grid.",
      href: "/ui",
      color: "#06b6d4",
    },
    {
      name: "SplitText",
      description: "Split text into characters, words, and lines for granular text animation.",
      href: "/text",
      color: "#8b5cf6",
    },
    {
      name: "MorphSVG",
      description: "Morph between any two SVG shapes with fluid, organic transitions.",
      href: "/svg",
      color: "#f97316",
    },
    {
      name: "Flip",
      description: "Animate between layout states effortlessly with FLIP technique.",
      href: "/ui",
      color: "#ec4899",
    },
  ],
};

export default function CorePage() {
  return <ToolPageLayout config={config} />;
}

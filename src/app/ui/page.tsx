import ToolPageLayout from "@/components/ToolPageLayout";
import type { ToolPageConfig } from "@/components/ToolPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UI — Hyper Animation Library",
  description:
    "Create incredible interfaces that captivate and spark joy with every hover, swipe, and click.",
};

const config: ToolPageConfig = {
  heading: "UI",
  tagline: "Create incredible interfaces that captivate and spark joy with every hover, swipe and click",
  accentGradient: "linear-gradient(135deg, #06b6d4, #ec4899)",
  accent: "#06b6d4",
  introBg: "#cdf3fb",
  introText:
    "Micro-interactions, layout transitions, and interface-level magic — Hyper UI plugins make your interfaces feel alive, responsive, and utterly delightful.",

  features: [
    {
      title: "Flip Animations",
      description:
        "Animate between any two layout states effortlessly. Hyper's Flip plugin captures before/after states and smoothly interpolates — no manual position math needed.",
      code: `const state = Flip.getState(".cards");

// Change the DOM / layout
container.classList.toggle("reordered");

// FLIP animates from old → new
Flip.from(state, {
  duration: 0.8,
  ease: "power2.inOut",
  stagger: 0.05,
  absolute: true,
  onComplete: cleanup,
});`,
      highlights: [
        "Any layout change animated",
        "Zero manual position math",
        "Stagger between elements",
        "Works with CSS Grid / Flexbox",
      ],
    },
    {
      title: "Observer",
      description:
        "A unified event listener for scroll, touch, pointer, and keyboard events. Observer normalizes inputs across devices so you can build swipeable, scrollable, and interactive UIs with one API.",
      code: `Observer.create({
  target: window,
  type: "wheel,touch,pointer",
  onUp: () => goToSection(currentIndex - 1),
  onDown: () => goToSection(currentIndex + 1),
  tolerance: 10,
  preventDefault: true,
  wheelSpeed: -1,
});`,
      highlights: [
        "Unified input handling",
        "Wheel + touch + pointer",
        "Configurable tolerance",
        "Direction detection",
      ],
    },
    {
      title: "Draggable",
      description:
        "Make any DOM element draggable with smooth momentum, customizable bounds, snap-to-grid, and accessibility support. Perfect for sliders, carousels, and interactive UIs.",
      code: `Draggable.create(".slider-handle", {
  type: "x",
  bounds: ".slider-track",
  inertia: true,
  snap: {
    x: (val) => Math.round(val / 50) * 50,
  },
  onDrag: function() {
    updateSlider(this.x);
  },
  onThrowComplete: () => {
    savePosition();
  },
});`,
      highlights: [
        "Momentum & throw physics",
        "Custom snap functions",
        "Bounds & constraints",
        "Touch-optimized",
      ],
    },
    {
      title: "Micro-interactions",
      description:
        "Combine Hyper's core with UI plugins to build hover effects, click feedback, loading states, and transitions that make your interface feel premium and responsive.",
      code: `// Magnetic button effect
button.addEventListener("mousemove", (e) => {
  const { left, top, width, height } =
    button.getBoundingClientRect();
  const x = (e.clientX - left - width / 2) * 0.3;
  const y = (e.clientY - top - height / 2) * 0.3;

  gsap.to(button, {
    x, y,
    duration: 0.4,
    ease: "power2.out"
  });
});

button.addEventListener("mouseleave", () => {
  gsap.to(button, { x: 0, y: 0, duration: 0.6 });
});`,
      highlights: [
        "Magnetic hover effects",
        "Click ripple animations",
        "Skeleton loading states",
        "Page transition effects",
      ],
    },
  ],

  plugins: [
    {
      name: "Core",
      description: "The animation engine — tweens, timelines, and easings power every UI effect.",
      href: "/core",
      color: "#0ae448",
    },
    {
      name: "ScrollTrigger",
      description: "Trigger UI animations on scroll for progressive reveal effects.",
      href: "/scroll",
      color: "#a855f7",
    },
    {
      name: "SplitText",
      description: "Animate text within your interfaces for dynamic headings and labels.",
      href: "/text",
      color: "#8b5cf6",
    },
    {
      name: "MorphSVG",
      description: "Morph icons and shapes for creative UI state transitions.",
      href: "/svg",
      color: "#f97316",
    },
  ],
};

export default function UiPage() {
  return <ToolPageLayout config={config} />;
}

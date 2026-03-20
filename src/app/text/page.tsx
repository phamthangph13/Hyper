import ToolPageLayout from "@/components/ToolPageLayout";
import type { ToolPageConfig } from "@/components/ToolPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text — Hyper Animation Library",
  description:
    "Split text into characters, words, and lines for incredible text animation effects.",
};

const config: ToolPageConfig = {
  heading: "Text",
  tagline: "Every character tells a story",
  accentGradient: "linear-gradient(135deg, #8b5cf6, #6366f1, #a855f7)",
  accent: "#8b5cf6",
  introBg: "#e8e0f5",
  introText:
    "SplitText gives you per-character, per-word, and per-line control over text animation. Combine with ScrollTrigger for scroll-driven text reveals that captivate.",

  features: [
    {
      title: "SplitText",
      description:
        "Split any text element into characters, words, and lines — each wrapped in its own element for individual animation control. Fully reversible with no DOM side effects.",
      code: `const split = SplitText.create(".headline", {
  type: "chars, words, lines",
});

gsap.from(split.chars, {
  opacity: 0,
  y: 20,
  rotateX: -90,
  stagger: 0.02,
  duration: 0.6,
  ease: "back.out(1.7)",
});

// Revert when done
split.revert();`,
      highlights: [
        "Split by chars, words, or lines",
        "Individually animatable elements",
        "Clean revert to original DOM",
        "Nested split support",
      ],
    },
    {
      title: "Special Characters & Emoji",
      description:
        "SplitText handles ligatures, combined emoji, accented characters, and RTL text correctly — so your animations work beautifully in any language.",
      code: `// Works with emoji & special chars
const split = SplitText.create(".emoji-text", {
  type: "chars",
});
// "Hello 👋🏽" → ["H","e","l","l","o"," ","👋🏽"]

gsap.from(split.chars, {
  scale: 0,
  rotation: 180,
  stagger: {
    each: 0.05,
    from: "random",
  },
  ease: "elastic.out(1, 0.4)",
});`,
      highlights: [
        "Emoji skin-tone support",
        "Ligature preservation",
        "Accented characters",
        "RTL text support",
      ],
    },
    {
      title: "Line-by-Line Reveals",
      description:
        "Split text into lines and reveal them one at a time on scroll. Perfect for hero sections, article intros, and storytelling sequences.",
      code: `const split = SplitText.create(".article-intro", {
  type: "lines",
  linesClass: "split-line",
});

gsap.from(split.lines, {
  y: "100%",
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".article-intro",
    start: "top 80%",
  },
});`,
      highlights: [
        "Overflow-clip line reveals",
        "Scroll-triggered entrance",
        "Custom line class names",
        "Responsive line splitting",
      ],
    },
    {
      title: "Creative Typography",
      description:
        "Combine SplitText with Hyper's full animation toolkit for typewriter effects, text scrambles, kinetic typography, and more.",
      code: `// Typewriter effect
const split = SplitText.create(".typewriter", {
  type: "chars",
});

const tl = gsap.timeline();

tl.from(split.chars, {
  opacity: 0,
  stagger: {
    each: 0.04,
    from: "start",
  },
})
.to(".cursor", {
  opacity: 0,
  repeat: -1,
  yoyo: true,
  duration: 0.5,
}, 0);`,
      highlights: [
        "Typewriter animation",
        "Text scramble effects",
        "Kinetic typography",
        "Character-level physics",
      ],
    },
  ],

  plugins: [
    {
      name: "Core",
      description: "Tweens and timelines — the engine driving every text animation.",
      href: "/core",
      color: "#0ae448",
    },
    {
      name: "ScrollTrigger",
      description: "Trigger text reveals on scroll for immersive reading experiences.",
      href: "/scroll",
      color: "#a855f7",
    },
    {
      name: "Flip",
      description: "Combine text splits with Flip for dynamic text layout changes.",
      href: "/ui",
      color: "#ec4899",
    },
    {
      name: "MorphSVG",
      description: "Morph SVG text for unique lettering transitions and effects.",
      href: "/svg",
      color: "#f97316",
    },
  ],
};

export default function TextPage() {
  return <ToolPageLayout config={config} />;
}

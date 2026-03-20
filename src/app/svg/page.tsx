import ToolPageLayout from "@/components/ToolPageLayout";
import type { ToolPageConfig } from "@/components/ToolPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SVG — Hyper Animation Library",
  description:
    "Morph, draw, and animate SVG paths with professional-grade tools.",
};

const config: ToolPageConfig = {
  heading: "SVG",
  tagline: "Unleash your SVGenius",
  accentGradient: "linear-gradient(135deg, #f97316, #f59e0b)",
  accent: "#f97316",
  introBg: "#fde8d0",
  introText:
    "Save time and unlock creative possibilities that would otherwise be impossible. Morph between shapes, draw SVG strokes, and animate any path with pixel-perfect control.",

  features: [
    {
      title: "MorphSVG",
      description:
        "Morph between any two SVG shapes with smooth, organic transitions. No matter how different the paths — Hyper figures out the optimal interpolation automatically.",
      code: `gsap.to("#circle", {
  morphSVG: "#star",
  duration: 1.5,
  ease: "elastic.out(1, 0.5)"
});

// Morph with fine controls
gsap.to("#shape", {
  morphSVG: {
    shape: "#target",
    shapeIndex: 2,
    map: "complexity",
  }
});`,
      highlights: [
        "Any shape to any shape",
        "Automatic path matching",
        "Shape index control",
        "Rotation optimization",
      ],
    },
    {
      title: "DrawSVG",
      description:
        "Reveal SVG strokes progressively, as if being hand-drawn. Perfect for logo reveals, signature animations, and line-art storytelling.",
      code: `// Draw a stroke from 0% to 100%
gsap.from(".line-art path", {
  drawSVG: "0%",
  duration: 2,
  stagger: 0.2,
  ease: "power2.inOut"
});

// Animate a segment
gsap.to("#path", {
  drawSVG: "20% 80%",
  duration: 1
});`,
      highlights: [
        "Progressive stroke reveal",
        "Partial stroke animation",
        "Works with any SVG path",
        "Stagger across multiple paths",
      ],
    },
    {
      title: "MotionPath",
      description:
        "Animate any element along an SVG path. Cars following roads, satellites orbiting planets, or UI elements tracing custom curves — all controlled with a simple API.",
      code: `gsap.to(".rocket", {
  motionPath: {
    path: "#orbit",
    align: "#orbit",
    autoRotate: true,
    alignOrigin: [0.5, 0.5],
  },
  duration: 5,
  repeat: -1,
  ease: "none"
});`,
      highlights: [
        "Follow any SVG path",
        "Auto-rotate along path",
        "Align to path origin",
        "Cubic bezier curves",
      ],
    },
    {
      title: "Draggable + Inertia",
      description:
        "Make SVG elements interactive with drag-and-drop, throw mechanics, and snap-to-grid behavior — all with physics-based momentum.",
      code: `Draggable.create("#knob", {
  type: "rotation",
  inertia: true,
  snap: (val) => {
    return Math.round(val / 45) * 45;
  },
  bounds: { minRotation: 0, maxRotation: 270 },
  onDrag: function() {
    updateValue(this.rotation);
  }
});`,
      highlights: [
        "Drag, throw, and snap",
        "Rotation or position-based",
        "Physics-based momentum",
        "Custom snap functions",
      ],
    },
  ],

  plugins: [
    {
      name: "Core",
      description: "Tweens, timelines, and stagger — the engine powering all SVG animations.",
      href: "/core",
      color: "#0ae448",
    },
    {
      name: "ScrollTrigger",
      description: "Trigger SVG animations on scroll for immersive storytelling.",
      href: "/scroll",
      color: "#a855f7",
    },
    {
      name: "SplitText",
      description: "Combine SVG animation with text splitting for creative reveals.",
      href: "/text",
      color: "#8b5cf6",
    },
    {
      name: "Flip",
      description: "Seamlessly transition SVG elements between layout states.",
      href: "/ui",
      color: "#ec4899",
    },
  ],
};

export default function SvgPage() {
  return <ToolPageLayout config={config} />;
}

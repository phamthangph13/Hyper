"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Crazy Fast",
    description:
      "Performance is paramount. Every line of code is optimized to deliver silky-smooth animations at 60fps, even under heavy load.",
  },
  {
    title: "Compatibility",
    description:
      "Works seamlessly across all modern browsers and environments — desktop, mobile, canvas, WebGL, SVG, React, Vue, and more.",
  },
  {
    title: "Lightweight",
    description:
      "The core is incredibly small, yet packed with powerful features. Modular plugin architecture means you only load what you need.",
  },
  {
    title: "Flexible",
    description:
      "Animate any numeric property of any JavaScript object. CSS properties, SVG attributes, canvas, Three.js — anything.",
  },
  {
    title: "ScrollTrigger",
    description:
      "Link animations to scroll position with incredible precision. Pin elements, create parallax effects, and trigger at exact points.",
  },
  {
    title: "Zero Dependencies",
    description:
      "No external dependencies. No jQuery. No framework lock-in. Just pure, lean JavaScript that works everywhere.",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!cardsRef.current) return;

      gsap.from(cardsRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Hyper?</h2>
        <p className="text-hyper-cream/50 text-lg mb-16 max-w-xl">
          Built from the ground up for professional-grade animation.
        </p>

        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-hyper-border"
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-hyper-bg p-8 group hover:bg-hyper-bg-light transition-colors duration-300"
            >
              <h3 className="text-xl font-semibold mb-3 group-hover:text-hyper-green transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-hyper-cream/50 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

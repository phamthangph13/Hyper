"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const demos = [
  {
    title: "Parallax Scroll",
    description: "Multi-layer depth effect with scroll-driven speed differentials",
  },
  {
    title: "Stagger Grid",
    description: "Cascading reveals across a responsive grid layout",
  },
  {
    title: "Magnetic Buttons",
    description: "Cursor-following interaction with spring physics",
  },
  {
    title: "Morphing Shapes",
    description: "Smooth SVG path transitions between distinct forms",
  },
  {
    title: "Infinite Marquee",
    description: "Seamless horizontal text scroll with velocity control",
  },
  {
    title: "Flip Animations",
    description: "Layout transitions using Hyper's FLIP technique",
  },
];

export default function DemosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;

      gsap.from(gridRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="demos" className="py-32 px-6">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Demos</h2>
        <p className="text-hyper-cream/50 text-lg mb-16">
          Interactive examples you can edit and fork.
        </p>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {demos.map((demo, index) => (
            <a
              href="#"
              key={demo.title}
              className="group block border border-hyper-border rounded-lg overflow-hidden hover:border-hyper-green/30 transition-colors"
            >
              {/* Preview area */}
              <div className="h-44 bg-hyper-bg-light flex items-center justify-center">
                <div className="w-12 h-12 border-2 border-hyper-cream/10 rounded group-hover:border-hyper-green/40 group-hover:rotate-45 transition-all duration-500" />
              </div>

              {/* Info */}
              <div className="p-5">
                <span className="text-xs font-mono text-hyper-cream/30 mb-2 block">
                  #{String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold mb-1 group-hover:text-hyper-green transition-colors">
                  {demo.title}
                </h3>
                <p className="text-sm text-hyper-cream/40">{demo.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

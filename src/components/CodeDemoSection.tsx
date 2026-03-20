"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const codeExample = `// Animate anything with Hyper
hyper.to(".box", {
  x: 300,
  rotation: 360,
  duration: 1,
  ease: "power2.inOut"
});

// Timeline sequencing
const tl = hyper.timeline();
tl.from(".title", { y: 50, opacity: 0 })
  .from(".subtitle", { y: 30, opacity: 0 }, "-=0.3")
  .from(".cta", { scale: 0.8, opacity: 0 });

// Scroll-driven animation
ScrollTrigger.create({
  trigger: ".panel",
  start: "top top",
  end: "+=300%",
  pin: true,
  scrub: 1,
  onUpdate: (self) => {
    hyper.to(".progress", {
      width: self.progress * 100 + "%"
    });
  }
});`;

export default function CodeDemoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const codeRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!codeRef.current) return;

      gsap.from(codeRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="docs" className="py-32 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Intuitive API
            </h2>
            <p className="text-hyper-cream/50 text-lg leading-relaxed mb-8">
              Hyper&apos;s API is designed to be immediately familiar. If you know CSS, you
              already know Hyper. Animate properties with simple object syntax,
              chain animations with timelines, and control every aspect of
              playback.
            </p>

            <div className="space-y-6">
              <div className="border-l-2 border-hyper-green pl-4">
                <h4 className="font-semibold mb-1">Simple Tweens</h4>
                <p className="text-sm text-hyper-cream/50">
                  One-line animations with automatic type detection for CSS, SVG,
                  canvas, and custom properties.
                </p>
              </div>
              <div className="border-l-2 border-hyper-green/40 pl-4">
                <h4 className="font-semibold mb-1">Timeline Sequencing</h4>
                <p className="text-sm text-hyper-cream/50">
                  Chain multiple animations with precise timing control using
                  absolute or relative positioning.
                </p>
              </div>
              <div className="border-l-2 border-hyper-green/20 pl-4">
                <h4 className="font-semibold mb-1">Scroll Integration</h4>
                <p className="text-sm text-hyper-cream/50">
                  Link any animation to scroll position with
                  ScrollTrigger&apos;s powerful scrubbing, pinning, and snapping.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Code */}
          <div className="relative">
            <div className="absolute -top-4 left-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-white/10" />
              <span className="w-3 h-3 rounded-full bg-white/10" />
              <span className="w-3 h-3 rounded-full bg-white/10" />
            </div>
            <pre
              ref={codeRef}
              className="bg-hyper-bg-light border border-hyper-border rounded-lg p-6 pt-8 overflow-x-auto text-sm leading-relaxed font-mono"
            >
              <code className="text-hyper-cream/70">{codeExample}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

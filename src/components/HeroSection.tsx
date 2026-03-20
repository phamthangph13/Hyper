"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/* ── SVG Decorative Shapes ── */

function FlowerShape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="90"
      height="90"
      viewBox="0 0 90 90"
      fill="none"
    >
      <defs>
        <linearGradient id="petalGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a3c" />
          <stop offset="100%" stopColor="#d966ff" />
        </linearGradient>
      </defs>
      {/* 4 petals rotated */}
      <ellipse cx="45" cy="24" rx="16" ry="22" fill="url(#petalGrad)" />
      <ellipse
        cx="45"
        cy="24"
        rx="16"
        ry="22"
        fill="url(#petalGrad)"
        transform="rotate(90 45 45)"
      />
      <ellipse
        cx="45"
        cy="24"
        rx="16"
        ry="22"
        fill="url(#petalGrad)"
        transform="rotate(180 45 45)"
      />
      <ellipse
        cx="45"
        cy="24"
        rx="16"
        ry="22"
        fill="url(#petalGrad)"
        transform="rotate(270 45 45)"
      />
    </svg>
  );
}

function SmallFlowerShape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
    >
      <defs>
        <linearGradient id="pinkFlower" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff69b4" />
          <stop offset="100%" stopColor="#ff1493" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="28" r="20" fill="url(#pinkFlower)" />
      <circle cx="50" cy="72" r="20" fill="url(#pinkFlower)" />
      <circle cx="28" cy="50" r="20" fill="url(#pinkFlower)" />
      <circle cx="72" cy="50" r="20" fill="url(#pinkFlower)" />
    </svg>
  );
}

function HemisphereShape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="200"
      height="120"
      viewBox="0 0 200 120"
      fill="none"
    >
      <defs>
        <linearGradient id="hemiGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#00e5a0" />
          <stop offset="100%" stopColor="#00c9ff" />
        </linearGradient>
      </defs>
      <path
        d="M 0 120 A 100 100 0 0 1 200 120 Z"
        fill="url(#hemiGrad)"
      />
    </svg>
  );
}

function RingShape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
    >
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <circle cx="22" cy="22" r="18" stroke="url(#ringGrad)" strokeWidth="6" />
    </svg>
  );
}

function DiamondShape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
    >
      <defs>
        <linearGradient id="diamGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <rect
        x="11"
        y="0"
        width="15.56"
        height="15.56"
        rx="2"
        fill="url(#diamGrad)"
        transform="rotate(45 11 0)"
      />
    </svg>
  );
}

function HourglassShape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="28"
      viewBox="0 0 24 28"
      fill="none"
    >
      <polygon points="0,0 24,0 12,14" fill="#8b5cf6" />
      <polygon points="0,28 24,28 12,14" fill="#8b5cf6" />
    </svg>
  );
}

function SquiggleShape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="60"
      viewBox="0 0 28 60"
      fill="none"
    >
      <defs>
        <linearGradient id="squigGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <path
        d="M14 0 C 6 8, 22 16, 14 24 C 6 32, 22 40, 14 48 C 10 52, 18 56, 14 60"
        stroke="url(#squigGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* ── Hero Component ── */

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingLine1Ref = useRef<HTMLSpanElement>(null);
  const headingLine2Ref = useRef<HTMLSpanElement>(null);
  const flowerLogoRef = useRef<HTMLDivElement>(null);
  const squiggleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const box1Ref = useRef<HTMLDivElement>(null);
  const box2Ref = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);
  const bodyTextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.3,
      });

      /* ── Title entrance ── */
      tl.from(flowerLogoRef.current, {
        scale: 0,
        rotation: -180,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
      })
        .from(
          headingLine1Ref.current,
          { x: -120, opacity: 0, duration: 0.9 },
          "-=0.3"
        )
        .from(
          headingLine2Ref.current,
          { x: 120, opacity: 0, duration: 0.9 },
          "-=0.6"
        )
        .from(
          squiggleRef.current,
          {
            scaleY: 0,
            opacity: 0,
            duration: 0.5,
            transformOrigin: "top center",
          },
          "-=0.4"
        )
        .from(
          descRef.current,
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.2"
        );

      /* ── Second panel ── */
      tl.from(
        box1Ref.current,
        { x: -60, opacity: 0, duration: 0.5, ease: "back.out(1.4)" },
        "-=0.1"
      )
        .from(
          box2Ref.current,
          { x: -60, opacity: 0, duration: 0.5, ease: "back.out(1.4)" },
          "-=0.3"
        )
        .from(
          bodyTextRef.current,
          { y: 30, opacity: 0, duration: 0.6 },
          "-=0.3"
        );

      /* ── Floating shapes ── */
      if (shapesRef.current) {
        const shapes = Array.from(shapesRef.current.children);
        tl.from(
          shapes,
          {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "back.out(2)",
          },
          "-=0.8"
        );

        /* Continuous floating */
        shapes.forEach((el, i) => {
          gsap.to(el, {
            y: `random(-14, 14)`,
            x: `random(-8, 8)`,
            rotation: `random(-12, 12)`,
            duration: 2 + i * 0.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.2,
          });
        });
      }

      /* Squiggle wiggle */
      gsap.to(squiggleRef.current, {
        rotation: 8,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pt-16 overflow-hidden"
    >
      {/* ── Panel 1: Huge typography ── */}
      <div className="relative w-full px-6 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
        <div className="max-w-[1400px] mx-auto relative">
          {/* Flower logo */}
          <div
            ref={flowerLogoRef}
            className="absolute top-0 left-[30%] md:left-[28%] -translate-y-2"
          >
            <FlowerShape className="w-16 h-16 md:w-20 md:h-20" />
          </div>

          {/* Main heading */}
          <h1 className="font-bold leading-[0.88] tracking-tight select-none">
            <span
              ref={headingLine1Ref}
              className="block text-[clamp(4rem,13vw,11rem)] text-hyper-cream"
            >
              Animate
            </span>
            <span
              ref={headingLine2Ref}
              className="block text-[clamp(4rem,13vw,11rem)] text-hyper-cream ml-[15%] md:ml-[20%] relative"
            >
              anything
              {/* Squiggle on "t" */}
              <span
                ref={squiggleRef}
                className="absolute inline-block"
                style={{ bottom: "-8px", left: "52%", transform: "translateX(-50%)" }}
              >
                <SquiggleShape />
              </span>
            </span>
          </h1>

          {/* Description in curly braces */}
          <div
            ref={descRef}
            className="mt-10 flex items-start gap-2 text-hyper-cream/50 text-sm md:text-base max-w-md"
          >
            <span className="text-2xl font-light leading-none mt-[-2px]">
              &#123;
            </span>
            <p className="leading-relaxed">
              <strong className="text-hyper-cream font-semibold">Hyper</strong> –
              A wildly robust JavaScript animation library built for
              professionals
            </p>
            <span className="text-2xl font-light leading-none mt-[-2px]">
              &#125;
            </span>
          </div>
        </div>
      </div>

      {/* ── Panel 2: Highlight boxes + shapes ── */}
      <div className="relative w-full px-6 pb-32">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* Left: text boxes + description */}
          <div>
            <div className="flex flex-col items-start gap-3 mb-10">
              <div
                ref={box1Ref}
                className="inline-block bg-[#ff8a3c] text-black font-bold text-lg md:text-xl px-5 py-2 rounded-sm"
              >
                Animate Anything
              </div>
              <div
                ref={box2Ref}
                className="inline-block bg-[#fbbf24] text-black font-bold text-lg md:text-xl px-5 py-2 rounded-sm border-2 border-[#ff8a3c]"
              >
                That&apos;s right, Anything
              </div>
            </div>

            <p
              ref={bodyTextRef}
              className="text-hyper-cream/50 text-base md:text-lg leading-relaxed max-w-md"
            >
              Whether you&apos;re animating UI, SVG or creating immersive WebGL
              experiences, Hyper has your back.
            </p>
          </div>

          {/* Right: Floating decorative shapes */}
          <div
            ref={shapesRef}
            className="relative h-[320px] md:h-[360px] flex items-end justify-center"
          >
            {/* Ring */}
            <div className="absolute top-[20%] left-[25%]">
              <RingShape />
            </div>

            {/* Diamond */}
            <div className="absolute top-[10%] right-[10%]">
              <DiamondShape />
            </div>

            {/* Pink Flower */}
            <div className="absolute top-[15%] right-[18%]">
              <SmallFlowerShape className="w-20 h-20" />
            </div>

            {/* Hourglass */}
            <div className="absolute top-[55%] left-[40%]">
              <HourglassShape />
            </div>

            {/* Hemisphere at bottom */}
            <div className="absolute bottom-0 right-[10%]">
              <HemisphereShape className="w-48 h-28 md:w-56 md:h-32" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

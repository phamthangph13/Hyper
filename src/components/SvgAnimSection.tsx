"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── Colour palette ─────────────────────────────────── */
const COLORS = {
  orange: "#ff8a3c",
  yellow: "#fbbf24",
  cream: "#ede7df",
  lime: "#a3e635",
  cyan: "#22d3ee",
  pink: "#f472b6",
};

export default function SvgAnimSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      /* ── Circle cluster ── */
      tl.from(".anim-circle", {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(1.7)",
        transformOrigin: "center center",
      });

      /* ── Rotating rings ── */
      tl.from(
        ".anim-ring",
        {
          rotation: -180,
          scale: 0.3,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          transformOrigin: "center center",
        },
        "-=0.4"
      );

      /* ── Path draw ── */
      const paths = svg.querySelectorAll<SVGPathElement>(".anim-path");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      tl.to(
        ".anim-path",
        {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power2.inOut",
        },
        "-=0.8"
      );

      /* ── Squares popping ── */
      tl.from(
        ".anim-rect",
        {
          scale: 0,
          rotation: 90,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "back.out(2)",
          transformOrigin: "center center",
        },
        "-=0.6"
      );

      /* ── Continuous floating after reveal ── */
      gsap.to(".anim-float-1", {
        y: -14,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      gsap.to(".anim-float-2", {
        y: 12,
        duration: 2.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      gsap.to(".anim-spin", {
        rotation: 360,
        duration: 12,
        ease: "none",
        repeat: -1,
        transformOrigin: "center center",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#0e100f",
        padding: "5rem 1.5rem",
        overflow: "hidden",
        borderTop: "1px solid rgba(237,231,223,0.08)",
        borderBottom: "1px solid rgba(237,231,223,0.08)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        {/* label */}
        <p
          style={{
            color: COLORS.orange,
            fontSize: 13,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Built for Motion
        </p>
        <h2
          style={{
            fontFamily: `"Mori Gothic", sans-serif`,
            color: COLORS.cream,
            fontSize: "clamp(1.6rem, 3.6vw, 2.8rem)",
            fontWeight: 500,
            margin: "0 0 3rem",
          }}
        >
          Beautiful animations, zero effort
        </h2>

        {/* SVG Canvas */}
        <svg
          ref={svgRef}
          viewBox="0 0 1000 400"
          style={{ width: "100%", height: "auto" }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ── Grid dots background ── */}
          {Array.from({ length: 20 }).map((_, row) =>
            Array.from({ length: 40 }).map((_, col) => (
              <circle
                key={`dot-${row}-${col}`}
                cx={col * 25 + 12}
                cy={row * 20 + 10}
                r={0.6}
                fill="rgba(237,231,223,0.06)"
              />
            ))
          )}

          {/* ── Flowing wave paths ── */}
          <path
            className="anim-path"
            d="M0 200 Q150 120 300 200 T600 200 T900 200 T1000 200"
            fill="none"
            stroke={COLORS.orange}
            strokeWidth={2}
            opacity={0.5}
          />
          <path
            className="anim-path"
            d="M0 220 Q120 300 280 220 T560 220 T840 220 T1000 220"
            fill="none"
            stroke={COLORS.yellow}
            strokeWidth={1.5}
            opacity={0.4}
          />
          <path
            className="anim-path"
            d="M0 180 Q200 100 400 180 T800 180 T1000 180"
            fill="none"
            stroke={COLORS.cyan}
            strokeWidth={1}
            opacity={0.3}
          />

          {/* ── Circle cluster (left) ── */}
          <circle className="anim-circle anim-float-1" cx={140} cy={140} r={28} fill={COLORS.orange} opacity={0.9} />
          <circle className="anim-circle anim-float-2" cx={185} cy={165} r={16} fill={COLORS.yellow} opacity={0.7} />
          <circle className="anim-circle" cx={120} cy={180} r={10} fill={COLORS.cream} opacity={0.3} />

          {/* ── Rotating rings (center) ── */}
          <g className="anim-ring anim-spin" style={{ transformOrigin: "500px 200px" }}>
            <circle cx={500} cy={200} r={60} fill="none" stroke={COLORS.cream} strokeWidth={1} opacity={0.15} />
          </g>
          <g className="anim-ring" style={{ transformOrigin: "500px 200px" }}>
            <circle cx={500} cy={200} r={80} fill="none" stroke={COLORS.orange} strokeWidth={1.5} opacity={0.2} strokeDasharray="8 6" />
          </g>
          <g className="anim-ring" style={{ transformOrigin: "500px 200px" }}>
            <circle cx={500} cy={200} r={100} fill="none" stroke={COLORS.yellow} strokeWidth={1} opacity={0.12} strokeDasharray="4 8" />
          </g>
          {/* center dot */}
          <circle className="anim-circle" cx={500} cy={200} r={6} fill={COLORS.orange} />

          {/* ── Squares (right side) ── */}
          <rect className="anim-rect anim-float-2" x={760} y={110} width={36} height={36} rx={6} fill={COLORS.lime} opacity={0.7} />
          <rect className="anim-rect anim-float-1" x={820} y={160} width={24} height={24} rx={4} fill={COLORS.pink} opacity={0.6} />
          <rect className="anim-rect" x={790} y={210} width={18} height={18} rx={3} fill={COLORS.cyan} opacity={0.5} />
          <rect className="anim-rect anim-float-2" x={850} y={240} width={30} height={30} rx={5} fill={COLORS.yellow} opacity={0.6} />

          {/* ── Decorative triangles ── */}
          <polygon
            className="anim-rect anim-float-1"
            points="340,100 360,70 380,100"
            fill="none"
            stroke={COLORS.cyan}
            strokeWidth={1.5}
            opacity={0.4}
          />
          <polygon
            className="anim-rect anim-float-2"
            points="650,290 670,260 690,290"
            fill="none"
            stroke={COLORS.pink}
            strokeWidth={1.5}
            opacity={0.35}
          />

          {/* ── Small floating dots ── */}
          <circle className="anim-circle anim-float-1" cx={280} cy={280} r={4} fill={COLORS.cyan} opacity={0.5} />
          <circle className="anim-circle anim-float-2" cx={720} cy={120} r={5} fill={COLORS.orange} opacity={0.4} />
          <circle className="anim-circle anim-float-1" cx={420} cy={310} r={3} fill={COLORS.lime} opacity={0.4} />
          <circle className="anim-circle anim-float-2" cx={600} cy={90} r={3.5} fill={COLORS.cream} opacity={0.3} />

          {/* ── Cross / plus marks ── */}
          <g className="anim-rect anim-float-2" opacity={0.3}>
            <line x1={225} y1={240} x2={235} y2={240} stroke={COLORS.cream} strokeWidth={1.5} />
            <line x1={230} y1={235} x2={230} y2={245} stroke={COLORS.cream} strokeWidth={1.5} />
          </g>
          <g className="anim-rect anim-float-1" opacity={0.25}>
            <line x1={890} y1={140} x2={900} y2={140} stroke={COLORS.cream} strokeWidth={1.5} />
            <line x1={895} y1={135} x2={895} y2={145} stroke={COLORS.cream} strokeWidth={1.5} />
          </g>
        </svg>
      </div>
    </section>
  );
}

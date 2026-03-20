"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── plugin link columns matching the reference screenshot ────── */
const pluginColumns = [
  {
    heading: "Hyper",
    color: "#a3e635",
    links: ["Core", "Docs", "All Plugins"],
  },
  {
    heading: "Scroll",
    color: "#22d3ee",
    links: ["ScrollTrigger", "ScrollSmoother", "ScrollTo"],
  },
  {
    heading: "SVG",
    color: "#f472b6",
    links: ["DrawSVG", "MorphSVG", "MotionPath", "MotionPathHelper"],
  },
  {
    heading: "UI",
    color: "#ff8a3c",
    links: ["Flip", "Draggable", "Inertia", "Observer"],
  },
  {
    heading: "Text",
    color: "#fbbf24",
    links: ["SplitText", "ScrambleText", "Text Replace"],
  },
  {
    heading: "Other",
    color: "#818cf8",
    links: ["Physics2D", "PhysicsProps", "GSDevTools"],
  },
];

export default function LearnSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".plugin-col").forEach((col, i) => {
        gsap.from(col, {
          y: 24,
          opacity: 0,
          duration: 0.45,
          delay: i * 0.07,
          ease: "power2.out",
          scrollTrigger: {
            trigger: col,
            start: "top 90%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#0e100f",
        borderTop: "1px solid rgba(237,231,223,0.08)",
        padding: "4rem 1.5rem",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: "2.5rem 2rem",
        }}
      >
        {pluginColumns.map((col) => (
          <div key={col.heading} className="plugin-col">
            <h4
              style={{
                color: col.color,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              {col.heading}
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {col.links.map((link) => (
                <li key={link} style={{ marginBottom: 6 }}>
                  <a
                    href="#"
                    style={{
                      color: "#ede7df",
                      fontSize: 14,
                      textDecoration: "none",
                      opacity: 0.7,
                      transition: "opacity .2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.opacity = "1")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.opacity = "0.7")
                    }
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

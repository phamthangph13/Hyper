"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ── Types ──────────────────────────────────────────────── */

export interface FeatureBlock {
  title: string;
  description: string;
  code: string;
  language?: string;
  highlights?: string[];
}

export interface PluginCard {
  name: string;
  description: string;
  href: string;
  color: string;
}

export interface ToolPageConfig {
  /** Page heading shown in the hero */
  heading: string;
  /** Curly-brace tagline shown below shapes */
  tagline: string;
  /** Hero accent gradient (for floating shapes) */
  accentGradient: string;
  /** Accent color for highlights and badges */
  accent: string;
  /** Light accent background for the intro section */
  introBg: string;
  /** Intro text color */
  introTextColor?: string;
  /** Large intro paragraph */
  introText: string;
  /** Feature blocks shown as alternating sections */
  features: FeatureBlock[];
  /** Related plugin cards */
  plugins: PluginCard[];
}

/* ── Floating Shape Components ──────────────────────────── */

function FloatingShapes({ gradient, accent }: { gradient: string; accent: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Large sphere */}
      <div
        className="hero-shape absolute"
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: gradient,
          top: "18%",
          right: "15%",
          opacity: 0.85,
          filter: "blur(1px)",
        }}
      />
      {/* Small sphere */}
      <div
        className="hero-shape absolute"
        style={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: accent,
          top: "60%",
          right: "25%",
          opacity: 0.7,
        }}
      />
      {/* Rotated cube */}
      <div
        className="hero-shape absolute"
        style={{
          width: 40,
          height: 40,
          background: gradient,
          transform: "rotate(45deg)",
          top: "35%",
          left: "18%",
          opacity: 0.6,
          borderRadius: 6,
        }}
      />
      {/* Small diamond */}
      <div
        className="hero-shape absolute"
        style={{
          width: 20,
          height: 20,
          background: accent,
          transform: "rotate(45deg)",
          top: "70%",
          left: "30%",
          opacity: 0.5,
        }}
      />
      {/* Star-like shape */}
      <div
        className="hero-shape absolute"
        style={{
          width: 70,
          height: 70,
          borderRadius: "50%",
          background: gradient,
          top: "50%",
          right: "8%",
          opacity: 0.5,
          filter: "blur(2px)",
        }}
      />
      {/* Additional accent blob */}
      <div
        className="hero-shape absolute"
        style={{
          width: 90,
          height: 90,
          borderRadius: "40% 60% 55% 45%",
          background: gradient,
          top: "25%",
          left: "8%",
          opacity: 0.3,
          filter: "blur(8px)",
        }}
      />
    </div>
  );
}

/* ── Code Block Component ───────────────────────────────── */

function CodeBlock({ code, accent }: { code: string; accent: string }) {
  return (
    <div
      style={{
        background: "#1a1c1b",
        borderRadius: 12,
        padding: "1.5rem",
        fontFamily: "var(--font-geist-mono, monospace)",
        fontSize: 13,
        lineHeight: 1.7,
        border: "1px solid rgba(255,255,255,0.06)",
        overflow: "auto",
      }}
    >
      <pre style={{ margin: 0, color: "#ede7df" }}>
        <code
          dangerouslySetInnerHTML={{
            __html: code
              .replace(/gsap\./g, `<span style="color:${accent}">gsap.</span>`)
              .replace(
                /(timeline|to|from|fromTo|set|stagger|matchMedia|scrollTrigger|splitText|morphTo|drawSVG|flip|observer|draggable)\(/g,
                `<span style="color:#ede7df;font-weight:600">$1</span>(`
              )
              .replace(
                /(".*?")/g,
                `<span style="color:#f7a44c">$1</span>`
              )
              .replace(
                /(\/\/.*)/g,
                `<span style="color:#666">$1</span>`
              ),
          }}
        />
      </pre>
    </div>
  );
}

/* ── Main Layout ────────────────────────────────────────── */

export default function ToolPageLayout({ config }: { config: ToolPageConfig }) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const shapes = heroRef.current.querySelectorAll(".hero-shape");
    const heading = heroRef.current.querySelector(".hero-heading");
    const tagline = heroRef.current.querySelector(".hero-tagline");

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(heading, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 })
      .fromTo(tagline, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.5")
      .fromTo(
        shapes,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
        },
        "-=0.6"
      );

    // Floating animation for shapes
    shapes.forEach((shape, i) => {
      gsap.to(shape, {
        y: `+=${12 + i * 4}`,
        x: `+=${6 + i * 2}`,
        rotation: `+=${10 + i * 5}`,
        duration: 3 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.2,
      });
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <main className="flex-1">
      <Navbar />

      {/* ── Hero Section ────────────────────────────── */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e100f",
          overflow: "hidden",
          padding: "6rem 2rem 4rem",
        }}
      >
        <FloatingShapes gradient={config.accentGradient} accent={config.accent} />

        <h1
          className="hero-heading"
          style={{
            fontSize: "clamp(5rem, 15vw, 12rem)",
            fontWeight: 800,
            color: "#ede7df",
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
            textAlign: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          {config.heading}
        </h1>

        <p
          className="hero-tagline"
          style={{
            marginTop: "2rem",
            fontSize: "clamp(1rem, 2vw, 1.35rem)",
            color: "rgba(237,231,223,0.7)",
            textAlign: "center",
            maxWidth: 600,
            lineHeight: 1.6,
            position: "relative",
            zIndex: 2,
          }}
        >
          <span style={{ color: config.accent, fontWeight: 600 }}>{"{ "}</span>
          {config.tagline}
          <span style={{ color: config.accent, fontWeight: 600 }}>{" }"}</span>
        </p>
      </section>

      {/* ── Intro Section ───────────────────────────── */}
      <section
        style={{
          background: config.introBg,
          padding: "5rem 2rem",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <p
            style={{
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: 600,
              lineHeight: 1.5,
              color: config.introTextColor || "#0e100f",
              marginBottom: "2rem",
            }}
          >
            {config.introText}
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="#features"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "0.7rem 2rem",
                borderRadius: 999,
                background: "#0e100f",
                color: "#ede7df",
                fontWeight: 600,
                fontSize: 15,
                textDecoration: "none",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Docs
            </Link>
            <Link
              href="/#showcase"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "0.7rem 2rem",
                borderRadius: 999,
                background: "transparent",
                color: "#0e100f",
                fontWeight: 600,
                fontSize: 15,
                textDecoration: "none",
                border: "2px solid #0e100f",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#0e100f";
                e.currentTarget.style.color = "#ede7df";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#0e100f";
              }}
            >
              Showcase
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feature Sections (alternating) ──────────── */}
      <div id="features">
        {config.features.map((feature, i) => {
          const isDark = i % 2 === 0;
          return (
            <section
              key={feature.title}
              style={{
                background: isDark ? "#0e100f" : "#1a1c1b",
                padding: "5rem 2rem",
              }}
            >
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "3rem",
                  alignItems: "center",
                }}
                className="feature-grid"
              >
                {/* Text side */}
                <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "4px 14px",
                      borderRadius: 999,
                      background: `${config.accent}22`,
                      color: config.accent,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      marginBottom: 16,
                    }}
                  >
                    Feature
                  </div>
                  <h2
                    style={{
                      fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                      fontWeight: 700,
                      color: "#ede7df",
                      lineHeight: 1.15,
                      marginBottom: 16,
                    }}
                  >
                    {feature.title}
                  </h2>
                  <p
                    style={{
                      fontSize: 16,
                      lineHeight: 1.7,
                      color: "rgba(237,231,223,0.65)",
                      marginBottom: 24,
                    }}
                  >
                    {feature.description}
                  </p>
                  {feature.highlights && (
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      {feature.highlights.map((h) => (
                        <li
                          key={h}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            fontSize: 14,
                            color: "rgba(237,231,223,0.75)",
                            padding: "6px 0",
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: config.accent,
                              flexShrink: 0,
                            }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Code side */}
                <div style={{ order: i % 2 === 0 ? 2 : 1 }}>
                  <CodeBlock code={feature.code} accent={config.accent} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ── Plugins Grid ────────────────────────────── */}
      <section
        style={{
          background: "#0e100f",
          padding: "5rem 2rem",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              fontWeight: 700,
              color: "#ede7df",
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            Related Tools
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "rgba(237,231,223,0.5)",
              fontSize: 16,
              marginBottom: 48,
            }}
          >
            Supercharge your animations with powerful plugins
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {config.plugins.map((plugin) => (
              <Link
                key={plugin.name}
                href={plugin.href}
                style={{
                  background: "#1a1c1b",
                  borderRadius: 14,
                  padding: "1.5rem",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.25s ease",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = plugin.color;
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 12px 32px ${plugin.color}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: `${plugin.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: plugin.color,
                    }}
                  />
                </div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#ede7df",
                    margin: 0,
                  }}
                >
                  {plugin.name}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "rgba(237,231,223,0.5)",
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {plugin.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

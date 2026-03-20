"use client";

import { useState } from "react";

/* ── Footer link groups matching reference screenshot ───────── */
const footerNav = [
  {
    heading: "Hyper",
    links: ["Blog", "Showcase", "Learn Hyper", "Hyper & Webflow", "Contact Us"],
  },
  {
    heading: "Connect",
    links: ["Forums", "Codepen", "LinkedIn", "Bluesky", "GitHub", "X"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer
      style={{
        background: "#ede7df",
        color: "#1a1a1a",
        padding: "4rem 1.5rem 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        {/* ── Top row: newsletter + nav columns ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
          }}
          className="md-footer-grid"
        >
          {/* Newsletter */}
          <div style={{ gridColumn: "1 / -1" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "3rem",
                alignItems: "start",
              }}
              className="md-footer-inner"
            >
              {/* Left: newsletter */}
              <div>
                <h3
                  style={{
                    fontSize: "clamp(1.4rem, 2.6vw, 2rem)",
                    fontWeight: 500,
                    lineHeight: 1.3,
                    marginBottom: "1.5rem",
                    maxWidth: 380,
                  }}
                >
                  Keep in the loop with the Hyper® newsletter.
                </h3>

                {/* Email input */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    borderBottom: "1.5px solid #1a1a1a",
                    paddingBottom: 6,
                    maxWidth: 360,
                  }}
                >
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      fontSize: 14,
                      color: "#1a1a1a",
                      paddingBlock: 4,
                    }}
                  />
                  <button
                    aria-label="Subscribe"
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 4,
                      color: "#1a1a1a",
                      fontSize: 20,
                    }}
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Right: nav columns */}
              <div
                style={{
                  display: "flex",
                  gap: "4rem",
                  flexWrap: "wrap",
                }}
              >
                {footerNav.map((col) => (
                  <div key={col.heading}>
                    <h4
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        marginBottom: 12,
                      }}
                    >
                      {col.heading}
                    </h4>
                    <ul
                      style={{ listStyle: "none", padding: 0, margin: 0 }}
                    >
                      {col.links.map((link) => (
                        <li key={link} style={{ marginBottom: 6 }}>
                          <a
                            href="#"
                            style={{
                              color: "#1a1a1a",
                              opacity: 0.65,
                              fontSize: 14,
                              textDecoration: "none",
                              transition: "opacity .2s",
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.opacity = "1")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.opacity = "0.65")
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
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            borderTop: "1px solid rgba(26,26,26,0.12)",
            marginTop: "3rem",
            paddingBlock: "1.4rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          {/* Left */}
          <span style={{ fontSize: 12, opacity: 0.5 }}>
            © 2025 Hyper – A Webflow Product. All rights reserved.
          </span>

          {/* Center logo mark */}
          <span
            style={{
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "-0.03em",
              color: "#1a1a1a",
            }}
          >
            ▲
          </span>

          {/* Right */}
          <div style={{ display: "flex", gap: "1rem", fontSize: 12 }}>
            <a
              href="#"
              style={{
                color: "#1a1a1a",
                opacity: 0.5,
                textDecoration: "none",
                transition: "opacity .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              style={{
                color: "#1a1a1a",
                opacity: 0.5,
                textDecoration: "none",
                transition: "opacity .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>


    </footer>
  );
}

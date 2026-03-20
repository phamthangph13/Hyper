"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

/* ── data ───────────────────────────────────────────────── */
const showcaseItems = [
  {
    title: "Hyper Showreel 2024",
    url: "https://www.youtube.com/watch?v=ic-bHSoIUaA",
    tools: "Watch Previous Showreels",
    toolsUrl:
      "https://youtube.com/playlist?list=PLLLrVKlAVicLCG0u8WkwLueVU40z0U456&si=FtIszRBdaARjuaAA",
    video:
      "https://gsap.com/community/uploads/monthly_2025_01/trimmed.mp4.b3ee24a03e178b0c306dba74ff29e698.mp4",
  },
  {
    title: "Planetoño",
    url: "https://www.planetono.space/",
    tools: "ScrollTrigger, Flip, SplitText",
    video:
      "https://gsap.com/community/uploads/monthly_2026_03/03-18-2026-Planetono-video-sow.mp4.fd4aa50591db437ef22de33578f4ea94.mp4",
  },
  {
    title: "Quentin Hocdé",
    url: "https://quentinhocde.com",
    tools: "ScrollTrigger, Draggable, SplitText",
    video:
      "https://gsap.com/community/uploads/monthly_2026_03/03-11-2026-Quentin-Hocde-video-sow.mp4.fd043bd3bc349e70de74e5bc9988675f.mp4",
  },
  {
    title: "Anima",
    url: "https://www.anima.ai/",
    tools: "ScrollTrigger",
    video:
      "https://gsap.com/community/uploads/monthly_2026_03/03-04-2026-Anima-video-sow.mp4.542c147b55e4a060381ec44796b11a9a.mp4",
  },
  {
    title: "Lando Norris",
    url: "https://landonorris.com",
    tools: "ScrollTrigger, MotionPath, Flip, SplitText",
    video:
      "https://gsap.com/community/uploads/monthly_2026_02/02-25-2026-Lando-Norris-video-sow.mp4.96cdfcf4dfc535fab128ffd23a1970eb.mp4",
  },
  {
    title: "They Call Me Giulio",
    url: "https://www.theycallmegiulio.com/",
    tools: "ScrollTrigger, SplitText",
    video: "",
  },
];

const TOTAL = showcaseItems.length;

/* ── Each card is this fraction of the viewport ── */
const CARD_WIDTH_VW = 48; // % of viewport for each card
const GAP_VW = 2; // gap between cards in vw
const STEP_VW = CARD_WIDTH_VW + GAP_VW; // total step per slide

/* ── curly brace SVG ─────────────────────────────────── */
const CURLY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 27 78" aria-hidden="true" style="height:1.3em;width:auto;display:inline-block;vertical-align:middle;opacity:0.35"><path fill="#FFFCE1" d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"/></svg>`;

/* ── component ─────────────────────────────────────────── */
export default function ShowcaseSection() {
  const activeRef = useRef(0);
  const animatingRef = useRef(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const titleRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const toolsRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  /* ── helper: compute the track's X offset to center a card ── */
  const EDGE_PAD_VW = 6; // left/right padding for first/last item
  const getTrackX = useCallback((index: number) => {
    // ideal centred position
    const centered = 50 - (index * STEP_VW + CARD_WIDTH_VW / 2);
    // clamp so first item doesn't float in the middle
    const maxX = EDGE_PAD_VW; // first item: left edge at 6vw
    const minX = -(((TOTAL - 1) * STEP_VW) + CARD_WIDTH_VW - 100 + EDGE_PAD_VW); // last item: right edge at 94vw
    return Math.max(minX, Math.min(maxX, centered));
  }, []);

  /* ── helper: update active state via DOM ── */
  const setActiveVisuals = useCallback((index: number) => {
    titleRefs.current.forEach((el, i) => {
      if (!el) return;
      const link = el.querySelector("a");
      if (i === index) {
        el.style.color = "#ede7df";
        el.style.fontWeight = "600";
        if (link) {
          link.removeAttribute("tabindex");
          link.removeAttribute("aria-hidden");
        }
      } else {
        el.style.color = "rgba(237,231,223,0.3)";
        el.style.fontWeight = "400";
        if (link) {
          link.setAttribute("tabindex", "-1");
          link.setAttribute("aria-hidden", "true");
        }
      }
    });

    toolsRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === index) {
        el.style.opacity = "1";
        el.style.position = "relative";
        el.removeAttribute("aria-hidden");
      } else {
        el.style.opacity = "0";
        el.style.position = "absolute";
        el.setAttribute("aria-hidden", "true");
      }
    });

    /* dim / brighten cards */
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        opacity: i === index ? 1 : 0.4,
        scale: i === index ? 1 : 0.92,
        duration: 0.5,
        ease: "power2.out",
      });
    });
  }, []);

  /* ── slideTo ─────────────────────────────────────────── */
  const slideTo = useCallback(
    (index: number) => {
      if (animatingRef.current || index === activeRef.current) return;
      animatingRef.current = true;

      const old = activeRef.current;
      activeRef.current = index;

      /* pause old video */
      const oldV = videoRefs.current[old];
      if (oldV) oldV.pause();

      /* update titles / tools immediately */
      setActiveVisuals(index);

      /* animate track */
      const track = trackRef.current;
      if (track) {
        gsap.to(track, {
          x: `${getTrackX(index)}vw`,
          duration: 0.7,
          ease: "power3.inOut",
          onComplete: () => {
            animatingRef.current = false;
            const v = videoRefs.current[index];
            if (v) {
              v.currentTime = 0;
              v.play().catch(() => {});
            }
          },
        });
      }
    },
    [setActiveVisuals, getTrackX],
  );

  const goNext = useCallback(() => {
    slideTo((activeRef.current + 1) % TOTAL);
  }, [slideTo]);

  const goPrev = useCallback(() => {
    slideTo((activeRef.current - 1 + TOTAL) % TOTAL);
  }, [slideTo]);

  /* ── mount: initial position + play first video ────── */
  useEffect(() => {
    const track = trackRef.current;
    if (track) {
      gsap.set(track, { x: `${getTrackX(0)}vw` });
    }
    /* set initial card scales/opacity */
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        opacity: i === 0 ? 1 : 0.4,
        scale: i === 0 ? 1 : 0.92,
      });
    });
    setActiveVisuals(0);

    const timer = setTimeout(() => {
      const v = videoRefs.current[0];
      if (v) v.play().catch(() => {});
    }, 600);
    return () => clearTimeout(timer);
  }, [setActiveVisuals, getTrackX]);

  /* ── keyboard ───────────────────────────────────────── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  /* ── render ──────────────────────────────────────────── */
  return (
    <section
      id="showcase"
      style={{
        position: "relative",
        padding: "6rem 0 4rem",
        overflow: "hidden",
      }}
    >
      {/* heading (contained) */}
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 700,
            color: "#ede7df",
            marginBottom: "2.5rem",
          }}
        >
          Showcase
        </h2>
      </div>

      {/* ────── center-mode carousel ────── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          overflow: "visible",
          marginBottom: "1.5rem",
        }}
      >
        {/* track — a horizontal row of cards positioned via left offset */}
        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: `${GAP_VW}vw`,
            willChange: "transform",
          }}
        >
          {showcaseItems.map((s, i) => (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{
                flex: `0 0 ${CARD_WIDTH_VW}vw`,
                width: `${CARD_WIDTH_VW}vw`,
                aspectRatio: "16/9",
                borderRadius: 12,
                overflow: "hidden",
                background: "#111",
                cursor: i !== activeRef.current ? "pointer" : "default",
                transformOrigin: "center center",
              }}
              onClick={() => {
                if (i !== activeRef.current) slideTo(i);
              }}
            >
              <video
                ref={(el) => { videoRefs.current[i] = el; }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src={s.video} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
      </div>

      {/* details (contained) */}
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >

        {/* bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="/showcases"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "0.6rem 1.5rem",
              borderRadius: 9999,
              border: "1px solid rgba(237,231,223,0.2)",
              color: "#ede7df",
              fontSize: 14,
              textDecoration: "none",
              background: "transparent",
              transition: "background 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(237,231,223,0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            Explore All Showcases
          </a>

          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={goPrev}
              aria-label="Previous"
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(237,231,223,0.2)",
                background: "transparent",
                color: "rgba(237,231,223,0.6)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ede7df";
                e.currentTarget.style.background = "rgba(237,231,223,0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(237,231,223,0.6)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goNext}
              aria-label="Next"
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(237,231,223,0.2)",
                background: "transparent",
                color: "rgba(237,231,223,0.6)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ede7df";
                e.currentTarget.style.background = "rgba(237,231,223,0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(237,231,223,0.6)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

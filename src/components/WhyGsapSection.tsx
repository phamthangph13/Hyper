"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── curly-brace label ───────────────────────────────── */
const CURLY_LEFT = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 27 78" aria-hidden="true" style="height:1.1em;width:auto;display:inline-block;vertical-align:middle;opacity:0.6"><path fill="#FFFCE1" d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"/></svg>`;
const CURLY_RIGHT = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 27 78" aria-hidden="true" style="height:1.1em;width:auto;display:inline-block;vertical-align:middle;opacity:0.6;transform:scaleX(-1)"><path fill="#FFFCE1" d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"/></svg>`;

export default function WhyGsapSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* label fade-in */
      gsap.from(labelRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      /* big text reveal – each word */
      const words = textRef.current?.querySelectorAll(".why-word");
      if (words?.length) {
        gsap.from(words, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── split text into <span> per word ── */
  const rawText =
    "Hyper allows you to effortlessly animate anything JS can touch. Delivering silky-smooth performance and unmatched support so you can focus on the fun stuff.";
  const wordSpans = rawText.split(" ").map((w, i) => (
    <span
      key={i}
      className="why-word"
      style={{ display: "inline-block", marginRight: "0.35em" }}
    >
      {w}
    </span>
  ));

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#0e100f",
        padding: "6rem 1.5rem",
        borderTop: "1px solid rgba(237,231,223,0.08)",
        borderBottom: "1px solid rgba(237,231,223,0.08)",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* label */}
        <div
          ref={labelRef}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            marginBottom: "2rem",
            fontSize: 13,
            color: "#ede7df",
            letterSpacing: "0.04em",
          }}
          dangerouslySetInnerHTML={{
            __html: `${CURLY_LEFT} <span style="padding:0 0.3em">Why Hyper?</span> ${CURLY_RIGHT}`,
          }}
        />

        {/* big statement */}
        <p
          ref={textRef}
          style={{
            fontFamily: `"Mori Gothic", sans-serif`,
            fontSize: "clamp(1.8rem, 4.2vw, 3.4rem)",
            lineHeight: 1.2,
            color: "#ede7df",
            margin: 0,
            fontWeight: 400,
            letterSpacing: "-0.01em",
            flexWrap: "wrap",
            display: "flex",
          }}
        >
          {wordSpans}
        </p>
      </div>
    </section>
  );
}

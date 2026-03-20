"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

/* ── dropdown data (matching reference screenshot) ─── */
const toolsLeft = [
  { name: "Core", href: "/core" },
  { name: "Scroll", href: "/scroll" },
  { name: "SVG", href: "/svg" },
  { name: "UI", href: "/ui" },
  { name: "Text", href: "/text" },
];

const toolsRight = [
  { name: "Installation", href: "#" },
  { name: "Hyper & React", href: "#" },
  { name: "Video Lessons", href: "#" },
];

const menuItems = [
  { label: "Tools", href: "#", hasDropdown: true },
  { label: "Showcase", href: "#showcase" },
  { label: "Community", href: "#" },
  { label: "Learn Hyper", href: "#learn" },
  { label: "Docs", href: "/docs" },
  { label: "Demos", href: "/demos" },
];

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openDropdown = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsDropdownOpen(true);
  }, []);

  const closeDropdown = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 200);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-hyper-bg/90 backdrop-blur-md border-b border-hyper-border">
      <div className="max-w-[1400px] mx-auto h-full px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-hyper-cream text-xl font-bold tracking-tight">
          Hyper
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                <button
                  ref={triggerRef}
                  className={`text-sm transition-colors ${
                    isDropdownOpen
                      ? "text-hyper-cream underline underline-offset-4"
                      : "text-hyper-cream/70 hover:text-hyper-cream"
                  }`}
                >
                  {item.label}
                </button>

                {/* Dropdown panel */}
                {isDropdownOpen && (
                  <>
                    {/* Tiny caret / connector */}
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 16,
                        width: 0,
                        height: 0,
                        borderLeft: "7px solid transparent",
                        borderRight: "7px solid transparent",
                        borderBottom: "7px solid #0ae448",
                        marginTop: 12,
                        zIndex: 60,
                      }}
                    />

                    {/* Panel */}
                    <div
                      style={{
                        position: "absolute",
                        top: "calc(100% + 19px)",
                        left: -12,
                        width: 420,
                        background: "#ede7df",
                        borderRadius: 12,
                        overflow: "hidden",
                        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                        zIndex: 59,
                      }}
                    >
                      {/* Two-column links */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 0,
                          padding: "1.25rem 1.5rem 1rem",
                        }}
                      >
                        {/* Left column */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          {toolsLeft.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              style={{
                                fontSize: 15,
                                color: "#0e100f",
                                textDecoration: "none",
                                padding: "4px 0",
                                fontWeight: 500,
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.color = "#0ae448")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.color = "#0e100f")
                              }
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>

                        {/* Right column */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          {toolsRight.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              style={{
                                fontSize: 15,
                                color: "#0e100f",
                                textDecoration: "none",
                                padding: "4px 0",
                                fontWeight: 500,
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.color = "#0ae448")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.color = "#0e100f")
                              }
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Promo banner at bottom */}
                      <div
                        style={{
                          position: "relative",
                          padding: "1rem 1.5rem",
                          background: "#0e100f",
                          borderTop: "1px solid rgba(0,0,0,0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          overflow: "hidden",
                          minHeight: 80,
                        }}
                      >
                        <p
                          style={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#ede7df",
                            lineHeight: 1.4,
                            maxWidth: "55%",
                          }}
                        >
                          Professional-grade
                          <br />
                          JavaScript animation for the
                          <br />
                          modern web
                        </p>

                        {/* Decorative shapes */}
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          <div
                            style={{
                              width: 16,
                              height: 16,
                              background: "#f7a44c",
                              transform: "rotate(45deg)",
                            }}
                          />
                          <div
                            style={{
                              width: 20,
                              height: 20,
                              background: "linear-gradient(135deg, #ff6b9d, #c471ed)",
                              borderRadius: "50%",
                            }}
                          />
                          <div
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: "50%",
                              background:
                                "linear-gradient(135deg, #0ae448, #00b4d8, #c471ed)",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-hyper-cream/70 hover:text-hyper-cream transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-6">
          <Button
            variant="outline"
            className="border-hyper-cream text-hyper-cream hover:bg-hyper-cream hover:text-hyper-bg text-sm font-semibold px-5 rounded-full"
          >
            Get Hyper
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle mobile menu"
        >
          <span
            className={`block w-6 h-[2px] bg-hyper-cream transition-transform duration-300 ${
              isMobileOpen ? "rotate-45 translate-y-[5px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-hyper-cream transition-opacity duration-300 ${
              isMobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-hyper-cream transition-transform duration-300 ${
              isMobileOpen ? "-rotate-45 -translate-y-[5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-hyper-bg border-b border-hyper-border">
          <div className="px-6 py-6 space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-base text-hyper-cream/70 hover:text-hyper-cream transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-hyper-border">
              <Button
                variant="outline"
                className="w-full border-hyper-cream text-hyper-cream hover:bg-hyper-cream hover:text-hyper-bg text-sm font-semibold rounded-full"
              >
                Get Hyper
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

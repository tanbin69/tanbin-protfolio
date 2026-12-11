"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;

    const updateNavigationState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const atPageBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;

      if (atPageBottom) {
        setActiveId("contact");
        return;
      }

      const probeY = scrollY + 140;
      let currentSection: string = NAV_LINKS[0].id;

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probeY) {
          currentSection = link.id;
        }
      }

      setActiveId(currentSection);
    };

    const handleScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNavigationState);
      }
    };

    updateNavigationState();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const wasOpen = mobileOpen;
    setActiveId(id);
    setMobileOpen(false);

    // On phones the dropdown is collapsing at this moment. Wait for it to
    // finish, then scroll explicitly instead of relying on the browser's
    // native #anchor jump, which gets interrupted by the layout change.
    window.setTimeout(
      () => {
        const el = document.getElementById(id);
        if (!el) return;
        const headerHeight = headerRef.current?.offsetHeight ?? 64;
        const top =
          id === "home"
            ? 0
            : el.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: "smooth" });
        window.history.replaceState(null, "", `#${id}`);
      },
      wasOpen ? 260 : 0,
    );
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0F0E47]/85 backdrop-blur-xl border-b border-[#505081]/45 shadow-[0_8px_32px_rgba(9,8,48,0.55)]"
          : "bg-[#0F0E47]/45 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "home")}
          className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8686AC] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#505081] to-[#272757] border border-[#8686AC]/50 font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-wider text-[#F4F5FB] shadow-[0_0_20px_rgba(80,80,129,0.45)] transition-transform duration-200 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden sm:inline font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-wide text-[#E2E4F3] group-hover:text-white transition-colors">
            Tanbin<span className="text-[#8686AC]">.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 rounded-full border border-[#505081]/45 bg-[#272757]/55 px-2 py-1 backdrop-blur-md">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8686AC] ${
                    isActive
                      ? "text-white"
                      : "text-[#C8C9E2] hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#505081]/80 border border-[#8686AC]/45 shadow-[0_0_16px_rgba(134,134,172,0.28)]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className="rounded-xl border border-[#8686AC]/50 bg-[#272757]/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#F4F5FB] transition-all duration-200 hover:border-[#8686AC] hover:bg-[#505081]/70 hover:shadow-[0_0_22px_rgba(134,134,172,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8686AC]"
          >
            Let&apos;s Connect
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#505081]/60 bg-[#272757]/70 p-2 text-[#F4F5FB] hover:border-[#8686AC] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] origin-left bg-gradient-to-r from-[#505081] via-[#8686AC] to-[#C8C9E2]"
      />

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-[#505081]/45 bg-[#0F0E47]/95 backdrop-blur-xl"
          >
            <ul className="flex flex-col gap-1.5 px-4 py-4">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#505081]/70 text-white border border-[#8686AC]/45"
                          : "text-[#C8C9E2] hover:bg-[#272757]/80 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
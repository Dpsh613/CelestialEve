"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Shared Lenis instance so programmatic scrolls (header, back-to-top, etc.)
// can go through Lenis instead of fighting it with window.scrollTo().
let sharedLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return sharedLenis;
}

/** Scroll to a position or element through Lenis when available. */
export function smoothScrollTo(
  target: number | string | HTMLElement,
  options?: { immediate?: boolean },
) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target as never, options);
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: options?.immediate ? "auto" : "smooth" });
  }
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "scrollRestoration" in window.history
    ) {
      window.history.scrollRestoration = "manual";
    }

    // Smooth scrolling is itself motion — respect reduced-motion preference
    // and fall back to native scrolling.
    if (prefersReducedMotion) return;

    const lenis = new Lenis();
    lenisRef.current = lenis;
    sharedLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (sharedLenis === lenis) sharedLenis = null;
    };
  }, [prefersReducedMotion]);

  // Reset scroll position on route change
  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}

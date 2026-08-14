"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface DepthRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Perspective distance in px on the parent. Default 1000 */
  perspective?: number;
  /** Fold angle in degrees on entry. Kept gentle. Default 8 */
  fold?: number;
}

/**
 * DepthReveal — a scroll-entrance with real perspective: the element rises
 * into place while unfolding from a slight backward lean, as if settling
 * onto the page plane. Once only, reduced-motion safe.
 */
export function DepthReveal({
  children,
  delay = 0,
  className,
  perspective = 1000,
  fold = 8,
}: DepthRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <div className={cn(className)} style={{ perspective }}>
      <motion.div
        initial={{ opacity: 0, y: 56, rotateX: fold }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }}
        style={{ transformOrigin: "50% 100%" }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

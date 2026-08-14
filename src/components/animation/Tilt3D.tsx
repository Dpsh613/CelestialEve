"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { PointerEvent, ReactNode, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. Kept low by default — depth, not a gimmick. */
  maxTilt?: number;
  /** Perspective distance in px. Smaller = more dramatic depth. */
  perspective?: number;
  /** Soft light reflection that follows the pointer across the surface. */
  glare?: boolean;
}

/**
 * Tilt3D — subtle pointer-driven perspective tilt.
 *
 * - Only activates on devices with a fine pointer (hover + mouse/trackpad);
 *   touch and reduced-motion users get a completely static render.
 * - Rotation, lift and glare run on motion values + springs so everything
 *   stays on the GPU (transform/opacity only).
 * - Children rendered with `translateZ(...)` inside a `preserve-3d` parent
 *   will float above the tilted plane for real layered depth.
 */
export function Tilt3D({
  children,
  className,
  maxTilt = 3.5,
  perspective = 1200,
  glare = true,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const canTilt = hasFinePointer && !prefersReducedMotion;

  // Pointer position normalized to -0.5..0.5 within the container
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    ...springConfig,
    restDelta: 0.001,
  });
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    ...springConfig,
    restDelta: 0.001,
  });

  // Glare — a soft highlight tracking the pointer, faded out at rest
  const glareOpacity = useSpring(0, { stiffness: 150, damping: 25 });
  const glareX = useTransform(x, [-0.5, 0.5], [20, 80]);
  const glareY = useTransform(y, [-0.5, 0.5], [20, 80]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.09), transparent 55%)`;

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!canTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
    if (glare) glareOpacity.set(1);
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
    glareOpacity.set(0);
  }

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      style={{ perspective }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className="h-full w-full"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background: glareBackground,
              opacity: glareOpacity,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

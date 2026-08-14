"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { HeroContent } from "@/types/index";
import { Button } from "@/components/ui/button";

interface HeroSplitProps {
  hero: HeroContent;
}

export function HeroSplit({ hero }: HeroSplitProps) {
  // Directly use the single image references from your interface
  const imageUrl = hero.single_image_ref || "";
  const imageAlt = hero.single_image_alt || "Hero Image";

  // Determine text alignment based on interface
  const isRightAligned = hero.text_position === "right";

  return (
    <section className="relative flex flex-col lg:flex-row min-h-[85vh] w-full bg-surface-dark">
      {/* TEXT HALF */}
      <div
        className={`flex-1 flex flex-col justify-center px-6 py-20 md:px-16 lg:px-24 z-10 
          ${isRightAligned ? "lg:order-1" : "lg:order-3"}`}
      >
        <div className="max-w-2xl">
          {hero.eyebrow_text && (
            <span className="block text-sm font-semibold tracking-[0.2em] text-text-on-dark/60 uppercase mb-6">
              {hero.eyebrow_text}
            </span>
          )}

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-white leading-[1.1] mb-6">
            {hero.headline_parts
              ? hero.headline_parts.map((part, index) => (
                  <span
                    key={index}
                    className={
                      part.emphasis
                        ? "italic font-light text-text-on-dark/80 block mt-2"
                        : "font-medium"
                    }
                  >
                    {part.text}
                  </span>
                ))
              : hero.headline}
          </h1>

          {hero.subheadline && (
            <p className="text-lg text-text-on-dark/60 leading-relaxed max-w-lg mb-10">
              {hero.subheadline}
            </p>
          )}

          {hero.show_cta && (
            <Link href={(hero.cta_ref || "/contact") as Route}>
              <Button
                size="lg"
                className="bg-surface-raised text-text-primary hover:bg-surface-inset rounded-none px-8 py-6 text-base group"
              >
                Book Your Stay
                <ArrowRight
                  size={18}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* IMAGE HALF */}
      <div
        className={`flex-1 relative min-h-[50vh] lg:min-h-full w-full 
          ${isRightAligned ? "lg:order-1" : "lg:order-2"}`}
      >
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-surface-dark/20" />
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroContent } from "@/types/index"; // Adjust path to where your interfaces are
import { Button } from "@/components/ui/button";

interface HeroSplitProps {
  hero: HeroContent;
}

export function HeroSplit({ hero }: HeroSplitProps) {
  // We'll use the first image from the array for the split image side
  const mainImage = hero.slideshow_images?.[0] || {
    image_ref: hero.single_image_ref || "",
    alt_text: hero.single_image_alt || "Hero Image",
  };

  // Determine text alignment based on interface
  const isRightAligned = hero.text_position === "right";

  return (
    <section className="relative flex flex-col lg:flex-row min-h-[85vh] w-full bg-stone-950">
      {/* 
        TEXT HALF 
        We use bg-stone-950 (very dark gray/black) and explicit text-white 
        to ensure Celestial Eve's text is absolutely white.
      */}
      <div
        className={`flex-1 flex flex-col justify-center px-6 py-20 md:px-16 lg:px-24 z-10 
          ${isRightAligned ? "lg:order-1" : "lg:order-3"}`}
      >
        <div className="max-w-2xl">
          {/* Eyebrow */}
          {hero.eyebrow_text && (
            <span className="block text-sm font-semibold tracking-[0.2em] text-stone-400 uppercase mb-6">
              {hero.eyebrow_text}
            </span>
          )}

          {/* Headline (Explicitly text-white) */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-white leading-[1.1] mb-6">
            {hero.headline_parts
              ? hero.headline_parts.map((part, index) => (
                  <span
                    key={index}
                    className={
                      part.emphasis
                        ? "italic font-light text-stone-300 block mt-2"
                        : "font-medium"
                    }
                  >
                    {part.text}
                  </span>
                ))
              : hero.headline}
          </h1>

          {/* Subheadline */}
          {hero.subheadline && (
            <p className="text-lg text-stone-400 leading-relaxed max-w-lg mb-10">
              {hero.subheadline}
            </p>
          )}

          {/* CTA */}
          {hero.show_cta && (
            <Link href={hero.cta_ref || ("/stay/book" as any)}>
              <Button
                size="lg"
                className="bg-white text-stone-950 hover:bg-stone-200 rounded-none px-8 py-6 text-base group"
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
        {mainImage.image_ref && (
          <Image
            src={mainImage.image_ref}
            alt={mainImage.alt_text}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        )}
        {/* Subtle inner shadow to blend image with the dark text block */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-stone-950/20" />
      </div>
    </section>
  );
}

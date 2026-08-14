"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
}

export type GalleryCategory = "property" | "rooms" | "experiences" | "events";

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  property: "Property",
  rooms: "Rooms",
  experiences: "Experiences",
  events: "Events",
};

interface GalleryGridProps {
  images: GalleryImage[];
}

/**
 * Gallery — a quiet filterable wall of imagery.
 * Categories as understated text tabs, images in an editorial
 * mosaic. Touch-friendly, keyboard-accessible.
 */
export function GalleryGrid({ images }: GalleryGridProps) {
  const [active, setActive] = useState<GalleryCategory | "all">("all");

  const categories = (Object.keys(CATEGORY_LABELS) as GalleryCategory[]).filter(
    (c) => images.some((img) => img.category === c),
  );

  const visible =
    active === "all" ? images : images.filter((img) => img.category === active);

  return (
    <div>
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-12 md:mb-16"
      >
        <button
          role="tab"
          aria-selected={active === "all"}
          onClick={() => setActive("all")}
          className={cn(
            "text-[12px] font-semibold uppercase tracking-[0.18em] pb-1 border-b transition-colors cursor-pointer",
            active === "all"
              ? "text-text-primary border-accent-terracotta"
              : "text-text-secondary border-transparent hover:text-text-primary",
          )}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            role="tab"
            aria-selected={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "text-[12px] font-semibold uppercase tracking-[0.18em] pb-1 border-b transition-colors cursor-pointer",
              active === category
                ? "text-text-primary border-accent-terracotta"
                : "text-text-secondary border-transparent hover:text-text-primary",
            )}
          >
            {CATEGORY_LABELS[category]}
          </button>
        ))}
      </div>

      {/* Mosaic */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
        {visible.map((image, index) => (
          <div
            key={`${image.src}-${index}`}
            className={cn(
              "relative overflow-hidden rounded-sm bg-surface-inset group",
              // Gentle editorial rhythm: occasional wider tile
              index % 7 === 0 ? "aspect-[4/5]" : "aspect-square",
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading={index < 8 ? "eager" : "lazy"}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-slow ease-out group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

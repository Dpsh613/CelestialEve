"use client";

import Image from "next/image";
import Link from "next/link";
import { Bed, Maximize, Users, Bath, Check, ArrowRight } from "lucide-react";
import { RoomData } from "@/types/pages";
import { Button } from "@/components/ui/button";
import { Tilt3D } from "@/components/animation/Tilt3D";

interface RoomCardProps {
  room: RoomData;
  showPricing?: boolean;
  index?: number; // Added to handle alternating layout
}

export function RoomCard({
  room,
  showPricing = true,
  index = 0,
}: RoomCardProps) {
  // If the index is odd (1, 3, 5), we reverse the layout
  const isReversed = index % 2 !== 0;

  return (
    <Tilt3D className="w-full">
      <article
        className={`relative flex flex-col ${
          isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
        } items-center group`}
        style={{ transformStyle: "preserve-3d" }}
      >
      {/* 1. IMAGE BLOCK (Takes up 65% of the width on desktop) */}
      <div
        className="w-full lg:w-[65%] relative aspect-[4/3] lg:aspect-[16/10] overflow-hidden rounded-sm shadow-subtle z-0"
        style={{ transform: "translateZ(0px)" }}
      >
        {room.cover_image_ref ? (
          <Image
            src={room.cover_image_ref}
            alt={room.cover_image_alt || room.name}
            fill
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 65vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-surface-inset text-text-muted">
            <span className="text-body-base">Image unavailable</span>
          </div>
        )}
      </div>

      {/* 2. TEXT BLOCK (Takes up 45% of width, overlapping the image slightly) */}
      <div
        className={`w-[92%] lg:w-[45%] bg-surface-raised border border-border-subtle shadow-raised p-8 md:p-12 z-10 -mt-16 lg:mt-0 ${
          isReversed ? "lg:-mr-[10%]" : "lg:-ml-[10%]"
        }`}
        style={{ transform: "translateZ(40px)" }}
      >
        {/* Room Type Eyebrow */}
        <span className="block text-xs font-semibold tracking-[0.2em] text-brand-secondary uppercase mb-4">
          {room.room_type}
        </span>

        {/* Room Title */}
        <h3 className="text-3xl md:text-4xl font-display text-text-primary mb-6">
          {room.name}
        </h3>

        {/* Elegant Meta Specs Line */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-secondary mb-8 pb-8 border-b border-border-subtle">
          <span className="flex items-center gap-1.5">
            <Users size={16} className="text-brand-secondary/70" />
            {room.capacity.label}
          </span>
          <span className="text-border-subtle">|</span>
          {room.area && (
            <>
              <span className="flex items-center gap-1.5">
                <Maximize size={16} className="text-brand-secondary/70" />
                {room.area.display}
              </span>
              <span className="text-border-subtle">|</span>
            </>
          )}
          <span className="flex items-center gap-1.5">
            <Bed size={16} className="text-brand-secondary/70" />
            {room.bed_configuration}
          </span>
        </div>

        {/* Description */}
        <p className="text-base text-text-secondary leading-relaxed mb-8">
          {room.description_short || room.description_long}
        </p>

        {/* Footer: Pricing & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 border-t border-border-subtle">
          {/* Price */}

          {showPricing && room.pricing && (
            <div>
              <div className="flex flex-col">
                <span className="text-[10px] md:text-xs tracking-widest text-text-muted uppercase mb-1">
                  {room.pricing.from_text ? "Starting From" : "Rate"}
                </span>
                <span className="text-xl md:text-2xl font-display text-text-primary">
                  {room.pricing.currency} {room.pricing.single}
                  <span className="text-xs md:text-sm font-sans text-text-secondary ml-1">
                    / night
                  </span>
                </span>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto px-8 py-6 text-sm tracking-wide group">
                Reserve
                <ArrowRight
                  size={16}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </Button>
            </Link>
          </div>
        </div>
      </div>
      </article>
    </Tilt3D>
  );
}

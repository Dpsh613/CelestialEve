"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Minus,
  Wifi,
  Snowflake,
  MonitorPlay,
  Coffee,
  Refrigerator,
  TreePine,
  LayoutTemplate,
  Bath,
  Droplets,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { SectionReveal } from "@/components/animation/SectionReveal";
import { RoomData, Amenity } from "@/types/index"; // Ensure your interface is imported

interface LivingExperienceData {
  eyebrow?: string;
  title: string;
  description: string;
  quote?: string;
  images: {
    image_ref: string;
    mobile_image_ref: string;
    alt_text: string;
  }[];
}

interface Props {
  data: LivingExperienceData;
  rooms: RoomData[];
}

// Map slugs from JSON to Lucide Icons
const ICON_MAP: Record<string, React.ElementType> = {
  wifi: Wifi,
  "air-conditioning": Snowflake,
  "smart-tv": MonitorPlay,
  "coffee-machine": Coffee,
  "mini-fridge": Refrigerator,
  "garden-view": TreePine,
  "private-terrace": LayoutTemplate,
  "luxury-bathtub": Bath,
  "premium-toiletries": Droplets,
};

export function LivingExperience({ data, rooms }: Props) {
  const mainImage = data.images?.[0];

  // 1. Sort rooms by sort_order just to be safe
  const sortedRooms = [...rooms].sort((a, b) => a.sort_order - b.sort_order);

  // 2. Extract a unique list of all amenities across all rooms, sorted by their sort_order
  const allAmenitiesMap = new Map<string, Amenity>();
  sortedRooms.forEach((room) => {
    room.amenities.forEach((am) => {
      if (!allAmenitiesMap.has(am.slug)) {
        allAmenitiesMap.set(am.slug, am);
      }
    });
  });

  const uniqueAmenities = Array.from(allAmenitiesMap.values()).sort(
    (a, b) => a.sort_order - b.sort_order,
  );

  return (
    <section className="py-20 px-4 md:px-8 bg-[#f6f5ef]">
      <SectionReveal>
        <div className="max-w-5xl mx-auto">
          {/* Top Header for Amenities */}
          <div className="mb-8">
            <span className="flex items-center text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase mb-3">
              <span className="w-6 h-[1px] bg-stone-400 mr-3"></span>
              Room Amenities
            </span>
            <h2 className="text-3xl md:text-4xl font-display text-stone-800 mb-2">
              See What Each Room Offers
            </h2>
            <p className="text-stone-500 text-sm">
              A quick comparison to help you choose the stay that suits you
              best.
            </p>
          </div>

          {/* Main Card Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-stone-200 rounded-[2rem] overflow-hidden shadow-sm border border-stone-200">
            {/* LEFT SIDE: Amenities Table */}
            <div className="bg-[#fcfbf9] p-6 md:p-10 flex flex-col justify-between">
              <div>
                {/* DYNAMIC Table Header (Room Types & Cover Images) */}
                <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 mb-6 text-xs font-semibold tracking-wider text-stone-800 uppercase text-center items-end border-b border-stone-200 pb-4">
                  <div></div> {/* Empty space over feature names */}
                  {sortedRooms.map((room) => (
                    <div
                      key={room.slug}
                      className="flex flex-col items-center w-16 md:w-20"
                    >
                      <div className="relative w-full aspect-video rounded-md overflow-hidden mb-3">
                        <Image
                          src={room.cover_image_ref || ""}
                          alt={room.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      {/* Shorten name just for header if needed (e.g. "Standard Room" -> "Standard") */}
                      <span className="truncate w-full">
                        {room.name.split(" ")[0]}
                      </span>
                    </div>
                  ))}
                </div>

                {/* DYNAMIC Table Rows */}
                <div className="space-y-4">
                  {uniqueAmenities.map((amenity) => {
                    const Icon = ICON_MAP[amenity.slug] || Sparkles; // Fallback icon

                    return (
                      <div
                        key={amenity.slug}
                        className="grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center text-stone-600 border-b border-stone-100 pb-3 last:border-0"
                      >
                        <div className="flex items-center gap-3 text-sm font-medium">
                          <Icon size={18} className="text-stone-400" />
                          {amenity.title}
                        </div>

                        {/* Check each room to see if it includes this amenity */}
                        {sortedRooms.map((room) => {
                          const roomAmenity = room.amenities.find(
                            (a) => a.slug === amenity.slug,
                          );
                          const isIncluded = roomAmenity?.included;

                          return (
                            <div
                              key={room.slug}
                              className="w-16 md:w-20 flex justify-center text-stone-800"
                            >
                              {isIncluded ? (
                                <Check size={18} />
                              ) : (
                                <Minus size={18} className="text-stone-300" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Living Experience (unchanged) */}
            <div className="bg-[#fcfbf9] flex flex-col">
              <div className="relative h-64 md:h-80 lg:h-[45%] w-full">
                {mainImage && (
                  <Image
                    src={mainImage.image_ref}
                    alt={mainImage.alt_text}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                )}
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-xs font-semibold tracking-[0.15em] text-stone-500 uppercase">
                    {data.eyebrow}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-display text-stone-800 mt-3 mb-6">
                    {data.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed text-sm md:text-base">
                    {data.description}
                  </p>
                </div>

                <div className="mt-8">
                  <blockquote className="border-l-[3px] border-stone-800 pl-5 mb-8 py-1">
                    <p className="text-lg md:text-xl font-display italic text-stone-700">
                      "{data.quote}"
                    </p>
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

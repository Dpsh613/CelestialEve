import { Metadata } from "next";
import { SectionReveal } from "@/components/animation/SectionReveal";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import type { GalleryImage } from "@/components/sections/GalleryGrid";
import {
  getHeroBySlug,
  getRoomsByServiceSlug,
  getEventsPageData,
  getDiscoverSection,
  getStoryPageData,
} from "@/lib/data/loaders";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the property, rooms, experiences and celebrations of CelestialEve.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const [heroData, rooms, eventsData, discoverData, storyData] =
    await Promise.all([
      getHeroBySlug("home-hero"),
      getRoomsByServiceSlug("stay"),
      getEventsPageData(),
      getDiscoverSection("discover-sections"),
      getStoryPageData(),
    ]);

  // Aggregate imagery from across the site's real content
  const images: GalleryImage[] = [];

  // Property — hero glamour shots + story chapters
  heroData?.slideshow_images?.forEach((img) => {
    images.push({ src: img.image_ref, alt: img.alt_text || "CelestialEve", category: "property" });
  });
  storyData?.chapters?.forEach((chapter) => {
    if (chapter.image_ref) {
      images.push({ src: chapter.image_ref, alt: chapter.image_alt || "CelestialEve", category: "property" });
    }
  });

  // Rooms — covers + galleries
  rooms.forEach((room) => {
    if (room.cover_image_ref) {
      images.push({
        src: room.cover_image_ref,
        alt: room.cover_image_alt || room.name,
        category: "rooms",
      });
    }
    room.gallery_images?.forEach((img) => {
      if (img.image_ref && img.image_ref !== room.cover_image_ref) {
        images.push({ src: img.image_ref, alt: img.alt_text || room.name, category: "rooms" });
      }
    });
  });

  // Experiences — discover imagery
  discoverData?.items?.forEach((item) => {
    if (item.image?.src) {
      images.push({ src: item.image.src, alt: item.image.alt || item.title, category: "experiences" });
    }
  });

  // Events — events page gallery
  eventsData?.gallery_images?.forEach((img) => {
    images.push({ src: img.image_ref, alt: img.alt_text || "Events at CelestialEve", category: "events" });
  });

  return (
    <main className="bg-surface-default">
      {/* Hero band */}
      <section className="pt-32 md:pt-44 pb-16 md:pb-20 px-6">
        <SectionReveal className="text-center max-w-2xl mx-auto">
          <span className="text-eyebrow block mb-5">Gallery</span>
          <h1 className="text-page-h1 font-display text-text-primary mb-5">
            Moments at CelestialEve
          </h1>
          <p className="text-body-large text-text-secondary leading-relaxed">
            The property, the rooms, the gatherings and the quiet in
            between — a glimpse of what stays with you.
          </p>
        </SectionReveal>
      </section>

      {/* Filterable mosaic */}
      <section className="pb-24 md:pb-32">
        <div className="container-content">
          <GalleryGrid images={images} />
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import type { DiscoverSection as DiscoverSectionType } from "@/types/components";
import { SectionReveal } from "../animation/SectionReveal";

interface DiscoverSectionProps {
  data?: DiscoverSectionType | null;
}

/**
 * Discover — mixed-scale editorial chapters instead of a card grid.
 * The data drives the rhythm: `featured` chapters go wide and cinematic
 * (16/9), the first non-featured chapter becomes a tall portrait beat
 * (3/4), and the rest settle into a medium 4/3 alternation — so no two
 * adjacent chapters share a scale. On mobile, featured chapters keep
 * their full-width stacked moment while the rest compress into compact
 * two-column rows — a designed small-screen composition, not a stack.
 */
export function DiscoverSection({ data }: DiscoverSectionProps) {
  if (!data || !data.items || data.items.length === 0) return null;

  const items = [...data.items].sort((a, b) => a.sortOrder - b.sortOrder);

  // The first non-featured chapter becomes the portrait beat; every
  // other non-featured chapter uses the standard treatment.
  const portraitSlug = items.find((item) => !item.featured)?.slug;

  return (
    <section className="bg-surface-tint section-padding overflow-hidden">
      <div className="container-editorial">
        {/* Header */}
        <SectionReveal className="text-center max-w-[700px] mx-auto mb-16 md:mb-20">
          {data.eyebrow && <span className="text-eyebrow block mb-5">{data.eyebrow}</span>}
          {data.heading && (
            <h2 className="text-section-h2 text-text-primary mb-4">{data.heading}</h2>
          )}
          {data.intro && (
            <p className="text-body-large text-text-secondary leading-relaxed">
              {data.intro}
            </p>
          )}
        </SectionReveal>

        {/* Editorial chapters */}
        <div className="flex flex-col gap-16 md:gap-24">
          {items.map((item, index) => {
            const number = String(index + 1).padStart(2, "0");
            const prevFeatured = index > 0 && Boolean(items[index - 1]?.featured);

            const isFeatured = Boolean(item.featured);
            const isPortrait = !isFeatured && item.slug === portraitSlug;
            // Standard chapters alternate sides; featured chapters
            // alternate too, but by their own count.
            const imageFirst = isFeatured
              ? items.filter((i) => i.featured).indexOf(item) % 2 === 0
              : index % 2 === 0;

            const imageSpan = isFeatured
              ? "lg:col-span-8"
              : isPortrait
                ? "col-span-5 lg:col-span-4"
                : "col-span-5 lg:col-span-6";
            const textSpan = isFeatured
              ? "lg:col-span-4"
              : isPortrait
                ? "col-span-7 lg:col-span-6 lg:col-start-7"
                : "col-span-7 lg:col-span-5";
            const aspect = isFeatured
              ? "aspect-[16/10] lg:aspect-[16/9]"
              : isPortrait
                ? "aspect-[3/4] lg:aspect-[3/4]"
                : "aspect-[4/5] lg:aspect-[4/3]";
            const sizes = isFeatured
              ? "(max-width: 1024px) 100vw, 66vw"
              : isPortrait
                ? "(max-width: 1024px) 42vw, 33vw"
                : "(max-width: 1024px) 42vw, 50vw";

            return (
              <div
                key={item.slug}
                className={`${
                  isFeatured
                    ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14"
                    : "grid grid-cols-12 gap-5 lg:gap-14"
                } items-center ${prevFeatured ? "md:mt-16" : ""}`}
              >
                {/* Image */}
                <SectionReveal
                  direction={imageFirst ? "right" : "left"}
                  className={`${imageSpan} ${imageFirst ? "" : "lg:order-2"}`}
                >
                  <div className={`relative ${aspect} overflow-hidden rounded-sm bg-surface-inset group`}>
                    {item.image?.src ? (
                      <Image
                        src={item.image.src}
                        alt={item.image.alt || item.title}
                        fill
                        sizes={sizes}
                        className="object-cover transition-transform duration-slow ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                        <span className="text-body-base">Image unavailable</span>
                      </div>
                    )}
                  </div>
                </SectionReveal>

                {/* Text */}
                <SectionReveal
                  direction={imageFirst ? "left" : "right"}
                  className={`${textSpan} ${imageFirst ? "" : "lg:order-1"}`}
                >
                  <div className="max-w-md">
                    {item.badge && (
                      <span className="inline-block text-eyebrow border border-border-strong/40 rounded-sm px-2 py-1 mb-4">
                        {item.badge}
                      </span>
                    )}

                    <span
                      className="block font-display text-[15px] tracking-[0.2em] text-brand-secondary mb-5"
                      aria-hidden="true"
                    >
                      {number}
                    </span>

                    <h3 className="text-card-h3 font-display text-text-primary mb-4">
                      {item.title}
                    </h3>

                    <p className="text-body-base text-text-secondary leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {item.cta && (
                      <Link
                        href={item.cta.href as Route}
                        className="group inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-text-primary"
                      >
                        <span className="border-b border-border-strong pb-1 transition-colors group-hover:border-accent-terracotta group-hover:text-accent-terracotta">
                          {item.cta.label}
                        </span>
                        <ArrowRight
                          className="size-4 transition-transform duration-base group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </SectionReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

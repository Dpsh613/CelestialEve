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
 * Discover — editorial chapters instead of a card grid.
 * Each item is a full-width row: large image one side, numbered
 * text column the other, alternating down the page.
 */
export function DiscoverSection({ data }: DiscoverSectionProps) {
  if (!data || !data.items || data.items.length === 0) return null;

  const items = [...data.items].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section className="bg-surface-tint section-padding overflow-hidden">
      <div className="container-content">
        {/* Header */}
        <SectionReveal className="text-center max-w-[700px] mx-auto mb-16 md:mb-24">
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
        <div className="flex flex-col gap-20 md:gap-32">
          {items.map((item, index) => {
            const imageFirst = index % 2 === 0;
            const number = String(index + 1).padStart(2, "0");

            return (
              <div
                key={item.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Image */}
                <SectionReveal
                  direction={imageFirst ? "right" : "left"}
                  className={`lg:col-span-7 ${imageFirst ? "" : "lg:order-2"}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-surface-inset group">
                    {item.image?.src ? (
                      <Image
                        src={item.image.src}
                        alt={item.image.alt || item.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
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
                  className={`lg:col-span-5 ${imageFirst ? "" : "lg:order-1"}`}
                >
                  <div className="max-w-md">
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

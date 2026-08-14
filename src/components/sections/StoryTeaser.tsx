import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/animation/SectionReveal";

interface StoryTeaserProps {
  eyebrow: string;
  heading: string;
  excerpt: string;
  imageRef?: string;
  imageAlt?: string;
  linkHref?: string;
  linkLabel?: string;
}

/**
 * Property / Story chapter for the homepage — one large image,
 * editorial text column, and a quiet link into the full story.
 */
export function StoryTeaser({
  eyebrow,
  heading,
  excerpt,
  imageRef,
  imageAlt,
  linkHref = "/our-story",
  linkLabel = "Read our story",
}: StoryTeaserProps) {
  return (
    <section className="bg-surface-default section-padding overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image — wide, slightly elevated for editorial asymmetry */}
          <SectionReveal direction="right" className="lg:col-span-7">
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-surface-inset">
              {imageRef ? (
                <Image
                  src={imageRef}
                  alt={imageAlt || "CelestialEve"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                  <span className="text-body-base">Image unavailable</span>
                </div>
              )}
            </div>
          </SectionReveal>

          {/* Text column */}
          <SectionReveal direction="left" className="lg:col-span-5">
            <div className="max-w-md">
              <span className="text-eyebrow block mb-6">{eyebrow}</span>

              <h2 className="text-section-h2 text-text-primary mb-6">
                {heading}
              </h2>

              <p className="text-body-large text-text-secondary leading-relaxed mb-10">
                {excerpt}
              </p>

              <Link
                href={linkHref as Route}
                className="group inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-text-primary"
              >
                <span className="border-b border-border-strong pb-1 transition-colors group-hover:border-accent-terracotta group-hover:text-accent-terracotta">
                  {linkLabel}
                </span>
                <ArrowRight
                  className="size-4 transition-transform duration-base group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

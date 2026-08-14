"use client";

import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { SectionReveal } from "@/components/animation/SectionReveal";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import type { Testimonial, TestimonialsData } from "@/types";

type TestimonialsDataWithList = TestimonialsData & {
  testimonials?: Testimonial[];
};

interface TestimonialsCarouselProps {
  data: TestimonialsDataWithList;
  items: Testimonial[];
}

export function TestimonialsCarousel({
  data,
  items,
}: TestimonialsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    const container = scrollRef.current;
    if (!container) return;
    const cards = container.querySelectorAll("[data-card]");
    if (cards[index]) {
      (cards[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  return (
    <section className="section-padding w-full bg-surface-default border-y border-border-subtle overflow-hidden">
      <div className="container-editorial">
        <SectionReveal className="text-center max-w-[700px] mx-auto mb-12">
          <span className="text-eyebrow block mb-5">Guest voices</span>
          <h2 className="text-section-h2 text-text-primary">
            {data.section_heading}
          </h2>
          {data.section_subheading && (
            <p className="text-body-large text-text-secondary mt-4">
              {data.section_subheading}
            </p>
          )}
        </SectionReveal>

        {/* Scrollable strip */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory scrollbar-hide -mx-5 px-5"
          style={{ scrollbarWidth: "none" }}
          onScroll={(e) => {
            const container = e.currentTarget;
            const scrollLeft = container.scrollLeft;
            // Measure the real card width so the math holds at every breakpoint
            const firstCard = container.querySelector<HTMLElement>("[data-card]");
            const cardWidth = (firstCard?.offsetWidth ?? 320) + 24;
            const newIndex = Math.round(scrollLeft / cardWidth);
            if (newIndex !== activeIndex) setActiveIndex(newIndex);
          }}
        >
          {items.map((t) => (
            <div
              key={t.slug}
              data-card
              className="flex-shrink-0 w-[78vw] sm:w-[320px] snap-start"
            >
              <TestimonialCard
                quote={t.quote}
                authorName={t.author_name}
                authorTitle={t.author_title}
                authorImageRef={t.author_image_ref}
                authorImageAlt={t.author_image_alt}
                rating={t.rating}
                sourcePlatform={t.source_platform}
                featured={t.featured}
              />
            </div>
          ))}
        </div>

        {/* Navigation dots — generous tap targets for touch */}
        <div
          className="flex gap-1 justify-center mt-6"
          role="group"
          aria-label="Testimonial navigation"
        >
          {items.map((_, index) => (
            <button
              key={index}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => scrollToCard(index)}
              className="flex h-9 w-9 items-center justify-center cursor-pointer"
            >
              <span
                className={cn(
                  "block h-2 w-2 rounded-full transition-colors duration-base",
                  index === activeIndex
                    ? "bg-brand-primary"
                    : "bg-border-strong",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

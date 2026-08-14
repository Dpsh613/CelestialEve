import { getIcon } from "@/lib/icons";
import { Sparkles } from "lucide-react";
import type { FeatureGroup } from "@/types/components";
import { SectionReveal } from "../animation/SectionReveal";

interface FeatureSectionProps {
  featureGroup?: FeatureGroup | null;
}

/**
 * Why CelestialEve — a typographic band, not a card grid.
 * Sticky heading column on the left, feature rows on the right,
 * stats and a quiet quote beneath.
 */
export function FeatureSection({ featureGroup }: FeatureSectionProps) {
  if (!featureGroup || !featureGroup.items || featureGroup.items.length === 0) {
    return null;
  }

  const sortedItems = [...featureGroup.items].sort(
    (a, b) => a.sort_order - b.sort_order,
  );
  const sortedStats = [...(featureGroup.stats || [])].sort(
    (a, b) => a.sort_order - b.sort_order,
  );

  return (
    <section className="bg-surface-tint section-padding overflow-hidden">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Heading column — still on desktop while features scroll */}
          <SectionReveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 max-w-sm">
              {featureGroup.heading && (
                <span className="text-eyebrow block mb-5">
                  {featureGroup.heading}
                </span>
              )}
              {featureGroup.intro && (
                <h2 className="text-section-h2 text-text-primary mb-5">
                  {featureGroup.intro}
                </h2>
              )}
              {featureGroup.note && (
                <p className="text-body-base text-text-secondary leading-relaxed">
                  {featureGroup.note}
                </p>
              )}
            </div>
          </SectionReveal>

          {/* Feature rows */}
          <div className="lg:col-span-8">
            <div className="flex flex-col">
              {sortedItems.map((item, index) => {
                const Icon = getIcon(item.icon_ref, Sparkles);
                return (
                  <SectionReveal key={item.slug} delay={index * 0.05}>
                    <div
                      className={`grid grid-cols-[auto_1fr] gap-5 md:gap-8 py-7 md:py-9 ${
                        index !== 0 ? "border-t border-border-subtle" : ""
                      }`}
                    >
                      <div className="pt-1">
                        <Icon
                          className="size-5 text-accent-terracotta"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-[19px] md:text-[21px] font-medium text-text-primary mb-2">
                          {item.label}
                        </h3>
                        {item.body && (
                          <p className="text-body-base text-text-secondary leading-relaxed max-w-xl">
                            {item.body}
                          </p>
                        )}
                      </div>
                    </div>
                  </SectionReveal>
                );
              })}
            </div>

            {/* Stats + quote */}
            {(sortedStats.length > 0 || featureGroup.quote) && (
              <SectionReveal>
                <div className="border-t border-border-subtle mt-4 pt-10 md:pt-14 flex flex-col md:flex-row gap-10 md:gap-16 md:items-end">
                  {sortedStats.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-6 flex-1">
                      {sortedStats.map((stat) => {
                        const Icon = getIcon(stat.slug, Sparkles);
                        return (
                          <div key={stat.slug}>
                            <Icon
                              className="size-4 text-brand-secondary mb-3"
                              strokeWidth={1.5}
                            />
                            <p className="font-display text-[26px] md:text-[30px] text-text-primary leading-none mb-2">
                              {stat.value}
                            </p>
                            <p className="text-[13px] text-text-secondary leading-snug">
                              {stat.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {featureGroup.quote && (
                    <blockquote className="max-w-xs md:text-right border-l-2 border-brand-secondary pl-5 md:border-l-0 md:border-r-2 md:pl-0 md:pr-5">
                      <p className="font-display italic text-[16px] md:text-[17px] text-text-primary leading-relaxed mb-2">
                        &ldquo;{featureGroup.quote.quote}&rdquo;
                      </p>
                      <footer className="text-[11px] uppercase tracking-[0.15em] text-text-muted">
                        — {featureGroup.quote.author}
                      </footer>
                    </blockquote>
                  )}
                </div>
              </SectionReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

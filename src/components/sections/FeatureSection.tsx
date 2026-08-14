import type { FeatureGroup, ValuesData } from "@/types/components";
import { SectionReveal } from "../animation/SectionReveal";

interface FeatureSectionProps {
  featureGroup?: FeatureGroup | null;
  /** Values content, folded in as the band's closing strip. */
  values?: ValuesData | null;
}

/**
 * Why CelestialEve — the page's one full-bleed dark pause. A cinematic
 * act break after five image-led sections: anchor column with the stats
 * and the team's quiet promise on the left, the reasons as a numbered
 * editorial list on the right, and the values as a closing strip.
 * Deliberately image-free — the words carry this moment.
 */
export function FeatureSection({ featureGroup, values }: FeatureSectionProps) {
  if (!featureGroup || !featureGroup.items || featureGroup.items.length === 0) {
    return null;
  }

  const sortedItems = [...featureGroup.items].sort(
    (a, b) => a.sort_order - b.sort_order,
  );
  const sortedStats = [...(featureGroup.stats || [])].sort(
    (a, b) => a.sort_order - b.sort_order,
  );
  const sortedValues = values?.values
    ? [...values.values].sort((a, b) => a.sort_order - b.sort_order)
    : [];

  return (
    <section className="bg-surface-dark text-text-on-dark section-padding overflow-hidden">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Anchor column — heading, the numbers behind the promise,
              and the team's own words. Stays in view on desktop. */}
          <SectionReveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 flex flex-col gap-10">
              <div>
                {featureGroup.heading && (
                  <span className="text-eyebrow block mb-5">
                    {featureGroup.heading}
                  </span>
                )}
                {featureGroup.intro && (
                  <h2 className="text-section-h2 text-text-on-dark">
                    {featureGroup.intro}
                  </h2>
                )}
              </div>

              {sortedStats.length > 0 && (
                <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/10 pt-10">
                  {sortedStats.map((stat) => (
                    <div key={stat.slug}>
                      <p className="font-display text-section-h2 text-brand-secondary leading-none mb-2">
                        {stat.value}
                      </p>
                      <p className="text-body-base text-text-on-dark/60">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {featureGroup.quote && (
                <blockquote className="border-l border-brand-secondary pl-5 max-w-xs">
                  <p className="font-display italic text-body-large text-text-on-dark/80 leading-relaxed mb-3">
                    &ldquo;{featureGroup.quote.quote}&rdquo;
                  </p>
                  <footer className="text-eyebrow">
                    — {featureGroup.quote.author}
                  </footer>
                </blockquote>
              )}
            </div>
          </SectionReveal>

          {/* The reasons — a numbered editorial list, not a checklist */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {sortedItems.map((item, index) => {
                const number = String(index + 1).padStart(2, "0");
                return (
                  <SectionReveal key={item.slug} delay={(index % 2) * 0.05}>
                    <div className="border-t border-white/10 py-7 md:py-8">
                      <span
                        className="text-eyebrow block mb-4"
                        aria-hidden="true"
                      >
                        {number}
                      </span>
                      <h3 className="text-card-h3 text-text-on-dark mb-3">
                        {item.label}
                      </h3>
                      {item.body && (
                        <p className="text-body-base text-text-on-dark/70 leading-relaxed">
                          {item.body}
                        </p>
                      )}
                    </div>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Values — the closing strip of the band */}
        {sortedValues.length > 0 && (
          <SectionReveal>
            <div className="border-t border-white/10 mt-16 lg:mt-24 pt-12 lg:pt-16">
              <span className="text-eyebrow block mb-10">
                {values?.section_subheading || "Our values"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
                {sortedValues.map((value, index) => (
                  <div key={value.slug}>
                    <span
                      className="font-display text-[15px] tracking-[0.2em] text-brand-secondary block mb-4"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-[18px] text-text-on-dark mb-2">
                      {value.label}
                    </h3>
                    <p className="text-body-base text-text-on-dark/60 leading-relaxed line-clamp-3">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        )}
      </div>
    </section>
  );
}

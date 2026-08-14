import { SectionReveal } from "@/components/animation/SectionReveal";
import type { ValuesData } from "@/types/components";

interface ValuesGridProps {
  data: ValuesData;
}

/**
 * Values — a quiet typographic strip. No cards, no borders, no images:
 * just the words, given room to breathe.
 */
export function ValuesGrid({ data }: ValuesGridProps) {
  if (!data || !data.values || data.values.length === 0) return null;

  return (
    <section className="bg-surface-default py-20 md:py-24">
      <div className="container-content">
        <SectionReveal className="text-center max-w-xl mx-auto mb-14 md:mb-20">
          <span className="text-eyebrow block mb-5">Our values</span>
          <h2 className="text-section-h2 text-text-primary">
            What drives us at our core
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {data.values.map((value, index) => (
            <SectionReveal key={value.slug} delay={index * 0.08}>
              <div className="text-center lg:text-left">
                <span
                  className="block font-display text-[14px] tracking-[0.2em] text-brand-secondary mb-4"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[18px] font-medium text-text-primary mb-3">
                  {value.label}
                </h3>
                <p className="text-[13px] md:text-[14px] text-text-secondary leading-relaxed">
                  {value.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

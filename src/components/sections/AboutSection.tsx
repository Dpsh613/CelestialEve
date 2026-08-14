import { HomePageData } from "@/types";
import { SectionReveal } from "@/components/animation/SectionReveal";

interface AboutSectionProps {
  data?: HomePageData["about_section"];
}

/**
 * Introduction — the feeling, in words. A text-led manifesto interlude
 * after the hero: brass eyebrow, section-scale heading, one display-serif
 * lede, then quiet body copy.
 */
export function AboutSection({ data }: AboutSectionProps) {
  if (!data || !data.show_section) return null;

  return (
    <section className="section-padding bg-surface-tint">
      <div className="container-content">
        <SectionReveal className="mx-auto max-w-[820px] flex flex-col items-center text-center">
          <span className="text-eyebrow block mb-6">
            {data.heading.eyebrow}
          </span>

          {data.heading.title && (
            <h2 className="text-section-h2 text-text-primary mb-8">
              {data.heading.title}
            </h2>
          )}

          {data.body_paragraphs.length > 0 && (
            <p className="text-lede text-text-primary leading-[1.55] mb-6">
              {data.body_paragraphs[0]}
            </p>
          )}

          {data.body_paragraphs.length > 1 && (
            <div className="space-y-6 text-body-large text-text-secondary">
              {data.body_paragraphs.slice(1).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}
        </SectionReveal>
      </div>
    </section>
  );
}

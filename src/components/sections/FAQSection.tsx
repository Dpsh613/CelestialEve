import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { getFAQData, getFeaturesConfig } from "@/lib/data/loaders";
import { parseInlineMarkdown } from "@/lib/markdown";
import { SectionReveal } from "../animation/SectionReveal";
import { ProseContent } from "@/components/common/ProseContent";
import { FAQTabbedSection } from "./FAQTabbedSection";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

/**
 * FAQ — an editorial split, not an afterthought: a sticky intro column
 * with a direct line to the team, and the questions given room to
 * breathe beside it.
 */
export async function FAQSection() {
  const [data, features] = await Promise.all([
    getFAQData(),
    getFeaturesConfig(),
  ]);

  if (!features.faq_section || !data) return null;

  const {
    section_heading,
    intro_text,
    display_style = "accordion",
    faq_groups,
  } = data;

  // Filter groups with zero items and sort items within groups
  const filteredGroups = faq_groups
    .map((group) => ({
      ...group,
      items: [...group.items].sort((a, b) => a.sort_order - b.sort_order),
    }))
    .filter((group) => group.items.length > 0);

  if (filteredGroups.length === 0) return null;

  // Pre-render answers for all groups in parallel
  const preRenderedAnswers: Record<string, string> = {};
  const renderPromises = filteredGroups.flatMap((group) =>
    group.items.map(async (item, i) => {
      const html = await parseInlineMarkdown(item.answer);
      preRenderedAnswers[`${group.slug}-${i}`] = html;
    }),
  );
  await Promise.all(renderPromises);

  return (
    <section className="bg-surface-default section-padding overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Intro column — stays in view while questions scroll */}
          <SectionReveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 max-w-sm">
              <span className="text-eyebrow block mb-5">Good to know</span>
              <h2 className="text-section-h2 text-text-primary mb-5">
                {section_heading}
              </h2>
              {intro_text && (
                <p className="text-body-large text-text-secondary leading-relaxed mb-8">
                  {intro_text}
                </p>
              )}
              <Link
                href={"/contact" as Route}
                className="group inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-text-primary"
              >
                <span className="border-b border-border-strong pb-1 transition-colors group-hover:border-accent-terracotta group-hover:text-accent-terracotta">
                  Still have a question? Talk to us
                </span>
                <ArrowRight
                  className="size-4 transition-transform duration-base group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </SectionReveal>

          {/* Questions */}
          <div className="lg:col-span-8">
            {display_style === "tabbed" ? (
              <FAQTabbedSection
                groups={filteredGroups}
                preRenderedAnswers={preRenderedAnswers}
              />
            ) : (
              <div className="space-y-12">
                {filteredGroups.map((group) => (
                  <SectionReveal key={group.slug}>
                    <div>
                      {filteredGroups.length > 1 && (
                        <h3 className="text-eyebrow block mb-5">
                          {group.heading}
                        </h3>
                      )}

                      {display_style === "open-list" ? (
                        <div className="space-y-0">
                          {group.items.map((item, itemIdx) => (
                            <div
                              key={itemIdx}
                              className="mb-8 pb-8 border-b border-border-subtle last:border-0"
                            >
                              <h3 className="text-card-h3 text-text-primary">
                                {item.question}
                              </h3>
                              <div className="mt-3">
                                <div
                                  className="text-body-large text-text-secondary"
                                  dangerouslySetInnerHTML={{
                                    __html:
                                      preRenderedAnswers[
                                        `${group.slug}-${itemIdx}`
                                      ] || "",
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        /* Default: Accordion */
                        <Accordion type="multiple" className="w-full">
                          {group.items.map((item, itemIdx) => (
                            <AccordionItem
                              key={itemIdx}
                              value={`item-${group.slug}-${itemIdx}`}
                              className="border-border-subtle"
                            >
                              <AccordionTrigger className="text-left font-display font-semibold text-body-large text-text-primary hover:text-text-secondary hover:no-underline py-5">
                                {item.question}
                              </AccordionTrigger>
                              <AccordionContent className="text-text-secondary text-body-base pb-5 pt-0 leading-relaxed">
                                <ProseContent
                                  html={
                                    preRenderedAnswers[
                                      `${group.slug}-${itemIdx}`
                                    ] || ""
                                  }
                                />
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      )}
                    </div>
                  </SectionReveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

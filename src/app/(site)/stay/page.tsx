import { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroSplit } from "@/components/sections/HeroSplit";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import { RoomsSection } from "@/components/sections/RoomsSection";
import { SectionReveal } from "@/components/animation/SectionReveal";

import {
  getHeroBySlug,
  getRoomsByServiceSlug,
  getStayPageData,
} from "@/lib/data/loaders";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const stayData = await getStayPageData();

  return buildMetadata({
    title: stayData.meta_title,
    description: stayData.meta_description,
    path: "/stay",
  });
}

export default async function StayPage() {
  // Fetch all required data in parallel for optimal performance
  const [heroData, stayData, rooms] = await Promise.all([
    getHeroBySlug("stay-hero"),
    getStayPageData(),
    getRoomsByServiceSlug("stay"),
  ]);

  if (!heroData) {
    return notFound();
  }

  const isAvailable = stayData.availability?.available ?? true;
  // const bookingLink = stayData.availability?.booking_link || "/contact";

  return (
    <main className="flex flex-col">
      {/* 1. Hero Section (from hero.json) */}
      {heroData.type === "split" ? (
        <HeroSplit hero={heroData} />
      ) : (
        <HeroSlideshow hero={heroData} />
      )}
      {/* 2. Page Intro (from stay.json) */}
      {stayData.page_intro_paragraphs &&
        stayData.page_intro_paragraphs.length > 0 && (
          <section className="section-padding bg-surface-default">
            <div className="container-content">
              <SectionReveal>
                <div className="max-w-3xl mx-auto text-center space-y-6">
                  {stayData.page_intro_paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-body-large text-text-secondary leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </SectionReveal>
            </div>
          </section>
        )}
      <hr className="border-border-subtle" />
      {/* 3. Rooms Section (from rooms.json) */}
      {rooms.length > 0 && <RoomsSection rooms={rooms} />}
      <hr className="border-border-subtle" />
      {/* 6. Living Experience / Quote (from stay.json) */}
      {stayData.living_experience && (
        <section className="section-padding bg-surface-alt">
          <div className="container-content">
            <SectionReveal>
              <div className="max-w-4xl mx-auto text-center space-y-6">
                {stayData.living_experience.eyebrow && (
                  <span className="text-xs font-semibold tracking-widest text-brand-secondary uppercase">
                    {stayData.living_experience.eyebrow}
                  </span>
                )}
                <h2 className="text-section-h2 font-display text-text-primary">
                  {stayData.living_experience.title}
                </h2>
                <p className="text-body-large text-text-secondary leading-relaxed">
                  {stayData.living_experience.description}
                </p>
                {stayData.living_experience.quote && (
                  <blockquote className="mt-8 pt-8 border-t border-border-subtle">
                    <p className="text-xl md:text-2xl font-display italic text-text-primary">
                      "{stayData.living_experience.quote}"
                    </p>
                  </blockquote>
                )}
              </div>
            </SectionReveal>
          </div>
        </section>
      )}
      {/* 7. Final CTA Section (from stay.json availability) */}
    </main>
  );
}

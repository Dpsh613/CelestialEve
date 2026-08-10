import { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroSplit } from "@/components/sections/HeroSplit";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import { RoomsSection } from "@/components/sections/RoomsSection";
import { SectionReveal } from "@/components/animation/SectionReveal";
// IMPORT YOUR NEW COMPONENT
import { LivingExperience } from "@/components/sections/LivingExperience";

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
  const [heroData, stayData, rooms] = await Promise.all([
    getHeroBySlug("stay-hero"),
    getStayPageData(),
    getRoomsByServiceSlug("stay"),
  ]);

  if (!heroData) {
    return notFound();
  }

  return (
    <main className="flex flex-col">
      {/* 1. Hero Section */}
      {heroData.type === "split" ? (
        <HeroSplit hero={heroData} />
      ) : (
        <HeroSlideshow hero={heroData} />
      )}

      {/* 2. Page Intro */}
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

      {/* 3. Rooms Section */}
      {rooms.length > 0 && <RoomsSection rooms={rooms} />}

      {/* 6. Living Experience / Amenities Comparison (NEW) */}

      {stayData.living_experience && rooms && (
        <LivingExperience data={stayData.living_experience} rooms={rooms} />
      )}
    </main>
  );
}

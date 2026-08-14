import { Metadata } from "next";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import { AboutSection } from "@/components/sections/AboutSection";
import { StoryTeaser } from "@/components/sections/StoryTeaser";
import { DiscoverSection } from "@/components/sections/DiscoverSection";
import { StayPreview } from "@/components/sections/StayPreview";
import { FeatureSection } from "@/components/sections/FeatureSection";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { FAQSection } from "@/components/sections/FAQSection";
import { SectionReveal } from "@/components/animation/SectionReveal";

import {
  getHeroBySlug,
  getHomePageData,
  getFeatureGroup,
  getValuesData,
  getDiscoverSection,
  getTestimonialsData,
  getStoryPageData,
  getRoomsByServiceSlug,
} from "@/lib/data/loaders";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomePageData();
  if (!data) return {};

  return buildMetadata({
    title: data.meta_title,
    description: data.meta_description,
    path: "/",
  });
}

export default async function Page() {
  const [
    heroData,
    homeData,
    featuresData,
    valuesData,
    discoverData,
    testimonialsData,
    storyData,
    rooms,
  ] = await Promise.all([
    getHeroBySlug("home-hero"),
    getHomePageData(),
    getFeatureGroup("why-choose"),
    getValuesData(),
    getDiscoverSection("discover-sections"),
    getTestimonialsData(),
    getStoryPageData(),
    getRoomsByServiceSlug("stay"),
  ]);

  if (!heroData || !homeData) return null;

  const activeTestimonials =
    testimonialsData?.testimonials?.filter((t) => t.show) || [];
  const storyChapter = storyData?.chapters?.[0];

  return (
    <main>
      {/* 1. Hero — cinematic arrival */}
      <HeroSlideshow hero={heroData} arrival />

      {/* 2. Introduction — the feeling, in words */}
      <AboutSection data={homeData.about_section} />

      {/* 3. Property / Story chapter */}
      {storyChapter?.body && (
        <StoryTeaser
          eyebrow="Our Story"
          heading={storyData?.page_subtitle || "From idea to reality"}
          excerpt={storyChapter.body}
          imageRef={storyChapter.image_ref}
          imageAlt={storyChapter.image_alt}
        />
      )}

      {/* 4. Discover — editorial chapters through the property */}
      <DiscoverSection data={discoverData} />

      {/* 5. Accommodation preview */}
      <StayPreview rooms={rooms} />

      {/* 6. Why CelestialEve — typographic band */}
      <FeatureSection featureGroup={featuresData} />

      {/* 7. Guest voices */}
      {testimonialsData && activeTestimonials.length > 0 && (
        <TestimonialsCarousel
          data={testimonialsData}
          items={activeTestimonials}
        />
      )}

      {/* 8. Values strip */}
      {valuesData && valuesData.values?.length > 0 ? (
        <ValuesGrid data={valuesData} />
      ) : null}

      {/* 9. FAQ */}
      <SectionReveal direction="up">
        <FAQSection />
      </SectionReveal>
    </main>
  );
}

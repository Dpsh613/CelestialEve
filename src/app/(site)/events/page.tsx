import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getEventsPageData, getBusinessIdentity } from "@/lib/data/loaders";
import { buildMetadata } from "@/lib/seo";
import { SectionReveal } from "@/components/animation/SectionReveal";
import type { Route } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Business Events",
    description:
      "Host your next corporate event in a private, nature-infused setting at CelestialEve. Tailored event packages for teams, workshops, and corporate gatherings.",
    path: "/events",
  });
}

export default async function EventsPage() {
  const [eventsData, identity] = await Promise.all([
    getEventsPageData(),
    getBusinessIdentity(),
  ]);

  const businessName = identity?.business_name || "CelestialEve";

  return (
    <main className="flex flex-col bg-surface-default">
      {/* Hero Section */}
      {eventsData.hero_image_ref && (
        <section className="relative w-full h-[70vh] min-h-[480px] overflow-hidden bg-[#1A1A18]">
          <Image
            src={
              eventsData.hero_mobile_ref
                ? eventsData.hero_mobile_ref
                : eventsData.hero_image_ref
            }
            alt={eventsData.hero_image_alt || `Business events at ${businessName}`}
            fill
            priority
            className="object-cover object-center md:hidden"
            sizes="100vw"
          />
          <Image
            src={eventsData.hero_image_ref}
            alt={eventsData.hero_image_alt || `Business events at ${businessName}`}
            fill
            priority
            className="object-cover object-center hidden md:block"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute z-10 bottom-12 left-6 md:left-16 right-6 max-w-3xl">
            {eventsData.page_eyebrow && (
              <span className="text-[13px] tracking-[0.18em] font-semibold text-white/80 uppercase block mb-3">
                {eventsData.page_eyebrow}
              </span>
            )}
            {eventsData.hero_headline && (
              <h1 className="font-display text-[28px] md:text-[38px] leading-[1.15] text-white font-semibold">
                {eventsData.hero_headline}
              </h1>
            )}
          </div>
        </section>
      )}

      {/* Page Intro */}
      {eventsData.page_intro_paragraphs &&
        eventsData.page_intro_paragraphs.length > 0 && (
          <section className="section-padding bg-surface-default">
            <div className="container-content max-w-4xl mx-auto">
              <SectionReveal>
                <div className="space-y-5">
                  {eventsData.page_intro_paragraphs.map((paragraph, idx) => (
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

      {/* Event Types Ticker */}
      {eventsData.event_types && eventsData.event_types.length > 0 && (
        <section className="py-8 bg-[#111] overflow-hidden">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...eventsData.event_types, ...eventsData.event_types].map(
              (type, idx) => (
                <span
                  key={idx}
                  className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/60"
                >
                  {type}
                  <span className="ml-8 text-white/20">•</span>
                </span>
              )
            )}
          </div>
        </section>
      )}

      {/* Versatile Setup Section */}
      {eventsData.versatile_setup_items &&
        eventsData.versatile_setup_items.length > 0 && (
          <section className="section-padding bg-surface-default">
            <div className="container-content">
              <SectionReveal>
                <div className="mb-12 md:mb-16 max-w-3xl">
                  {eventsData.versatile_setup_heading && (
                    <h2 className="text-4xl md:text-5xl font-display text-text-primary mb-4">
                      {eventsData.versatile_setup_heading}
                    </h2>
                  )}
                  {eventsData.versatile_setup_intro && (
                    <p className="text-lg text-text-secondary leading-relaxed">
                      {eventsData.versatile_setup_intro}
                    </p>
                  )}
                </div>
              </SectionReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {eventsData.versatile_setup_items.map((item, idx) => (
                  <SectionReveal key={idx} delay={idx * 0.08}>
                    <div className="group relative overflow-hidden rounded-sm aspect-[4/3] bg-[#e8e4df]">
                      <Image
                        src={item.image_ref}
                        alt={item.alt_text}
                        fill
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white text-sm leading-snug">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </section>
        )}

      <hr className="border-border-subtle" />

      {/* Tailored Support Section */}
      {eventsData.tailored_heading && (
        <section className="section-padding bg-surface-default">
          <div className="container-content">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
              <SectionReveal direction="left">
                <div className="space-y-5">
                  <h2 className="text-4xl md:text-5xl font-display text-text-primary">
                    {eventsData.tailored_heading}
                  </h2>
                  {eventsData.tailored_body && (
                    <p className="text-lg text-text-secondary leading-relaxed">
                      {eventsData.tailored_body}
                    </p>
                  )}
                  <Link
                    href={"/contact" as Route}
                    className="inline-block mt-4 px-6 py-3 bg-[#111] text-white text-sm font-semibold tracking-[0.08em] uppercase hover:bg-[#333] transition-colors"
                  >
                    Get in touch
                  </Link>
                </div>
              </SectionReveal>
              {eventsData.tailored_image_ref && (
                <SectionReveal direction="right">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                    <Image
                      src={eventsData.tailored_image_ref}
                      alt={eventsData.tailored_image_alt || businessName}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </SectionReveal>
              )}
            </div>
          </div>
        </section>
      )}

      <hr className="border-border-subtle" />

      {/* Pricing Section */}
      {eventsData.pricing && (
        <section className="section-padding bg-surface-alt">
          <div className="container-content max-w-3xl mx-auto text-center">
            <SectionReveal>
              <h2 className="text-4xl md:text-5xl font-display text-text-primary mb-6">
                {eventsData.pricing.heading}
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-4">
                {eventsData.pricing.body}
              </p>
              <p className="text-sm text-text-muted italic">
                {eventsData.pricing.catering_note}
              </p>
              <Link
                href={"/contact" as Route}
                className="inline-block mt-8 px-8 py-4 bg-[#111] text-white text-sm font-semibold tracking-[0.1em] uppercase hover:bg-[#333] transition-colors"
              >
                Request a Proposal
              </Link>
            </SectionReveal>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {eventsData.gallery_images && eventsData.gallery_images.length > 0 && (
        <section className="section-padding bg-surface-default">
          <div className="container-content">
            <SectionReveal>
              <h2 className="text-3xl md:text-4xl font-display text-text-primary mb-10 md:mb-14">
                Events at {businessName}
              </h2>
            </SectionReveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
              {eventsData.gallery_images.map((img, idx) => (
                <SectionReveal key={idx} delay={idx * 0.04}>
                  <div className="relative aspect-square overflow-hidden bg-[#e8e4df] group">
                    <Image
                      src={img.image_ref}
                      alt={img.alt_text}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

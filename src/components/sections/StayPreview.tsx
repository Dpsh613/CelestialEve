import Image from "next/image";
import { CTAButton } from "@/components/common/CTAButton";
import { SectionReveal } from "@/components/animation/SectionReveal";
import type { RoomData } from "@/types";

interface StayPreviewProps {
  rooms: RoomData[];
}

/**
 * Accommodation Preview — one quiet band that sells the stay:
 * from-price across rooms, two offset images, a single CTA.
 */
export function StayPreview({ rooms }: StayPreviewProps) {
  const published = rooms.filter((r) => r.status !== "draft");
  if (published.length === 0) return null;

  const prices = published
    .map((r) => r.pricing?.single)
    .filter((p): p is number => typeof p === "number");
  const fromPrice = prices.length ? Math.min(...prices) : null;
  const currency = published.find((r) => r.pricing?.currency)?.pricing
    ?.currency;

  const [first, second] = published;

  return (
    <section className="bg-surface-default section-padding overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text column */}
          <SectionReveal className="lg:col-span-5 lg:order-1">
            <div className="max-w-md">
              <span className="text-eyebrow block mb-6">Stay</span>

              <h2 className="text-section-h2 text-text-primary mb-6">
                Rooms &amp; suites that feel like home
              </h2>

              <p className="text-body-large text-text-secondary leading-relaxed mb-8">
                Thoughtfully designed rooms, from cozy doubles to spacious
                family suites — each one blending modern comfort with the
                calm of the property around it.
              </p>

              {fromPrice !== null && (
                <p className="text-body-base text-text-secondary mb-10">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-text-muted mb-1">
                    Starting from
                  </span>
                  <span className="font-display text-[28px] text-text-primary">
                    {currency} {fromPrice}
                    <span className="text-body-base font-body text-text-secondary ml-2">
                      / night
                    </span>
                  </span>
                </p>
              )}

              <CTAButton href="/stay" size="lg">
                Explore accommodation
              </CTAButton>
            </div>
          </SectionReveal>

          {/* Image pair — offset for editorial depth */}
          <div className="lg:col-span-7 lg:order-2 grid grid-cols-12 gap-4 lg:gap-6 items-start">
            <SectionReveal direction="left" className="col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-inset">
                {first?.cover_image_ref && (
                  <Image
                    src={first.cover_image_ref}
                    alt={first.cover_image_alt || first.name}
                    fill
                    sizes="(max-width: 1024px) 60vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>
            </SectionReveal>
            <SectionReveal
              direction="left"
              delay={0.15}
              className="col-span-5 lg:mt-24"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-surface-inset">
                {second?.cover_image_ref && (
                  <Image
                    src={second.cover_image_ref}
                    alt={second.cover_image_alt || second.name}
                    fill
                    sizes="(max-width: 1024px) 40vw, 34vw"
                    className="object-cover"
                  />
                )}
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

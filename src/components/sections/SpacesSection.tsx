import Image from "next/image";
import { Users, Maximize } from "lucide-react";
import { SectionReveal } from "@/components/animation/SectionReveal";
import { DepthReveal } from "@/components/animation/DepthReveal";
import { Tilt3D } from "@/components/animation/Tilt3D";

/** Pragmatic shape of data/pages/spaces.json (flat fields). */
export interface SharedSpace {
  slug: string;
  name: string;
  capacity_label?: string;
  area_display?: string;
  layout_styles?: string[];
  special_features?: string[];
  description_long?: string;
  cover_image_ref?: string;
  cover_image_alt?: string;
  status?: string;
  sort_order?: number;
}

interface SpacesSectionProps {
  spaces: SharedSpace[];
}

/**
 * Shared Spaces — rooms to gather in, presented editorially:
 * image one side, name + capacity meta + description the other.
 */
export function SpacesSection({ spaces }: SpacesSectionProps) {
  const published = spaces
    .filter((s) => s.status !== "draft")
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  if (published.length === 0) return null;

  return (
    <section className="bg-surface-tint section-padding overflow-hidden">
      <div className="container-content">
        <SectionReveal className="max-w-xl mb-16 md:mb-24">
          <span className="text-eyebrow block mb-5">Shared spaces</span>
          <h2 className="text-section-h2 text-text-primary mb-4">
            Rooms to gather in
          </h2>
          <p className="text-body-large text-text-secondary leading-relaxed">
            Beyond your room, the property opens into shared spaces — for
            celebrations, workshops, quiet conversations and everything
            in between.
          </p>
        </SectionReveal>

        <div className="flex flex-col gap-16 md:gap-24">
          {published.map((space, index) => {
            const imageFirst = index % 2 === 0;

            return (
              <div
                key={space.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <DepthReveal
                  className={`lg:col-span-7 ${imageFirst ? "" : "lg:order-2"}`}
                >
                  <Tilt3D maxTilt={3}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-surface-inset group">
                      {space.cover_image_ref ? (
                        <Image
                          src={space.cover_image_ref}
                          alt={space.cover_image_alt || space.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover transition-transform duration-slow ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                          <span className="text-body-base">Image unavailable</span>
                        </div>
                      )}
                    </div>
                  </Tilt3D>
                </DepthReveal>

                <SectionReveal
                  direction={imageFirst ? "left" : "right"}
                  className={`lg:col-span-5 ${imageFirst ? "" : "lg:order-1"}`}
                >
                  <div className="max-w-md">
                    <h3 className="text-card-h3 font-display text-text-primary mb-4">
                      {space.name}
                    </h3>

                    {(space.capacity_label || space.area_display) && (
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-text-secondary mb-5">
                        {space.capacity_label && (
                          <span className="flex items-center gap-2">
                            <Users
                              size={15}
                              className="text-brand-secondary"
                              strokeWidth={1.5}
                            />
                            {space.capacity_label}
                          </span>
                        )}
                        {space.area_display && (
                          <span className="flex items-center gap-2">
                            <Maximize
                              size={15}
                              className="text-brand-secondary"
                              strokeWidth={1.5}
                            />
                            {space.area_display}
                          </span>
                        )}
                      </div>
                    )}

                    {space.description_long && (
                      <p className="text-body-base text-text-secondary leading-relaxed mb-5">
                        {space.description_long}
                      </p>
                    )}

                    {(space.layout_styles?.length ||
                      space.special_features?.length) && (
                      <ul className="flex flex-wrap gap-2">
                        {[
                          ...(space.layout_styles || []),
                          ...(space.special_features || []),
                        ].map((tag) => (
                          <li
                            key={tag}
                            className="text-[11px] uppercase tracking-[0.12em] text-text-secondary border border-border-subtle px-3 py-1.5"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </SectionReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

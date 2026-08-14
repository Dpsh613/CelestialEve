import { RoomData } from "@/types/pages"; // Adjust path if needed
import { RoomCard } from "@/components/cards/RoomCard";
import { SectionReveal } from "@/components/animation/SectionReveal";
import { DepthReveal } from "@/components/animation/DepthReveal";

interface RoomsSectionProps {
  rooms: RoomData[];
  showPricing?: boolean;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export function RoomsSection({
  rooms,
  showPricing = true,
  sectionTitle = "Our Rooms & Suites",
  sectionSubtitle = "Thoughtfully designed spaces blending comfort, functionality, and understated elegance.",
}: RoomsSectionProps) {
  if (!rooms || rooms.length === 0) {
    return null;
  }

  // Sort rooms by sort_order if available
  const sortedRooms = [...rooms].sort(
    (a, b) => (a.sort_order || 0) - (b.sort_order || 0),
  );

  return (
    <section
      id="our-rooms"
      className="section-padding bg-surface-default scroll-mt-24"
    >
      <div className="container-content">
        {/* Section Header */}
        <SectionReveal>
          <div className="max-w-3xl mb-12 md:mb-16">
            <h2 className="text-section-h2 font-display text-text-primary mb-4">
              {sectionTitle}
            </h2>
            {sectionSubtitle && (
              <p className="text-body-large text-text-secondary leading-relaxed">
                {sectionSubtitle}
              </p>
            )}
          </div>
        </SectionReveal>

        {/* Rooms List */}
        <div className="flex flex-col gap-20 md:gap-28">
          {sortedRooms.map((room, index) => (
            <DepthReveal key={room.slug} delay={index * 0.05}>
              <RoomCard
                room={room}
                showPricing={showPricing}
                index={index}
              />
            </DepthReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

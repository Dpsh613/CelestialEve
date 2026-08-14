import { CTAButton } from "@/components/common/CTAButton";
import { SectionReveal } from "@/components/animation/SectionReveal";

interface AvailabilityCTAProps {
  available?: boolean;
  bookingLink?: string;
}

/**
 * Availability close for the stay page — a quiet, confident band
 * that ends the page the way a stay begins: with an invitation.
 */
export function AvailabilityCTA({
  available = true,
  bookingLink = "/contact",
}: AvailabilityCTAProps) {
  return (
    <section className="bg-surface-default section-padding">
      <div className="container-content">
        <SectionReveal className="max-w-xl mx-auto text-center">
          <span className="text-eyebrow block mb-5">
            {available ? "Availability" : "Enquiries"}
          </span>

          <h2 className="text-section-h2 text-text-primary mb-4">
            {available
              ? "Your room is waiting"
              : "Tell us when you'd like to stay"}
          </h2>

          <p className="text-body-large text-text-secondary leading-relaxed mb-10">
            Reach out and we'll help you choose the room that fits your
            stay — and everything you'd like to make of it.
          </p>

          <CTAButton href={bookingLink} size="lg">
            Check availability
          </CTAButton>
        </SectionReveal>
      </div>
    </section>
  );
}

import Image from "next/image";
import { getCTABySlug } from "@/lib/data/loaders";
import { SectionReveal } from "@/components/animation/SectionReveal";
import { CTAButton } from "@/components/common/CTAButton";
import { ArrowUpRight } from "lucide-react";

export async function PreFooterCTA() {
  const data = await getCTABySlug("primary-contact");

  if (!data) return null;

  return (
    <section className="bg-surface-default py-12 md:py-[80px] md:pb-[150px]">
      <div className="container-content flex flex-col items-center justify-center">
        <SectionReveal className="flex flex-col items-center w-full max-w-[600px] mx-auto">
          {/* Logo Mark */}
          <div className="w-16 h-16 relative flex items-center justify-center mb-2">
            <Image
              src="/images/brand/logo-icon.svg"
              alt="CelestialEve mark"
              width={60}
              height={60}
              className="object-contain"
            />
          </div>

          <h2 className="font-display text-[32px] md:text-[42px] text-text-primary font-semibold text-center mt-4 mb-4">
            {data.heading}
          </h2>

          {data.body && (
            <p className="text-[16px] text-text-secondary text-center max-w-[500px] mx-auto mb-8">
              {data.body}
            </p>
          )}

          <CTAButton
            href={data.button_url || "/"}
            size="lg"
            className="rounded-full px-8 tracking-[0.1em] uppercase text-[12px]"
            openInNewTab={data.open_in_new_tab}
          >
            {data.button_text}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </CTAButton>
        </SectionReveal>
      </div>
    </section>
  );
}

import { PreHeaderBar } from "@/components/layout/PreHeaderBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { PreFooterCTA } from "@/components/sections/PreFooterCTA";
import {
  getFeaturesConfig,
  getFAQData,
  getBusinessContact,
  getSocialPlatforms,
} from "@/lib/data/loaders";
import { SectionReveal } from "@/components/animation/SectionReveal";
import { ConditionalPreFooter } from "@/components/layout/ConditionalPreFooter";
import { FloatingContactWidget } from "@/components/interactive/floating-contact/FloatingContactWidget";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch data in parallel for speed
  const [features, faqData, contactData, socialData] = await Promise.all([
    getFeaturesConfig(),
    getFAQData(),
    getBusinessContact(),
    getSocialPlatforms(),
  ]);

  return (
    <div className="flex min-h-screen flex-col relative">
      <PreHeaderBar />
      <SiteHeader />

      <main id="content" className="flex-1" tabIndex={-1}>
        {children}
      </main>

      <ConditionalPreFooter>
        <SectionReveal direction="up">
          <PreFooterCTA />
        </SectionReveal>
      </ConditionalPreFooter>

      <div className="bg-surface-default pb-6 md:pb-8">
        <div className="container-content">
          <div className="bg-surface-dark rounded-[16px] md:rounded-[10px] overflow-hidden">
            <SectionReveal direction="up">
              {features?.newsletter_signup && <NewsletterSection />}
            </SectionReveal>
            <SectionReveal direction="up">
              <SiteFooter />
            </SectionReveal>
          </div>
        </div>
      </div>

      {features?.floating_contact_widget && (
        <FloatingContactWidget
          faqData={faqData}
          contact={contactData}
          social={socialData}
        />
      )}
    </div>
  );
}

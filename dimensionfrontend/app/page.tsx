import type { Metadata } from "next";

import { CollaborationSection, CostSection, SpeedSection } from "@/components/landing/Dimensions";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LimitsSection } from "@/components/landing/LimitsSection";
import { PricingNote } from "@/components/landing/PricingNote";
import { WeekTimeline } from "@/components/landing/WeekTimeline";
import { landingContent } from "@/lib/content";

export const metadata: Metadata = {
  title: landingContent.metadata.title,
  description: landingContent.metadata.description,
};

export default function Page() {
  return (
    <div className="landing-page min-h-screen bg-white text-black">
      <Hero />
      <main>
        <section
          id="dimensions"
          aria-label={landingContent.accessibility.dimensions}
          className="mx-auto w-full max-w-5xl px-6"
        >
          <SpeedSection />
          <CostSection />
          <CollaborationSection />
        </section>
        <WeekTimeline />
        <LimitsSection />
        <PricingNote />
        <FinalCta />
      </main>
      <LandingFooter />
    </div>
  );
}

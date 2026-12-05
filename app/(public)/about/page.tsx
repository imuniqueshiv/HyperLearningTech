import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AboutHero } from "@/features/about/about-hero";
import { MissionAndStats } from "@/features/about/mission-and-stats";
import { EcosystemSection } from "@/features/about/ecosystem-section";
import { CgpaBlueprintSection } from "@/features/about/cgpa-blueprint-section";
import { AiAssistantSection } from "@/features/about/ai-assistant-section";
import { DashboardPreviewSection } from "@/features/about/dashboard-preview-section";
import { VisionCommunitySection } from "@/features/about/vision-community-section";

export const metadata: Metadata = buildPageMetadata({
  title: "About Hyper Learning Tech",
  description:
    "Learn about Hyper Learning Tech — our mission, connected RGPV curriculum and PYQ architecture, Target CGPA planning, and AI learning workspace.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="landing-v9-root bg-[var(--landing-background)] text-[var(--landing-text-primary)]">
      <AboutHero />
      <MissionAndStats />
      <EcosystemSection />
      <CgpaBlueprintSection />
      <AiAssistantSection />
      <DashboardPreviewSection />
      <VisionCommunitySection />
    </div>
  );
}

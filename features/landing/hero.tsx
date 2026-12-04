import AnnouncementPopup from "@/features/popups/AnnouncementPopup";
import winterHackathonPoster from "@/public/Hyper_Learning_Tech_Winter_Hackathon_2026.png";
import { HeroCopy } from "./perspective-hero/hero-copy";
import { PerspectiveHeroShell } from "./perspective-hero/perspective-hero";

export default function Hero() {
  return (
    <>
      <PerspectiveHeroShell>
        <HeroCopy />
      </PerspectiveHeroShell>

      <AnnouncementPopup
        imageSrc={winterHackathonPoster}
        imageAlt="HyperLearningTech Winter Hackathon 2026"
        registrationUrl="https://hackathon.hyperlearningtech.in"
        delayMs={2000}
        buttonText="Register Now"
        deadlineText="Registration closes on 25 December 2026"
      />
    </>
  );
}

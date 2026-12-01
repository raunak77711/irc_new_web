import { Page } from "@/components/motion/Page";
import { CommunityPreview } from "@/components/sections/home/CommunityPreview";
import { EventsPreview } from "@/components/sections/home/EventsPreview";
import { Hero } from "@/components/sections/home/Hero";
import { Introduction } from "@/components/sections/home/Introduction";
import { JoinInvitation } from "@/components/sections/home/JoinInvitation";
import { MagazinePreview } from "@/components/sections/home/MagazinePreview";
import { ResearchPreview } from "@/components/sections/home/ResearchPreview";
import { Wings } from "@/components/sections/home/Wings";

export default function HomePage() {
  return (
    <Page>
      <Hero />
      <Introduction />
      <Wings />
      <ResearchPreview />
      <EventsPreview />
      <MagazinePreview />
      <CommunityPreview />
      <JoinInvitation />
    </Page>
  );
}

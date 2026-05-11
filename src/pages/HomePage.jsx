import { HeroSection } from "../components/sections/HeroSection.jsx";
import { CinematicTransition } from "../components/sections/CinematicTransition.jsx";
import { BioSection } from "../components/sections/BioSection.jsx";
import { StatsSection } from "../components/sections/StatsSection.jsx";
import { CareerSection } from "../components/sections/CareerSection.jsx";
import { TrophiesSection } from "../components/sections/TrophiesSection.jsx";
import { VideosSection } from "../components/sections/VideosSection.jsx";
import { GallerySection } from "../components/sections/GallerySection.jsx";
import { PressSection } from "../components/sections/PressSection.jsx";
import { SponsorsSection } from "../components/sections/SponsorsSection.jsx";
import { FansSection } from "../components/sections/FansSection.jsx";
import { ContactFooter } from "../components/sections/ContactFooter.jsx";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CinematicTransition />
      <BioSection />
      <StatsSection />
      <CareerSection />
      <TrophiesSection />
      <VideosSection />
      <GallerySection />
      <PressSection />
      <SponsorsSection />
      <FansSection />
      <ContactFooter />
    </main>
  );
}

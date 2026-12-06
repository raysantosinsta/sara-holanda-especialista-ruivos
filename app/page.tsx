import { BookingFooter } from "./components/BookingFooter";
import { ExperienceSection } from "./components/ExperienceSection";
import { FaqSection } from "./components/FaqSection";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { HairWaveDivider } from "./components/HairWaveDivider";
import { HeroSection } from "./components/HeroSection";
import { MethodSection } from "./components/MethodSection";
import { Navbar } from "./components/Navbar";
import { SpecialistSection } from "./components/SpecialistSection";
import { SpecialtiesSection } from "./components/SpecialtiesSection";
import { TransformationsSection } from "./components/TransformationsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />

        <MethodSection />

        <HairWaveDivider
          fromColor="#F5EAE1"
          toColor="#F7F1E9"
          strandColor="#A94E36"
          accentStrandColor="#E9C9B8"
          variant="flowing"
        />

        <TransformationsSection />

        <HairWaveDivider
          fromColor="#F7F1E9"
          toColor="#F5EAE1"
          strandColor="#A94E36"
          accentStrandColor="#E9C9B8"
          variant="cascade"
        />

        <SpecialtiesSection />

        <HairWaveDivider
          fromColor="#F5EAE1"
          toColor="#511D24"
          strandColor="#A94E36"
          accentStrandColor="#E9C9B8"
          variant="sweeping"
        />

        <SpecialistSection />

        <HairWaveDivider
          fromColor="#511D24"
          toColor="#F7F1E9"
          strandColor="#E9C9B8"
          accentStrandColor="#A94E36"
          variant="flowing"
        />

        <ExperienceSection />

        <HairWaveDivider
          fromColor="#F7F1E9"
          toColor="#F5EAE1"
          strandColor="#A94E36"
          accentStrandColor="#E9C9B8"
          variant="gentle"
        />

        <FaqSection />

        <HairWaveDivider
          fromColor="#F5EAE1"
          toColor="#3A1218"
          strandColor="#A94E36"
          accentStrandColor="#E9C9B8"
          variant="sweeping"
        />
      </main>
      <BookingFooter />
      <FloatingWhatsApp />
    </>
  );
}

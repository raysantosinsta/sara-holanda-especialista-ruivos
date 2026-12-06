import { BookingFooter } from "./components/BookingFooter";
import { ExperienceSection } from "./components/ExperienceSection";
import { FaqSection } from "./components/FaqSection";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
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
        <TransformationsSection />
        <SpecialtiesSection />
        <SpecialistSection />
        <ExperienceSection />
        <FaqSection />
      </main>
      <BookingFooter />
      <FloatingWhatsApp />
    </>
  );
}

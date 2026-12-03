import AboutUs from "@/components/home/AboutUs";
import Cta from "@/components/home/Cta";
import {
  AgricultureSection,
  EducationSection,
  EventsSection,
  FarmGallery,
  StaySection,
  TestimonialsSection,
  VillageLifeSection,
} from "@/components/home/DestinationSections";
import ExperienceSections from "@/components/home/ExperienceSections";
import HeroSection from "@/components/home/HeroSection";
import Services from "@/components/home/Services";
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutUs />
        <AgricultureSection />
        <VillageLifeSection />
        <Services />
        <ExperienceSections />
        <EventsSection />
        <EducationSection />
        <StaySection />
        <FarmGallery />
        <TestimonialsSection />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/home/farm/Hero";
import Intro from "@/components/home/farm/Intro";
import Verticals from "@/components/home/farm/Verticals";
import Activities from "@/components/home/farm/Activities";
import VillageLife from "@/components/home/farm/VillageLife";
import Education from "@/components/home/farm/Education";
import LifeForms from "@/components/home/farm/LifeForms";
import Experiences from "@/components/home/farm/Experiences";
import Dairy from "@/components/home/farm/Dairy";
import Events from "@/components/home/farm/Events";
import GallerySlider from "@/components/home/GallerySlider";
import Visit from "@/components/home/farm/Visit";

export default function Home() {
  return (
    <>
      <Header overlay />
      <main>
        <Hero />
        <Intro />
        <Verticals />
        <Activities />
        <VillageLife />
        <Education />
        <LifeForms />
        <Experiences />
        <Dairy />
        <Events />
        <GallerySlider />
        <Visit />
      </main>
      <Footer />
    </>
  );
}

import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/home/farm/Hero";
import Intro from "@/components/home/farm/Intro";
import LifeForms from "@/components/home/farm/LifeForms";
import Groups from "@/components/home/farm/Groups";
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
        <LifeForms />
        <Groups />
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

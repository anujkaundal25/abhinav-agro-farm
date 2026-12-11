import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/home/farm/Hero";
import BookingBar from "@/components/home/farm/BookingBar";
import Verticals from "@/components/home/farm/Verticals";
import WhyFarm from "@/components/home/farm/WhyFarm";
import Packages from "@/components/home/farm/Packages";
import DayAtFarm from "@/components/home/farm/DayAtFarm";
import FarmFriends from "@/components/home/farm/FarmFriends";
import Events from "@/components/home/farm/Events";
import TraditionalFood from "@/components/home/farm/TraditionalFood";
import Dairy from "@/components/home/farm/Dairy";
// import Reviews from "@/components/home/farm/Reviews";
import FarmMap from "@/components/home/farm/FarmMap";
import GallerySlider from "@/components/home/GallerySlider";
import GoogleReviews from "@/components/home/GoogleReviews";

// Hidden sections: kept in the code but not shown on the homepage.
// To show one again, uncomment its import here and its tag below.
// import Intro from "@/components/home/farm/Intro";
// import Activities from "@/components/home/farm/Activities";
// import VillageLife from "@/components/home/farm/VillageLife";
// import Education from "@/components/home/farm/Education";
// import LifeForms from "@/components/home/farm/LifeForms";
// import Experiences from "@/components/home/farm/Experiences";

export default function Home() {
  return (
    <>
      <Header overlay />
      <main>
        {/* 01 Hero banner, with 02 and 03 on the sheet that slides over it */}
        <Hero>
          {/* 02 Quick booking bar */}
          <BookingBar />
          {/* 03 Explore our experiences */}
          <Verticals />
        </Hero>
        {/* 04 Why Abhinav Agro Farm? */}
        <WhyFarm />
        {/* 05 Popular packages */}
        <Packages />
        {/* 06 A day at the farm */}
        <DayAtFarm />
        {/* Meet our farm friends: birds & animals */}
        <FarmFriends />
        {/* 07 Stay & celebrate */}
        <Events />
        {/* 08 From farm to table: traditional food preparation, then Sahiwals Pride */}
        <TraditionalFood />
        <Dairy />
        <GoogleReviews />
        {/* 09 Guest stories & reviews */}
        {/* <Reviews /> */}
        {/* 10 Explore the farm: aerial map and gallery */}
        <FarmMap />
        <GallerySlider />

        {/* Hidden sections (not shown in the browser) */}
        {/* <Intro /> */}
        {/* <Activities /> */}
        {/* <VillageLife /> */}
        {/* <Education /> */}
        {/* <LifeForms /> */}
        {/* <Experiences /> */}
      </main>
      <Footer />
    </>
  );
}

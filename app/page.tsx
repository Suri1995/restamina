import Banner from "@/components/Banner";
import Chrome from "@/components/Chrome";
import CommandPalette from "@/components/CommandPalette";
import Compare from "@/components/Compare";
import EatingWindow from "@/components/EatingWindow";
import EnergyChart from "@/components/EnergyChart";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Methods from "@/components/Methods";
import Myths from "@/components/Myths";
import Nav from "@/components/Nav";
import Newsletter from "@/components/Newsletter";
import Nutrition from "@/components/Nutrition";
import PageFX from "@/components/PageFX";
import Pillars from "@/components/Pillars";
import Plan from "@/components/Plan";
import PlateDonut from "@/components/PlateDonut";
import Quiz from "@/components/Quiz";
import SampleDay from "@/components/SampleDay";
import Safety from "@/components/Safety";
import Stats from "@/components/Stats";
import BodyScrolly from "@/components/BodyScrolly";
import Tracker from "@/components/Tracker";
import Types from "@/components/Types";

export default function Home() {
  return (
    <>
      <Chrome />
      <Nav showTools />
      <Hero />
      <Marquee />
      <Methods />
      <Compare />
      <Stats />
      <Types />
      <BodyScrolly />
      <EnergyChart />
      <Nutrition />
      <PlateDonut />
      <Pillars />
      <Banner />
      <SampleDay />
      <Plan />
      <Tracker />
      <EatingWindow />
      <Quiz />
      <Myths />
      <Safety />
      <Faq />
      <Newsletter />
      <Footer />
      <CommandPalette />
      <PageFX />
    </>
  );
}

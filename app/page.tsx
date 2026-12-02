import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Ticker from "@/components/sections/Ticker";
import Intro from "@/components/sections/Intro";
import Services from "@/components/sections/Services";
import TeamList from "@/components/sections/TeamList";
import HowToBook from "@/components/sections/HowToBook";
import PatientStories from "@/components/sections/PatientStories";
import Process from "@/components/sections/Process";
import Office from "@/components/sections/Office";
import ClosingCTA from "@/components/ui/ClosingCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Ticker />
      <Intro />
      <Services />
      <TeamList preview />
      <Process />
      <HowToBook />
      <PatientStories />
      <Office />
      <ClosingCTA />
    </>
  );
}

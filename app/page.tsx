import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Ticker from "@/components/sections/Ticker";
import FeaturedTreatments from "@/components/sections/FeaturedTreatments";
import TeamList from "@/components/sections/TeamList";
import Process from "@/components/sections/Process";
import Office from "@/components/sections/Office";
import ClosingCTA from "@/components/ui/ClosingCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Ticker />
      <FeaturedTreatments />
      <TeamList preview />
      <Process />
      <Office />
      <ClosingCTA />
    </>
  );
}

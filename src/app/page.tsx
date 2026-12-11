import HomeHero from "@/components/HomeHero";
import Quickstart from "@/components/Quickstart";
import HomeSections from "@/components/HomeSections";
import PartnersShowcase from "@/components/PartnersShowcase";

export default function Home() {
  return (
    <>
      <HomeHero />
      <PartnersShowcase />
      <Quickstart />
      <HomeSections />
    </>
  );
}

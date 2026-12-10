import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/sections/Hero";
import WhoWeAre from "@/components/sections/WhoWeAre";
import Presence from "@/components/sections/presence/Presence";
import HowWeWork from "@/components/sections/how-we-work/HowWeWork";
import WhatWeDo from "@/components/sections/what-we-do/WhatWeDo";
import FeaturedProjects from "@/components/sections/featured-projects/FeaturedProjects";
import Gallery from "@/components/sections/gallery/Gallery";
import Aiser from "@/components/sections/aiser/Aiser";
import Closing from "@/components/sections/Closing";
import Clients from "@/components/sections/clients/Clients";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import TiltOnHover from "@/components/effects/TiltOnHover";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <WhoWeAre />
        <Presence />
        <HowWeWork />
        <WhatWeDo />
        <FeaturedProjects />
        <Gallery />
        <Aiser />
        <Closing />
        <Clients />
      </main>
      <SiteFooter />
      <RevealOnScroll />
      <TiltOnHover />
    </>
  );
}

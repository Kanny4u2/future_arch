import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/sections/Hero";
import WhoWeAre from "@/components/sections/WhoWeAre";
import Figures from "@/components/sections/Figures";
import Presence from "@/components/sections/presence/Presence";
import HowWeWork from "@/components/sections/how-we-work/HowWeWork";
import WhatWeDo from "@/components/sections/what-we-do/WhatWeDo";
import FeaturedProjects from "@/components/sections/featured-projects/FeaturedProjects";
import Publication from "@/components/sections/Publication";
import Gallery from "@/components/sections/gallery/Gallery";
import Aiser from "@/components/sections/aiser/Aiser";
import Closing from "@/components/sections/Closing";
import Clients from "@/components/sections/clients/Clients";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import type { HomeContent, Post, SiteSettings, WorkTheme } from "@/content/defaults";

type Props = { home?: HomeContent; themes?: WorkTheme[]; settings?: SiteSettings; latest?: Post };

/** The homepage, given its editable content (app/page.tsx loads it from WordPress). */
export default function HomeView({ home, themes, settings, latest }: Props) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero content={home?.hero} latest={latest} />
        <WhoWeAre content={home?.who} />
        <Figures />
        <Presence />
        <HowWeWork />
        <WhatWeDo themes={themes} />
        <FeaturedProjects />
        <Publication />
        <Gallery />
        <Aiser />
        <Clients />
        <Closing content={home?.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}

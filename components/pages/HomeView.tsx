import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/sections/Hero";
import WhoWeAre from "@/components/sections/WhoWeAre";
import WhatWeDo from "@/components/sections/what-we-do/WhatWeDo";
import Figures from "@/components/sections/Figures";
import Presence from "@/components/sections/presence/Presence";
import HowWeWork from "@/components/sections/how-we-work/HowWeWork";
import Closing from "@/components/sections/Closing";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { ADVICE_STORY } from "@/content/how-we-work";
import type { HomeContent, SiteSettings, WorkTheme } from "@/content/defaults";

type Props = { home?: HomeContent; themes?: WorkTheme[]; settings?: SiteSettings };

/** The homepage, given its editable content (app/page.tsx loads it from WordPress). */
export default function HomeView({ home, themes, settings }: Props) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero content={home?.hero} />
        <WhoWeAre content={home?.who} />
        <WhatWeDo themes={themes} />
        <Figures />
        <Presence />
        <HowWeWork {...ADVICE_STORY} />
        <Closing content={home?.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}

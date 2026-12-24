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
import {
  Actions,
  Bars,
  Cards,
  Flow,
  Section,
  SdgNotice,
  SdgRow,
  SupportBand,
  ThemeLine,
} from "@/components/blocks/blocks";
import { PillarCards, Programmes } from "@/components/blocks/diagrams";
import { ADVICE_STORY } from "@/content/how-we-work";
import { FOCUS_THEMES, METHOD_SHORT, SLOGAN, SUPPORT, THEME_LINE } from "@/content/focus";
import { FEATURED_EVIDENCE } from "@/content/research";
import { HOME_SDGS } from "@/content/sdg";
import { FALLBACK_HOME, type HomeContent, type SiteSettings, type WorkTheme } from "@/content/defaults";

type Props = { home?: HomeContent; themes?: WorkTheme[]; settings?: SiteSettings };

/**
 * The homepage, given its editable content (app/page.tsx loads it from WordPress).
 * The client's blueprint (Dec 2026) makes the slogan the hero headline and adds the theme line, people/places/planet,
 * the seven pillars, the method, the two programmes, a featured research story and the SDG overview.
 */
export default function HomeView({ home, themes, settings }: Props) {
  const hero = {
    ...(home?.hero ?? FALLBACK_HOME.hero),
    title: SLOGAN.first,
    accent: SLOGAN.second,
    text: "Research into action for resilient communities, affordable homes and a sustainable planet.",
    primary: "Work with us",
    secondary: "Explore our work",
  };
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero content={hero} />
        <ThemeLine>{THEME_LINE}</ThemeLine>
        <WhoWeAre content={home?.who} />

        <Section id="focus" eyebrow="Our focus" title="People, places and planet">
          <Cards items={FOCUS_THEMES.map((t) => ({ ...t, cta: "Explore" }))} />
        </Section>

        <WhatWeDo themes={themes} />

        <Section
          id="pillars"
          tone="tint"
          eyebrow="Seven pillars"
          title="Seven pillars. One purpose."
          lead="Housing, climate, nature, people, governance and technology are inseparable in development."
        >
          <PillarCards />
        </Section>

        <Figures />

        <Section
          id="method"
          eyebrow="From research to delivery"
          title="Know the problem. Find the solution. Implement it."
        >
          <Flow steps={METHOD_SHORT} label="From research to delivery, in three steps" numbered />
          <Actions className="reveal" items={[{ label: "Our approach", href: "/our-approach", variant: "outline" }]} />
        </Section>

        <Presence />

        <Section id="programmes" tone="tint" eyebrow="Work with us" title="Collaboration and learning">
          <Programmes />
        </Section>

        <SupportBand title={SUPPORT.label} text={SUPPORT.text} />

        <HowWeWork {...ADVICE_STORY} />

        <Section
          id="research"
          eyebrow="Featured research"
          title={FEATURED_EVIDENCE.title}
          lead={FEATURED_EVIDENCE.lead}
        >
          <div className="bp-split">
            <Bars {...FEATURED_EVIDENCE.chart} />
            <div className="bp-split-text reveal d2">
              <p className="text-body">{FEATURED_EVIDENCE.role}</p>
              <Actions items={[{ label: "Research & policy", href: "/research" }]} />
            </div>
          </div>
        </Section>

        <Section
          id="goals"
          tone="tint"
          className="bp-goals"
          eyebrow="Our core global goals"
          title="Aligned with the global goals"
          lead="Water, settlements, climate and land sit at the centre of our work."
        >
          <SdgRow goals={HOME_SDGS} />
          <SdgNotice />
          <Actions
            className="reveal"
            items={[{ label: "Our contribution to the goals", href: "/sdg", variant: "outline" }]}
          />
        </Section>

        <Closing content={home?.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}

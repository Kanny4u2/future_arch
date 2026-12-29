import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/sections/Hero";
import WhoWeAre from "@/components/sections/WhoWeAre";
import WhatWeDo from "@/components/sections/what-we-do/WhatWeDo";
import Presence from "@/components/sections/presence/Presence";
import HowWeWork from "@/components/sections/how-we-work/HowWeWork";
import Closing from "@/components/sections/Closing";
import FeaturedEvidence from "@/components/sections/FeaturedEvidence";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import {
  Actions,
  Cards,
  Flow,
  GoalCards,
  Section,
  SdgNotice,
  SupportBand,
  ThemeLine,
} from "@/components/blocks/blocks";
import { PillarCards, Programmes } from "@/components/blocks/diagrams";
import { ADVICE_STORY } from "@/content/how-we-work";
import { FOCUS_THEMES, METHOD_SHORT, SLOGAN, THEME_LINE } from "@/content/focus";
import { HOME_GOALS } from "@/content/sdg";
import { titleCase } from "@/lib/title-case";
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

        <Section
          id="focus"
          eyebrow="People, Places and Planet"
          title={
            // one phrase per line on phones (see .title-line), so "a" never ends a line on its own
            <>
              {["Better Homes,", "Stronger Communities,", "a Healthier Planet"].map((line, i) => (
                <span key={line} className="title-line">
                  {i > 0 && " "}
                  {i === 2 ? (
                    <>
                      <span className="tt-none">a</span> Healthier Planet
                    </>
                  ) : (
                    titleCase(line)
                  )}
                </span>
              ))}
            </>
          }
          photo={[
            {
              src: "/images/places/integrated-urban-development.webp",
              alt: "A tree-lined road with a bus lane beside a curved apartment building",
              title: "Integrated Urban Development",
              caption:
                "Connecting housing, public transport and green infrastructure to create sustainable and accessible cities.",
            },
            {
              src: "/images/places/nature-based-urban-solutions.webp",
              alt: "A wide paved footpath under a canopy of street trees",
              title: "Nature-Based Urban Solutions",
              caption:
                "Integrating urban greenery and pedestrian-friendly public spaces to enhance climate resilience, wellbeing and quality of life.",
            },
          ]}
        >
          <Cards items={FOCUS_THEMES.map((t) => ({ ...t, cta: "Explore" }))} />
        </Section>

        <WhatWeDo themes={themes} />

        <Section
          id="pillars"
          eyebrow="Research areas"
          title="Seven Pillars. One Shared Future."
          lead="Our seven interconnected research pillars bring together people, places and the planet, translating knowledge into policy and practical solutions for sustainable development."
          align="center"
        >
          <PillarCards />
          <p className="bp-closing-line reveal">
            Seven interconnected pillars, united through research, international cooperation and a commitment to
            practical action.
          </p>
          <Actions
            className="is-center reveal"
            items={[{ label: "Explore Our Research Framework", href: "/our-focus", variant: "outline" }]}
          />
        </Section>

        <HowWeWork {...ADVICE_STORY} />

        <Section
          id="method"
          eyebrow="Research-to-delivery framework"
          title="From Research to Implementation"
          lead="Know the problem. Find the solution. Implement it."
          photoSide="left"
          photo={{
            src: "/images/site/foundation-groundworks-jcb-workers.webp",
            alt: "Groundworks on a housing site, with workers and a digger laying foundations",
            caption: "From Policy to Practice — Foundations for Sustainable Housing Delivery, UK",
          }}
        >
          <Flow steps={METHOD_SHORT} label="From research to delivery, in three steps" />
          <Actions
            className="reveal"
            items={[{ label: "Explore Our Research-to-Delivery Framework", href: "/our-approach", variant: "outline" }]}
          />
        </Section>

        <FeaturedEvidence />

        <Presence />

        <Section
          id="programmes"
          eyebrow="Partnerships and learning"
          title="Collaborate. Learn. Make a Difference."
          lead="Connecting institutions, researchers and emerging professionals to address global development challenges."
          align="center"
        >
          <Programmes />
        </Section>

        <SupportBand />

        <Section
          id="goals"
          tone="tint"
          className="bp-goals"
          eyebrow="UN Sustainable Development Goals"
          title="Our Commitment to the Global Goals"
          lead="Supporting the United Nations 2030 Agenda through research, policy innovation and international cooperation for sustainable human settlements, environmental protection and resilient communities."
        >
          <GoalCards goals={HOME_GOALS} />
          <Actions
            className="reveal"
            items={[{ label: "Explore Our SDG Alignment", href: "/sdg", variant: "outline" }]}
          />
          <SdgNotice />
        </Section>

        <Closing content={home?.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}

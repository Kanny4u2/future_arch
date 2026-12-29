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
import { titleCase } from "@/lib/title-case";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";
import type { SiteSettings, WorkTheme } from "@/content/defaults";

type Props = { sections?: HomeSections; themes?: WorkTheme[]; settings?: SiteSettings };

/** Title Case for one line of a heading, keeping a leading "a"/"an"/"the" lower-case when it continues the line before. */
function headingLine(line: string, i: number) {
  const m = i > 0 ? /^(a|an|the)\s+(.*)$/i.exec(line) : null;
  return m ? (
    <>
      <span className="tt-none">{m[1].toLowerCase()}</span> {titleCase(m[2])}
    </>
  ) : (
    titleCase(line)
  );
}

/**
 * The homepage. Every section's text, links, list items and images come from `sections`
 * (content/home-sections.ts, with edits from WordPress → FutureARCH → Homepage sections laid over it).
 * The layout and design of each section stay here and in the section components.
 */
export default function HomeView({ sections = HOME_SECTIONS, themes, settings }: Props) {
  const s = sections;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero content={s.hero} />

        <ThemeLine label={s.theme.label}>{s.theme.line}</ThemeLine>

        <WhoWeAre content={s.who} />

        <Section
          id="focus"
          eyebrow={s.focus.eyebrow}
          title={
            // one phrase per line on phones (see .title-line), so a short word never ends a line on its own
            <>
              {s.focus.titleLines.map((l, i) => (
                <span key={l.text + i} className="title-line">
                  {i > 0 && " "}
                  {headingLine(l.text, i)}
                </span>
              ))}
            </>
          }
          photo={s.focus.photos.filter((p) => p.src)}
        >
          <Cards items={s.focus.cards.map((c) => ({ ...c, cta: s.focus.cta }))} />
        </Section>

        <WhatWeDo themes={themes} content={s.services} />

        <Section id="pillars" eyebrow={s.pillars.eyebrow} title={s.pillars.title} lead={s.pillars.lead} align="center">
          <PillarCards items={s.pillars.items} />
          {s.pillars.closing && <p className="bp-closing-line reveal">{s.pillars.closing}</p>}
          <Actions className="is-center reveal" items={[{ ...s.pillars.button, variant: "outline" }]} />
        </Section>

        <HowWeWork
          title={s.climate.title}
          description={s.climate.description}
          kicker=""
          philosophy={false}
          closing={s.climate.closing}
          steps={s.climate.steps}
        />

        <Section
          id="method"
          eyebrow={s.method.eyebrow}
          title={s.method.title}
          lead={s.method.lead}
          photoSide="left"
          photo={s.method.photo.src ? s.method.photo : undefined}
        >
          <Flow steps={s.method.steps} label={s.method.title} />
          <Actions className="reveal" items={[{ ...s.method.button, variant: "outline" }]} />
        </Section>

        <FeaturedEvidence content={s.research} />

        <Presence content={s.engagement} />

        <Section id="programmes" eyebrow={s.programmes.eyebrow} title={s.programmes.title} lead={s.programmes.lead} align="center">
          <Programmes items={s.programmes.items} />
        </Section>

        <SupportBand content={s.support} />

        <Section id="goals" tone="tint" className="bp-goals" eyebrow={s.goals.eyebrow} title={s.goals.title} lead={s.goals.lead}>
          <GoalCards goals={s.goals.items} />
          <Actions className="reveal" items={[{ ...s.goals.button, variant: "outline" }]} />
          <SdgNotice />
        </Section>

        <Closing section={s.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}

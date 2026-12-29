import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, PageHero, Section } from "@/components/blocks/blocks";
import { getAbout, getPageSections } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Leadership & Governance | FutureARCH",
  description:
    "Expertise with accountability. Our approach draws on research, professional practice and public-policy experience.",
};

/** Founder profile on its own page (blueprint page 17). List only confirmed appointments and legal status. */
export default async function LeadershipPage() {
  const [{ founder }, { hero, person, principles }] = await Promise.all([getAbout(), getPageSections("leadership")]);
  return (
    <PageShell current="/about">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section id="founder">
        <div className="bp-person">
          {person.photo && (
            <img className="reveal" src={person.photo} alt={person.name} width={625} height={652} loading="lazy" decoding="async" />
          )}
          <div className="bp-split-text">
            <h2 className="heading-sub reveal">{person.name}</h2>
            <p className="bp-person-role reveal d1">{person.role}</p>
            <p className="text-lead reveal d2">{person.text}</p>
            {founder.research.publications.length > 0 && (
              <p className="text-small reveal d2">
                {"Writing: "}
                <em>{founder.research.publications[0]}</em>
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section id="principles" tone="tint" eyebrow={principles.eyebrow} title={principles.title}>
        <Cards items={principles.cards} />
        <Actions items={[principles.button]} />
      </Section>
    </PageShell>
  );
}

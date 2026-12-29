import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, Section, Status } from "@/components/blocks/blocks";
import { getPageSections } from "@/lib/wp";

export const metadata: Metadata = {
  title: "FutureARCH Academy | FutureARCH",
  description:
    "Knowledge into capability: proposed learning opportunities, including the UK International Summer School 2027.",
};

/**
 * Blueprint page 16. Courses show only once dates, trainers, fees and accreditation are verified;
 * nothing here implies an approved qualification or awarding-body status. Edited under Page sections → Academy.
 */
export default async function AcademyPage() {
  const { hero, learning, summer, how } = await getPageSections("academy");
  return (
    <PageShell current="/work-with-us">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section id="learning" eyebrow={learning.eyebrow} title={learning.title} photo={learning.photo.src ? learning.photo : undefined}>
        <Cards items={learning.cards} />
      </Section>

      <Section id="summer-school" tone="tint" eyebrow={summer.eyebrow} title={summer.title}>
        <div className="bp-split is-even">
          <div className="bp-split-text">
            {summer.status && <Status>{summer.status}</Status>}
            <p className="text-lead reveal">{summer.lead}</p>
            {summer.body && <p className="text-body reveal d1">{summer.body}</p>}
            <Actions
              className="reveal d2"
              items={summer.actions.map((a, i) => (i === 0 ? a : { ...a, variant: "outline" as const }))}
            />
          </div>
          <div className="bp-panel reveal d1">
            <h3 className="heading-card">{summer.topicsTitle}</h3>
            <ul className="bp-checklist">
              {summer.topics.map((t, i) => (
                <li key={t.text + i}>{t.text}</li>
              ))}
            </ul>
            {summer.note && <p className="text-small">{summer.note}</p>}
          </div>
        </div>
      </Section>

      <Section id="how" eyebrow={how.eyebrow} title={how.title}>
        <Flow label={how.eyebrow} steps={how.steps} />
        <Actions items={[how.button]} />
      </Section>
    </PageShell>
  );
}

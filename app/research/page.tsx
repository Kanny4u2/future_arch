import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Bars, PageHero, Section, Status } from "@/components/blocks/blocks";
import { getPageSections } from "@/lib/wp";
import { highlightLargest } from "@/lib/chart";
import { titleCase } from "@/lib/title-case";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("research");
}

/** Edited in WordPress → FutureARCH → Other pages → Research. */
export default async function ResearchPage() {
  const { hero, evidence, programmes } = await getPageSections("research");
  return (
    <PageShell current="/research">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section
        id="evidence"
        eyebrow={evidence.eyebrow}
        title={evidence.title}
        lead={evidence.lead}
        photo={evidence.photo.src ? evidence.photo : undefined}
      >
        <Bars label={evidence.chartLabel} rows={highlightLargest(evidence.rows)} source={evidence.source} />
      </Section>

      <Section id="programmes" tone="tint" eyebrow={programmes.eyebrow} title={programmes.title}>
        <ul className="bp-cards bp-cols-3">
          {programmes.items.map((r, i) => (
            <li key={r.title + i} className={`bp-card reveal d${(i % 3) + 1}`}>
              <div className="bp-card-body">
                {r.status && <Status>{r.status}</Status>}
                <h3 className="heading-card">{titleCase(r.title)}</h3>
                <p className="text-small">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Actions items={programmes.actions} />
      </Section>
    </PageShell>
  );
}

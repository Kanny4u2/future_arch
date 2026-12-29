import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Bars, PageHero, Section, Status } from "@/components/blocks/blocks";
import { FEATURED_EVIDENCE, RESEARCH_ITEMS } from "@/content/research";
import { titleCase } from "@/lib/title-case";

export const metadata: Metadata = {
  title: "Research & Policy | FutureARCH",
  description: "Evidence that leads to action: research questions, published contributions and emerging programmes.",
};

export default function ResearchPage() {
  return (
    <PageShell current="/research">
      <PageHero
        eyebrow="Research & policy"
        title="Evidence that leads to action"
        lead="Explore research questions, published contributions and emerging programmes."
      />

      <Section
        id="evidence"
        eyebrow="Featured evidence"
        title={FEATURED_EVIDENCE.title}
        lead={FEATURED_EVIDENCE.lead}
        photo={{
          src: "/images/donate/flood-rescue.webp",
          alt: "Rescue workers wading through a flooded residential street",
        }}
      >
        <Bars {...FEATURED_EVIDENCE.chart} />
      </Section>

      <Section id="programmes" tone="tint" eyebrow="Research programmes" title="Contributions, Developing and Proposed Research">
        <ul className="bp-cards bp-cols-3">
          {RESEARCH_ITEMS.map((r, i) => (
            <li key={r.title} className={`bp-card reveal d${i + 1}`}>
              <div className="bp-card-body">
                <Status>{r.status}</Status>
                <h3 className="heading-card">{titleCase(r.title)}</h3>
                <p className="text-small">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Actions
          items={[
            { label: "View research and publications", href: "/knowledge" },
            { label: "Propose a research question", href: "/contact?topic=research" },
          ]}
        />
      </Section>
    </PageShell>
  );
}

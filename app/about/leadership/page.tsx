import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, PageHero, Section } from "@/components/blocks/blocks";
import { getAbout } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Leadership & Governance | FutureARCH",
  description:
    "Expertise with accountability. Our approach draws on research, professional practice and public-policy experience.",
};

/** Founder profile on its own page (blueprint page 17). List only confirmed appointments and legal status. */
export default async function LeadershipPage() {
  const { founder } = await getAbout();
  return (
    <PageShell current="/about">
      <PageHero
        eyebrow="Leadership & governance"
        title="Expertise with Accountability"
        lead="Research and policy advice backed by professional practice and public-policy experience."
      />

      <Section id="founder">
        <div className="bp-person">
          {}
          <img
            className="reveal"
            src="/images/founder-portrait.webp"
            alt="Dr Asad Jalal Sindhu"
            width={625}
            height={652}
            loading="lazy"
            decoding="async"
          />
          <div className="bp-split-text">
            <h2 className="heading-sub reveal">Dr Asad Jalal Sindhu</h2>
            <p className="bp-person-role reveal d1">
              Founder &amp; Chair, FutureARCH | PhD Sustainable Development and Housing Finance | MCIOB
            </p>
            <p className="text-lead reveal d2">
              Research and professional interests include affordable housing, construction, local government, climate
              resilience and public policy.
            </p>
            {founder.research.publications.length > 0 && (
              <p className="text-small reveal d2">
                {"Writing: "}
                <em>{founder.research.publications[0]}</em>
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section id="principles" tone="tint" eyebrow="Our principles" title="How we hold ourselves to account">
        <Cards
          items={[
            { title: "Research integrity", text: "Transparent authorship, evidence and limitations" },
            { title: "Accountability", text: "Clear responsibilities and governance" },
            { title: "Public purpose", text: "Inclusion, environmental care and practical relevance" },
          ]}
        />
        <Actions items={[{ label: "Explore Our Research-to-Delivery Framework", href: "/our-approach" }]} />
      </Section>
    </PageShell>
  );
}

import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, Section, Status } from "@/components/blocks/blocks";

export const metadata: Metadata = {
  title: "FutureARCH Academy | FutureARCH",
  description:
    "Knowledge into capability: proposed learning opportunities, including the UK International Summer School 2027.",
};

const EOI_FORM = "/downloads/FutureARCH-UK-Summer-School-2027-Expression-of-Interest.docx";

/** The summer school reaches beyond climate change (client feedback, Dec 2026). */
const SUMMER_TOPICS = [
  "Climate resilience",
  "Affordable housing",
  "Sustainable construction",
  "Architecture",
  "Artificial intelligence",
  "Environmental protection",
  "Engineering, computing and robotics",
  "Digital construction",
];

/**
 * Blueprint page 16. Courses show only once dates, trainers, fees and accreditation are verified;
 * nothing here implies an approved qualification or awarding-body status.
 */
export default function AcademyPage() {
  return (
    <PageShell current="/work-with-us">
      <PageHero
        eyebrow="FutureARCH Academy"
        title="Learning That Builds Capability"
        lead="Proposed learning opportunities connecting students, researchers and professionals with international expertise in climate resilience, sustainable development and emerging technologies."
      />

      <Section
        id="learning"
        eyebrow="Learning"
        title="Three ways to learn with us"
        photo={{
          src: "/images/gallery/working-session.webp",
          alt: "Professionals in a working session around a meeting table",
        }}
      >
        <Cards
          items={[
            { title: "Professional learning", text: "Construction, building safety, sustainability" },
            { title: "Academic exchange", text: "Guest lectures, seminars and research dialogue" },
            { title: "Institutional learning", text: "Housing policy, climate resilience and innovation" },
          ]}
        />
      </Section>

      <Section
        id="summer-school"
        tone="tint"
        eyebrow="International Summer Schools & Professional Development"
        title="UK International Summer School 2027"
      >
        <div className="bp-split is-even">
          <div className="bp-split-text">
            <Status>Proposed</Status>
            <p className="text-lead reveal">
              Developing the next generation of professionals in climate resilience, sustainable development and
              emerging technologies. A UK summer school and academic mobility programme for university groups, in June,
              July or August 2027, for two to four weeks.
            </p>
            <p className="text-body reveal d1">
              Lectures, practical workshops, laboratory training, industry visits and research exposure. Programmes are
              marked proposed until dates, host institution, fees and academic provision are confirmed.
            </p>
            <Actions
              className="reveal d2"
              items={[
                { label: "Register Your Interest for 2027", href: "/contact?topic=summer-school" },
                { label: "Download the Expression of Interest Form", href: EOI_FORM, variant: "outline" },
              ]}
            />
          </div>
          <div className="bp-panel reveal d1">
            <h3 className="heading-card">Topics</h3>
            <ul className="bp-checklist">
              {SUMMER_TOPICS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="text-small">
              The form is completed by the nominating university and is non-binding. It is not a booking or financial
              commitment. Please do not include passport numbers or dates of birth.
            </p>
          </div>
        </div>
      </Section>

      <Section id="how" eyebrow="How learning can work" title="Identify, co-design, evaluate">
        <Flow
          label="How learning can work"
          steps={[
            { title: "Identify need", text: "Partner identifies audience and practical challenge" },
            { title: "Co-design", text: "Agree outcomes, materials and delivery" },
            { title: "Evaluate", text: "Capture feedback and learning outcomes" },
          ]}
        />
        <Actions items={[{ label: "Discuss a Learning Partnership", href: "/contact?topic=training" }]} />
      </Section>
    </PageShell>
  );
}

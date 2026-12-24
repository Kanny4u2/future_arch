import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, RelatedGoals, Section } from "@/components/blocks/blocks";
import { PILLARS, pillarHref } from "@/content/focus";

/** One template for all seven pillar pages (blueprint pages 05–11). */
export function generateStaticParams() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => PILLARS.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/our-focus/[slug]">): Promise<Metadata> {
  const p = find((await params).slug);
  return p ? { title: `${p.name} | FutureARCH`, description: p.lead } : {};
}

export default function PillarPage({ params }: PageProps<"/our-focus/[slug]">) {
  return (
    <PageShell current="/our-focus">
      <Suspense fallback={<section className="bp-hero on-dark" aria-busy="true" />}>
        <PillarContent params={params} />
      </Suspense>
    </PageShell>
  );
}

async function PillarContent({ params }: Pick<PageProps<"/our-focus/[slug]">, "params">) {
  const pillar = find((await params).slug);
  if (!pillar) notFound();
  const i = PILLARS.indexOf(pillar);
  const next = PILLARS[(i + 1) % PILLARS.length];

  return (
    <>
      <PageHero
        eyebrow={pillar.name}
        title={pillar.title}
        lead={pillar.lead}
        photo={pillar.photo ? { src: pillar.photo.src, credit: pillar.photo.credit } : undefined}
      />

      {pillar.connects && (
        <Section eyebrow="How the challenge connects" title="From pressure to response">
          <Flow steps={pillar.connects} label={`How the challenge connects: ${pillar.name}`} />
        </Section>
      )}

      <Section
        tone={pillar.connects ? "tint" : "white"}
        eyebrow="Research priorities"
        title="What we look at"
        photo={pillar.side}
        photoSide="left"
      >
        <Cards items={pillar.priorities} />
      </Section>

      <Section tone={pillar.connects ? "white" : "tint"}>
        <RelatedGoals goals={pillar.sdgs} />
        <Actions
          items={[
            { label: "Explore related research", href: "/research" },
            {
              label: "Discuss collaboration",
              href: `/contact?topic=research&about=${encodeURIComponent(pillar.name)}`,
            },
          ]}
        />
      </Section>

      <Section tone="navy" title={`Next: ${next.name}`} lead={next.title}>
        <Actions
          dark
          items={[
            { label: "Next pillar", href: pillarHref(next) },
            { label: "All seven pillars", href: "/our-focus" },
          ]}
        />
      </Section>
    </>
  );
}

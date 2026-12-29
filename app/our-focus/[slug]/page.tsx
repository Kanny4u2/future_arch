import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, Flow, PageHero, RelatedGoals, Section } from "@/components/blocks/blocks";
import { PILLARS, pillarHref } from "@/content/focus";
import type { PillarPage } from "@/content/page-sections";
import { getPageSections } from "@/lib/wp";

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
  const nextPillar = PILLARS[(i + 1) % PILLARS.length];
  // text and photos edited in WordPress → FutureARCH → Page sections → Pillar pages (one tab per pillar)
  const all = await getPageSections("pillar");
  const labels = all.labels;
  const p = all[pillar.slug] as PillarPage;
  const next = all[nextPillar.slug] as PillarPage;
  const hasChain = p.connects.length > 0;

  return (
    <>
      <PageHero
        eyebrow={p.name}
        title={p.title}
        lead={p.lead}
        photo={p.photo.src ? { src: p.photo.src, credit: p.photo.credit } : undefined}
      />

      {hasChain && (
        <Section eyebrow={labels.connectsEyebrow} title={labels.connectsTitle}>
          <Flow steps={p.connects} label={`${labels.connectsEyebrow}: ${p.name}`} />
        </Section>
      )}

      <Section
        tone={hasChain ? "tint" : "white"}
        eyebrow={p.name}
        title={labels.prioritiesTitle}
        photo={p.side.src ? p.side : undefined}
        photoSide="left"
      >
        <Cards items={p.priorities} />
      </Section>

      <Section tone={hasChain ? "white" : "tint"}>
        <RelatedGoals
          goals={pillar.sdgs}
          actions={[
            { label: labels.exploreLabel, href: labels.exploreHref },
            {
              label: labels.collaborateLabel,
              href: `/contact?topic=research&about=${encodeURIComponent(p.name)}`,
            },
          ]}
        />
      </Section>

      <Section tone="navy" title={`${labels.nextPrefix} ${next.name}`} lead={next.title}>
        <Actions
          dark
          items={[
            { label: labels.nextLabel, href: pillarHref(nextPillar) },
            { label: labels.allLabel, href: "/our-focus" },
          ]}
        />
      </Section>
    </>
  );
}

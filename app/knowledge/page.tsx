import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Bars, Cards, PageHero, Section } from "@/components/blocks/blocks";
import { getPageSections, getPosts } from "@/lib/wp";
import { highlightLargest } from "@/lib/chart";

export const metadata: Metadata = {
  title: "Knowledge Hub | FutureARCH",
  description: "Research papers, policy briefs, working papers and accessible perspectives on sustainable development.",
};

/** Blueprint page 15. Collections with nothing in them stay hidden; Perspectives lists the published posts. */
/** Collections with nothing in them stay hidden; Perspectives lists the published posts. Edited under Page sections → Knowledge Hub. */
export default async function KnowledgePage() {
  const [posts, { hero, types, data, perspectives }] = await Promise.all([getPosts(), getPageSections("knowledge")]);
  return (
    <PageShell current="/research">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <Section id="types" eyebrow={types.eyebrow} title={types.title} photo={types.photo.src ? types.photo : undefined}>
        <Cards
          cols={4}
          items={types.cards.map((c) => ({ title: c.title, text: c.text, href: c.href || undefined, cta: c.cta || undefined }))}
        />
      </Section>

      <Section id="data" tone="tint" eyebrow={data.eyebrow} title={data.title}>
        <Bars label={data.chartLabel} rows={highlightLargest(data.rows)} source={data.source} />
      </Section>

      {posts.length > 0 && (
        <Section id="perspectives" eyebrow={perspectives.eyebrow} title={perspectives.title}>
          <Cards
            items={posts.slice(0, 6).map((p) => ({
              title: p.title,
              text: p.excerpt,
              tag: p.date,
              href: `/blog/${p.slug}`,
              cta: perspectives.cta,
              img: p.image ?? undefined,
            }))}
          />
        </Section>
      )}
    </PageShell>
  );
}

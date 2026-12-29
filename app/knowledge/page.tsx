import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Bars, Cards, PageHero, Section } from "@/components/blocks/blocks";
import { BUILDINGS_ENERGY, RESOURCE_TYPES } from "@/content/research";
import { getPosts } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Knowledge Hub | FutureARCH",
  description: "Research papers, policy briefs, working papers and accessible perspectives on sustainable development.",
};

/** Blueprint page 15. Collections with nothing in them stay hidden; Perspectives lists the published posts. */
export default async function KnowledgePage() {
  const posts = await getPosts();
  return (
    <PageShell current="/research">
      <PageHero
        eyebrow="Knowledge hub"
        title="Knowledge worth sharing"
        lead="Research papers, policy briefs, working papers and accessible perspectives on sustainable development."
      />

      <Section
        id="types"
        eyebrow="Browse by type"
        title="What you will find here"
        photo={{ src: "/images/theme/book-from-ambition-to-action.webp", alt: "The book From Ambition to Action" }}
      >
        <Cards cols={4} items={RESOURCE_TYPES} />
      </Section>

      <Section id="data" tone="tint" eyebrow="Visual data" title="Buildings, energy and emissions">
        <Bars {...BUILDINGS_ENERGY} />
      </Section>

      {posts.length > 0 && (
        <Section id="perspectives" eyebrow="Perspectives" title="Latest perspectives">
          <Cards
            items={posts.slice(0, 6).map((p) => ({
              title: p.title,
              text: p.excerpt,
              tag: p.date,
              href: `/blog/${p.slug}`,
              cta: "Read More",
              img: p.image ?? undefined,
            }))}
          />
        </Section>
      )}
    </PageShell>
  );
}

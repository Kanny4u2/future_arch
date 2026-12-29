import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { getPost, getPosts, getSiteSettings } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

/** Placeholder so the build has one path when there are no posts yet (Cache Components needs at least one). */
const NO_POSTS = "no-posts";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: NO_POSTS }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? { title: `${post.title} | FutureARCH`, description: post.excerpt } : {};
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <>
      <SiteHeader current="/blog" />
      <main id="main">
        <Suspense fallback={<section className="work-hero on-dark post-hero" aria-busy="true" />}>
          <PostContent params={params} />
        </Suspense>
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}

async function PostContent({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <section className="work-hero on-dark post-hero">
        <div className="container post-head">
          <a className="post-back" href="/blog">
            ← All posts
          </a>
          <time className="post-date" dateTime={post.iso}>
            {`Posted ${post.date}`}
          </time>
          <h1 className="heading-section">{titleCase(post.title)}</h1>
        </div>
      </section>
      <article className="post">
        <div className="container post-body">
          {post.image && (
            <img className="post-photo" src={post.image.src} alt={post.image.alt} width="1600" height="1000" />
          )}
          {/* written by FutureARCH editors in WordPress */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </article>
    </>
  );
}

async function Footer() {
  return <SiteFooter settings={await getSiteSettings()} />;
}

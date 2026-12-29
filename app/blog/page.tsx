import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Closing from "@/components/sections/Closing";
import Publication from "@/components/sections/Publication";
import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { cx, reveal } from "@/lib/classnames";
import { getHomeSections, getPosts, getSiteSettings } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

export const metadata: Metadata = {
  title: "Blog | FutureARCH",
  description: "News from FutureARCH.",
};

export default async function BlogPage() {
  const [posts, home, settings] = await Promise.all([getPosts(), getHomeSections(), getSiteSettings()]);
  return (
    <>
      <SiteHeader current="/blog" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          <img className="hero-bg hero-bg-faces" src="/images/theme/cop31-expo-tower.webp" alt="" decoding="async" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  Our <span className="accent">blog</span>
                </>
              }
              description="What we have been doing and what we have learned."
            />
          </div>
        </section>

        <section className="blog">
          <div className="container">
            {posts.length === 0 ? (
              <p className="text-lead blog-empty">No posts yet. New articles will appear here.</p>
            ) : (
              <ul className="blog-grid">
                {posts.map((p, i) => (
                  <li key={p.slug} className={cx("blog-card", reveal(i % 3))}>
                    <a href={`/blog/${p.slug}`}>
                      {p.image && (
                        <div className="blog-photo">
                          <img src={p.image.src} alt={p.image.alt} loading="lazy" width="1600" height="1000" />
                        </div>
                      )}
                      <div className="blog-body">
                        <time className="blog-date" dateTime={p.iso}>
                          {`Posted ${p.date}`}
                        </time>
                        <h2 className="heading-card">{titleCase(p.title)}</h2>
                        {p.excerpt && <p className="text-body">{p.excerpt}</p>}
                        <span className="txtlink blog-more">
                          <WithArrow>Read article</WithArrow>
                        </span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
        <Publication />
        <Closing section={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Closing from "@/components/sections/Closing";
import Publication from "@/components/sections/Publication";
import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { cx, reveal } from "@/lib/classnames";
import { getHomeSections, getPageSections, getPosts, getSiteSettings } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("blog");
}

export default async function BlogPage() {
  const [posts, home, settings, { hero, list, publication }] = await Promise.all([
    getPosts(),
    getHomeSections(),
    getSiteSettings(),
    getPageSections("blog"),
  ]);
  return (
    <>
      <SiteHeader current="/blog" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          {hero.photo && <img className="hero-bg hero-bg-faces" src={hero.photo} alt="" decoding="async" />}
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {`${hero.title} `}
                  <span className="accent">{hero.accent}</span>
                </>
              }
              description={hero.lead}
            />
          </div>
        </section>

        <section className="blog">
          <div className="container">
            {posts.length === 0 ? (
              <p className="text-lead blog-empty">{list.empty}</p>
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
                          {`${list.posted} ${p.date}`}
                        </time>
                        <h2 className="heading-card">{titleCase(p.title)}</h2>
                        {p.excerpt && <p className="text-body">{p.excerpt}</p>}
                        <span className="txtlink blog-more">
                          <WithArrow>{list.readLabel}</WithArrow>
                        </span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
        <Publication content={publication} />
        <Closing section={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}

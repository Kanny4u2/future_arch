import type { Post } from "./defaults";

/**
 * Built-in blog posts, shown when WordPress has no posts yet.
 * Only facts already published elsewhere on the site are used here.
 */
const figure = (src: string, alt: string, caption: string) =>
  `<figure><img src="${src}" alt="${alt}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`;

export const FALLBACK_POSTS: Post[] = [
  {
    slug: "site-notes-affordable-homes",
    title: "A visit to a housing site",
    date: "10 December 2026",
    iso: "2026-12-10",
    excerpt:
      "What we saw on a building site, and what it shows about homes that last.",
    image: {
      src: "/images/site/man-hivis-completed-housing-street.webp",
      alt: "A FutureARCH team member on a completed housing street",
    },
    html: [
      "<p>We walked around a working building site, from the first trenches to a finished street. We did not build these homes. We went to learn.</p>",
      "<h2>The ground comes first</h2>",
      "<p>Before any walls go up, the foundations go in. They affect how well a home copes with wet ground and heavy rain, and how long it lasts.</p>",
      figure(
        "/images/site/foundation-groundworks-jcb-workers.webp",
        "Excavator and workers preparing foundations",
        "Foundations being dug",
      ),
      "<p>Next comes the ground floor. Small bricks with holes in them let air move under it. This helps keep damp out.</p>",
      figure(
        "/images/site/beam-and-block-floor-air-bricks.webp",
        "Beam-and-block ground floor with air bricks",
        "A ground floor with air bricks",
      ),
      "<h2>Then the walls and roof</h2>",
      "<p>This part takes the longest. Careful work here makes a home warmer, drier and stronger.</p>",
      figure(
        "/images/site/brick-semis-scaffolding-sunny.webp",
        "Brick semi-detached homes under scaffolding",
        "Homes that are nearly finished",
      ),
      "<h2>Why it matters</h2>",
      "<p>A cheap home is no help if it is cold, damp or unsafe. Our job is to advise on the rules and money behind housing, so that good homes get built.</p>",
    ].join(""),
  },
  {
    slug: "cop31-antalya",
    title: "We went to COP31",
    date: "30 November 2026",
    iso: "2026-11-30",
    excerpt:
      "COP31 is the UN climate summit. Here is why we think homes should be part of it.",
    image: {
      src: "/images/theme/cop31-sign-antalya.webp",
      alt: "At the COP31 sign in Antalya, Türkiye",
    },
    html: [
      "<p>In November 2026 we went to Antalya, Türkiye, for COP31. It is the UN's yearly climate meeting, where countries agree what to do about climate change.</p>",
      figure(
        "/images/site/tulip-observation-tower.webp",
        "The Expo tower in Antalya, venue of COP31",
        "The Expo tower at the COP31 venue",
      ),
      "<h2>Why homes matter</h2>",
      "<p>Floods, heat and water shortages hurt people in their homes. People on low incomes often live in the least safe homes, so they are hit hardest.</p>",
      figure(
        "/images/theme/cop31-venue-hall.webp",
        "Exhibition hall inside the COP31 venue",
        "Inside the COP31 venue",
      ),
      "<h2>What we do about it</h2>",
      "<p>Countries make promises at summits. We give advice on how to turn those promises into safer homes that people can afford.</p>",
    ].join(""),
  },
  {
    slug: "post-wuf13-global-dialogue",
    title: "Our online talk on safer homes",
    date: "12 August 2026",
    iso: "2026-08-12",
    excerpt:
      "In August 2026 we held an online talk about safer homes and how to pay for them.",
    image: {
      src: "/images/gallery/wuf13-partners.webp",
      alt: "FutureARCH partners at the World Urban Forum",
    },
    html: [
      "<p>On 8 August 2026 we held an online talk, led by Dr Asad Jalal Sindhu. It was about safer homes, how to pay for them and new ideas. Its full title was “From Dialogue to Action”.</p>",
      figure(
        "/images/site/world-urban-forum-baku-podium-speaker.webp",
        "Speaking at the World Urban Forum in Baku",
        "At the World Urban Forum, Baku",
      ),
      "<h2>Why we held it</h2>",
      "<p>In May we were at the World Urban Forum in Baku, the UN's event on cities. We wanted to keep talking after it ended, and to look at practical next steps.</p>",
      figure(
        "/images/gallery/global-dialogue-poster.webp",
        "Poster for the Post-WUF13 Baku Global Dialogue",
        "The poster for the talk",
      ),
      "<h2>Why talking helps</h2>",
      "<p>No one can fix housing alone. When officials, researchers and local people talk, an idea that works in one place can be used in another.</p>",
    ].join(""),
  },
];

import type { Metadata } from "next";
import PageShell from "@/components/blocks/PageShell";
import { Actions, Cards, PageHero, Section } from "@/components/blocks/blocks";

export const metadata: Metadata = {
  title: "Global Engagement | FutureARCH",
  description: "Local challenges. Shared learning. We connect perspectives across borders.",
};

/** Blueprint page 13. Distinguish individual participation, FutureARCH-organised events and formal partnerships. */
export default function GlobalEngagementPage() {
  return (
    <PageShell current="/global-engagement">
      <PageHero
        eyebrow="Global engagement"
        title="Local challenges. Shared learning."
        lead="We connect perspectives across borders because solutions must be informed by the places and communities they serve."
        photo={{ src: "/images/gallery/wuf13-partners.webp", position: "50% 30%" }}
      />

      <Section
        id="regions"
        eyebrow="Where we work"
        title="Four regions, one conversation"
        photo={{ src: "/images/theme/cop31-expo-tower.webp", alt: "The Expo tower at the COP31 venue in Antalya" }}
      >
        <Cards
          cols={4}
          items={[
            { title: "United Kingdom", text: "Housing, built environment and local-government experience" },
            { title: "Middle East", text: "Exploratory research on arid-region resilience and sustainable housing" },
            { title: "South Asia", text: "Founder contributions to housing policy and comparative urban research" },
            { title: "Latin America", text: "Developing enquiry into semi-arid development and water resilience" },
          ]}
        />
      </Section>

      <Section id="documented" tone="tint" eyebrow="Documented engagement" title="Where we have taken part">
        <Cards
          items={[
            {
              title: "World Urban Forum",
              text: "Participation and knowledge exchange",
              tag: "Individual participation",
              img: { src: "/images/gallery/wuf13-delegation.webp", alt: "Delegates at the World Urban Forum in Baku" },
            },
            {
              title: "Climate dialogue",
              text: "Housing affordability and resilience discussions",
              tag: "FutureARCH-organised",
              img: {
                src: "/images/gallery/global-dialogue-poster.webp",
                alt: "Poster for the FutureARCH global dialogue",
              },
              href: "/global-dialogue",
              cta: "Global dialogue",
            },
            {
              title: "Academic collaboration",
              text: "Research enquiries and developing proposals",
              tag: "Developing",
              img: { src: "/images/gallery/working-session.webp", alt: "Researchers in a working session" },
              href: "/work-with-us#collaboration",
              cta: "Research collaboration",
            },
          ]}
        />
        <Actions
          items={[
            { label: "Explore opportunities", href: "/work-with-us" },
            { label: "Start a conversation", href: "/contact" },
          ]}
        />
      </Section>
    </PageShell>
  );
}

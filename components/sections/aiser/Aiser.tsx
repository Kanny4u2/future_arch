import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { PAGE_SECTIONS, type PageSections } from "@/content/page-sections";
import AiserDashboard from "./AiserDashboard";

/** Evidence: how completed events are recorded, shown as one event record. Edited under Other pages → Events. */
export default function Aiser({ content = PAGE_SECTIONS.events.record }: { content?: PageSections["events"]["record"] }) {
  const [first, second] = content.actions;
  return (
    <section className="aiser" id="evidence">
      <div className="container aiser-grid">
        <div className="aiser-intro">
          <SectionHeading title={content.title} description={content.lead} />
          <div className="aiser-actions reveal d3">
            {first && (
              <a href={first.href} className="btn btn-primary">
                <WithArrow>{first.label}</WithArrow>
              </a>
            )}{" "}
            {second && (
              <a href={second.href} className="btn btn-outline">
                <WithArrow>{second.label}</WithArrow>
              </a>
            )}
          </div>
        </div>

        <AiserDashboard content={content} />
      </div>
    </section>
  );
}

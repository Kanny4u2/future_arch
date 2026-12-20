import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import AiserDashboard from "./AiserDashboard";

/** Evidence: how completed events are recorded, shown as one event record. */
export default function Aiser() {
  return (
    <section className="aiser" id="evidence">
      <div className="container aiser-grid">
        <div className="aiser-intro">
          <SectionHeading
            title="All our events"
            description="What we have done so far, and what we hope to do next."
          />
          <div className="aiser-actions reveal d3">
            <a href="/blog" className="btn btn-primary">
              <WithArrow>Read about them</WithArrow>
            </a>{" "}
            <a href="/contact" className="btn btn-outline">
              <WithArrow>Ask us about an event</WithArrow>
            </a>
          </div>
        </div>

        <AiserDashboard />
      </div>
    </section>
  );
}

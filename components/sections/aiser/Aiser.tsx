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
            title={
              <>
                Our work
                <br />
                <span className="accent">in practice.</span>
              </>
            }
            description="Every event is recorded the same way: purpose, participants, issues, outcomes and next steps."
          />
          <div className="aiser-actions reveal d3">
            <a href="/events.html#wuf13" className="btn btn-primary">
              <WithArrow>Read the record</WithArrow>
            </a>{" "}
            <a href="/events.html" className="btn btn-outline">
              <WithArrow>See events</WithArrow>
            </a>
          </div>
        </div>

        <AiserDashboard />
      </div>
    </section>
  );
}

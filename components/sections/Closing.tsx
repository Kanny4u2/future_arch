import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { GET_INVOLVED } from "@/content/site";

export default function Closing() {
  return (
    <section className="closing">
      <div className="container reveal">
        <SectionHeading
          size="display"
          align="center"
          tone="dark"
          reveal={false}
          title={
            <>
              Build future
              <br className="br-desktop" /> <span className="accent">capacity</span>
              {" with us."}
            </>
          }
          description="Partner with us, share expertise, speak at an event or support our research."
        />
        <div className="closing-actions">
          <a href={GET_INVOLVED} className="btn btn-primary">
            <WithArrow>Get involved</WithArrow>
          </a>{" "}
          <a href="/contact.html" className="btn btn-outline light">
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}

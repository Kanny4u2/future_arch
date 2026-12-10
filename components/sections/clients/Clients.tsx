import SectionHeading from "@/components/ui/SectionHeading";
import ClientMarquee from "./ClientMarquee";

/** "Who we work with": infinite marquee of collaborator types. */
export default function Clients() {
  return (
    <section className="clients">
      <div className="container">
        <SectionHeading
          align="center"
          className="clients-title"
          title={
            <>
              {"Who we "}
              <span className="accent">work with</span>
            </>
          }
        />
      </div>
      <div className="cmarquee reveal d2" id="cmarq" aria-label="Who we work with">
        <div className="cmarquee-track" id="cmarqTrack">
          <ClientMarquee />
        </div>
      </div>
    </section>
  );
}

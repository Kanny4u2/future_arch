import ClientMarquee from "./ClientMarquee";

/** "Who we work with": infinite marquee of collaborator types. */
export default function Clients() {
  return (
    <section className="clients">
      <div className="container">
        <h2 className="heading-card clients-title reveal">Who we work with</h2>
      </div>
      <div className="cmarquee reveal d2" id="cmarq" aria-label="Who we work with">
        <div className="cmarquee-track" id="cmarqTrack">
          <ClientMarquee />
        </div>
      </div>
    </section>
  );
}

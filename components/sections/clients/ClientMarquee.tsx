import { CLIENTS } from "@/content/clients";

/** Collaborator list rendered twice so the CSS marquee loops seamlessly. */
export default function ClientMarquee() {
  return [0, 1].flatMap((copy) =>
    CLIENTS.map((c) => (
      <span key={`${copy}-${c.name}`} className="cli" aria-hidden={copy === 1 || undefined}>
        <span className="cli-name">{c.name}</span>
      </span>
    )),
  );
}

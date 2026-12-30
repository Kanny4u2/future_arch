import CountUp from "@/components/ui/CountUp";
import { cx } from "@/lib/classnames";
import type { PageSections } from "@/content/page-sections";

type Record = PageSections["events"]["record"];

/** Event record card: headline figures and every event with its status. */
export default function AiserDashboard({ content: r }: { content: Record }) {
  const isProposed = (status: string) => status.trim().toLowerCase() === r.proposedStatus.trim().toLowerCase();
  const done = r.items.filter((e) => !isProposed(e.status)).length;
  const proposed = r.items.filter((e) => isProposed(e.status)).length;
  return (
    <div className="dash reveal from-right d1">
      <dl className="dash-stats">
        <div>
          <dt>{r.doneLabel}</dt>
          <dd>
            <CountUp className="kpi-num" to={done} />
          </dd>
        </div>
        <div>
          <dt>{r.proposedLabel}</dt>
          <dd>
            <CountUp className="kpi-num" to={proposed} />
          </dd>
        </div>
        <div>
          <dt>{r.datesLabel}</dt>
          <dd>{r.dates}</dd>
        </div>
      </dl>

      <ul className="dash-events">
        {r.items.map((e, i) => (
          <li key={e.name + i} className={isProposed(e.status) ? "is-proposed" : undefined}>
            <i className="dash-dot" aria-hidden="true" />
            <div className="dash-ev">
              <b>{e.name}</b>
              <span>{e.detail}</span>
            </div>
            <span className={cx("dash-status", isProposed(e.status) && "is-proposed")}>{e.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

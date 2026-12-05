import CountUp from "@/components/ui/CountUp";
import { cx } from "@/lib/classnames";
import { EVENTS, RECORD_HEADINGS } from "@/content/aiser";

const count = (status: string) => EVENTS.filter((e) => e.status === status).length;

/** Event record card: headline figures, the five record headings, and every event with its status. */
export default function AiserDashboard() {
  return (
    <div className="dash reveal from-right d1">
      <dl className="dash-stats">
        <div>
          <dt>Completed events</dt>
          <dd>
            <CountUp className="kpi-num" to={count("Completed")} />
          </dd>
        </div>
        <div>
          <dt>Proposed</dt>
          <dd>
            <CountUp className="kpi-num" to={count("Proposed")} />
          </dd>
        </div>
        <div>
          <dt>Next conference</dt>
          <dd>2–3 April 2027</dd>
        </div>
      </dl>

      <div className="dash-record">
        <h3 className="dash-label">Every record covers</h3>
        <ul className="dash-tags">
          {RECORD_HEADINGS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <ul className="dash-events">
        {EVENTS.map((e) => (
          <li key={e.name}>
            <div>
              <b>{e.name}</b>
              <span>{e.detail}</span>
            </div>
            <span className={cx("dash-status", e.status === "Proposed" && "is-proposed")}>{e.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

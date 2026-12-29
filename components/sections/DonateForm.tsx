"use client";

import { useState } from "react";
import { cx } from "@/lib/classnames";

const AMOUNTS = [1, 5, 10, 25, 50, 100];

/** Pick an amount, then continue to the payment page, or, until one is set up, email the team (no online payment). */
export default function DonateForm({ email, donateUrl }: { email: string; donateUrl: string }) {
  const [amount, setAmount] = useState<number | "other">(5);
  const [custom, setCustom] = useState("");
  const [monthly, setMonthly] = useState(false);

  const value = amount === "other" ? Number(custom) : amount;
  const valid = Number.isFinite(value) && value >= 1;
  const summary = valid ? `£${value}${monthly ? " a month" : ""}` : "your gift";

  function go() {
    if (!valid) return;
    if (donateUrl) {
      const u = new URL(donateUrl);
      u.searchParams.set("amount", String(value));
      if (monthly) u.searchParams.set("frequency", "monthly");
      window.location.href = u.toString();
      return;
    }
    const subject = `Donation of £${value}${monthly ? " (monthly)" : ""}`;
    const body = `Hello,\n\nI would like to donate £${value}${monthly ? " every month" : ""} to FutureARCH. Please tell me how to give.\n`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="dn-form">
      <div className="dn-toggle" role="group" aria-label="Frequency">
        {[false, true].map((m) => (
          <button key={String(m)} type="button" className={cx(monthly === m && "is-active")} aria-pressed={monthly === m} onClick={() => setMonthly(m)}>
            {m ? "Monthly" : "One-off"}
          </button>
        ))}
      </div>
      <div className="dn-amounts" role="group" aria-label="Amount">
        {AMOUNTS.map((a) => (
          <button key={a} type="button" className={cx(amount === a && "is-active")} aria-pressed={amount === a} onClick={() => setAmount(a)}>
            £{a}
          </button>
        ))}
        <button type="button" className={cx(amount === "other" && "is-active")} aria-pressed={amount === "other"} onClick={() => setAmount("other")}>
          Other
        </button>
      </div>
      {amount === "other" && (
        <label className="dn-other">
          <span>Amount (£)</span>
          <input type="number" min={1} inputMode="decimal" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Minimum £1" autoFocus />
        </label>
      )}
      <button type="button" className="btn btn-primary dn-go" disabled={!valid} onClick={go}>
        {donateUrl ? `Support Our Mission ${summary}` : `Email us to give ${summary}`}
      </button>
      <p className="dn-note">
        {donateUrl ? "You’ll continue to our secure payment page." : "Gifts are arranged by email; our team will send details."}
      </p>
    </div>
  );
}

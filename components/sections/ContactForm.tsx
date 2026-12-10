"use client";

import { useState, type FormEvent } from "react";
import { SendIcon } from "@/components/icons/ui";
import { CONTACT } from "@/content/site";

const TOPICS = ["General enquiry", "Collaboration", "Membership", "Speaking and events", "Research and publications"];

/** Opens the visitor's email app with the message ready to send. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      f.get("message"),
      "",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("phone") ? `Phone: ${f.get("phone")}` : "",
    ]
      .filter((l) => l !== "")
      .join("\n");
    const subject = `${f.get("topic")} — ${f.get("name")}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(body);
    setSent(true);
  }

  return (
    <form className="cf" onSubmit={onSubmit}>
      <label className="cf-field">
        <span>Name</span>
        <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
      </label>
      <label className="cf-field">
        <span>Email</span>
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
      </label>
      <label className="cf-field cf-full">
        <span>Phone (optional)</span>
        <input name="phone" type="tel" placeholder="+44…" autoComplete="tel" />
      </label>
      <label className="cf-field cf-full">
        <span>Topic</span>
        <select name="topic" defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="cf-field cf-full">
        <span>Message</span>
        <textarea name="message" rows={7} placeholder="How can we help?" required />
      </label>
      <div className="cf-actions cf-full">
        <button type="submit" className="btn btn-primary">
          <SendIcon />
          Send message
        </button>
        <p className="cf-note">
          {"This opens your email app with the message ready to send. See our "}
          <a href="/privacy">Privacy Notice</a>.
        </p>
      </div>
      {sent && (
        <p className="cf-fallback cf-full" role="status">
          {"Nothing opened? Email us at "}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          {" and paste your message."}
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(draft).then(() => setCopied(true));
            }}
          >
            {copied ? "Message copied" : "Copy message"}
          </button>
        </p>
      )}
    </form>
  );
}
